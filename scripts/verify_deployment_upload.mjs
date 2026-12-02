import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

export function verifyDeploymentUpload(report, manifest) {
  if (!Array.isArray(report.files) || !manifest.files?.length) throw new Error('Invalid upload listing or frozen manifest')
  const included = new Set(report.files.map(file => file.path))
  for (const path of ['preserved/oneride/manifest.json', 'public/robots.txt', 'scripts/frozen_oneride.mjs', ...manifest.files.map(file => `preserved/oneride/files/${file.outputPath}`)]) {
    if (!included.has(path)) throw new Error(`Vercel upload missing required input: ${path}`)
  }
  for (const path of included) if (/^(?:dist|dist-ssr|dist-search|dist-ssr-search)\//.test(path)) throw new Error(`Vercel upload includes generated output: ${path}`)
  return { frozenInputs: manifest.files.length, passed: true }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = JSON.parse(await readFile(process.argv[2], 'utf8'))
  const manifest = JSON.parse(await readFile(new URL('../preserved/oneride/manifest.json', import.meta.url), 'utf8'))
  console.log(JSON.stringify(verifyDeploymentUpload(report, manifest)))
}
