import test from 'node:test'
import assert from 'node:assert/strict'
import { createServiceEnquiry, prepareServiceEnquiry } from '../src/lib/serviceEnquiry.js'
import { takeAssistantEnquiry } from '../src/lib/contactIntent.js'

test('service enquiry uses only an allowlisted service and editable static questions', () => {
  assert.equal(createServiceEnquiry('unknown'), null)
  const enquiry = createServiceEnquiry('ai-automation')
  assert.equal(enquiry.subject, 'AI automation project enquiry')
  assert.match(enquiry.message, /Project goal:/)
  assert.match(enquiry.message, /Existing tools:/)
  assert.doesNotMatch(JSON.stringify(enquiry), /https?:|\?subject=|\?message=/)
})

test('normal click stages a visit-memory draft while modified clicks remain plain links', t => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window')
  const events = []
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { dispatchEvent: event => events.push(event) } })
  t.after(() => { if (original) Object.defineProperty(globalThis, 'window', original); else delete globalThis.window })
  for (const event of [{button:1},{button:0,ctrlKey:true},{button:0,metaKey:true},{button:0,shiftKey:true},{button:0,altKey:true},{button:0,defaultPrevented:true}]) assert.equal(prepareServiceEnquiry(event, 'ai-automation'), false)
  assert.equal(events.length, 0)
  assert.equal(prepareServiceEnquiry({button:0}, 'ai-automation'), true)
  assert.equal(events.length, 1)
  const staged = takeAssistantEnquiry()
  assert.equal(staged.preserveSubject, true)
  assert.equal(staged.subject, 'AI automation project enquiry')
  assert.equal(takeAssistantEnquiry(), null)
})
