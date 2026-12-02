import {test,expect} from '@playwright/test'

test('the published brand icon decodes and its logo agrees with crawlable metadata',async({page,request})=>{
 await page.goto('/')
 await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href','/brand/bboy-agency-icon.png')
 const image=page.locator('.wordmark-mark img')
 await expect.poll(()=>image.evaluate(img=>img.complete&&img.naturalWidth)).toBe(96)
 const icon=await request.get('/brand/bboy-agency-icon.png')
 expect(icon.status()).toBe(200);expect(icon.headers()['content-type']).toContain('image/png');expect((await icon.body()).length).toBeLessThan(3000)
 const manifest=await request.get('/site.webmanifest');expect(manifest.status()).toBe(200);expect((await manifest.json()).short_name).toBe('BBOY Agency')
 const graph=JSON.parse(await page.locator('#project-structured-data').textContent())
 expect(graph['@graph'].find(n=>n['@type']==='Brand').logo.url).toBe('https://bboy.agency/brand/bboy-agency-512.png')
})

test.describe('real current service worker',()=>{
 test.use({serviceWorkers:'allow'})
 test('an existing worker waits for consent and preserves an unsent contact draft',async({page})=>{
  await page.route('**/api/analytics',route=>route.fulfill({status:204}))
  await page.route('**/api/contact',()=>{throw Error('No real enquiry may be sent during worker checks')})
  // A static same-origin document has no app registration side effects. The
  // offline page deliberately reloads while online, so it is not a test host.
  await page.goto('/robots.txt')
  await page.evaluate(async()=>{await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready})
  await expect.poll(()=>page.evaluate(()=>navigator.serviceWorker.controller?.scriptURL||'')).toMatch(/\/sw\.js$/)
  await page.goto('/#contact')
  const subject=page.getByRole('textbox',{name:'Subject',exact:true})
  await subject.fill('Unsent worker update test')
  await page.getByRole('textbox',{name:'Message',exact:true}).fill('Keep this draft until I choose to refresh.')
  await expect.poll(()=>page.evaluate(async()=>{const registration=await navigator.serviceWorker.getRegistration();return{active:registration?.active?.scriptURL,waiting:registration?.waiting?.scriptURL,installing:registration?.installing?.scriptURL}})).toMatchObject({active:expect.stringMatching(/\/sw\.js$/),waiting:expect.stringContaining('/portfolio-sw.js')})
  await expect(page.getByText('A newer version of this site is ready.',{exact:true})).toBeVisible()
  expect(await page.evaluate(()=>navigator.serviceWorker.controller.scriptURL)).toMatch(/\/sw\.js$/)
  await expect(subject).toHaveValue('Unsent worker update test')
  await page.getByRole('button',{name:'Dismiss update notice',exact:true}).click()
  await expect(subject).toHaveValue('Unsent worker update test')
  await expect(page.getByRole('textbox',{name:'Message',exact:true})).toHaveValue('Keep this draft until I choose to refresh.')
 })
 test('fresh image and font reads skip extra network requests and expired media refreshes',async({page,context},testInfo)=>{
  const paths=['/profile-2026.webp','/fonts/geist-mono-variable.woff2'],network=[]
  // No routing/mocks: Chromium must keep its real Request.cache semantics.
  context.on('request',request=>{if(request.serviceWorker()&&paths.includes(new URL(request.url()).pathname))network.push(new URL(request.url()).pathname)})
  await page.goto('/')
  await expect.poll(()=>page.evaluate(()=>navigator.serviceWorker.controller?.scriptURL||'')).toContain('/portfolio-sw.js')
  const warmed=await page.evaluate(async paths=>{const out=[];for(const path of paths){const r=await fetch(path);if(!r.ok)throw Error('Warm request failed');const bytes=await r.arrayBuffer();out.push({path,sha256:Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(n=>n.toString(16).padStart(2,'0')).join('')})}return out},paths)
  await expect.poll(()=>page.evaluate(async paths=>{const c=await caches.open('portfolio-media-v7');return Promise.all(paths.map(async p=>Boolean((await c.match(p))?.headers.get('X-Portfolio-Cached-At'))))},paths)).toEqual([true,true])
  const warmRequests=network.length
  expect(warmRequests).toBeGreaterThanOrEqual(2)
  const reads=await page.evaluate(async paths=>{const out=[];for(let repeat=0;repeat<3;repeat++)for(const path of paths){const r=await fetch(path),bytes=await r.arrayBuffer();out.push({path,status:r.status,bytes:bytes.byteLength,cachedAt:r.headers.get('X-Portfolio-Cached-At'),sha256:Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(n=>n.toString(16).padStart(2,'0')).join('')})}return out},paths)
  expect(reads.every(r=>r.status===200&&r.bytes>0&&r.cachedAt)).toBe(true)
  for(const read of reads)expect(read.sha256).toBe(warmed.find(item=>item.path===read.path).sha256)
  expect(network.length-warmRequests).toBe(0)
  await page.evaluate(async path=>{const c=await caches.open('portfolio-media-v7'),r=await c.match(path),headers=new Headers(r.headers);headers.set('X-Portfolio-Cached-At',String(Date.now()-7200000));await c.put(path,new Response(await r.arrayBuffer(),{headers}))},paths[0])
  await page.evaluate(async path=>{await(await fetch(path)).arrayBuffer()},paths[0])
  await expect.poll(()=>network.length-warmRequests).toBe(1)
  await expect.poll(()=>page.evaluate(async path=>Number((await(await caches.open('portfolio-media-v7')).match(path)).headers.get('X-Portfolio-Cached-At'))>Date.now()-60000,paths[0])).toBe(true)
  const health=await page.evaluate(async()=>{const r=await fetch('/api/health');return{status:r.status,cache:r.headers.get('X-Portfolio-Cached-At')}})
  // Local Vite previews do not run serverless APIs; cache exclusion is still
  // verified in the browser and the deployed endpoint is checked separately.
  expect(health.cache).toBe(null)
  if(String(testInfo.project.use.baseURL).startsWith('https:'))expect(health.status).toBe(200)
  expect(await page.evaluate(async()=>{const c=await caches.open('portfolio-media-v7');return(await c.keys()).some(r=>new URL(r.url).pathname.startsWith('/api/'))})).toBe(false)
  await testInfo.attach('repeat-request-proof',{body:JSON.stringify({warmRequests,freshReads:reads.length,extraFreshRequests:0,expiredRefreshRequests:1,healthStatus:health.status}),contentType:'application/json'})
 })
})
