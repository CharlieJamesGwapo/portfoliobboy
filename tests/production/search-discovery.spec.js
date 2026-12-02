import { test, expect } from '@playwright/test'
import { services } from '../../src/data/services.js'
import { routeMetadata } from '../../src/data/routeMetadata.js'

const protectedPaths = new Set(['/projects/oneride', '/blog/building-oneride-balingasag'])

test('every published nonprotected route has useful HTML, canonical metadata and valid graph without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  for (const route of routeMetadata) {
    if (protectedPaths.has(route.pathname)) continue
    const response = await page.goto(baseURL + route.pathname)
    expect(response.status(), route.pathname).toBe(200)
    await expect(page.locator('main h1'), route.pathname).toHaveCount(1)
    expect((await page.locator('main').innerText()).trim().length, route.pathname).toBeGreaterThan(100)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://bboy.agency' + route.pathname)
    await expect(page.locator('meta[name="title"]')).toHaveAttribute('content', route.title)
    await expect(page).toHaveTitle(route.title)
    const graph = JSON.parse(await page.locator('#project-structured-data').textContent())
    expect(graph['@graph'].find(node => node['@id'] === 'https://bboy.agency/#charlie'), route.pathname).toBeTruthy()
    await expect(page.locator('main')).not.toContainText('Loading the portfolio…')
  }
  await context.close()
})

test('nine detailed service pages work at mobile width with keyboard and clean hydration', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ colorScheme: 'dark' })
  for (const service of services) {
    await page.goto('/services/' + service.slug)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(service.title)
    const contrasts = await page.locator('.service-page-actions .text-link').evaluateAll(links => {
      const luminance = color => {
        const channels = color.match(/[\d.]+/g).slice(0, 3).map(Number).map(channel => { const x = channel / 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4 })
        return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722
      }
      return links.map(link => {
        const text = luminance(getComputedStyle(link).color), background = luminance(getComputedStyle(link.closest('.service-page')).backgroundColor)
        return (Math.max(text, background) + .05) / (Math.min(text, background) + .05)
      })
    })
    for (const ratio of contrasts) expect(ratio, service.slug + ' action link contrast').toBeGreaterThanOrEqual(4.5)
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
    const faq = page.locator('details').first()
    await faq.locator('summary').focus()
    await page.keyboard.press('Enter')
    await expect(faq).toHaveAttribute('open', '')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), service.slug).toBe(true)
    const enquiry = page.locator('main a[href="/#contact"]').first()
    await expect(enquiry).toBeVisible()
  }
  expect(errors.filter(error => !/github-activity|Failed to load resource.*503/.test(error))).toEqual([])
})

test('service navigation keeps metadata correct and protected routes cross a document boundary', async ({ page }) => {
  await page.goto('/')
  const href = '/services/ai-development'
  await page.locator(`a[href="${href}"]`).first().click()
  await expect(page).toHaveURL(new RegExp(href + '$'))
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://bboy.agency' + href)
  await page.goto('/projects')
  await page.evaluate(() => { window.__releaseMarker = true })
  await page.locator('a[href="/projects/oneride"]').first().click()
  await expect(page).toHaveURL(/\/projects\/oneride$/)
  expect(await page.evaluate(() => window.__releaseMarker)).toBeUndefined()
  // A remote full-document navigation can commit before its parser reaches
  // the module tag. Assert the DOM condition with retry, not a stale array.
  await expect(page.locator('script[type="module"][src="/assets/index-DI_SMPGr.js"]')).toHaveCount(1)
  await expect(page.locator('main h1')).toBeVisible()
})

test('sitemap and robots advertise all 49 canonical routes', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  const xml = await sitemap.text()
  expect((xml.match(/<loc>/g) || []).length).toBe(routeMetadata.length)
  for (const route of routeMetadata) expect(xml).toContain(`<loc>https://bboy.agency${route.pathname}</loc>`)
  const robots = await request.get('/robots.txt')
  expect(robots.status()).toBe(200)
  expect(await robots.text()).toContain('Sitemap: https://bboy.agency/sitemap.xml')
})


test('without JavaScript contact uses a safe email fallback and cannot expose enquiry text in a GET URL', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto(baseURL + '/#contact')
  await expect(page.locator('.contact-form')).toHaveAttribute('method', 'post')
  await expect(page.locator('.contact-form button[type="submit"]')).toBeDisabled()
  expect(await page.locator('#contact noscript').textContent()).toContain('email')
  await expect(page.locator('.contact-email')).toHaveAttribute('href', /^mailto:/)
  await context.close()
})

test('the case-study LCP image is optimized and rich service copy stays on demand', async ({ page }) => {
  const assetBodies = []
  page.on('response', response => {
    if (/\/assets\/[^/]+\.js$/.test(new URL(response.url()).pathname)) assetBodies.push(response.text())
  })
  await page.goto('/')
  await expect(page.locator('main h1')).toBeVisible()
  expect((await Promise.all(assetBodies)).join('\n')).not.toContain('A bounded AI feature inside your product')
  await page.goto('/services/ai-development')
  await expect(page.locator('main h1')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'A bounded AI feature inside your product', exact: true })).toBeVisible()
  await page.goto('/projects/zalio-crm')
  const primaryImage = page.locator('.case-study-image-figure img')
  await expect(primaryImage).toHaveAttribute('src', '/projects/zalio.webp')
  await expect(primaryImage).toHaveAttribute('loading', 'eager')
  await expect(primaryImage).toHaveAttribute('fetchpriority', 'high')
  await expect(primaryImage).toHaveAttribute('width', '1440')
  await expect(primaryImage).toHaveAttribute('height', '900')
})
