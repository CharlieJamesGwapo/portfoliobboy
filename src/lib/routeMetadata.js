import { getRouteMetadata, routeStructuredData, siteOrigin, protectedMetadataPaths } from '../data/routeMetadata.js'

export function updateRouteMetadata(pathname) {
  const metadata = getRouteMetadata(pathname)
  const canonical = metadata.canonical || siteOrigin + pathname
  document.title = metadata.title
  for (const [selector, value] of [
    ...(!protectedMetadataPaths.has(pathname) ? [['meta[name="title"]', metadata.title]] : []),
    ['meta[name="description"]', metadata.description],
    ['meta[property="og:title"]', metadata.title],
    ['meta[property="og:description"]', metadata.description],
    ['meta[property="og:url"]', canonical],
    ['meta[property="twitter:title"]', metadata.title],
    ['meta[property="twitter:description"]', metadata.description],
    ['meta[property="twitter:url"]', canonical],
    ['meta[name="robots"]', metadata.noindex ? 'noindex, follow' : 'index, follow'],
  ]) document.querySelector(selector)?.setAttribute('content', value)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
  let script = document.getElementById('project-structured-data')
  const structured = routeStructuredData(metadata)
  if (!protectedMetadataPaths.has(pathname)) {
    for (const inherited of document.querySelectorAll('script[type="application/ld+json"]')) {
      if (inherited !== script) inherited.remove()
    }
  }
  if (!structured) { script?.remove(); return }
  if (!script) {
    script = document.createElement('script')
    script.id = 'project-structured-data'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(structured)
}
