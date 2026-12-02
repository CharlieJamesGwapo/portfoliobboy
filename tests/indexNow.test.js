import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,readFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {writeIndexNowVerification} from '../scripts/indexnow_verification.mjs'
import {createIndexNowPayload,submitIndexNow} from '../scripts/submit_indexnow.mjs'
const key='a'.repeat(32)

test('a notification key only generates its intended public verification file',async t=>{
 const dir=await mkdtemp(join(tmpdir(),'bboy-indexnow-test-'));t.after(()=>rm(dir,{recursive:true,force:true}))
 assert.deepEqual(await writeIndexNowVerification(dir,undefined),{enabled:false})
 await assert.rejects(writeIndexNowVerification(dir,'../invalid'),/Invalid IndexNow verification key/)
 const result=await writeIndexNowVerification(dir,key)
 assert.equal(result.enabled,true)
 assert.equal(await readFile(join(dir,key+'.txt'),'utf8'),key)
 await assert.rejects(writeIndexNowVerification(dir,key),{code:'EEXIST'})
})

test('submissions contain only allowlisted public canonical URLs with no private query or fragment',()=>{
 const payload=createIndexNowPayload(key,['https://bboy.agency/','https://bboy.agency/charlie-james-abejo','https://bboy.agency/'])
 assert.deepEqual(payload.urlList,['https://bboy.agency/','https://bboy.agency/charlie-james-abejo'])
 assert.equal(payload.host,'bboy.agency')
 for(const url of ['https://unrelated.example/','http://bboy.agency/','https://bboy.agency/?message=private','https://bboy.agency/#contact','https://bboy.agency/api/contact','https://bboy.agency/unpublished'])assert.throws(()=>createIndexNowPayload(key,[url]),/canonical public route/)
 assert.throws(()=>createIndexNowPayload(key,[]),/At least one/)
})

test('a live ownership mismatch stops before any indexing POST',async()=>{
 const calls=[]
 await assert.rejects(submitIndexNow({key,urls:['https://bboy.agency/'],fetcher:async(url,options)=>{calls.push({url,options});return new Response('wrong-key',{status:200})}}),/verification file/)
 assert.equal(calls.length,1)
 assert.equal(calls[0].options.redirect,'error')
})

test('202 means received pending validation, never confirmed indexing or ranking',async()=>{
 const calls=[]
 const result=await submitIndexNow({key,urls:['https://bboy.agency/'],fetcher:async(url,options)=>{calls.push({url,options});return options.method==='POST'?new Response(null,{status:202}):new Response(key)}})
 assert.equal(calls.length,2)
 assert.equal(calls[1].url,'https://api.indexnow.org/indexnow')
 assert.deepEqual(JSON.parse(calls[1].options.body).urlList,['https://bboy.agency/'])
 assert.equal(result.status,202)
 assert.equal(result.indexingConfirmed,false)
 assert.doesNotMatch(JSON.stringify(result),new RegExp(key))
})
