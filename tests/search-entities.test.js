import test from 'node:test'
import assert from 'node:assert/strict'
import { serviceDiscoveryGroups } from '../src/data/serviceDiscovery.js'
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
    assert.deepEqual(metadata.visibleBreadcrumbs.map(crumb => crumb.pathname), ['/', '/services', pathname])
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
    assert.deepEqual(breadcrumbs.itemListElement.map(item => [item.position, item.item]), [[1, `${origin}/`], [2, `${origin}/services`], [3, `${origin}${pathname}`]])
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

test('the stable Bali project and article URLs use current names and the shared author graph', () => {
  for (const [pathname, type, field] of [
    ['/projects/oneride', 'CreativeWork', 'name'],
    ['/blog/building-oneride-balingasag', 'BlogPosting', 'headline'],
  ]) {
    const metadata = getRouteMetadata(pathname)
    assert.equal(metadata.canonical, `${origin}${pathname}`)
    const graph = routeStructuredData(metadata)
    assert.ok(graph['@graph'], pathname)
    assert.equal(graph['@type'], undefined)
    const work = graph['@graph'].find(node => node['@type'] === type)
    assert.match(work[field], /Biyaheng Bali/)
    assert.doesNotMatch(work[field], /OneRide|One Ride/)
    assert.deepEqual(work.author, { '@id': personId })
    const page = graph['@graph'].find(node => node['@type'] === 'WebPage')
    assert.equal(page.url, `${origin}${pathname}`)
    assert.deepEqual(page.mainEntity, { '@id': work['@id'] })
  }
})

test('services overview exposes nine canonical destinations and its visible breadcrumb trail', () => {
  const metadata = getRouteMetadata('/services')
  assert.equal(metadata.noindex, undefined)
  assert.equal(metadata.canonical, `${origin}/services`)
  assert.equal(metadata.title, 'Services | BBOY Agency')
  assert.deepEqual(metadata.visibleBreadcrumbs, [{ name: 'Home', pathname: '/' }, { name: 'Services', pathname: '/services' }])
  const nodes = nodesFor('/services')
  const page = nodes.find(node => Array.isArray(node['@type']) && node['@type'].includes('WebPage') && node['@type'].includes('CollectionPage'))
  assert.ok(page)
  const list = nodes.find(node => node['@type'] === 'ItemList')
  assert.deepEqual(page.mainEntity, { '@id': list['@id'] })
  assert.equal(list.numberOfItems, 9)
  assert.deepEqual(list.itemListElement.map(item => item.url), serviceDiscoveryGroups.flatMap(group => group.services).map(service => `${origin}/services/${service.slug}`))
  assert.deepEqual(list.itemListElement.map(item => item.position), [1, 2, 3, 4, 5, 6, 7, 8, 9])
  assert.deepEqual(nodes.find(node => node['@type'] === 'BreadcrumbList').itemListElement.map(item => item.item), [`${origin}/`, `${origin}/services`])
})
