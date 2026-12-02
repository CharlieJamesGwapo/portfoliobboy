import React from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import { PassThrough } from 'node:stream'
import App from './App.jsx'

// Render the same route tree used in the browser, after lazy boundaries settle.
// No network calls, effects, private storage or analytics run during this step.
export function renderRoute(pathname) {
  const initialRoute = { pathname, search: '', hash: '' }
  return new Promise((resolve, reject) => {
    let html = ''
    let failure
    const destination = new PassThrough()
    destination.on('data', chunk => { html += chunk.toString() })
    destination.on('end', () => failure ? reject(failure) : resolve(html))
    destination.on('error', reject)
    const stream = renderToPipeableStream(<App initialRoute={initialRoute} />, {
      onAllReady() { stream.pipe(destination) },
      onShellError: reject,
      onError(error) { failure = error },
    })
  })
}
