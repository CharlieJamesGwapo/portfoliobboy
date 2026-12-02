import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata,routeStructuredData} from '../src/data/routeMetadata.js'

test('the search favicon is a small square brand image at a stable crawlable URL',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 assert.match(html,/<link rel="icon" type="image\/png" sizes="96x96" href="\/brand\/bboy-agency-icon.png"/)
 const files=[['bboy-agency-icon.png',96],['apple-touch-icon.png',180],['bboy-agency-192.png',192],['bboy-agency-512.png',512]]
 for(const [file,size]of files){const bytes=readFileSync(new URL('../public/brand/'+file,import.meta.url));assert.equal(bytes.toString('hex',0,8),'89504e470d0a1a0a');assert.equal(bytes.readUInt32BE(16),size);assert.equal(bytes.readUInt32BE(20),size);assert.ok(bytes.length<15000,file)}
 const robots=readFileSync(new URL('../public/robots.txt',import.meta.url),'utf8');assert.doesNotMatch(robots,/Disallow:\s*\/(?:brand|$)/i)
})

test('the manifest and factual brand graph reference the same published logo',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../public/site.webmanifest',import.meta.url)))
 assert.equal(manifest.name,'BBOY Agency — Software Development & AI Automation');assert.equal(manifest.id,'/');assert.equal(manifest.start_url,'/')
 for(const icon of manifest.icons)assert.ok(icon.src.startsWith('/brand/'))
 const nodes=routeStructuredData(getRouteMetadata('/'))['@graph'];const brand=nodes.find(n=>n['@type']==='Brand')
 assert.equal(brand.logo.url,'https://bboy.agency/brand/bboy-agency-512.png');assert.equal(brand.logo.width,512);assert.equal(brand.logo.height,512)
 assert.deepEqual(nodes.find(n=>n['@type']==='WebSite').alternateName,['bboy.agency'])
})
