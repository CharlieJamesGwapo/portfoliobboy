import test from 'node:test'
import assert from 'node:assert/strict'
import { getRouteMetadata, routeMetadata, routeStructuredData } from '../src/data/routeMetadata.js'

const origin = 'https://bboy.agency'
const personId = `${origin}/#charlie`
const brandId = `${origin}/#bboy-agency`
const websiteId = `${origin}/#website`
const serviceSlugs = ['ai-development', 'ai-automation', 'ai-voice-agents', 'full-stack-development', 'web-application-development', 'mobile-app-development', 'saas-mvp-development', 'custom-crm-development', 'business-process-automation']
const nodesFor = pathname => routeStructuredData(getRouteMetadata(pathname))?.['@graph'] || []

// Removing a destination or falling back to the homepage must not produce an indexable service.
test('all approved services have unique indexable canonical metadata and visible breadcrumbs', () => {
  assert.equal(new Set(routeMetadata.map(route => route.pathname)).size, routeMetadata.length)
  const titles = new Set()
  const descriptions = new Set()
  for (const slug of serviceSlugs) {
    const pathname = `/services/${slug}`
    const metadata = getRouteMetadata(pathname)
    assert.equal(metadata.noindex, undefined, pathname)
    assert.equal(metadata.serviceSlug, slug)
    assert.equal(metadata.canonical, `${origin}${pathname}`)
    assert.match(metadata.title, /BBOY Agency/)
    titles.add(metadata.title)
    descriptions.add(metadata.description)
    assert.deepEqual(metadata.visibleBreadcrumbs.map(crumb => crumb.pathname), ['/', '/#services', pathname])
  }
  assert.equal(titles.size, 9)
  assert.equal(descriptions.size, 9)
})

// Changing provider/brand/author IDs creates competing identities and must be detected.
test('service graphs connect one factual Person, Brand, WebSite, page and service', () => {
  for (const slug of serviceSlugs) {
    const pathname = `/services/${slug}`
    const nodes = nodesFor(pathname)
    const person = nodes.find(node => node['@type'] === 'Person')
    assert.ok(person, pathname)
    assert.equal(person['@id'], personId)
    assert.equal(person.name, 'Charlie James Z. Abejo')
    assert.deepEqual(person.brand, { '@id': brandId })
    assert.deepEqual(person.sameAs, ['https://github.com/CharlieJamesGwapo', 'https://www.linkedin.com/in/charlie-james-abejo-2b625a3a5/'])
    const brand = nodes.find(node => node['@type'] === 'Brand')
    assert.equal(brand['@id'], brandId)
    assert.equal(brand.name, 'BBOY Agency')
    const website = nodes.find(node => node['@type'] === 'WebSite')
    assert.equal(website['@id'], websiteId)
    const page = nodes.find(node => node['@type'] === 'WebPage')
    assert.equal(page.url, `${origin}${pathname}`)
    assert.deepEqual(page.isPartOf, { '@id': websiteId })
    const service = nodes.find(node => node['@type'] === 'Service')
    assert.deepEqual(service.provider, { '@id': personId })
    assert.deepEqual(service.brand, { '@id': brandId })
    assert.deepEqual(page.mainEntity, { '@id': service['@id'] })
    const breadcrumbs = nodes.find(node => node['@type'] === 'BreadcrumbList')
    assert.deepEqual(page.breadcrumb, { '@id': breadcrumbs['@id'] })
    assert.deepEqual(breadcrumbs.itemListElement.map(item => [item.position, item.item]), [[1, `${origin}/`], [2, `${origin}/#services`], [3, `${origin}${pathname}`]])
    const serialized = JSON.stringify(nodes)
    assert.doesNotMatch(serialized, /Organization|LocalBusiness|ProfessionalService|aggregateRating|legalName|numberOfEmployees|award|priceRange/)
    assert.doesNotMatch(serialized, /oneride|OneRide/)
  }
})

test('nonprotected article and case study share the stable author and canonical page graph', () => {
  for (const [pathname, type] of [['/blog/building-zalio-crm', 'BlogPosting'], ['/projects/zalio-crm', 'CreativeWork']]) {
    const nodes = nodesFor(pathname)
    const work = nodes.find(node => node['@type'] === type)
    assert.ok(work, pathname)
    assert.deepEqual(work.author, { '@id': personId })
    assert.equal(work.url, `${origin}${pathname}`)
    assert.ok(nodes.find(node => node['@type'] === 'WebPage'))
    // These pages have back links, not a visible breadcrumb trail.
    assert.equal(nodes.some(node => node['@type'] === 'BreadcrumbList'), false)
  }
  assert.ok(nodesFor('/').some(node => node['@id'] === personId))
  assert.equal(routeStructuredData(getRouteMetadata('/missing-service')), null)
})

test('protected OneRide structured data retains the exact legacy output', () => {
  assert.deepEqual(routeStructuredData(getRouteMetadata('/projects/oneride')), {
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: 'One Ride Balingasag (OMJI)',
    description: 'A unified ride-hailing, delivery, pickup, and local-store platform built for everyday transport and errands in Balingasag.',
    url: 'https://bboy.agency/projects/oneride',
    author: { '@type': 'Person', name: 'Charlie James Z. Abejo', url: 'https://bboy.agency' },
  })
  assert.deepEqual(routeStructuredData(getRouteMetadata('/blog/building-oneride-balingasag')), {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: 'Building OneRide: rides, deliveries and local stores in one app for Balingasag',
    description: 'How OneRide brings motorcycle rides, parcel delivery, ride sharing and local-store orders into one service: a React Native app, a Go and Gin API, PostgreSQL, and WebSocket rider tracking.',
    datePublished: '2026-11-29', url: 'https://bboy.agency/blog/building-oneride-balingasag',
    author: { '@type': 'Person', name: 'Charlie James Z. Abejo', url: 'https://bboy.agency' },
  })
})
