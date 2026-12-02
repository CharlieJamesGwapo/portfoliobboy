import test from 'node:test'
import assert from 'node:assert/strict'
import { getCaseStudyBySlug } from '../src/data/caseStudies.js'
import { oneRidePreview } from '../src/data/productPreviewData.js'

test('Biyaheng Bali walkthrough shows all eight official customer and rider screens', () => {
  const study = getCaseStudyBySlug('oneride')
  assert.equal(study.title, 'Biyaheng Bali')
  assert.equal(study.story.walkthrough.length, 8)
  assert.deepEqual(study.story.walkthrough.map(screen => screen.id), ['home', 'fare', 'rider', 'pin', 'tracking', 'delivery', 'stores', 'rider-console'])
  assert.deepEqual(study.story.walkthrough.map(screen => screen.src), oneRidePreview.allScreenshots.map(screen => screen.src))
  assert.equal(study.story.walkthrough.at(-1).audience, 'rider')
  assert.deepEqual(study.screenshots.map(screen => screen.id), ['home', 'fare', 'tracking'])
  assert.match(study.story.sourceNote, /demonstration accounts/)
  assert.match(study.story.sourceNote, /not a live trip/)
  assert.match(study.workflows.join(' '), /Pasundo motorcycle ride booking/)
  assert.match(study.workflows.join(' '), /Pasabay ride sharing/)
  assert.equal(study.responsibilities.length, 3)
  assert.equal(getCaseStudyBySlug('zalio-crm').story, undefined)
})
