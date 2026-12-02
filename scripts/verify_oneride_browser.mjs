// Compare the embedded protected DOM and screenshots with the untouched main checkout.
// Usage: node scripts/verify_oneride_browser.mjs baseline|compare http://127.0.0.1:PORT
import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { defaultCaptureDir, sha256 } from './frozen_oneride.mjs'

const mode = process.argv[2]
const origin = process.argv[3]
if (!['baseline', 'compare'].includes(mode) || !origin) throw new Error('Use baseline|compare and a local origin')
if (!['127.0.0.1', 'localhost'].includes(new URL(origin).hostname)) throw new Error('Browser comparison is local only')
const alignRaster = process.argv.includes('--align-raster')
const directory = resolve(defaultCaptureDir, 'browser', ...(alignRaster ? ['raster-aligned'] : []))
await mkdir(directory, { recursive: true })
const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const snapshots = {}, failures = []
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, serviceWorkers: 'block', reducedMotion: 'reduce', colorScheme: 'dark' })
    const page = await context.newPage()
    await page.route('**/api/**', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }))
    await page.goto(origin, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const preview = page.getByTestId('oneride-preview')
    await preview.waitFor({ state: 'visible' })
    async function capture(label, locator) {
      console.log(`Checking ${width}-${label}`)
      await locator.scrollIntoViewIfNeeded()
      await page.mouse.move(0, 0)
      const images = locator.locator('img')
      for (let index = 0; index < await images.count(); index++) {
        await images.nth(index).evaluate(image => Promise.race([
          image.decode(),
          new Promise((_, reject) => setTimeout(() => reject(new Error(`Image decode timed out: ${image.src}`)), 15000)),
        ]))
      }
      const key = `${width}-${label}`
      const html = await locator.evaluate(element => element.outerHTML)
      if (alignRaster && label === 'case-oneride') {
        // Approved preceding sections change document position. Rasterize both
        // versions at the same pixel phase by moving an OUTSIDE ancestor only;
        // protected subtree markup and production styles remain untouched.
        await locator.evaluate(element => {
          const y = element.getBoundingClientRect().top + window.scrollY
          element.parentElement.style.transform = `translateY(${Math.floor(y) - y}px)`
        })
      }
      const image = await locator.screenshot({ animations: 'disabled' })
      snapshots[key] = { html, htmlSha256: sha256(html), screenshotSha256: sha256(image) }
      if (mode === 'baseline') {
        const target = resolve(directory, `${key}.png`)
        const existing = await readFile(target).catch(error => { if (error.code === 'ENOENT') return null; throw error })
        if (existing) assert.equal(sha256(existing), sha256(image), `Partial baseline changed: ${key}`)
        else await writeFile(target, image, { flag: 'wx' })
      }
      else {
        const expected = JSON.parse(await readFile(resolve(directory, 'embedded-baseline.json'), 'utf8')).snapshots[key]
        if (expected.html !== html) failures.push(`${key}: DOM differs`)
        if (expected.screenshotSha256 !== sha256(image)) {
          failures.push(`${key}: screenshot differs`)
          await writeFile(resolve(directory, `${key}-release.png`), image)
        }
      }
    }
    await capture('hero-initial', page.locator('#hero-featured-panel'))
    for (const [number, label] of [[1, 'Home'], [2, 'Stores'], [3, 'Orders']]) {
      const control = preview.getByRole('button', { name: `Show OneRide screenshot ${number}: ${label}`, exact: true })
      await control.focus()
      await page.keyboard.press(number === 3 ? 'Space' : 'Enter')
      assert.equal(await control.getAttribute('aria-pressed'), 'true')
      assert.equal(await preview.getByTestId('oneride-screen').getAttribute('src'), `/projects/oneride/official-screen-0${number}.webp`)
      await capture(`hero-screen-${number}`, page.locator('#hero-featured-panel'))
    }
    for (const product of ['EasyAppy', 'BBOY', 'AgentForge']) {
      const tab = page.getByRole('region', { name: 'Featured projects' }).getByRole('tab', { name: new RegExp(product) })
      await tab.click()
      await tab.focus()
      await page.keyboard.press('Home')
      assert.equal(await page.getByRole('tab', { name: /OneRide/ }).getAttribute('aria-selected'), 'true')
      assert.equal(await preview.getByTestId('oneride-screen').getAttribute('src'), '/projects/oneride/official-screen-02.webp')
    }
    await capture('hero-returned', page.locator('#hero-featured-panel'))
    await capture('case-oneride', page.locator('#case-oneride'))
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= width)
    await context.close()
  }
  if (mode === 'baseline') await writeFile(resolve(directory, 'embedded-baseline.json'), JSON.stringify({ origin, capturedAt: new Date().toISOString(), browser: await browser.version(), reducedMotion: 'reduce', colorScheme: 'dark', snapshots }, null, 2) + '\n', { flag: 'wx' })
  else await writeFile(resolve(directory, 'embedded-release-observed.json'), JSON.stringify({ origin, capturedAt: new Date().toISOString(), browser: await browser.version(), snapshots, failures }, null, 2) + '\n')
  assert.deepEqual(failures, [], 'Protected embedded content must match the original DOM and screenshots')
  console.log(JSON.stringify({ mode, states: Object.keys(snapshots).length, matching: mode === 'compare' }))
} finally { await browser.close() }
