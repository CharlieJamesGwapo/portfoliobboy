import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { biyahengBaliEvidence } from '../src/data/biyahengBaliEvidence.js'

test('eight official store screenshots and icon retain the exported bytes with dated source provenance', async () => {
  const proof = JSON.parse(await readFile(new URL('../public/projects/biyaheng-bali/provenance.json', import.meta.url)))
  assert.equal(proof.name, 'Biyaheng Bali')
  assert.equal(proof.publisher, 'OMJI')
  assert.equal(proof.packageId, 'com.oneridebalingasag.app')
  assert.equal(proof.observedOn, '2026-12-03')
  assert.equal(biyahengBaliEvidence.sourceUrl, proof.listingUrl)
  assert.equal(biyahengBaliEvidence.screenshots.length, 8)
  for (const file of [...proof.screenshots, proof.icon]) {
    const bytes = await readFile(new URL('../public/projects/biyaheng-bali/' + file.file, import.meta.url))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256)
    assert.equal(bytes.length, file.bytes)
    assert.match(file.sourceUrl, /^https:\/\/play-lh\.googleusercontent\.com\/pcsb\//)
  }
})

test('screen captions describe visible demo flows without inventing trip outcomes', () => {
  assert.deepEqual(biyahengBaliEvidence.screenshots.map(screen => screen.id), ['home', 'fare', 'rider', 'pin', 'tracking', 'delivery', 'stores', 'rider-console'])
  for (const screen of biyahengBaliEvidence.screenshots) {
    assert.match(screen.src, /^\/projects\/biyaheng-bali\/google-play-\d\d\.webp$/)
    assert.ok(screen.alt && screen.title && screen.detail && screen.observation)
    assert.equal(screen.width, 1080)
    assert.equal(screen.height, 1920)
  }
  assert.match(biyahengBaliEvidence.note, /demo|demonstration/i)
  assert.doesNotMatch(biyahengBaliEvidence.note, /live customer data|verified revenue/i)
})
