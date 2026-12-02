import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtemp, mkdir, readFile, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { runInNewContext } from 'node:vm'

const module = await import('../scripts/frozen_oneride.mjs').catch(() => ({}))
const hash = value => createHash('sha256').update(value).digest('hex')

test('captures static imports, re-exports, dynamic imports, Vite dependency maps, and CSS URLs', () => {
  assert.equal(typeof module.extractDependencies, 'function')
  const js = 'import "./vendor.js"; export { x } from "./shared.js"; import(`./lazy.js`); const map=["assets/style.css","assets/unused.js"]; const screen="/projects/oneride/screen.webp";'
  assert.deepEqual(module.extractDependencies(js, 'https://bboy.agency/assets/entry.js').assets.sort(), [
    '/assets/lazy.js', '/assets/shared.js', '/assets/style.css', '/assets/unused.js', '/assets/vendor.js', '/projects/oneride/screen.webp',
  ])
  assert.deepEqual(module.extractDependencies('@import "./nested.css"; a{background:url(/font.woff2?v=1)}', 'https://bboy.agency/assets/style.css').assets.sort(), ['/assets/nested.css', '/font.woff2?v=1'])
})

test('rejects computed module imports because their dependency graph is unproven', () => {
  assert.equal(typeof module.extractDependencies, 'function')
  assert.throws(() => module.extractDependencies('import(`./${name}.js`)', 'https://bboy.agency/assets/entry.js'), /computed.*import/i)
})

test('captures Vite emitted URL values without treating source lookup keys as deployed files', () => {
  assert.deepEqual(module.extractDependencies('const media={"../assets/audio/source.mp3":"/assets/source-hash.mp3"}', 'https://bboy.agency/assets/entry.js').assets, ['/assets/source-hash.mp3'])
})

test('resolves literal-bound optional imports and records bare package runtime dependencies', () => {
  const result = module.extractDependencies('const optional="@opentelemetry/api"; import(optional).catch(()=>null); const local="./lazy.js"; import(local)', 'https://bboy.agency/assets/entry.js')
  assert.deepEqual(result.assets, ['/assets/lazy.js'])
  assert.deepEqual(result.runtime, ['bare-module:@opentelemetry/api'])
})

test('includes social metadata images in protected HTML captures', () => {
  const html = '<meta property="og:image" content="https://bboy.agency/social-preview.jpg"><link rel="canonical" href="https://bboy.agency/projects/oneride">'
  assert.ok(module.extractDependencies(html, 'https://bboy.agency/projects/oneride', { html: true }).assets.includes('/social-preview.jpg'))
})

test('classifies only the exact managed BotID challenge endpoints as runtime dependencies', () => {
  const base = '/149e9513-01fa-4fb0-aad4-566afd725d1b/2d206a39-8ed7-437e-a3be-862e0f06eea3'
  const source = `const challenge="${base}/a-4-a/c.js"; const platform="${base}/p.js"; import("./ordinary.js"); const other="${base}/a-4-a/other.js"; const near="${base}/a-4-a/c.js.backup.js";`
  const result = module.extractDependencies(source, 'https://bboy.agency/assets/entry.js')
  assert.deepEqual(result.runtime, [`https://bboy.agency${base}/a-4-a/c.js`, `https://bboy.agency${base}/p.js`])
  assert.deepEqual(result.assets, [`${base}/a-4-a/c.js.backup.js`, `${base}/a-4-a/other.js`, '/assets/ordinary.js'].sort())
  const html = `<script src="${base}/a-4-a/c.js?i=2"></script><script src="/c.js"></script>`
  const document = module.extractDependencies(html, 'https://bboy.agency/projects/oneride', { html: true })
  assert.deepEqual(document.runtime, [`https://bboy.agency${base}/a-4-a/c.js?i=2`])
  assert.deepEqual(document.assets, ['/c.js'])
})

async function fixture() {
  const base = await mkdtemp(join(tmpdir(), 'oneride-preservation-'))
  const captureDir = join(base, 'capture')
  const outputDir = join(base, 'output')
  await mkdir(join(captureDir, 'files', 'assets'), { recursive: true })
  await mkdir(outputDir)
  const html = '<script type="module" src="/assets/old.js"></script><div id="root"></div>'
  const js = 'console.log("old application");'
  await mkdir(join(captureDir, 'files', 'projects', 'oneride'), { recursive: true })
  await writeFile(join(captureDir, 'files', 'projects', 'oneride', 'index.html'), html)
  await writeFile(join(captureDir, 'files', 'assets', 'old.js'), js)
  await writeFile(join(captureDir, 'manifest.json'), JSON.stringify({ version: 1, origin: 'https://bboy.agency', files: [
    { requestPath: '/projects/oneride', outputPath: 'projects/oneride/index.html', sha256: hash(html), bytes: Buffer.byteLength(html), kind: 'protected-html', dependencies: ['/assets/old.js'] },
    { requestPath: '/assets/old.js', outputPath: 'assets/old.js', sha256: hash(js), bytes: Buffer.byteLength(js), kind: 'asset', dependencies: [] },
  ] }))
  return { base, captureDir, outputDir, html, js }
}

test('restores original HTML and old chunks byte for byte and verifies the built graph', async () => {
  assert.equal(typeof module.restoreProtectedRoutes, 'function')
  const f = await fixture()
  await module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir })
  assert.equal(await readFile(join(f.outputDir, 'projects/oneride/index.html'), 'utf8'), f.html)
  assert.equal(await readFile(join(f.outputDir, 'assets/old.js'), 'utf8'), f.js)
  assert.equal((await module.verifyProtectedRoutes(f.outputDir, { captureDir: f.captureDir })).files, 2)
})

test('archive-only restoration keeps current HTML and restores old chunks for cached clients', async () => {
  assert.equal(typeof module.restoreArchiveAssets, 'function')
  const f = await fixture()
  await mkdir(join(f.outputDir, 'projects/oneride'), { recursive: true })
  const currentHtml = '<h1>Biyaheng Bali</h1>'
  await writeFile(join(f.outputDir, 'projects/oneride/index.html'), currentHtml)
  assert.equal((await module.restoreArchiveAssets(f.outputDir, { captureDir: f.captureDir })).files, 1)
  assert.equal(await readFile(join(f.outputDir, 'projects/oneride/index.html'), 'utf8'), currentHtml)
  assert.equal(await readFile(join(f.outputDir, 'assets/old.js'), 'utf8'), f.js)
  assert.equal((await module.verifyArchiveAssets(f.outputDir, { captureDir: f.captureDir })).files, 1)
  assert.equal(await readFile(join(f.captureDir, 'files/projects/oneride/index.html'), 'utf8'), f.html)
})

test('archive-only restoration never creates archived HTML on a fresh build', async () => {
  assert.equal(typeof module.restoreArchiveAssets, 'function')
  const f = await fixture()
  await module.restoreArchiveAssets(f.outputDir, { captureDir: f.captureDir })
  await assert.rejects(readFile(join(f.outputDir, 'projects/oneride/index.html')), /ENOENT/)
})

test('archive-only restoration validates excluded HTML dependencies before any writes', async () => {
  assert.equal(typeof module.restoreArchiveAssets, 'function')
  const f = await fixture()
  const manifest = JSON.parse(await readFile(join(f.captureDir, 'manifest.json')))
  manifest.files[0].dependencies.push('/assets/missing.js')
  await writeFile(join(f.captureDir, 'manifest.json'), JSON.stringify(manifest))
  await assert.rejects(module.restoreArchiveAssets(f.outputDir, { captureDir: f.captureDir }), /missing dependency/i)
  await assert.rejects(readFile(join(f.outputDir, 'assets/old.js')), /ENOENT/)
})

test('archive-only restoration refuses asset collisions and symlinked destinations', async () => {
  assert.equal(typeof module.restoreArchiveAssets, 'function')
  const f = await fixture()
  await mkdir(join(f.outputDir, 'assets'))
  await writeFile(join(f.outputDir, 'assets/old.js'), 'current bundle')
  await assert.rejects(module.restoreArchiveAssets(f.outputDir, { captureDir: f.captureDir }), /collision/i)
  assert.equal(await readFile(join(f.outputDir, 'assets/old.js'), 'utf8'), 'current bundle')
  const linked = await fixture()
  const outside = join(linked.base, 'outside')
  await mkdir(outside)
  await symlink(outside, join(linked.outputDir, 'assets'))
  await assert.rejects(module.restoreArchiveAssets(linked.outputDir, { captureDir: linked.captureDir }), /symlink/i)
  await assert.rejects(readFile(join(outside, 'old.js')), /ENOENT/)
})

test('refuses different colliding assets before writing protected files', async () => {
  assert.equal(typeof module.restoreProtectedRoutes, 'function')
  const f = await fixture()
  await mkdir(join(f.outputDir, 'assets'))
  await writeFile(join(f.outputDir, 'assets/old.js'), 'new application')
  await assert.rejects(module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir }), /collision/i)
  assert.equal(await readFile(join(f.outputDir, 'assets/old.js'), 'utf8'), 'new application')
  await assert.rejects(readFile(join(f.outputDir, 'projects/oneride/index.html')), /ENOENT/)
})

test('refuses corrupted capture and missing dependency before restoring', async () => {
  assert.equal(typeof module.restoreProtectedRoutes, 'function')
  const f = await fixture()
  await writeFile(join(f.captureDir, 'files/assets/old.js'), 'corrupt')
  await assert.rejects(module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir }), /hash/i)
  await writeFile(join(f.captureDir, 'files/assets/old.js'), f.js)
  const manifest = JSON.parse(await readFile(join(f.captureDir, 'manifest.json')))
  manifest.files[0].dependencies.push('/assets/missing.js')
  await writeFile(join(f.captureDir, 'manifest.json'), JSON.stringify(manifest))
  await assert.rejects(module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir }), /missing dependency/i)
})

test('rejects path traversal in frozen manifests', async () => {
  assert.equal(typeof module.restoreProtectedRoutes, 'function')
  const f = await fixture()
  const manifest = JSON.parse(await readFile(join(f.captureDir, 'manifest.json')))
  manifest.files[0].outputPath = '../outside.html'
  await writeFile(join(f.captureDir, 'manifest.json'), JSON.stringify(manifest))
  await assert.rejects(module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir }), /unsafe/i)
})

test('cannot excuse a missing JavaScript dependency as a preexisting optional media 404', async () => {
  const f = await fixture()
  const manifest = JSON.parse(await readFile(join(f.captureDir, 'manifest.json')))
  manifest.files[0].dependencies.push('/assets/missing.js')
  manifest.unavailableResources = [{ requestPath: '/assets/missing.js', status: 404, referencedBy: ['/assets/Leaderboard-old.js'] }]
  await writeFile(join(f.captureDir, 'manifest.json'), JSON.stringify(manifest))
  await assert.rejects(module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir }), /optional media|missing dependency/i)
})

test('archived managed challenge bytes are retained as evidence and never restored as static assets', async () => {
  const f = await fixture()
  const path = '/149e9513-01fa-4fb0-aad4-566afd725d1b/2d206a39-8ed7-437e-a3be-862e0f06eea3/a-4-a/c.js'
  const manifest = JSON.parse(await readFile(join(f.captureDir, 'manifest.json')))
  const js = `const challenge="${path}";`
  await writeFile(join(f.captureDir, 'files/assets/old.js'), js)
  manifest.files[1] = { ...manifest.files[1], bytes: Buffer.byteLength(js), sha256: hash(js) }
  manifest.runtimeDependencies = ['https://bboy.agency' + path]
  const archivedPath = join(f.captureDir, 'files', path.slice(1))
  await mkdir(join(archivedPath, '..'), { recursive: true })
  await writeFile(archivedPath, 'original managed response')
  manifest.archivedRuntimeSnapshots = [{ requestPath: path, outputPath: path.slice(1), sha256: hash('original managed response'), bytes: 25, kind: 'asset', dependencies: [], reason: 'Historical runtime response; not deployed as a static asset' }]
  await writeFile(join(f.captureDir, 'manifest.json'), JSON.stringify(manifest))
  await module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir })
  await assert.rejects(readFile(join(f.outputDir, path.slice(1))), /ENOENT/)
  assert.equal(await readFile(archivedPath, 'utf8'), 'original managed response')
})

test('runtime dependency metadata cannot excuse any other missing JavaScript import', async () => {
  const f = await fixture()
  const manifest = JSON.parse(await readFile(join(f.captureDir, 'manifest.json')))
  const js = 'import("./missing-mandatory.js")'
  await writeFile(join(f.captureDir, 'files/assets/old.js'), js)
  manifest.files[1] = { ...manifest.files[1], bytes: Buffer.byteLength(js), sha256: hash(js) }
  manifest.runtimeDependencies = ['https://bboy.agency/assets/missing-mandatory.js']
  await writeFile(join(f.captureDir, 'manifest.json'), JSON.stringify(manifest))
  await assert.rejects(module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir }), /missing dependency.*missing-mandatory/i)
})

test('refuses symlinked output directories without writing outside the artifact', async () => {
  const f = await fixture()
  const elsewhere = join(f.base, 'outside')
  await mkdir(elsewhere)
  await symlink(elsewhere, join(f.outputDir, 'assets'))
  await assert.rejects(module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir }), /symlink/i)
  await assert.rejects(readFile(join(elsewhere, 'old.js')), /ENOENT/)
})

test('verification detects an output bundle replaced after restoration', async () => {
  const f = await fixture()
  await module.restoreProtectedRoutes(f.outputDir, { captureDir: f.captureDir })
  await writeFile(join(f.outputDir, 'assets/old.js'), 'wrong bundle')
  await assert.rejects(module.verifyProtectedRoutes(f.outputDir, { captureDir: f.captureDir }), /hash mismatch/i)
})

test('unchanged service worker caches protected HTML by pathname and keeps its old entry offline', async () => {
  const html = await readFile(new URL('../preserved/oneride/files/projects/oneride/index.html', import.meta.url))
  const source = await readFile(new URL('../preserved/oneride/files/sw.js', import.meta.url), 'utf8')
  assert.equal(source, await readFile(new URL('../public/sw.js', import.meta.url), 'utf8'))
  const events = {}, entries = new Map([['/', new Response('<script src="/assets/new-entry.js"></script>')]])
  const cache = {
    match: async key => entries.get(typeof key === 'string' ? key : new URL(key.url).pathname)?.clone(),
    put: async (key, response) => entries.set(typeof key === 'string' ? key : new URL(key.url).pathname, response.clone()),
    keys: async () => [...entries.keys()].map(path => new Request('https://bboy.agency' + path)),
    delete: async key => entries.delete(typeof key === 'string' ? key : new URL(key.url).pathname),
  }
  let online = true
  runInNewContext(source, {
    self: { location: { origin: 'https://bboy.agency' }, addEventListener: (name, handler) => { events[name] = handler } },
    caches: { open: async () => cache },
    fetch: async () => { if (!online) throw new Error('offline'); return new Response(html) },
    URL, Request, Response, AbortController, setTimeout, clearTimeout,
  })
  async function navigate() {
    let response
    const lifetime = []
    const request = new Request('https://bboy.agency/projects/oneride')
    Object.defineProperty(request, 'mode', { value: 'navigate' })
    events.fetch({ request, respondWith: pending => { response = pending }, waitUntil: pending => lifetime.push(pending) })
    const bytes = Buffer.from(await (await response).arrayBuffer())
    await Promise.all(lifetime)
    return bytes
  }
  assert.deepEqual(await navigate(), html)
  online = false
  assert.deepEqual(await navigate(), html)
  assert.match((await navigate()).toString(), /assets\/index-DI_SMPGr\.js/)
})
