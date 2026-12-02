import { test, expect } from '@playwright/test'

// Network-failure checks must reach the intercepted request rather than a worker cache.
test.use({ serviceWorkers: 'block' })

const publicStudioLinks = {
  'Open Biyaheng Bali on Google Play': 'https://play.google.com/store/apps/details?id=com.oneridebalingasag.app&hl=en',
  'Visit the Biyaheng Bali product website': 'https://landing-oneride.vercel.app/',
  'Try the Hasti voice demo': 'https://hasti.com.au/',
  'Open the GymFactories layout designer': 'https://gymfactories.com/designer',
  'Explore the Zalio product tour': 'https://zalio.ai/',
  'Open G2 POS System': 'https://g2possystem.vercel.app/landing',
  'Open E-Cycle Hub': 'https://ecyclehub.vercel.app/',
}

test('shows the live product showcase before the existing about section', async ({ page }) => {
  await page.goto('/#product-studio-preview')
  const hero = page.locator('#home')
  const studio = page.locator('#product-studio-preview')
  const about = page.locator('#about')
  await expect(studio).toBeVisible()
  expect(await studio.boundingBox()).not.toBeNull()
  expect((await studio.boundingBox()).y).toBeGreaterThanOrEqual((await hero.boundingBox()).y)
  expect((await about.boundingBox()).y).toBeGreaterThan((await studio.boundingBox()).y)
  await expect(studio.getByRole('heading', { name: /Independent products.*Built for real life/i })).toBeVisible()
  await expect(studio.locator('.selected-case-study')).toHaveCount(3)
  await page.locator('#full-project-archive > summary').click()

  for (const [label, href] of Object.entries(publicStudioLinks)) {
    await expect(studio.locator(`a[href="${href}"]`).first()).toHaveAttribute('href', href)
  }
})

test('selects official Biyaheng Bali screenshots and exposes a recoverable image fallback', async ({ page }) => {
  await page.goto('/#home')
  const preview = page.locator('[data-testid="oneride-preview"]')
  const image = preview.locator('img[data-testid="oneride-screen"]')
  const selectors = preview.getByRole('button', { name: /Show Biyaheng Bali screenshot/i })

  await expect(selectors).toHaveCount(3)
  await expect(selectors.nth(1)).toHaveAttribute('aria-pressed', 'true')
  const firstSrc = await image.getAttribute('src')
  await selectors.nth(2).click()
  await expect(selectors.nth(2)).toHaveAttribute('aria-pressed', 'true')
  await expect(image).not.toHaveAttribute('src', firstSrc)
  await expect(image).toHaveAttribute('alt', /Biyaheng Bali official Google Play screenshot 5/i)
  await expect(image).toHaveAttribute('width', '540')
  await expect(image).toHaveAttribute('height', '960')
  await expect.poll(() => image.evaluate(node => [node.naturalWidth, node.naturalHeight])).toEqual([540, 960])
})

test('falls back to another official Biyaheng Bali screenshot when a selected image fails', async ({ page }) => {
  await page.route('**/projects/biyaheng-bali/google-play-05-preview.webp', (route) => route.abort())
  await page.goto('/#home')
  const preview = page.locator('[data-testid="oneride-preview"]')
  const image = preview.locator('img[data-testid="oneride-screen"]')
  await preview.getByRole('button', { name: /Show Biyaheng Bali screenshot/i }).nth(2).click()
  await expect(preview.getByRole('status')).toContainText(/another verified official screenshot/i)
  await expect(image).toHaveAttribute('src', /google-play-01-preview\.webp/)
  await expect(preview.getByRole('button', { name: /Show Biyaheng Bali screenshot 1: Home/i })).toHaveAttribute('aria-pressed', 'true')
  await expect(preview.getByRole('button', { name: /Show Biyaheng Bali screenshot 3: Tracking/i })).toHaveAttribute('aria-pressed', 'false')
})

test('shows an honest official-listing state when every Biyaheng Bali screenshot fails', async ({ page }) => {
  await page.route('**/projects/biyaheng-bali/google-play-*-preview.webp', (route) => route.abort())
  await page.goto('/#home')
  const preview = page.locator('[data-testid="oneride-preview"]')
  await expect(preview.getByRole('status')).toContainText(/Official preview unavailable/i)
  await expect(preview.getByRole('link', { name: /Open official app listing/i })).toHaveAttribute('href', /play\.google\.com\/store\/apps\/details\?id=com\.oneridebalingasag\.app/)
  await expect(preview.locator('img[data-testid="oneride-screen"]')).toHaveCount(0)
  expect(await preview.getByRole('button', { name: /Show Biyaheng Bali screenshot/i }).evaluateAll((buttons) => buttons.every((button) => button.getAttribute('aria-pressed') === 'false'))).toBe(true)
})

test('retries a failed Biyaheng Bali screenshot after a deliberate selection', async ({ page }) => {
  let imageAvailable = false
  // The same image also appears in the case-study gallery. Keep it unavailable
  // until the preview has exercised its fallback, regardless of request order.
  await page.route('**/projects/biyaheng-bali/google-play-05-preview.webp', (route) => (
    imageAvailable ? route.continue() : route.abort()
  ))
  await page.goto('/#home')
  const preview = page.locator('[data-testid="oneride-preview"]')
  const tracking = preview.getByRole('button', { name: /Show Biyaheng Bali screenshot 3: Tracking/i })
  await tracking.click()
  await expect(tracking).toHaveAttribute('aria-pressed', 'false')
  imageAvailable = true
  await tracking.click()
  await expect(tracking).toHaveAttribute('aria-pressed', 'true')
  await expect(preview.locator('img[data-testid="oneride-screen"]')).toHaveAttribute('alt', /screenshot 5: Follow your trip live/i)
})

test('recovers the compact Biyaheng Bali screenshot card without inventing fallback imagery', async ({ page }) => {
  await page.route('**/projects/biyaheng-bali/google-play-02-preview.webp', (route) => route.abort())
  await page.goto('/#product-studio-preview')
  const card = page.locator('#case-oneride .case-study-image')
  await card.scrollIntoViewIfNeeded()
  await expect(card.locator('img')).toHaveAttribute('src', /google-play-01-preview\.webp/)
  await expect(card.locator('img')).not.toHaveAttribute('src', /zalio|gymfactories|hasti/i)
})

test('keeps hero decorative orbit and availability status static', async ({ page }) => {
  await page.goto('/#home')
  await expect.poll(() => page.locator('.hero-orbit').first().evaluate((node) => getComputedStyle(node).animationName)).toBe('none')
  await expect.poll(() => page.locator('.status-dot').evaluate((node) => getComputedStyle(node, '::after').animationName)).toBe('none')
})

test('keeps the systems view available and keeps More keyboard-operable', async ({ page }) => {
  await page.goto('/')
  const more = page.getByRole('button', { name: /More navigation/i })
  await expect(more).toBeVisible()
  await expect(more).not.toHaveAttribute('aria-haspopup')
  await more.focus()
  await page.keyboard.press('Enter')
  await expect(more).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('link', { name: 'Skills', exact: true })).toBeVisible()
  await page.locator('#home h1').click()
  await expect(more).toHaveAttribute('aria-expanded', 'false')

  await more.focus()
  await page.keyboard.press('Enter')
  await expect(more).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(more).toHaveAttribute('aria-expanded', 'false')
  await expect(more).toBeFocused()

  await more.press('Enter')
  const lastMoreLink = page.locator('#more-navigation-menu').getByRole('link', { name: 'Resume PDF', exact: true })
  await lastMoreLink.focus()
  await page.keyboard.press('Tab')
  await expect(more).toHaveAttribute('aria-expanded', 'false')

  await page.locator('#full-project-archive > summary').click()
  await page.locator('[data-testid="systems-view-disclosure"] summary').click()
  await expect(page.locator('.systems-visual-shell')).toBeVisible()
})

test('closes the desktop More disclosure when resizing to the mobile navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const more = page.getByRole('button', { name: /More navigation/i })
  await more.focus()
  await more.press('Enter')
  await expect(more).toHaveAttribute('aria-expanded', 'true')
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(more).toBeHidden()
  const mobileToggle = page.getByRole('button', { name: 'Open navigation menu' })
  await expect(mobileToggle).toBeFocused()
  await page.setViewportSize({ width: 1440, height: 900 })
  await expect(page.getByRole('button', { name: /More navigation/i })).toHaveAttribute('aria-expanded', 'false')
})

test('preserves the existing mobile menu and project filters', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Open navigation menu' })
  await toggle.click()
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Featured work', exact: true })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused()

  await page.getByRole('button', { name: 'Open navigation menu' }).click()
  await page.setViewportSize({ width: 1440, height: 900 })
  await expect(page.locator('body')).not.toHaveClass(/menu-open/)
  await expect(page.locator('#main-content')).not.toHaveAttribute('inert', '')

  await page.locator('#full-project-archive > summary').click()
  await page.locator('#projects').scrollIntoViewIfNeeded()
  await page.locator('#projects').getByRole('button', { name: /^Mobile/ }).click()
  const mobileProjects = page.locator('#projects .project-discovery-card')
  await expect(mobileProjects).toHaveCount(4)
  const oneRide = mobileProjects.filter({ has: page.getByRole('heading', { name: 'Biyaheng Bali', exact: true }) })
  await expect(oneRide.getByRole('link', { name: 'Read the Biyaheng Bali case study' })).toHaveAttribute('href', '/projects/oneride')
})

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`fits the product studio at ${width}px without horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/#product-studio-preview')
    await expect(page.locator('#product-studio-preview')).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    for (const control of await page.locator('.selected-case-study a, .selected-case-study summary').all()) {
      const bounds = await control.boundingBox()
      const renderedHeight = bounds?.height ?? 0
      expect(renderedHeight).toBeGreaterThanOrEqual(43.99)
    }
  })
}

test('disables phone tilt in reduced-motion mode', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#product-studio-preview')
  const phone = page.locator('[data-testid="oneride-phone"]')
  await expect(phone).toHaveAttribute('data-tilt-enabled', 'false')
  await phone.dispatchEvent('pointermove', { clientX: 300, clientY: 200 })
  await expect(phone).toHaveCSS('transform', /none|matrix\(1, 0, 0, 1, 0, 0\)/)
})

test('coalesces phone pointer work and resets when save-data changes', async ({ page }) => {
  await page.addInitScript(() => {
    const connection = new EventTarget()
    let saveData = false
    Object.defineProperty(connection, 'saveData', { configurable: true, get: () => saveData })
    connection.setSaveData = (next) => {
      saveData = next
      connection.dispatchEvent(new Event('change'))
    }
    Object.defineProperty(navigator, 'connection', { configurable: true, value: connection })
  })
  await page.goto('/#home')
  const phone = page.locator('[data-testid="oneride-phone"]')
  await expect(phone).toHaveAttribute('data-tilt-enabled', 'true')
  await page.evaluate(() => {
    const phone = document.querySelector('[data-testid="oneride-phone"]')
    let reads = 0
    const original = phone.getBoundingClientRect.bind(phone)
    phone.getBoundingClientRect = (...args) => {
      reads += 1
      return original(...args)
    }
    window.__phoneLayoutReads = () => reads
    for (let index = 0; index < 20; index += 1) {
      phone.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 180 + index, clientY: 140 + index }))
    }
  })
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  expect(await page.evaluate(() => window.__phoneLayoutReads())).toBe(1)
  await page.evaluate(() => navigator.connection.setSaveData(true))
  await expect(phone).toHaveAttribute('data-tilt-enabled', 'false')
  await expect.poll(() => phone.evaluate((node) => node.style.getPropertyValue('--phone-rotate-y'))).toBe('-9deg')
})

test('keeps product preview metadata readable at mobile and desktop widths', async ({ page }) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/#product-studio-preview')
    const sizes = await page.locator('.case-study-index, .case-study-proof, .case-study-role, .case-study-media figcaption').evaluateAll((nodes) => nodes.map((node) => ({ selector: node.className, size: Number.parseFloat(getComputedStyle(node).fontSize) })))
    expect(sizes.length).toBeGreaterThan(0)
    expect(Math.min(...sizes.map((item) => item.size))).toBeGreaterThanOrEqual(12)
    const bodySizes = await page.locator('.case-study-overview, .case-study-contribution p, .case-study-result p').evaluateAll((nodes) => nodes.map((node) => Number.parseFloat(getComputedStyle(node).fontSize)))
    expect(Math.min(...bodySizes)).toBeGreaterThanOrEqual(14)
  }
})
