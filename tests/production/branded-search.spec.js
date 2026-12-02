import {test,expect} from '@playwright/test'

test.use({serviceWorkers:'block',reducedMotion:'reduce'})
test.beforeEach(async({page})=>{
 await page.route('**/api/analytics',route=>route.fulfill({status:204}))
 await page.route('**/api/contact',()=>{throw new Error('No real enquiry may be sent during identity checks')})
})

test('the homepage explains the software brand and links to services and evidence without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,serviceWorkers:'block'}),page=await context.newPage()
 await page.goto(baseURL+'/')
 await expect(page).toHaveTitle('BBOY Agency — Software Development & AI Automation')
 await expect(page.getByRole('link',{name:'BBOY Agency, home',exact:true})).toBeVisible()
 await expect(page.locator('.hero-intro')).toContainText('developer behind BBOY Agency')
 await expect(page.locator('#services .services-intro')).toContainText('software development and AI automation brand')
 await expect(page.locator('#services .services-intro a[href="/charlie-james-abejo"]')).toHaveText('Charlie James Abejo')
 await expect(page.locator('#services .services-intro a[href="/services"]')).toBeVisible()
 await expect(page.locator('#services .services-intro a[href="/projects"]')).toBeVisible()
 await expect(page.locator('h1')).toHaveCount(1)
 const graph=JSON.parse(await page.locator('#project-structured-data').textContent())
 expect(graph['@graph'].find(n=>n['@id']==='https://bboy.agency/#webpage').mainEntity).toEqual({'@id':'https://bboy.agency/#bboy-agency'})
 await page.locator('#services .services-intro a[href="/services"]').click()
 await expect(page.getByRole('heading',{level:1})).toBeVisible()
 await context.close()
})

test('the personal profile and factual answers are present before JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,serviceWorkers:'block'}),page=await context.newPage()
 await page.goto(baseURL+'/charlie-james-abejo')
 await expect(page.getByRole('heading',{level:1,name:'Charlie James Abejo',exact:true})).toBeVisible()
 await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://bboy.agency/charlie-james-abejo')
 await page.getByText('What is BBOY Agency?',{exact:true}).click()
 await expect(page.locator('.profile-answers')).toContainText('software development and AI automation brand')
 const graph=JSON.parse(await page.locator('#project-structured-data').textContent())
 expect(graph['@graph'].find(node=>node['@type']==='ProfilePage').mainEntity).toEqual({'@id':'https://bboy.agency/#charlie'})
 await expect(page.locator('a[href="/projects/oneride"]')).toContainText('Biyaheng Bali')
 await context.close()
})

for(const width of [320,1440])test(`identity navigation and profile actions work in both themes at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:900})
 await page.goto('/')
 for(const theme of ['light','dark']){
  await page.evaluate(theme=>{document.documentElement.dataset.theme=theme},theme)
  await expect(page.getByRole('link',{name:'BBOY Agency, home',exact:true})).toBeVisible()
  await expect(page.locator('.hero-intro')).toContainText('developer behind BBOY Agency')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true)
 }
 await page.locator('.hero-kicker a').click()
 await expect(page).toHaveURL(/\/charlie-james-abejo$/)
 await expect(page.locator('main')).toBeFocused()
 await expect(page).toHaveTitle('Charlie James Abejo — Developer & BBOY Agency')
 for(const theme of ['light','dark']){
  await page.evaluate(theme=>{document.documentElement.dataset.theme=theme},theme)
  await expect(page.getByRole('heading',{level:1})).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true)
  await page.getByText('Where is Charlie based, and can we work remotely?',{exact:true}).focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.profile-answers details').nth(3)).toHaveAttribute('open','')
  await page.keyboard.press('Enter')
 }
 await expect(page.locator('.profile-page-actions a[href="/#contact"]')).toBeVisible()
 await page.locator('.profile-page-actions a[href="/#contact"]').click()
 await expect(page).toHaveURL(/\/#contact$/)
 await expect(page.getByRole('textbox',{name:'Message',exact:true})).toBeVisible()
})

test('article authors link to the canonical personal profile',async({page})=>{
 await page.goto('/blog/building-oneride-balingasag')
 await expect(page.locator('.blog-meta a[rel="author"]')).toHaveAttribute('href','/charlie-james-abejo')
 await page.locator('.blog-meta a[rel="author"]').click()
 await expect(page.locator('main h1')).toHaveText('Charlie James Abejo')
})
