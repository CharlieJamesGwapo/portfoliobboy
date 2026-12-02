// Explicit, one-time GET capture. The ordinary build only reads this capture.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defaultCaptureDir, extractDependencies, isOptionalUnrelatedMedia, protectedRoutes, sha256 } from './frozen_oneride.mjs'

export async function captureOneRide({ origin = 'https://bboy.agency', captureDir = defaultCaptureDir } = {}) {
  if (await readFile(resolve(captureDir, 'manifest.json')).catch(error => { if (error.code === 'ENOENT') return null; throw error })) throw new Error('Capture already frozen; refuse to overwrite')
  const queue = [...protectedRoutes, '/sw.js', '/offline.html']
  const queued = new Set(queue), files = [], runtime = new Set(), referencedBy = new Map(), unavailableResources = []
  let total = 0
  for (let index = 0; index < queue.length; index++) {
    if (queue.length > 600) throw new Error('Capture exceeds 600 files; review asset graph')
    const path = queue[index]
    const response = await fetch(new URL(path, origin), { redirect: 'error', headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(20000) })
    if (response.status !== 200) {
      const parents = [...(referencedBy.get(path) || [])]
      if (!isOptionalUnrelatedMedia(path, response.status, parents)) throw new Error(`Capture failed: ${response.status} ${path}`)
      unavailableResources.push({ requestPath: path, status: response.status, referencedBy: parents, sourceUrl: response.url, capturedAt: new Date().toISOString(), reason: 'Existing optional Lab/game audio 404; not changed or repaired by this release' })
      continue
    }
    const bytes = Buffer.from(await response.arrayBuffer())
    total += bytes.length
    if (bytes.length > 25000000 || total > 150000000) throw new Error(`Capture size exceeds bound: ${path}`)
    const isHtml = protectedRoutes.includes(path)
    if (/\.m?js(?:\?|$)/.test(path) && !/javascript/.test(response.headers.get('content-type') || '')) throw new Error(`Invalid JS content type: ${path}`)
    const dependencies = extractDependencies(bytes.toString('utf8'), new URL(path, origin), { html: isHtml })
    // Service-worker fallback documents are reviewed separately, not recursively
    // frozen: the homepage must remain eligible for the approved release.
    for (const item of dependencies.assets) {
      if (!referencedBy.has(item)) referencedBy.set(item, new Set())
      referencedBy.get(item).add(path)
      if (!queued.has(item)) { queue.push(item); queued.add(item) }
    }
    for (const item of dependencies.runtime) runtime.add(item)
    const pathname = new URL(path, origin).pathname
    const outputPath = isHtml ? `${pathname.slice(1)}/index.html` : decodeURIComponent(pathname.slice(1))
    if (!outputPath || outputPath.split('/').includes('..') || outputPath.includes('\\')) throw new Error(`Unsafe capture path: ${path}`)
    const previous = files.find(file => file.outputPath === outputPath)
    if (previous && previous.sha256 !== sha256(bytes)) throw new Error(`Query variants return different bytes: ${path}`)
    const target = resolve(captureDir, 'files', outputPath)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, bytes)
    files.push({ requestPath: path, outputPath, kind: isHtml ? 'protected-html' : 'asset', bytes: bytes.length, sha256: sha256(bytes), dependencies: dependencies.assets, sourceUrl: response.url, capturedAt: new Date().toISOString(), headers: Object.fromEntries(response.headers) })
  }
  // Check that the deployment did not change while capturing its graph.
  for (const path of protectedRoutes) {
    const response = await fetch(new URL(path, origin), { cache: 'no-store', redirect: 'error' })
    if (response.status !== 200 || sha256(Buffer.from(await response.arrayBuffer())) !== files.find(file => file.requestPath === path).sha256) throw new Error(`Production changed during capture: ${path}`)
  }
  const manifest = { version: 1, origin, capturedAt: new Date().toISOString(), method: 'public GET with no-cache; decoded response bytes', protectedRoutes, runtimeDependencies: [...runtime].sort(), unavailableResources, files }
  await writeFile(resolve(captureDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', { flag: 'wx' })
  return { files: files.length, bytes: total, runtimeDependencies: runtime.size }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) console.log(JSON.stringify(await captureOneRide()))
