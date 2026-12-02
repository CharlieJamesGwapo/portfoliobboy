import { featuredProjects, profile } from './portfolioData.js'
import { blogPosts } from './blogPosts.js'
import { serviceMetadata as services } from './serviceMetadata.js'

export const siteOrigin = 'https://bboy.agency'
export const protectedMetadataPaths = new Set(['/projects/oneride', '/blog/building-oneride-balingasag'])
export const entityIds = { person: `${siteOrigin}/#charlie`, brand: `${siteOrigin}/#bboy-agency`, website: `${siteOrigin}/#website` }

export const caseStudySlug = projectId => ({ 'one-ride-balingasag': 'oneride', 'bboy-assistant': 'bboy' }[projectId] || projectId)
const caseEntries = featuredProjects.map(project => ({
  pathname: `/projects/${caseStudySlug(project.id)}`,
  title: `${project.title} — Engineering case study | Charlie Abejo`,
  description: project.overview,
  projectTitle: project.title,
}))
export const routeMetadata = [
  { pathname: '/', title: 'Charlie James Abejo | Lead Full-Stack Developer — AI, Web & Mobile', description: 'Lead full-stack developer in Cebu City building AI voice agents, CRM platforms, reliable APIs, and web, mobile, and desktop products.' },
  ...services.map(service => ({
    pathname: `/services/${service.slug}`,
    title: `${service.title} | BBOY Agency`,
    description: service.description,
    serviceSlug: service.slug,
    serviceTitle: service.title,
    visibleBreadcrumbs: [
      { name: 'Home', pathname: '/' },
      { name: 'Services', pathname: '/#services' },
      { name: service.title, pathname: `/services/${service.slug}` },
    ],
  })),
  { pathname: '/projects', title: 'Projects & engineering case studies | Charlie Abejo', description: 'Explore Charlie Abejo’s client platforms, independent products, and engineering case studies across AI, mobile, desktop, web, and backend systems.' },
  { pathname: '/lab', title: 'Charlie’s Arcade — Interactive engineering lab', description: 'Nine playable canvas, keyboard, touch, and WebGL experiments, loaded separately from Charlie Abejo’s professional portfolio.' },
  { pathname: '/projects/alex-hasti', title: 'Alex / Hasti — AI voice engineering | Charlie Abejo', description: 'Voice runtime, callback experience, LiveKit Agents, Twilio SIP, consent-aware intake, and durable CRM handoff.', projectTitle: 'Alex / Hasti' },
  { pathname: '/projects/zalio-crm', title: 'Zalio CRM — Engineering case study | Charlie Abejo', description: 'Lead inbox, forms, omnichannel conversations, retention workflows, calling, and calendar booking in the Zalio CRM module.', projectTitle: 'Zalio CRM' },
  ...caseEntries,
  { pathname: '/blog', title: 'Engineering notes | Charlie Abejo', description: 'Write-ups on the AI voice agents, CRMs and apps Charlie Abejo builds: architecture, trade-offs and lessons from shipping them.' },
  ...blogPosts.map(post => ({ pathname: `/blog/${post.slug}`, title: `${post.title} | Charlie Abejo`, description: post.description, articleTitle: post.title, published: post.published })),
].map(metadata => protectedMetadataPaths.has(metadata.pathname) ? metadata : ({
  ...metadata, canonical: siteOrigin + metadata.pathname, visibleBreadcrumbs: metadata.visibleBreadcrumbs || [],
}))
export function getRouteMetadata(pathname) {
  return routeMetadata.find(route => route.pathname === pathname) || {
    pathname, title: 'Page not found | Charlie Abejo', description: 'Explore the portfolio and its engineering case studies.', noindex: true,
  }
}
// OneRide remains on its original schema path; its frozen HTML and runtime are
// retained independently by the release build.
function legacyStructuredData(metadata) {
  if (metadata.articleTitle) return { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: metadata.articleTitle, description: metadata.description, datePublished: metadata.published, url: siteOrigin + metadata.pathname, author: { '@type': 'Person', name: profile.name, url: siteOrigin } }
  return { '@context': 'https://schema.org', '@type': 'CreativeWork', name: metadata.projectTitle, description: metadata.description, url: siteOrigin + metadata.pathname, author: { '@type': 'Person', name: profile.name, url: siteOrigin } }
}

export function routeStructuredData(metadata) {
  if (protectedMetadataPaths.has(metadata.pathname)) return legacyStructuredData(metadata)
  if (metadata.noindex) return null
  const url = metadata.canonical || siteOrigin + metadata.pathname
  const pageId = `${url}#webpage`
  const personRef = { '@id': entityIds.person }
  const nodes = [
    {
      '@type': 'Person', '@id': entityIds.person,
      name: profile.name, url: `${siteOrigin}/`, jobTitle: profile.role,
      description: 'Full-stack developer based in Cebu City, Philippines.',
      sameAs: [profile.github, profile.linkedin], brand: { '@id': entityIds.brand },
    },
    {
      '@type': 'Brand', '@id': entityIds.brand, name: 'BBOY Agency', url: `${siteOrigin}/`,
      description: 'The software development brand of Charlie James Abejo.',
    },
    {
      '@type': 'WebSite', '@id': entityIds.website, name: 'BBOY Agency — Charlie James Abejo',
      url: `${siteOrigin}/`, publisher: personRef, inLanguage: 'en',
    },
  ]
  const page = {
    '@type': 'WebPage', '@id': pageId, url, name: metadata.title,
    description: metadata.description, isPartOf: { '@id': entityIds.website }, inLanguage: 'en',
  }
  nodes.push(page)
  if (metadata.pathname === '/') page.mainEntity = personRef
  if (metadata.serviceSlug) {
    const serviceId = `${url}#service`
    page.mainEntity = { '@id': serviceId }
    nodes.push({
      '@type': 'Service', '@id': serviceId, name: metadata.serviceTitle,
      serviceType: metadata.serviceTitle, description: metadata.description, url,
      provider: personRef, brand: { '@id': entityIds.brand }, mainEntityOfPage: { '@id': pageId },
    })
  } else if (metadata.articleTitle || metadata.projectTitle) {
    const workId = `${url}#${metadata.articleTitle ? 'article' : 'work'}`
    page.mainEntity = { '@id': workId }
    nodes.push({
      '@type': metadata.articleTitle ? 'BlogPosting' : 'CreativeWork', '@id': workId,
      ...(metadata.articleTitle ? { headline: metadata.articleTitle, datePublished: metadata.published } : { name: metadata.projectTitle }),
      description: metadata.description, url, author: personRef, mainEntityOfPage: { '@id': pageId },
    })
  }
  // Only pages that render this same trail receive breadcrumb markup.
  if (metadata.visibleBreadcrumbs?.length) {
    const breadcrumbId = `${url}#breadcrumbs`
    page.breadcrumb = { '@id': breadcrumbId }
    nodes.push({
      '@type': 'BreadcrumbList', '@id': breadcrumbId,
      itemListElement: metadata.visibleBreadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1, name: crumb.name, item: siteOrigin + crumb.pathname,
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': nodes }
}
