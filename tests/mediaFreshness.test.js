import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

function worker({cached,now=1800000000000,fetcher=async()=>new Response('updated',{headers:{'Cache-Control':'public, max-age=3600'}})}={}){
 const registration=readFileSync(new URL('../src/lib/registerServiceWorker.js',import.meta.url),'utf8');const path=registration.match(/\.register\('([^']+)'\)/)[1]
 const events={},lifetime=[];let requests=0,stored
 class Clock extends Date{static now(){return now}}
 const cache={match:async()=>cached,put:async(_r,value)=>{stored=value},keys:async()=>[],delete:async()=>true}
 runInNewContext(readFileSync(new URL('../public'+path,import.meta.url),'utf8'),{Date:Clock,URL,Response,Request,AbortController,setTimeout,clearTimeout,caches:{open:async()=>cache},fetch:async request=>{requests++;return fetcher(request)},self:{location:{origin:'https://portfolio.example'},addEventListener:(name,fn)=>events[name]=fn}})
 return {async get(path,options){let response;events.fetch({request:new Request('https://portfolio.example'+path,options),respondWith:p=>response=p,waitUntil:p=>lifetime.push(p)});return response},async settled(){await Promise.all(lifetime)},get requests(){return requests},get stored(){return stored}}
}
const now=1800000000000
const cached=(control='public, max-age=3600',age=0,storedAt=now-1000)=>new Response('cached',{headers:{'Cache-Control':control,'X-Portfolio-Cached-At':String(storedAt),Age:String(age)}})

for(const path of ['/brand/bboy-agency-icon.png','/fonts/geist-sans-variable.woff2'])test('fresh media avoids a repeat network request: '+path,async()=>{
 const w=worker({cached:cached()});assert.equal(await(await w.get(path)).text(),'cached');await w.settled();assert.equal(w.requests,0)
})
test('expired media revalidates once while keeping its public cached fallback',async()=>{
 const w=worker({cached:cached('public, max-age=3600',3600)});assert.equal(await(await w.get('/image.webp')).text(),'cached');await w.settled();assert.equal(w.requests,1);assert.equal(await w.stored.text(),'updated');assert.equal(w.stored.headers.get('X-Portfolio-Cached-At'),String(now))
})
test('invalid, missing and future cache timestamps cannot grant a fresh lifetime',async()=>{
 for(const value of [null,'invalid',String(now+1000)]){const headers={'Cache-Control':'public, max-age=3600'};if(value!==null)headers['X-Portfolio-Cached-At']=value;const w=worker({cached:new Response('cached',{headers})});await w.get('/image.webp');await w.settled();assert.equal(w.requests,1)}
})
test('Age and Date prevent extending an already expired response',async()=>{
 const response=cached();response.headers.set('Date',new Date(now-7200000).toUTCString());const w=worker({cached:response});await w.get('/image.webp');await w.settled();assert.equal(w.requests,1)
})
for(const control of ['public, no-cache, max-age=3600','public, must-revalidate, max-age=0'])test('revalidation directives await fresh bytes: '+control,async()=>{
 const w=worker({cached:cached(control)});assert.equal(await(await w.get('/image.webp')).text(),'updated');await w.settled();assert.equal(w.requests,1)
})
test('API requests never enter media handling, even with an image suffix',async()=>{
 const w=worker({cached:cached()});assert.equal(await w.get('/api/contact?image=.png'),undefined);assert.equal(w.requests,0)
})
test('no-store and authenticated media requests stay outside worker caches',async()=>{
 for(const options of [{cache:'no-store'},{headers:{Authorization:'Bearer test-only'}}]){const w=worker({cached:cached()});assert.equal(await w.get('/image.webp',options),undefined);assert.equal(w.requests,0)}
})
test('media freshness is capped while fonts may use their daily freshness',async()=>{
 const response=cached('public, max-age=86400',0,now-7200000)
 const image=worker({cached:response.clone()});await image.get('/image.webp');await image.settled();assert.equal(image.requests,1)
 const font=worker({cached:response.clone()});await font.get('/fonts/font.woff2');await font.settled();assert.equal(font.requests,0)
})
