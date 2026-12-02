import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../src/lib/registerServiceWorker.js', import.meta.url), 'utf8')
  .replace('import.meta.env.PROD', 'true')
  .replaceAll('export ', '')

for (const initiallyControlled of [false, true]) {
  test(`service worker ${initiallyControlled ? 'reloads once for an update' : 'keeps the first visit uninterrupted'}`, () => {
    const handlers = {}
    let reloads = 0
    const serviceWorker = {
      controller: initiallyControlled ? {} : null,
      register: () => Promise.resolve({ addEventListener() {} }),
      addEventListener: (name, handler) => { handlers[name] = handler },
    }
    runInNewContext(`${source}\nregisterServiceWorker()`, {
      navigator: { serviceWorker },
      window: {
        addEventListener: (_name, handler) => handler(),
        location: { reload: () => { reloads++ } },
      },
    })
    serviceWorker.controller = {}
    handlers.controllerchange()
    handlers.controllerchange()
    assert.equal(reloads, initiallyControlled ? 1 : 0)
  })
}

test('an installer already present when registration resolves still announces the waiting update', async()=>{
 const listeners={},announced=[]
 const installing={state:'installing',addEventListener:(name,fn)=>listeners[name]=fn}
 const registration={installing,waiting:null,addEventListener(){}}
 const context={navigator:{serviceWorker:{controller:{},register:async()=>registration,addEventListener(){}}},window:{addEventListener:(_n,fn)=>fn(),dispatchEvent:event=>announced.push(event),location:{reload(){}}},CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail}}}
 runInNewContext(source+'\nregisterServiceWorker()',context)
 await new Promise(resolve=>setImmediate(resolve))
 assert.equal(typeof listeners.statechange,'function')
 installing.state='installed';registration.waiting={postMessage(){}}
 listeners.statechange()
 assert.equal(announced.length,1)
})

test('a banner subscribing after installation can recover the pending update without applying it',async()=>{
 let applied=0
 const registration={waiting:{postMessage:()=>applied++},addEventListener(){}}
 const context={navigator:{serviceWorker:{controller:{},register:async()=>registration,addEventListener(){}}},window:{addEventListener:(_n,fn)=>fn(),dispatchEvent(){},location:{reload(){}}},CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail}}}
 runInNewContext(source+'\nregisterServiceWorker()',context)
 await new Promise(resolve=>setImmediate(resolve))
 const apply=runInNewContext('getPendingServiceWorkerUpdate()',context)
 assert.equal(typeof apply,'function');assert.equal(applied,0)
 apply();assert.equal(applied,1)
 assert.equal(runInNewContext('getPendingServiceWorkerUpdate()',context),null)
})
