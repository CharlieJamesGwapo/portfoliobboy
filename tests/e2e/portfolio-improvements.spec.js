import { test, expect } from '@playwright/test'
import { mockContactBotChallenge } from '../helpers/contactBotClientFixture.js'

// These UI tests intercept API/challenge requests. A controlling service worker
// would bypass page.route; offline/cache behavior has dedicated browser tests.
test.use({ serviceWorkers: 'block' })
test.beforeEach(async ({ page }) => { await mockContactBotChallenge(page) })
import { certifications } from '../../src/data/portfolioData.js'

test('accent preview loads playable audio and a matching transcript', async ({ page }) => {
  await page.goto('/#voice-demo')
  const demo = page.locator('#voice-demo .vs-accent-gallery')
  await expect(demo.getByText('These demonstrations feature AI-generated voices and fictional conversations.')).toBeVisible()
  const audio = demo.locator('audio')
  await expect(audio).toHaveAttribute('preload', 'none')
  await demo.getByRole('button', { name: 'Play American English preview' }).click()
  await expect.poll(() => audio.evaluate((element) => element.readyState)).toBeGreaterThanOrEqual(1)
  await expect(audio).toHaveAttribute('src', /american-english(?:-[\w-]+)?\.mp3$/)
  await expect.poll(() => audio.evaluate((element) => element.currentTime)).toBeGreaterThan(0)
  await demo.getByRole('button', { name: 'Pause American English preview' }).click()
  await expect.poll(() => audio.evaluate((element) => element.paused)).toBe(true)
  await demo.getByText('Read the conversation', { exact: true }).click()
  await expect(demo.getByText(/Do you help businesses automate their customer inquiries/)).toBeVisible()
})

test('voice audio errors offer a readable alternative', async ({ page }) => {
  await page.route(/-english[^/]*\.mp3/, (route) => route.request().resourceType() === 'script' ? route.continue() : route.abort())
  await page.goto('/#voice-demo')
  await page.locator('#voice-demo .vs-accent-gallery').getByRole('button', { name: 'Play American English preview' }).click()
  await expect(page.locator('#voice-demo .vs-accent-gallery [role="status"]')).toContainText("This preview couldn't load")
  await page.getByText('Read the conversation', { exact: true }).click()
  await expect(page.locator('.vs-accent-gallery .vs-transcript ol')).toBeVisible()
})

test('project search handles archive matches and empty results', async ({ page }) => {
  await page.goto('/#projects')
  const autoFlowCard = page.locator('#projects .project-discovery-card').filter({ has: page.getByRole('heading', { name: 'AutoFlow AI Pro', exact: true }) })
  const autoFlowPreview = autoFlowCard.locator('.project-card-preview')
  await expect(autoFlowCard).toBeVisible()
  await expect(autoFlowPreview.locator('img')).toHaveAttribute('src', /\/projects\/autoflow\/home\.webp$/)
  await expect(autoFlowPreview.locator('img')).toHaveAttribute('alt', /AutoFlow AI Pro promotional concept preview/)
  await expect(autoFlowPreview).toContainText('Home')
  await expect(autoFlowCard.locator('.project-card-status')).toContainText('In development')
  await expect(autoFlowCard.getByRole('link', { name: 'Read the AutoFlow AI Pro case study' })).toHaveAttribute('href', '/projects/autoflow-ai-pro')

  const search = page.getByRole('searchbox', { name: 'Search projects' })
  await search.fill('ReflectiCSS')
  await expect(page.locator('.archive-project')).toHaveCount(1)
  await expect(page.locator('.archive-project')).toContainText('ReflectiCSS')
  await search.fill('no-such-project-987')
  await expect(page.getByText('No projects match your search.')).toBeVisible()
  await page.getByRole('button', { name: 'Clear search' }).click()
  await expect(page.locator('#projects .project-discovery-card')).toHaveCount(6)
  await page.getByRole('button', { name: 'Show all 18 case studies', exact: true }).click()
  await expect(page.locator('#projects .project-discovery-card')).toHaveCount(18)
  await expect(autoFlowCard).toBeVisible()
  await expect(autoFlowPreview.locator('img')).toHaveAttribute('src', /\/projects\/autoflow\/home\.webp$/)
})

for (const width of [320, 390, 768, 1440]) {
  test(`voice and project controls fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/#voice-demo')
    await expect(page.locator('.vs-accent-gallery')).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await page.goto('/#projects')
    await expect(page.getByRole('searchbox', { name: 'Search projects' })).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}

test('contact validates locally and recovers after a server failure', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }))
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Send message', exact: true }).click()
  await expect(page.locator('#contact-name')).toBeFocused()
  await page.locator('#contact-name').fill('Portfolio QA')
  await page.locator('#contact-email').fill('qa@example.com')
  await page.locator('#contact-subject').fill('Project enquiry')
  await page.locator('#contact-message').fill('Testing the recoverable contact form error state.')
  await page.getByRole('button', { name: 'Send message', exact: true }).click()
  await expect(page.locator('.form-status')).toContainText('Please email me directly')
  await expect(page.getByRole('button', { name: 'Send message', exact: true })).toBeEnabled()
})

test('archive and credentials expand and collapse on desktop', async ({ page }) => {
  await page.goto('/#projects')
  await expect(page.locator('.archive-project')).toHaveCount(3)
  await page.getByRole('button', { name: 'Explore all 12 archived builds', exact: true }).click()
  await expect(page.locator('.archive-project')).toHaveCount(12)
  await page.getByRole('button', { name: 'Show fewer builds', exact: true }).click()
  await expect(page.locator('.archive-project')).toHaveCount(3)
  await page.locator('#education').scrollIntoViewIfNeeded()
  const panel = page.locator('.credential-panel').first()
  const totalRecords = await panel.locator('.credential-record').count()
  await expect(panel.locator('.credential-record:visible')).toHaveCount(4)
  await panel.getByRole('button', { name: `Show all ${totalRecords} records`, exact: true }).click()
  await expect(panel.locator('.credential-record:visible')).toHaveCount(totalRecords)
  await panel.getByRole('button', { name: 'Show fewer records', exact: true }).click()
  await expect(panel.locator('.credential-record:visible')).toHaveCount(4)
})

test('credentials can be searched and filtered by category', async ({ page }) => {
  await page.goto('/#education')
  const section = page.locator('#education')
  const search = section.getByRole('searchbox', { name: 'Search credentials' })
  const count = section.locator('.credential-result-count')
  await expect(count).toHaveText(`Showing ${certifications.length} of ${certifications.length} records`)

  await search.fill('claude code')
  await expect(count).not.toHaveText(`Showing ${certifications.length} of ${certifications.length} records`)
  const records = section.locator('.credential-panel .credential-record strong')
  await expect(records.first()).toBeVisible()
  for (const title of await records.allTextContents()) {
    expect(title.toLowerCase()).toContain('claude')
    expect(title.toLowerCase()).toContain('code')
  }

  await search.fill('')
  await section.getByRole('button', { name: 'Technical', exact: true }).click()
  await expect(section.getByRole('button', { name: 'Technical', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(section.locator('.credential-panel')).toHaveCount(1)
  await expect(section.locator('.credential-panel .credential-more')).toHaveCount(0)

  await search.fill('zzzz-no-such-credential')
  await expect(section.getByText('No credentials match')).toBeVisible()
  await section.getByRole('button', { name: 'Clear filters', exact: true }).click()
  await expect(count).toHaveText(`Showing ${certifications.length} of ${certifications.length} records`)
  await expect(search).toHaveValue('')
  await expect(section.locator('.credential-panel')).toHaveCount(2)
})

test('successful contact response clears the form and confirms delivery', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' }))
  await page.goto('/#contact')
  await page.locator('#contact-name').fill('Portfolio QA')
  await page.locator('#contact-email').fill('qa@example.com')
  await page.locator('#contact-subject').fill('Project enquiry')
  await page.locator('#contact-message').fill('Testing contact success without sending real email.')
  await page.getByRole('button', { name: 'Send message', exact: true }).click()
  await expect(page.locator('.form-status')).toContainText('your message is on its way')
  await expect(page.locator('#contact-name')).toHaveValue('')
})

test('accent preview identifies the AI assistant and plays', async ({ page }) => {
  await page.goto('/#voice-demo')
  const demo = page.locator('#voice-demo .vs-accent-gallery')
  await demo.getByText('Read the conversation', { exact: true }).click()
  await expect(demo.locator('.vs-transcript')).toContainText('AI Assistant')
  const audio = demo.locator('audio')
  await expect(audio).toHaveAttribute('src', /(?:accents|assets)\/[a-z-]+-english(?:-[\w-]+)?\.mp3$/)
  await demo.getByRole('button', { name: 'Play American English preview' }).click()
  await expect.poll(() => audio.evaluate((element) => element.currentTime)).toBeGreaterThan(0)
  expect(await audio.evaluate((element) => element.duration)).toBeGreaterThan(5)
})
