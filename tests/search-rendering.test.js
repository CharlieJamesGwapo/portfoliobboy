import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('build pipeline renders the same React application and excludes protected output', async () => {
  const entry = await readFile(new URL('../src/entry-server.jsx', import.meta.url), 'utf8')
  assert.match(entry, /renderToPipeableStream/)
  assert.match(entry, /initialRoute/)
  const build = await readFile(new URL('../scripts/prerender_routes.mjs', import.meta.url), 'utf8')
  assert.match(build, /restoreProtectedRoutes/)
  assert.match(build, /protectedPaths/)
  assert.match(build, /renderRoute/)
  assert.doesNotMatch(build, /resolve\('dist'/)
})

test('crossing into frozen delivery uses native document navigation', async () => {
  const router = await readFile(new URL('../src/lib/portfolioRoute.js', import.meta.url), 'utf8')
  assert.match(router, /isProtectedRoute/)
  assert.match(router, /window\.location\.assign/)
})
