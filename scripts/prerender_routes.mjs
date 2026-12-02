import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { routeMetadata, routeStructuredData, siteOrigin } from '../src/data/routeMetadata.js'
import { restoreProtectedRoutes } from './frozen_oneride.mjs'

export const protectedPaths = new Set(['/projects/oneride', '/blog/building-oneride-balingasag'])
const output = resolve(process.env.PORTFOLIO_BUILD_DIR || 'dist')
const server = resolve(process.env.PORTFOLIO_SSR_DIR || 'dist-ssr', 'entry-server.js')
const { renderRoute } = await import(pathToFileURL(server).href)
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const manifest = JSON.parse(await readFile(resolve(output, '.vite/manifest.json'), 'utf8'))
function routeAssets(pathname) {
  const module = pathname.startsWith('/services/') ? 'ServicePage'
    : pathname.startsWith('/projects/') ? 'CaseStudyPage'
      : pathname === '/projects' ? 'ProjectsPage'
        : pathname.startsWith('/blog/') ? 'BlogPostPage'
          : pathname === '/blog' ? 'BlogPage'
            : pathname === '/lab' ? 'LabPage' : null
  if (!module) return ''
  const entry = manifest[`src/components/${module}.jsx`]
  if (!entry) throw new Error(`Missing route asset manifest: ${module}`)
  const css = new Set(), visited = new Set()
  function collect(item) {
    if (!item || visited.has(item.file)) return
    visited.add(item.file)
    for (const path of item.css || []) css.add(path)
    for (const key of item.imports || []) collect(manifest[key])
  }
  collect(entry)
  return [...css].filter(path => !template.includes(`href="/${path}"`)).map(path => `<link rel="stylesheet" href="/${path}" />`).join('') + `<link rel="modulepreload" href="/${entry.file}" />`
}
const template = await readFile(resolve(output, 'index.html'), 'utf8')
for (const metadata of routeMetadata) {
  if (protectedPaths.has(metadata.pathname)) continue
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(metadata.title)}</title>`)
  for (const [attribute, name, content] of [
    ['name', 'title', metadata.title], ['name', 'description', metadata.description],
    ['property', 'og:title', metadata.title], ['property', 'og:description', metadata.description], ['property', 'og:url', siteOrigin + metadata.pathname],
    ['property', 'twitter:title', metadata.title], ['property', 'twitter:description', metadata.description], ['property', 'twitter:url', siteOrigin + metadata.pathname],
  ]) html = html.replace(new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*("\\s*/?>)`), (_, before, after) => before + escape(content) + after)
  html = html.replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, (_, before, after) => before + siteOrigin + metadata.pathname + after)
  html = html.replace(/\s*<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '')
  const structured = routeStructuredData(metadata)
  if (structured) html = html.replace('</head>', `<script type="application/ld+json" id="project-structured-data">${JSON.stringify(structured).replaceAll('<', '\\u003c')}</script></head>`)
  html = html.replace('</head>', () => routeAssets(metadata.pathname) + '</head>')
  const content = await renderRoute(metadata.pathname)
  if (!content.includes('<h1') || content.includes('Loading the portfolio…')) throw new Error(`Incomplete rendered route: ${metadata.pathname}`)
  html = html.replace('<div id="root"></div>', () => `<div id="root" data-prerendered="true">${content}</div>`)
  const directory = resolve(output, metadata.pathname.slice(1))
  await mkdir(directory, { recursive: true })
  await writeFile(resolve(directory, 'index.html'), html)
}
// Protected documents never pass through the new renderer or new client entry.
await restoreProtectedRoutes(output)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routeMetadata.map(route => `  <url><loc>${siteOrigin}${route.pathname}</loc></url>`).join('\n')}\n</urlset>\n`
await writeFile(resolve(output, 'sitemap.xml'), sitemap)
console.log(`Rendered ${routeMetadata.length - protectedPaths.size} routes; restored ${protectedPaths.size} frozen OneRide documents.`)
