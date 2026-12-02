import test from 'node:test'
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { navigatePortfolio } from '../src/lib/portfolioRoute.js'

const execute = promisify(execFile)

test('prerendering writes current pages at stable Bali paths and includes the services route assets', async () => {
  const base = await mkdtemp(join(tmpdir(), 'portfolio-rendering-'))
  const output = join(base, 'output')
  const server = join(base, 'server')
  await mkdir(join(output, '.vite'), { recursive: true })
  await mkdir(server)
  const manifest = Object.fromEntries(['ProfilePage', 'ServicePage', 'ServicesPage', 'CaseStudyPage', 'ProjectsPage', 'BlogPostPage', 'BlogPage', 'LabPage'].map(name => [
    `src/components/${name}.jsx`, { file: `assets/current-${name}.js`, css: [`assets/current-${name}.css`] },
  ]))
  await writeFile(join(output, '.vite/manifest.json'), JSON.stringify(manifest))
  await writeFile(join(output, 'index.html'), '<html><head><title>Template</title><link rel="canonical" href="https://bboy.agency/"></head><body><div id="root"></div></body></html>')
  // The renderer marks every route so skipping one or restoring old HTML is observable.
  await writeFile(join(server, 'entry-server.js'), 'export const renderRoute = async pathname => `<h1>Current application: ${pathname}</h1>`')
  await execute(process.execPath, [fileURLToPath(new URL('../scripts/prerender_routes.mjs', import.meta.url))], {
    env: { ...process.env, PORTFOLIO_BUILD_DIR: output, PORTFOLIO_SSR_DIR: server },
  })
  for (const pathname of ['/projects/oneride', '/blog/building-oneride-balingasag', '/services', '/charlie-james-abejo']) {
    const html = await readFile(join(output, pathname, 'index.html'), 'utf8')
    assert.ok(html.includes(`<h1>Current application: ${pathname}</h1>`), pathname)
    assert.ok(html.includes(`href="https://bboy.agency${pathname}"`), pathname)
    assert.match(html, /"@graph"/)
  }
  const services = await readFile(join(output, 'services/index.html'), 'utf8')
  assert.match(services, /href="\/assets\/current-ServicesPage\.css"/)
  assert.match(services, /href="\/assets\/current-ServicesPage\.js"/)
  const sitemap = await readFile(join(output, 'sitemap.xml'), 'utf8')
  assert.match(sitemap, /<loc>https:\/\/bboy\.agency\/services<\/loc>/)
  // Previously cached documents still have their original client entry available.
  const capture = JSON.parse(await readFile(new URL('../preserved/oneride/manifest.json', import.meta.url)))
  const oldEntry = capture.files.find(file => file.outputPath.startsWith('assets/index-') && file.outputPath.endsWith('.js'))
  assert.ok(oldEntry)
  assert.deepEqual(await readFile(join(output, oldEntry.outputPath)), await readFile(new URL(`../preserved/oneride/files/${oldEntry.outputPath}`, import.meta.url)))
})

test('stable Bali URLs use ordinary portfolio history navigation and retain hashes', t => {
  const previousWindow = globalThis.window
  const previousDocument = globalThis.document
  const previousPopStateEvent = globalThis.PopStateEvent
  globalThis.PopStateEvent = class extends Event {}
  t.after(() => { globalThis.window = previousWindow; globalThis.document = previousDocument; globalThis.PopStateEvent = previousPopStateEvent })
  let href = 'https://bboy.agency/'
  const events = new EventTarget()
  globalThis.window = {
    location: { get href() { return href }, assign() { assert.fail('Navigation unexpectedly reloaded the document') } },
    history: { pushState(_state, _unused, next) { href = new URL(next, href).href } },
    dispatchEvent: event => events.dispatchEvent(event),
    matchMedia: () => ({ matches: true }),
  }
  globalThis.document = {}
  let changes = 0
  events.addEventListener('popstate', () => { changes += 1 })
  for (const path of ['/projects/oneride#screens', '/blog/building-oneride-balingasag', '/services', '/charlie-james-abejo']) {
    navigatePortfolio(path)
    assert.equal(href, `https://bboy.agency${path}`)
  }
  assert.equal(changes, 4)
})
