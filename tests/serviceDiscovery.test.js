import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const serviceSlugs = [
  'ai-development', 'ai-automation', 'ai-voice-agents',
  'full-stack-development', 'web-application-development',
  'mobile-app-development', 'saas-mvp-development',
  'custom-crm-development', 'business-process-automation',
]

test('services overview exposes all nine destinations and relevant evidence in its initial HTML', async () => {
  const loaded = new Set()
  const server = await createServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
    plugins: [{ name: 'service-discovery-boundary', transform(_code, id) { loaded.add(id.split('?')[0]) } }],
  })
  try {
    const { default: ServicesPage } = await server.ssrLoadModule('/src/components/ServicesPage.jsx')
    const html = renderToStaticMarkup(createElement(ServicesPage))
    assert.equal((html.match(/<h1\b/g) || []).length, 1)
    assert.match(html, /aria-label="Breadcrumb"/)
    assert.match(html, /aria-current="page">Services/)
    for (const slug of serviceSlugs) {
      assert.ok(html.includes(`href="/services/${slug}"`), `${slug} must be available without JavaScript`)
    }
    assert.equal((html.match(/class="services-discovery-card"/g) || []).length, 9)
    for (const path of ['/projects/alex-hasti', '/projects/omji-billing', '/projects/idealink', '/projects/oneride', '/projects/zalio-crm', '/projects/fitness-crm']) {
      assert.ok(html.includes(`href="${path}"`), `${path} provides relevant public case-study context`)
    }
    assert.match(html, /Biyaheng Bali/)
    assert.doesNotMatch(html.replace(/<[^>]*>/g, ''), /one\s*ride/i, 'visible proof uses the current app name while its stable URL is preserved')
    assert.doesNotMatch(html, /<form\b|mailto:|tel:|\?message=|\?subject=/i)
    assert.equal([...loaded].some(id => /\/src\/data\/services\.js$/.test(id)), false, 'full service briefs stay outside the overview module graph')
  } finally {
    await server.close()
  }
})

test('buyer need navigation is native and hiring or enquiry paths remain explicit', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
  try {
    const { default: ServicesPage } = await server.ssrLoadModule('/src/components/ServicesPage.jsx')
    const html = renderToStaticMarkup(createElement(ServicesPage))
    assert.match(html, /aria-label="Browse services by need"/)
    for (const id of ['ai-and-automation', 'products-and-platforms', 'mobile-apps']) {
      assert.ok(html.includes(`href="#${id}"`))
      assert.ok(html.includes(`id="${id}"`))
      assert.ok(html.includes(`aria-labelledby="${id}-title"`))
    }
    for (const path of ['/projects#project-shortlist', '/#contact', '/#book-a-call']) {
      assert.ok(html.includes(`href="${path}"`), path)
    }
    assert.match(html, /Charlie James Abejo/)
    assert.match(html, /Cebu City, Philippines/)
    assert.doesNotMatch(html, /<button\b|role="tab"|aria-pressed|\shidden=/, 'native jump navigation does not hide or filter service content')
  } finally {
    await server.close()
  }
})
