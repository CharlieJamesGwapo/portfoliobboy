import { defineConfig, loadEnv } from 'vite'
import { resolveBookingConfiguration } from './src/lib/booking.js'
import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// The resume lives at the repo root with a name we don't want in the URL, so
// it is copied to a stable public route at build time. Certificate images are
// now pre-optimised WebP files in public/certificates/ and need no plugin.
const verifiedAssets = [
  {
    route: '/charlie-james-abejo-resume.pdf',
    source: resolve(process.cwd(), 'ABEJO_CHARLIE_JAMES_RESUME.pdf'),
    contentType: 'application/pdf',
    contentDisposition: 'inline; filename="charlie-james-abejo-resume.pdf"',
  },
]

function verifiedAssetPlugin() {
  let isBuild = false
  const serveAsset = (request, response, next) => {
    const route = decodeURIComponent(request.url?.split('?')[0] || '')
    const asset = verifiedAssets.find((item) => item.route === route)
    if (!asset) {
      next()
      return
    }

    response.statusCode = 200
    response.setHeader('Content-Type', asset.contentType)
    if (asset.contentDisposition) response.setHeader('Content-Disposition', asset.contentDisposition)
    response.end(readFileSync(asset.source))
  }

  return {
    name: 'verified-portfolio-assets',
    configResolved(config) {
      isBuild = config.command === 'build'
    },
    configureServer(server) {
      server.middlewares.use(serveAsset)
    },
    configurePreviewServer(server) {
      // Exercise real service-worker caching locally with the deployed public
      // media/font headers. Browser route mocks disable Chromium's HTTP cache
      // and change Request.cache, so they cannot prove normal cache reuse.
      const rules = JSON.parse(readFileSync(resolve(server.config.root, 'vercel.json'), 'utf8')).headers
      const cachePolicy = source => rules.find(rule => rule.source === source)?.headers.find(header => header.key === 'Cache-Control')?.value
      server.middlewares.use((request, response, next) => {
        const pathname = request.url?.split('?')[0] || '/'
        if (!['GET', 'HEAD'].includes(request.method) || pathname.startsWith('/api/') || pathname.startsWith('/assets/')) return next()
        const mime = { png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', ico: 'image/x-icon', woff2: 'font/woff2' }
        const extension = pathname.split('.').at(-1)?.toLowerCase()
        if (!mime[extension]) return next()
        const root = resolve(server.config.root, server.config.build.outDir)
        const file = resolve(root, '.' + pathname)
        if (!file.startsWith(root + '/') || !existsSync(file)) return next()
        const policy = cachePolicy(pathname.startsWith('/fonts/') ? '/fonts/(.*)' : '/(.*)\\.(png|webp|jpg|jpeg|svg|ico|pdf|woff2)')
        if (!policy) throw new Error('Missing public preview cache policy')
        response.setHeader('Cache-Control', policy)
        response.setHeader('Content-Type', mime[extension])
        response.end(request.method === 'HEAD' ? undefined : readFileSync(file))
      })
      server.middlewares.use(serveAsset)
      // Vercel rewrites these URLs to generated static documents. Mirror that
      // mapping in local production preview so crawlers receive route metadata
      // before React loads, rather than the generic SPA fallback document.
      server.middlewares.use((request, response, next) => {
        const pathname = request.url?.split('?')[0] || '/'
        if (!/^\/(?:charlie-james-abejo|projects(?:\/[a-z0-9-]+)?|blog(?:\/[a-z0-9-]+)?|services(?:\/[a-z0-9-]+)?|lab)\/?$/.test(pathname)) return next()
        const file = resolve(server.config.root, server.config.build.outDir, pathname.replace(/^\//, ''), 'index.html')
        if (!existsSync(file)) return next()
        response.setHeader('Content-Type', 'text/html; charset=utf-8')
        response.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
        response.end(readFileSync(file))
      })
    },
    buildStart() {
      if (!isBuild) return
      verifiedAssets.forEach((asset) => {
        this.emitFile({
          type: 'asset',
          fileName: asset.route.slice(1),
          source: readFileSync(asset.source),
        })
      })
    },
  }
}

// Vercel serves this public function in production. Mirror only this exact
// read-only route in local previews; private contact/analytics APIs stay remote.
function githubActivityPreviewPlugin() {
  const serveActivity = async (request, response, next) => {
    if (request.url?.split('?')[0] !== '/api/github-activity') return next()
    try {
      const { default: handler } = await import('./api/github-activity.js')
      const adapter = {
        setHeader: (name, value) => response.setHeader(name, value),
        status(code) { response.statusCode = code; return this },
        json(value) {
          response.setHeader('Content-Type', 'application/json; charset=utf-8')
          response.end(JSON.stringify(value))
        },
        end: () => response.end(),
      }
      await handler(request, adapter)
    } catch {
      response.statusCode = 503
      response.setHeader('Cache-Control', 'no-store')
      response.setHeader('Content-Type', 'application/json; charset=utf-8')
      response.end(JSON.stringify({ error: 'GitHub activity is temporarily unavailable' }))
    }
  }
  return {
    name: 'public-github-activity-preview',
    configureServer: server => { server.middlewares.use(serveActivity) },
    configurePreviewServer: server => { server.middlewares.use(serveActivity) },
  }
}

export default defineConfig(({ mode }) => ({
  define: {
    __PORTFOLIO_BOOKING_URL__: JSON.stringify(resolveBookingConfiguration(loadEnv(mode, process.cwd(), 'PORTFOLIO_BOOKING_URL').PORTFOLIO_BOOKING_URL)),
  },
  plugins: [react(), verifiedAssetPlugin(), githubActivityPreviewPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // Assets below this size are inlined as data URIs, saving a request.
    assetsInlineLimit: 2048,
    reportCompressedSize: false,
    // The arcade chunk (Three.js + the eight games) is deliberately large and
    // is only fetched when someone opens the interactive lab. It never touches
    // the landing page, so the default 500 kB warning is just noise here.
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      output: {
        // Long-lived vendor chunks. Everything named here is either on the
        // critical path already (React) or reached exclusively through dynamic
        // imports (three.js, r3f), so naming them does not pull anything new
        // into the entry's preload graph — it only stops unrelated code from
        // sharing a cache key.
        //
        // three.js is the one that matters. It is used by the hero's WebGL
        // upgrade and by six of the arcade games; left to the default chunker
        // it was inlined into the arcade's data chunk, which meant ~960 kB
        // re-downloaded whenever a game or a line of game data changed, and no
        // reuse at all between the hero and the arcade. Pinned, it is fetched
        // once and then served from cache for every other consumer.
        //
        // Expressed with rolldown's `codeSplitting` rather than the legacy
        // `manualChunks` callback: under the compat callback rolldown merged
        // `three-vendor` back into `r3f-vendor`, because a group below its
        // minimum size gets folded into the chunk that pulls it in. Declaring
        // `minSize: 0` per group is what actually keeps them apart.
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
              minSize: 0,
            },
            {
              name: 'three-vendor',
              test: /[\\/]node_modules[\\/]three[\\/]/,
              priority: 20,
              minSize: 0,
            },
            {
              name: 'r3f-vendor',
              test: /[\\/]node_modules[\\/]@react-three[\\/]/,
              priority: 10,
              minSize: 0,
            },
          ],
        },
      },
    },
  },
}))
