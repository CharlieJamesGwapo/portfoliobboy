import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { blogPosts, findPost, readingMinutes } from '../src/data/blogPosts.js'
import { getRouteMetadata, routeStructuredData } from '../src/data/routeMetadata.js'

test('every blog post has unique slugs, required fields and a route', () => {
  assert.ok(blogPosts.length >= 1)
  assert.equal(new Set(blogPosts.map((post) => post.slug)).size, blogPosts.length)
  for (const post of blogPosts) {
    assert.match(post.slug, /^[a-z0-9-]+$/)
    assert.match(post.published, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(post.title && post.description && post.blocks.length && post.tags.length)
    assert.ok(readingMinutes(post) >= 1)
    const metadata = getRouteMetadata(`/blog/${post.slug}`)
    assert.ok(!metadata.noindex)
    const structured = routeStructuredData(metadata)
    const article = structured['@graph']?.find(node => node['@type'] === 'BlogPosting') || structured
    assert.equal(article['@type'], 'BlogPosting')
    assert.equal(article.headline, post.title)
  }
  assert.ok(!getRouteMetadata('/blog').noindex)
  assert.equal(findPost('no-such-post'), null)
})

test('Vercel rewrites serve the prerendered blog pages', () => {
  const { rewrites } = JSON.parse(readFileSync('vercel.json', 'utf8'))
  assert.ok(rewrites.some((rule) => rule.source === '/blog' && rule.destination === '/blog/index.html'))
  assert.ok(rewrites.some((rule) => rule.source === '/blog/:slug' && rule.destination === '/blog/:slug/index.html'))
})

test('blog pages render the post list, the article and the real call timeline', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false } })
  try {
    const { default: BlogPage } = await server.ssrLoadModule('/src/components/BlogPage.jsx')
    const { default: BlogPostPage } = await server.ssrLoadModule('/src/components/BlogPostPage.jsx')
    const list = renderToStaticMarkup(createElement(BlogPage))
    for (const post of blogPosts) assert.ok(list.includes(`href="/blog/${post.slug}"`))
    const article = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-alex-ai-voice-agent' }))
    assert.match(article, /<h1>How I built Alex/)
    assert.match(article, /200 OK/)
    assert.match(article, /href="\/projects\/alex-hasti"/)
    const oneride = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-oneride-balingasag' }))
    assert.match(oneride, /<h1>Building Biyaheng Bali/)
    assert.equal((oneride.match(/src="\/projects\/biyaheng-bali\/google-play-0\d-preview\.webp"/g) || []).length, 8)
    assert.match(oneride, /href="\/projects\/oneride"/)
    const zalio = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-zalio-crm' }))
    assert.match(zalio, /<h1>Building the Zalio CRM/)
    assert.match(zalio, /src="\/projects\/zalio\.webp"/)
    assert.match(zalio, /href="\/projects\/zalio-crm"/)
    const superDeal = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'modernising-super-deal-lending-platform' }))
    assert.match(superDeal, /<h1>Modernising a regulated lending platform/)
    assert.match(superDeal, /href="\/projects\/fintech-lending"/)
    const omji = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-omji-internet-billing' }))
    assert.match(omji, /<h1>Building OMJI/)
    assert.match(omji, /src="\/projects\/omji-billing\/showcase\.webp"/)
    assert.match(omji, /href="\/projects\/omji-billing"/)
    const rooche = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'rooche-digital-client-dashboards' }))
    assert.match(rooche, /<h1>Three practices from building client dashboards at Rooche Digital/)
    const filtra = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-filtra-coffee-pos' }))
    assert.match(filtra, /<h1>Building the Filtra Coffee POS/)
    assert.match(filtra, /href="\/projects\/filtra-pos"/)
    const ecycle = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-ecycle-hub' }))
    assert.match(ecycle, /<h1>Building E-Cycle Hub/)
    assert.match(ecycle, /href="https:\/\/ecyclehub\.vercel\.app\/"/)
    const jolly = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-jolly-ride-app' }))
    assert.match(jolly, /<h1>Building Jolly Ride/)
    assert.match(jolly, /href="\/projects\/mobile-booking"/)
    const massage = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-massage-booking-app' }))
    assert.match(massage, /<h1>Building a native Android app for booking massage services/)
    assert.match(massage, /href="\/blog\/building-jolly-ride-app"/)
    const portfolio = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-my-portfolio-website' }))
    assert.match(portfolio, /<h1>From a first portfolio to this one/)
    const moist = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-moist-alumni-tracking-system' }))
    assert.match(moist, /<h1>Building the MOIST Alumni Tracking System/)
    assert.match(moist, /href="\/projects\/moist-alumni"/)
    const librewry = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-librewry-bistro-pos' }))
    assert.match(librewry, /<h1>Building the Librewry Bistro POS/)
    assert.match(librewry, /href="\/blog\/building-filtra-coffee-pos"/)
    const idealink = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-idealink-student-feedback' }))
    assert.match(idealink, /<h1>Building IdeaLink/)
    assert.match(idealink, /src="\/projects\/idealink\/showcase\.webp"/)
    const zeroToHero = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-zero-to-hero-dev' }))
    assert.match(zeroToHero, /<h1>Building ZERO → HERO DEV/)
    assert.match(zeroToHero, /src="\/projects\/zero-to-hero-dev\/showcase\.webp"/)
    const freelancepath = renderToStaticMarkup(createElement(BlogPostPage, { slug: 'building-freelancepath' }))
    assert.match(freelancepath, /<h1>Building FreelancePath/)
    assert.match(freelancepath, /illustrative data, not a production screenshot/)
    assert.match(renderToStaticMarkup(createElement(BlogPostPage, { slug: 'missing' })), /Post not found/)
  } finally {
    await server.close()
  }
})
