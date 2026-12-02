import { build } from 'vite'
import { writeIndexNowVerification } from './indexnow_verification.mjs'
import { resolve } from 'node:path'

// Separate server output never enters the public deployment. A fresh release
// output may be selected for local verification without touching main/dist.
const outDir = resolve(process.env.PORTFOLIO_BUILD_DIR || 'dist')
const ssrDir = resolve(process.env.PORTFOLIO_SSR_DIR || 'dist-ssr')
if (outDir === ssrDir) throw new Error('Public and server output directories must differ')
await build({ build: { outDir, manifest: true } })
await build({ build: { ssr: 'src/entry-server.jsx', outDir: ssrDir } })
process.env.PORTFOLIO_BUILD_DIR = outDir
process.env.PORTFOLIO_SSR_DIR = ssrDir
await import('./prerender_routes.mjs')

const verification = await writeIndexNowVerification(outDir, process.env.PORTFOLIO_INDEXNOW_KEY)
if (verification.enabled) console.log('Prepared search-engine notification verification asset.')
