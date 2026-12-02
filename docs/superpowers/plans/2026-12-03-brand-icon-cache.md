# Brand icon and request efficiency implementation plan

> **For agentic workers:** Use superpowers:executing-plans inline, with one fresh-context final review.

**Goal:** Give BBOY Agency a recognizable, crawlable icon and reduce unnecessary repeat media requests without weakening freshness, privacy, or the existing portfolio.

**Architecture:** Retain the Vite/React prerendered site and its 51 canonical routes. Add small original vector-based brand assets and a current web manifest at new stable URLs; keep every frozen original asset intact. Register a separate current worker at the same root scope and respect response freshness before revalidating media.

**Tech stack:** React, Vite SSR/prerender, native Service Worker/Cache APIs, Node tests, Playwright Chromium, Vercel.

## Audit and design

The screenshot's globe is Google's fallback. Existing favicon files are a portrait; valid tags already exist, so absence in Google is not proof of a blocked or missing icon. Google controls processing and display. A bold geometric B in the site's teal/dark palette will be clearer at search-icon sizes than the portrait. Provide PNG sizes 96, 180, 192 and 512, with an SVG source; do not add a font or runtime image library.

Current metadata, canonicals, nine substantive service pages, case studies, native question/answer sections and robots are already present. Strengthen the factual Brand logo relationship and remove the ambiguous standalone BBOY alternative; retain the canonical name and domain. Clarify the existing brand answer. Do not add invented companies, ratings, results, duplicate location pages, keyword lists or purported AI-ranking markup. No extra AI file is required by Google's guidance.

The existing media worker fetches with no-cache even on every fresh cache hit. Current pages and the résumé correctly prefer the network; APIs and private responses are excluded. Improve media reuse within max-age, bounded at one hour for images and one day for fonts. Account for response Age/Date, handle missing/invalid timestamps conservatively, honor no-cache/must-revalidate and keep stale public media available during permitted offline fallback. Preserve bounded eviction and visitor-approved worker activation.

The old sw.js, manifest and icons belong to the frozen archive. New URLs avoid changing that archive: /portfolio-sw.js, /site.webmanifest and /brand/*. Use the same root registration scope, retain old files and retain the update banner rather than forcing reloads during a draft.

Traffic metrics are aggregate technical requests, including tests and crawlers. They are not unique visitors or proof of abuse. Do not block crawlers, change DNS, alter provider accounts or weaken privacy/security. Keep OneRide/Biyaheng Bali project content/media unchanged.

## Work and gates

- [x] Add failing tests for recognizable icon declarations, PNG dimensions/budget, Brand logo and manifest consistency; implement the assets and identity updates.
- [x] Add failing freshness tests against the currently registered worker. Implement the new worker and registration/headers. Keep HTML, résumé, APIs and failed-cache behavior covered.
- [x] Add a browser proof using real worker-controlled requests: warm an image/font, repeat them with zero extra worker network requests, then verify stale refresh and fresh homepage/contact paths.
- [x] Run unit suites, production build, all production browser tests, focused visitor flows, archive/upload checks and a fresh read-only review. Record Lighthouse availability and limitations honestly.
- [ ] Stage production, verify icon MIME/bytes, current worker and important routes. Push and promote under the owner's existing production authorization only after checks pass. Recheck live routes, security, icons, freshness and production commit/CI.
- [ ] Obtain production Lighthouse measurements once hosting is restored. The current live request returns 402; no score is available for this release.
- [ ] Request a homepage recrawl once for the material icon update. Distinguish accepted requests from Google's eventual icon display and AI-search selection.

## Sources

- https://developers.google.com/search/docs/appearance/favicon-in-search
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
- https://playwright.dev/docs/service-workers

## Ledger

- Root implements inline; current authorization covers changes, tests, push and deployment. No new account permissions or infrastructure changes are needed.
- Original archive assets must stay byte-for-byte intact. No gate will be relaxed to permit branding changes to those paths.
- New freshness assertions failed against the registered legacy worker, then passed after the current worker was implemented. The icon is an original SVG-derived monogram; no portrait or project imagery was edited.
- Local build passes for all 51 routes; 321 Node tests and two Python tests pass. All 145 archived static assets, legacy worker/manifest/icons and project source remain unchanged.
- Browser-fixture correction: Vite preview now mirrors vercel.json public media/font headers. This exercises real HTTP, worker fetch and Cache API behavior without browser route mocks (which disable HTTP cache and alter request semantics). Use a static robots document for legacy-worker setup; the old offline document intentionally reloads when online.
- Production blocker discovered before any new deployment: both canonical and legacy domains and /api/health return HTTP 402 with DEPLOYMENT_DISABLED. The Vercel dashboard explicitly reports the account suspended and offers Reactivate Pro. No subscription, payment, DNS or account changes were made. Complete local verification and branch preservation; do not update production main, deploy or request Google recrawling while public hosting remains disabled.
- Review found a missed-installing-worker race in the existing registration flow. New tests failed first, then passed after observing already-installing workers and replaying a pending update to a late-mounted notice. Activation still requires the visitor's choice. Fresh review confirms the issue resolved without further findings.
- Add the new icon, freshness and registration tests to the existing GitHub security workflow so the regression coverage persists after this release.
- Final local validation: 323 Node tests plus two Python tests; 108 production-build Chromium browser checks; 39 focused browser checks; 51 complete prerendered routes; zero dependency vulnerabilities; all 147 archive inputs included in the upload listing. Fresh reviewer found no remaining issues.
- Browser cache proof: six fresh image/font reads after warming caused zero additional worker network requests, with identical SHA-256 bytes; one expired image caused one refresh. A legacy-worker update waits for consent and preserves a typed, unsent contact draft.
- Production branch remains unchanged while account restoration is pending. Preserve the completed release on a dedicated codex feature branch. Do not manufacture live performance scores, traffic reductions, Google favicon display or AI-search placements.
