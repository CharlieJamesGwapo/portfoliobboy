import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { services, findService } from '../src/data/services.js'
import { caseStudies } from '../src/data/caseStudies.js'

const slugs = ['ai-development', 'ai-automation', 'ai-voice-agents', 'full-stack-development', 'web-application-development', 'mobile-app-development', 'saas-mvp-development', 'custom-crm-development', 'business-process-automation']

test('nine distinct service briefs have practical scope, process, limitations and relevant public evidence', () => {
  assert.deepEqual(services.map(service => service.slug), slugs)
  for (const service of services) {
    assert.equal(findService(service.slug), service)
    for (const field of ['title', 'description', 'answer', 'problem', 'scopeTitle', 'processTitle']) assert.ok(service[field]?.trim(), `${service.slug}: ${field}`)
    assert.ok(service.useCases.length >= 3)
    assert.ok(service.scope.length >= 3)
    assert.ok(service.process.length >= 3)
    assert.ok(service.boundaries.length >= 2)
    assert.ok(service.faqs.length >= 3)
    assert.ok(service.evidence.length >= 2)
    for (const evidence of service.evidence) {
      assert.ok(caseStudies.some(study => `/projects/${study.slug}` === evidence.href), evidence.href)
      assert.ok(evidence.status && evidence.detail, 'evidence must explain contribution and public status')
    }
    for (const related of service.related) {
      assert.ok(slugs.includes(related.slug) && related.slug !== service.slug)
      assert.ok(related.reason, 'related links explain their additional scope')
    }
    assert.doesNotMatch(JSON.stringify(service), /one\s*ride/i)
  }
  for (const field of ['title', 'description', 'answer', 'problem']) assert.equal(new Set(services.map(service => service[field])).size, 9, `${field} is unique`)
  assert.equal(findService('does-not-exist'), undefined)
})

test('each page renders readable server content, accessible FAQs, breadcrumbs and safe existing actions', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
  try {
    const { default: ServicePage } = await server.ssrLoadModule('/src/components/ServicePage.jsx')
    for (const service of services) {
      const html = renderToStaticMarkup(createElement(ServicePage, { slug: service.slug }))
      assert.equal((html.match(/<h1\b/g) || []).length, 1)
      assert.match(html, /aria-label="Breadcrumb"/)
      assert.match(html, /aria-current="page"/)
      assert.match(html, /BBOY Agency/)
      assert.match(html, /Charlie James Abejo/)
      assert.match(html, /Cebu City, Philippines/)
      for (const href of ['/#contact', '/#book-a-call', '/#voice-demo']) assert.ok(html.includes(`href="${href}"`), href)
      assert.equal((html.match(/<details\b/g) || []).length, service.faqs.length + 1)
      assert.equal((html.match(/<summary\b/g) || []).length, service.faqs.length + 1)
      for (const evidence of service.evidence) assert.ok(html.includes(`href="${evidence.href}"`))
      assert.doesNotMatch(html, /one\s*ride|<form\b|mailto:|tel:|\?message=|\?subject=/i)
    }
    const missing = renderToStaticMarkup(createElement(ServicePage, { slug: 'unavailable' }))
    assert.match(missing, /Service page unavailable/)
    assert.doesNotMatch(missing, /undefined/)
  } finally {
    await server.close()
  }
})

test('voice, mobile, CRM and automation pages preserve important evidence distinctions', () => {
  const voice = JSON.stringify(findService('ai-voice-agents'))
  assert.match(voice, /LiveKit/)
  assert.match(voice, /Twilio SIP/)
  assert.match(voice, /ElevenLabs/)
  assert.match(voice, /illustrative recordings/i)
  const mobile = JSON.stringify(findService('mobile-app-development'))
  assert.match(mobile, /older/i)
  assert.match(mobile, /Expo/)
  assert.match(mobile, /store approval/i)
  assert.match(JSON.stringify(findService('custom-crm-development')), /public product website/i)
  assert.match(JSON.stringify(findService('ai-automation')), /Make and Zapier.*offered toolkit/i)
})
