import { test, expect } from '@playwright/test'

test.use({ serviceWorkers: 'block', reducedMotion: 'reduce' })
test('scrolling while a case-study dependency loads preserves hydration and the walkthrough', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.route('**/api/analytics', route => route.fulfill({ status: 204 }))
  let release, intercepted = false
  const ready = new Promise(resolve => { release = resolve })
  await page.route('**/assets/caseStudies-*.js', async route => {
    intercepted = true
    await ready
    await route.continue()
  })
  await page.goto('/projects/oneride')
  await expect.poll(() => intercepted).toBe(true)
  // App's progress style is written in its mount effect; the nested route is
  // still awaiting its dependency and has not finished hydrating.
  await expect(page.locator('.scroll-progress')).toHaveAttribute('style', /scaleX/)
  const pin = page.getByRole('group', { name: 'Biyaheng Bali walkthrough screens' }).getByRole('button', { name: /PIN/ })
  // SSR evidence remains readable, but reactive controls must wait for their
  // handlers so a quick visitor cannot lose their first available selection.
  await expect(pin).toBeDisabled()
  await page.evaluate(() => window.scrollTo(0, 1100))
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  release()
  await expect(pin).toBeEnabled()
  await pin.click()
  await expect(page.locator('.oneride-screen img')).toHaveAttribute('src', '/projects/biyaheng-bali/google-play-04-preview.webp')
  expect(errors).toEqual([])
})

test('cold lab controls wait for handlers before accepting their first launch', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.route('**/api/analytics', route => route.fulfill({ status: 204 }))
  let release
  const ready = new Promise(resolve => { release = resolve })
  await page.route('**/assets/LabPage-*.js', async route => { await ready; await route.continue() })
  try {
    await page.goto('/lab', { waitUntil: 'domcontentloaded' })
    const entry = page.getByRole('button', { name: 'Enter interactive lab', exact: true })
    await expect(entry).toBeDisabled()
    await expect(page.locator('.lab-game-row:disabled')).toHaveCount(9)
    release()
    await expect(entry).toBeEnabled()
    await entry.click()
    const arcade = page.getByRole('dialog', { name: "Charlie's interactive game arcade" })
    await expect(arcade.getByRole('button', { name: 'Play', exact: true })).toHaveCount(9)
    expect(errors).toEqual([])
  } finally { release() }
})
