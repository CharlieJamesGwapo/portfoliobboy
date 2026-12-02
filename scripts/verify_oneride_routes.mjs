import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { defaultCaptureDir, protectedRoutes, sha256 } from './frozen_oneride.mjs'

const origin = process.argv[2] || 'http://127.0.0.1:4289'
const directOnly = process.argv.includes('--direct-only')
if (!['127.0.0.1', 'localhost'].includes(new URL(origin).hostname)) throw new Error('Browser validation is local only')
const manifest = JSON.parse(await readFile(resolve(defaultCaptureDir, 'manifest.json')))
const frozen = new Map(manifest.files.map(file => [new URL(file.requestPath, origin).pathname, file]))
const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const result = { origin, directOnly, verifiedAt: new Date().toISOString(), routes: [], navigation: [] }
try {
  const context = await browser.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' })
  await context.route('**/api/**', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }))
  for (const route of protectedRoutes) {
    const page = await context.newPage()
    const resources = [], problems = [], validations = []
    page.on('pageerror', error => problems.push(error.message))
    page.on('response', response => {
      const path = new URL(response.url()).pathname
      if (path.startsWith('/assets/') || path.startsWith('/projects/oneride/') || path === '/theme-init.js') {
        validations.push((async () => {
          const expected = frozen.get(path)
          assert.ok(expected, `Unexpected non-frozen resource: ${path}`)
          assert.equal(response.status(), 200, path)
          assert.equal(sha256(await response.body()), expected.sha256, `Resource bytes differ: ${path}`)
          resources.push(path)
        })())
      }
    })
    const response = await page.goto(origin + route, { waitUntil: 'networkidle' })
    assert.equal(response.status(), 200)
    assert.equal(sha256(await response.body()), frozen.get(route).sha256)
    await page.locator('main').waitFor({ state: 'visible' })
    if (route === '/projects/oneride') {
      const story = page.locator('.oneride-story')
      for (const label of ['Home', 'Stores', 'Orders']) {
        const button = story.getByRole('group', { name: 'OneRide walkthrough screens' }).getByRole('button', { name: new RegExp(label) })
        await button.click()
        assert.equal(await button.getAttribute('aria-pressed'), 'true')
        await story.locator('.oneride-screen img').evaluate(image => image.decode())
      }
      assert.match(await story.innerText(), /empty state before an order is placed/)
      await page.getByRole('link', { name: 'View full OneRide Home screenshot', exact: true }).scrollIntoViewIfNeeded()
      await page.getByRole('link', { name: 'View full OneRide Home screenshot', exact: true }).locator('img').evaluate(image => image.decode())
    } else {
      assert.match(await page.locator('main').innerText(), /Building OneRide/)
      for (const image of await page.locator('main img').all()) { await image.scrollIntoViewIfNeeded(); await image.evaluate(element => element.decode()) }
    }
    await Promise.all(validations)
    assert.deepEqual(problems, [])
    assert.ok(resources.includes('/assets/index-DI_SMPGr.js'))
    result.routes.push({ route, exactHtml: true, observedFrozenResources: [...new Set(resources)].sort(), pageErrors: problems })
    await page.close()
  }
  for (const [from, route] of directOnly ? [] : [['/projects', protectedRoutes[0]], ['/blog', protectedRoutes[1]]]) {
    const page = await context.newPage()
    await page.goto(origin + from, { waitUntil: 'networkidle' })
    await page.evaluate(() => { window.__beforeProtectedNavigation = 'new app' })
    const documents = []
    page.on('response', response => { if (response.request().isNavigationRequest()) documents.push(response.url()) })
    await page.locator(`a[href="${route}"]`).first().click()
    await page.waitForURL(origin + route)
    await page.locator('main').waitFor({ state: 'visible' })
    assert.equal(await page.evaluate(() => window.__beforeProtectedNavigation), undefined, `Protected navigation must replace document: ${route}`)
    assert.ok(documents.includes(origin + route))
    result.navigation.push({ from, route, fullDocumentLoad: true })
    await page.close()
  }
  await context.close()
  await writeFile(resolve(defaultCaptureDir, 'browser', directOnly ? 'capture-route-verification.json' : 'release-route-verification.json'), JSON.stringify(result, null, 2) + '\n')
  console.log(JSON.stringify({ exactProtectedRoutes: result.routes.length, hardNavigations: result.navigation.length }))
} finally { await browser.close() }
