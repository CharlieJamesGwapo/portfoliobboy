import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { getRouteMetadata, routeStructuredData, routeMetadata } from '../src/data/routeMetadata.js'
import { readFile } from 'node:fs/promises'
const origin='https://bboy.agency'

test('the homepage identifies the software brand while the profile identifies its developer',()=>{
 const meta=getRouteMetadata('/')
 assert.match(meta.title,/^BBOY Agency.*Software Development.*AI Automation/)
 const nodes=routeStructuredData(meta)['@graph']
 const page=nodes.find(n=>n['@id']===origin+'/#webpage')
 assert.deepEqual(page.mainEntity,{'@id':origin+'/#bboy-agency'})
 assert.deepEqual(page.about,[{'@id':origin+'/#bboy-agency'},{'@id':origin+'/#charlie'}])
 assert.match(nodes.find(n=>n['@type']==='Brand').description,/software development and AI automation brand of Charlie James Abejo/)
 assert.deepEqual(nodes.find(n=>n['@type']==='WebSite').about,{'@id':origin+'/#bboy-agency'})
 assert.equal(nodes.filter(n=>n['@type']==='Organization'||n['@type']==='LocalBusiness').length,0)
})

test('a substantive canonical personal profile resolves the shared public-name identity',()=>{
 const meta=getRouteMetadata('/charlie-james-abejo')
 assert.equal(meta.noindex,undefined)
 assert.equal(meta.canonical,origin+'/charlie-james-abejo')
 const nodes=routeStructuredData(meta)['@graph']
 const page=nodes.find(n=>n['@type']==='ProfilePage')
 assert.deepEqual(page.mainEntity,{'@id':origin+'/#charlie'})
 const person=nodes.find(n=>n['@type']==='Person')
 assert.equal(person.name,'Charlie James Abejo')
 assert.ok(person.alternateName.includes('Charlie James Z. Abejo'))
 assert.ok(person.alternateName.includes('Charlie James Zapico Abejo'))
 assert.equal(person.url,meta.canonical)
 assert.equal(person.image,origin+'/profile-2026.webp')
 assert.deepEqual(person.sameAs,['https://github.com/CharlieJamesGwapo','https://www.linkedin.com/in/charlie-james-abejo-2b625a3a5/'])
 assert.equal(nodes.find(n=>n['@type']==='WebSite').name,'BBOY Agency')
 assert.ok(nodes.find(n=>n['@type']==='WebSite').alternateName.includes('bboy.agency'))
 assert.equal(routeMetadata.filter(r=>r.pathname===meta.pathname).length,1)
})

test('profile answers and project evidence are readable without JavaScript and match the schema',async()=>{
 const server=await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'})
 try{
  const {default:ProfilePage}=await server.ssrLoadModule('/src/components/ProfilePage.jsx')
  const html=renderToStaticMarkup(createElement(ProfilePage))
  assert.match(html,/<h1>Charlie James Abejo<\/h1>/)
  for(const value of ['BBOY Agency','Cebu City, Philippines','Zalio','Biyaheng Bali','Alex / Hasti','/projects/oneride','/services','/#contact','/charlie-james-abejo-resume.pdf'])assert.ok(html.includes(value),value)
  assert.ok((html.match(/<summary/g)||[]).length>=4)
  assert.doesNotMatch(html,/#1|guaranteed ranking|aggregateRating|five.star|million/i)
 }finally{await server.close()}
})

test('legacy consolidation is limited to known HTML routes and the exact old host',async()=>{
 const config=JSON.parse(await readFile(new URL('../vercel.json',import.meta.url)))
 assert.ok(config.redirects?.length)
 for(const rule of config.redirects){
  assert.deepEqual(rule.has,[{type:'host',value:'portfoliobboy.vercel.app'}])
  assert.equal(rule.permanent,true)
  assert.equal(rule.destination,origin+rule.source)
  assert.ok(routeMetadata.some(route=>route.pathname===rule.source),rule.source)
 }
 assert.equal(config.redirects.length,routeMetadata.length)
 for(const asset of ['/projects/zalio.webp','/projects/hasti.png','/projects/hsie.png','/api/contact','/videos/demo.mp4','/google9d8462cca4ce55a4.html'])assert.ok(!config.redirects.some(rule=>rule.source===asset),asset)
 assert.ok(config.redirects.every(rule=>!rule.source.includes(':')&&!rule.source.includes('*')))
 assert.ok(config.rewrites.some(r=>r.source==='/charlie-james-abejo'&&r.destination==='/charlie-james-abejo/index.html'))
})
