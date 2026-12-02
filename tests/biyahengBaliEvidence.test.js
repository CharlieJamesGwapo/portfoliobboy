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
    assert.match(screen.src, /^\/projects\/biyaheng-bali\/google-play-\d\d-preview\.webp$/)
    assert.ok(screen.alt && screen.title && screen.detail && screen.observation)
    assert.equal(screen.width, 540)
    assert.equal(screen.height, 960)
  }
  assert.match(biyahengBaliEvidence.note, /demo|demonstration/i)
  assert.doesNotMatch(biyahengBaliEvidence.note, /live customer data|verified revenue/i)
})

test('display copies stay small and trace back to untouched full-resolution evidence', async () => {
  const proof = JSON.parse(await readFile(new URL('../public/projects/biyaheng-bali/provenance.json', import.meta.url)))
  assert.equal(proof.previews.length, 8)
  let total = 0
  for (const [index, screen] of biyahengBaliEvidence.screenshots.entries()) {
    const preview = proof.previews[index], original = proof.screenshots[index]
    assert.equal(screen.src, '/projects/biyaheng-bali/' + preview.file)
    assert.equal(screen.originalSrc, '/projects/biyaheng-bali/' + original.file)
    assert.equal(preview.originalSha256, original.sha256)
    const bytes = await readFile(new URL('../public/projects/biyaheng-bali/' + preview.file, import.meta.url))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), preview.sha256)
    assert.equal(bytes.length, preview.bytes)
    assert.ok(bytes.length < 50_000)
    assert.equal(preview.width, 540)
    assert.equal(preview.height, 960)
    total += bytes.length
  }
  assert.ok(total < 250_000)
})
