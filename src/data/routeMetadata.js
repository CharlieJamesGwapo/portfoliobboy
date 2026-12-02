import { featuredProjects, profile } from './portfolioData.js'
import { blogPosts } from './blogPosts.js'
import { serviceMetadata as services } from './serviceMetadata.js'
import { searchIdentity } from './searchIdentity.js'
import { serviceDiscoveryGroups } from './serviceDiscovery.js'

export const siteOrigin = 'https://bboy.agency'
// Kept for existing head-update consumers; every current route shares the graph.
export const protectedMetadataPaths = new Set()
export const entityIds = { person: `${siteOrigin}/#charlie`, brand: `${siteOrigin}/#bboy-agency`, website: `${siteOrigin}/#website` }

export const caseStudySlug = projectId => ({ 'one-ride-balingasag': 'oneride', 'bboy-assistant': 'bboy' }[projectId] || projectId)
const caseEntries = featuredProjects.map(project => ({
  pathname: `/projects/${caseStudySlug(project.id)}`,
  title: `${project.title} — Engineering case study | Charlie Abejo`,
  description: project.overview,
  projectTitle: project.title,
}))
export const routeMetadata = [
  { pathname: '/', title: 'BBOY Agency — Software Development & AI Automation', description: 'Software development and AI automation by Charlie James Abejo in Cebu, Philippines. Explore documented CRM, voice-agent, web and mobile application projects.' },
  { pathname: searchIdentity.profilePath, title: 'Charlie James Abejo — Developer & BBOY Agency', description: 'Meet Charlie James Abejo, the full-stack developer behind BBOY Agency in Cebu City, Philippines. Review his work, official profiles and development services.', personalProfile: true, visibleBreadcrumbs: [{ name: 'Home', pathname: '/' }, { name: searchIdentity.name, pathname: searchIdentity.profilePath }] },
  { pathname: '/services', title: 'Services | BBOY Agency', description: 'Explore nine software development services across AI, automation, voice agents, full-stack, web, mobile, SaaS MVPs and CRM workflows, with documented project evidence.', serviceCollection: true, visibleBreadcrumbs: [{ name: 'Home', pathname: '/' }, { name: 'Services', pathname: '/services' }] },
  ...services.map(service => ({
    pathname: `/services/${service.slug}`,
    title: `${service.title} | BBOY Agency`,
    description: service.description,
    serviceSlug: service.slug,
    serviceTitle: service.title,
    visibleBreadcrumbs: [
      { name: 'Home', pathname: '/' },
      { name: 'Services', pathname: '/services' },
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
].map(metadata => ({
  ...metadata, canonical: siteOrigin + metadata.pathname, visibleBreadcrumbs: metadata.visibleBreadcrumbs || [],
}))
export function getRouteMetadata(pathname) {
  return routeMetadata.find(route => route.pathname === pathname) || {
    pathname, title: 'Page not found | Charlie Abejo', description: 'Explore the portfolio and its engineering case studies.', noindex: true,
  }
}
export function routeStructuredData(metadata) {
  if (metadata.noindex) return null
  const url = metadata.canonical || siteOrigin + metadata.pathname
  const pageId = `${url}#webpage`
  const personRef = { '@id': entityIds.person }
  const nodes = [
    {
      '@type': 'Person', '@id': entityIds.person,
      name: searchIdentity.name, alternateName: searchIdentity.alternateNames, url: siteOrigin + searchIdentity.profilePath, jobTitle: profile.role,
      image: `${siteOrigin}/profile-2026.webp`,
      mainEntityOfPage: { '@id': `${siteOrigin}${searchIdentity.profilePath}#webpage` },
      description: 'Full-stack developer based in Cebu City, Philippines.',
      sameAs: [profile.github, profile.linkedin], brand: { '@id': entityIds.brand },
    },
    {
      '@type': 'Brand', '@id': entityIds.brand, name: 'BBOY Agency', url: `${siteOrigin}/`,
      description: searchIdentity.brandDescription,
      logo: { '@type': 'ImageObject', '@id': `${siteOrigin}/#brand-logo`, url: `${siteOrigin}/brand/bboy-agency-512.png`, contentUrl: `${siteOrigin}/brand/bboy-agency-512.png`, width: 512, height: 512, caption: 'BBOY Agency' },
    },
    {
      '@type': 'WebSite', '@id': entityIds.website, name: searchIdentity.brand, alternateName: searchIdentity.siteAlternatives,
      url: `${siteOrigin}/`, publisher: personRef, about: { '@id': entityIds.brand }, inLanguage: 'en',
    },
  ]
  const page = {
    '@type': metadata.personalProfile ? 'ProfilePage' : metadata.serviceCollection ? ['WebPage', 'CollectionPage'] : 'WebPage', '@id': pageId, url, name: metadata.title,
    description: metadata.description, isPartOf: { '@id': entityIds.website }, inLanguage: 'en',
  }
  nodes.push(page)
  if (metadata.pathname === '/') {
    page.mainEntity = { '@id': entityIds.brand }
    page.about = [{ '@id': entityIds.brand }, personRef]
  }
  if (metadata.personalProfile) page.mainEntity = personRef
  if (metadata.personalProfile) page.dateCreated = searchIdentity.profileCreated
  if (metadata.serviceCollection) {
    const listId = `${url}#services`
    page.mainEntity = { '@id': listId }
    nodes.push({
      '@type': 'ItemList', '@id': listId, name: 'Software development services', numberOfItems: services.length,
      itemListElement: serviceDiscoveryGroups.flatMap(group => group.services).map((service, index) => ({
        '@type': 'ListItem', position: index + 1, name: service.title, url: `${siteOrigin}/services/${service.slug}`,
      })),
    })
  } else if (metadata.serviceSlug) {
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
