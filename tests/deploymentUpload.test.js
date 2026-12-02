import test from 'node:test'
import assert from 'node:assert/strict'
import { verifyDeploymentUpload } from '../scripts/verify_deployment_upload.mjs'
const manifest = { files: [{ outputPath: 'social-preview.jpg' }, { outputPath: 'assets/legacy.js' }] }
const files = ['preserved/oneride/manifest.json', 'preserved/oneride/files/social-preview.jpg', 'preserved/oneride/files/assets/legacy.js', 'public/robots.txt', 'scripts/frozen_oneride.mjs'].map(path => ({ path }))
test('requires every frozen input in the actual Vercel upload listing', () => {
  assert.deepEqual(verifyDeploymentUpload({ files }, manifest), { frozenInputs: 2, passed: true })
  assert.throws(() => verifyDeploymentUpload({ files: files.filter(f => !f.path.endsWith('social-preview.jpg')) }, manifest), /social-preview.jpg/)
})
test('rejects uploading generated output and missing crawl/build inputs', () => {
  for (const folder of ['dist', 'dist-ssr', 'dist-search', 'dist-ssr-search']) assert.throws(() => verifyDeploymentUpload({ files: [...files, { path: folder + '/index.html' }] }, manifest), /generated output/)
  assert.throws(() => verifyDeploymentUpload({ files: files.filter(f => f.path !== 'public/robots.txt') }, manifest), /public\/robots.txt/)
})
