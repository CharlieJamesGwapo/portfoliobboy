// Historical OneRide delivery. Current pages render separately; cached clients
// can still load the verified original static dependency graph.
import { createHash } from 'node:crypto'
import { lstat, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseAst } from 'rolldown/parseAst'

export const protectedRoutes = ['/projects/oneride', '/blog/building-oneride-balingasag']
export const defaultCaptureDir = fileURLToPath(new URL('../preserved/oneride', import.meta.url))
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
export const isOptionalUnrelatedMedia = (path, status, referencedBy) => status === 404 && /^\/audio\/[^/]+\.(?:mp3|wav|ogg)$/.test(path)
  && referencedBy.length > 0 && referencedBy.every(referrer => /^\/assets\/Leaderboard-[\w-]+\.js$/.test(referrer))
const assetExtension = /\.(?:m?js|css|wasm|woff2?|ttf|otf|png|jpe?g|webp|avif|gif|svg|ico|mp3|mp4|m4a|wav|ogg|webm|pdf)(?:\?[^\s]*)?$/i
// These exact Vercel-managed BotID endpoints return runtime challenge bytes.
// They are not application chunks. Other JavaScript paths remain mandatory.
const managedBotIdPaths = new Set([
  '/149e9513-01fa-4fb0-aad4-566afd725d1b/2d206a39-8ed7-437e-a3be-862e0f06eea3/a-4-a/c.js',
  '/149e9513-01fa-4fb0-aad4-566afd725d1b/2d206a39-8ed7-437e-a3be-862e0f06eea3/p.js',
])

export function extractDependencies(source, sourceUrl, { html = false } = {}) {
  const base = new URL(sourceUrl)
  const assets = new Set(), runtime = new Set()
  function add(value, required = false) {
    if (typeof value !== 'string' || /[\s<>]|\$\{/.test(value) || value.startsWith('data:') || value.startsWith('blob:') || value.startsWith('#')) return
    if (value.startsWith('/api/')) { runtime.add(value); return }
    if (required && !/^(?:https?:\/\/|\/|\.\.?\/|assets\/)/.test(value)) { runtime.add(`bare-module:${value}`); return }
    if (!required && !assetExtension.test(value) && value !== '/manifest.json' && value !== '/sw.js' && value !== '/offline.html') return
    if (!required && !/^(?:https?:\/\/|\/|\.\.?\/|assets\/)/.test(value)) return
    const url = new URL(value.startsWith('assets/') ? '/' + value : value.replaceAll('&amp;', '&'), base)
    if (url.origin !== base.origin) { runtime.add(url.href); return }
    if (managedBotIdPaths.has(url.pathname)) { runtime.add(url.href); return }
    assets.add(url.pathname + url.search)
  }
  if (html) {
    for (const match of source.matchAll(/<(script|link|img|source)\b[^>]*>/gi)) {
      for (const attr of match[0].matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) add(attr[1], true)
    }
    for (const match of source.matchAll(/<meta\b[^>]*\bcontent=["']([^"']+)["'][^>]*>/gi)) add(match[1])
  } else if (/\.m?js$/.test(base.pathname)) {
    const ast = parseAst(source)
    const bindings = new Map(), assigned = new Set()
    const literal = node => node?.type === 'Literal' ? node.value
      : node?.type === 'TemplateLiteral' && !node.expressions.length ? node.quasis[0].value.cooked : undefined
    function collect(node) {
      if (!node || typeof node !== 'object') return
      if (node.type === 'VariableDeclarator' && node.id.type === 'Identifier') {
        const name = node.id.name
        if (bindings.has(name)) assigned.add(name)
        bindings.set(name, literal(node.init))
      }
      if ((node.type === 'AssignmentExpression' && node.left.type === 'Identifier') || (node.type === 'UpdateExpression' && node.argument.type === 'Identifier')) assigned.add((node.left || node.argument).name)
      for (const value of Object.values(node)) if (Array.isArray(value)) value.forEach(collect); else if (value && typeof value === 'object') collect(value)
    }
    collect(ast)
    function walk(node) {
      if (!node || typeof node !== 'object') return
      if (['ImportDeclaration', 'ExportAllDeclaration', 'ExportNamedDeclaration', 'ImportExpression'].includes(node.type) && node.source) {
        const value = node.source.type === 'Identifier' && !assigned.has(node.source.name) ? bindings.get(node.source.name) : literal(node.source)
        if (typeof value !== 'string') throw new Error(`Computed module import cannot be proven frozen: ${sourceUrl}:${node.start}`)
        add(value, true)
      }
      if (node.type === 'Literal' && typeof node.value === 'string') add(node.value)
      if (node.type === 'TemplateLiteral' && !node.expressions.length) add(node.quasis[0].value.cooked)
      for (const [key, value] of Object.entries(node)) {
        if (node.type === 'Property' && key === 'key' && !node.computed) continue
        if (Array.isArray(value)) value.forEach(walk)
        else if (value && typeof value === 'object') walk(value)
      }
    }
    walk(ast)
  } else if (/\.css$/.test(base.pathname)) {
    for (const match of source.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)|@import\s+["']([^"']+)["']/gi)) add(match[1] || match[2], true)
  } else if (/\/manifest\.json$/.test(base.pathname)) {
    for (const icon of JSON.parse(source).icons || []) add(icon.src, true)
  }
  return { assets: [...assets].sort(), runtime: [...runtime].sort() }
}

function safePath(root, path) {
  if (!path || isAbsolute(path) || path.includes('\\') || path.split('/').includes('..')) throw new Error(`Unsafe frozen path: ${path}`)
  const resolved = resolve(root, path)
  if (relative(root, resolved).startsWith('..')) throw new Error(`Unsafe frozen path: ${path}`)
  return resolved
}

async function rejectSymlinks(root, path) {
  const segments = relative(resolve(root), path).split('/')
  let cursor = resolve(root)
  for (const segment of ['', ...segments]) {
    cursor = resolve(cursor, segment)
    const info = await lstat(cursor).catch(error => { if (error.code === 'ENOENT') return null; throw error })
    if (info?.isSymbolicLink()) throw new Error(`Unsafe symlink in frozen delivery: ${cursor}`)
  }
}

async function loadCapture(captureDir) {
  const manifest = JSON.parse(await readFile(resolve(captureDir, 'manifest.json'), 'utf8'))
  if (manifest.version !== 1 || !Array.isArray(manifest.files) || !manifest.files.length) throw new Error('Invalid frozen manifest')
  const requests = new Set(manifest.files.map(file => file.requestPath))
  for (const file of manifest.unavailableResources || []) {
    if (!isOptionalUnrelatedMedia(file.requestPath, file.status, file.referencedBy)) throw new Error(`Invalid optional media exception: ${file.requestPath}`)
    requests.add(file.requestPath)
  }
  const outputs = new Set()
  const loaded = []
  for (const file of manifest.files) {
    if (outputs.has(file.outputPath)) throw new Error(`Duplicate frozen output: ${file.outputPath}`)
    outputs.add(file.outputPath)
    const path = safePath(resolve(captureDir, 'files'), file.outputPath)
    await rejectSymlinks(captureDir, path)
    const bytes = await readFile(path)
    if (bytes.length !== file.bytes || sha256(bytes) !== file.sha256) throw new Error(`Frozen capture hash mismatch: ${file.outputPath}`)
    for (const dependency of file.dependencies) if (!requests.has(dependency)) throw new Error(`Missing dependency ${dependency} from ${file.requestPath}`)
    // Reparse bytes; the manifest cannot conceal an unrecorded import.
    const discovered = extractDependencies(bytes.toString('utf8'), new URL(file.requestPath, manifest.origin), { html: file.kind === 'protected-html' })
    for (const dependency of discovered.assets) if (!requests.has(dependency)) throw new Error(`Missing dependency ${dependency} from captured bytes ${file.requestPath}`)
    loaded.push({ ...file, buffer: bytes })
  }
  return { manifest, loaded }
}

export async function verifyProtectedRoutes(outputDir, { captureDir = defaultCaptureDir } = {}) {
  const { loaded } = await loadCapture(captureDir)
  for (const file of loaded) {
    const target = safePath(resolve(outputDir), file.outputPath)
    await rejectSymlinks(outputDir, target)
    if (sha256(await readFile(target)) !== file.sha256) throw new Error(`Protected output hash mismatch: ${file.outputPath}`)
  }
  return { files: loaded.length, bytes: loaded.reduce((sum, file) => sum + file.bytes, 0) }
}

export async function restoreProtectedRoutes(outputDir, { captureDir = defaultCaptureDir } = {}) {
  const { loaded } = await loadCapture(captureDir)
  const root = resolve(outputDir)
  // Complete preflight before writing even the first file.
  for (const file of loaded) {
    const target = safePath(root, file.outputPath)
    await rejectSymlinks(root, target)
    const existing = await readFile(target).catch(error => { if (error.code === 'ENOENT') return null; throw error })
    if (existing && sha256(existing) !== file.sha256) throw new Error(`Frozen delivery collision: ${file.outputPath}`)
  }
  for (const file of loaded) {
    const target = safePath(root, file.outputPath)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, file.buffer)
  }
  return verifyProtectedRoutes(root, { captureDir })
}

export async function verifyArchiveAssets(outputDir, { captureDir = defaultCaptureDir } = {}) {
  // Validate the complete capture, including excluded HTML and its dependencies.
  const { loaded } = await loadCapture(captureDir)
  const assets = loaded.filter(file => file.kind !== 'protected-html')
  for (const file of assets) {
    const target = safePath(resolve(outputDir), file.outputPath)
    await rejectSymlinks(outputDir, target)
    if (sha256(await readFile(target)) !== file.sha256) throw new Error(`Archived asset hash mismatch: ${file.outputPath}`)
  }
  return { files: assets.length, bytes: assets.reduce((sum, file) => sum + file.bytes, 0) }
}

export async function restoreArchiveAssets(outputDir, { captureDir = defaultCaptureDir } = {}) {
  const { loaded } = await loadCapture(captureDir)
  const assets = loaded.filter(file => file.kind !== 'protected-html')
  const root = resolve(outputDir)
  // Preflight every selected asset before writing; current documents are never
  // collision candidates and never overwritten by their historical captures.
  for (const file of assets) {
    const target = safePath(root, file.outputPath)
    await rejectSymlinks(root, target)
    const existing = await readFile(target).catch(error => { if (error.code === 'ENOENT') return null; throw error })
    if (existing && sha256(existing) !== file.sha256) throw new Error(`Archived asset collision: ${file.outputPath}`)
  }
  for (const file of assets) {
    const target = safePath(root, file.outputPath)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, file.buffer)
  }
  return verifyArchiveAssets(root, { captureDir })
}
