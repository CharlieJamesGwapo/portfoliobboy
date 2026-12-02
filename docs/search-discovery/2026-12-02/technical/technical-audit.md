# Technical search discovery audit — 2026-12-02

Audit only. Source HEAD `b0d267ad13071ea71a2b4b12c8f581a4cc86f574`. Public GET capture: **2026-12-02 06:20:37 UTC / 14:20:37 Asia/Manila**. No application changes, builds, package installation, submissions, microphone requests, commits, deployment, or cloud configuration changes were made. Existing untracked `output/pdf/Charlie_James_Abejo_Resume_SDE_II.pdf` and `tmp/` were preserved.

## Raw HTML and crawlable content

**P0: the existing “prerender” emits metadata, not rendered page content.** All **40/40** route URLs imported from `src/data/routeMetadata.js` returned HTTP 200, but each contained `<div id="root"></div>` with **0 inner bytes, 0 H1 elements, 0 main elements, 0 anchor elements, and empty visible body text**. This includes the homepage, `/projects`, all 20 project routes, `/blog`, all 16 blog articles, and `/lab`. Route-specific titles and JSON-LD exist in the head; article prose and navigation do not exist in initial HTML.

Evidence: `public-get-evidence.json` retains response headers, status, byte length, SHA-256, parsed head/body measurements and capture path for every request; `route-audit-matrix.json` provides the compact per-route checks. Raw `.html` captures are alongside this report. The home response is 6,547 bytes; `/projects` 6,568 bytes; `/blog/building-alex-ai-voice-agent` 7,400 bytes. These are raw document lengths, not transfer-size or performance scores.

Cause: `index.html:130` supplies the empty root; `scripts/prerender_routes.mjs:8–22` copies the built shell and substitutes only head fields; `src/main.jsx:55` uses `createRoot(...).render()`, with client routes/lazy page imports in `src/App.jsx:29–33,299–301`. Existing meaningful React anchors are present in source (`Projects.jsx:181`, `BlogPage.jsx:24`, `BlogPostPage.jsx:90`, `CaseStudyPage.jsx:182`) but require JavaScript execution to reach the response DOM.

Recommendation after approval: render the **same visible components and factual content** into initial HTML for explicitly allowed routes, then hydrate or progressively enhance without duplicate content or visual changes. Start with `/`, `/projects`, `/blog`, and a small approved non-OneRide page sample; validate route context, nested lazy components, browser-only hooks, suspense and hydration before extending. Do not ship a second hidden SEO-only body. Preserve existing design, anchors, media, assistant, forms and navigation behavior. This is architectural work rather than a metadata patch.

Google can render JavaScript, but its documentation explains that app-shell content depends on rendering and that not every bot executes JavaScript. Therefore this audit establishes a delivery dependency; it does **not** establish that Google has failed to index the site. [Google JavaScript SEO documentation](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

## HTTP status and soft-404 check

**Pass for sampled nonexistent URLs:** GET requests to `/search-audit-nonexistent-20261202`, `/projects/search-audit-nonexistent-20261202`, and `/blog/search-audit-nonexistent-20261202` returned genuine **404**, with Vercel's not-found page. Do not report these as current soft 404s. A later HEAD check also returned 404 for the root sample. Existing `vercel.json:19–37` rewrites named route families to generated documents; it does not declare a universal homepage fallback.

**Risk to verify, not a confirmed Search Console finding:** valid URLs serve an empty shell before JavaScript. Google documents missing main content or failed JavaScript as possible soft-404 causes, but only provider indexing diagnostics can establish actual classification. Preserve genuine 404s in any rendering migration; do not replace nonexistent paths with HTTP-200 homepage output. [Google crawling troubleshooting](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors).

## Robots and sitemap check

Public `robots.txt`: **200**, `User-agent: *`, `Allow: /`, correct `https://bboy.agency/sitemap.xml` declaration. Public sitemap: **200 XML**, **40 unique URLs**, exactly matching the current 40 source routes; all 40 were publicly fetched and returned 200. No sitemap omission or duplicate was measured.

Source nuance: `public/sitemap.xml` has only the homepage, but `scripts/prerender_routes.mjs:24–25` replaces the build output with the complete sitemap. Do not diagnose production from the source public file alone. After approval, use one canonical route inventory for output and sitemap; add `lastmod` only if backed by real content modification dates. Preserve the existing OneRide sitemap entry unchanged. Robots changes are not needed to solve the empty-body issue.

## Canonical and social metadata check

**Pass:** all 40 raw documents have unique titles, descriptions, canonical URLs, OG title/description/URL and Twitter title/description/URL; every canonical matches its requested inventory URL. No missing field was measured. HTTP root and HTTPS `www` root each return **308** with Location pointing to the canonical HTTPS apex. `/projects/` serves 200 and canonicalizes to `/projects`; `/index.html` serves the same homepage bytes and canonicalizes to `/`. There is no demonstrated canonical emergency.

**P2 consistency:** inherited `<meta name="title">` remains the homepage title on **39/40** routes because the generator and client updater do not update it (`index.html:66`, `prerender_routes.mjs:12–16`, `src/lib/routeMetadata.js:6–15`). It is redundant, not the primary HTML title. Update or remove this redundant field only on approved routes. Homepage raw description differs from the description set by the client route metadata (`index.html:67` versus `src/data/routeMetadata.js:13`); consolidate approved home fields to avoid response/render drift.

All routes use `og:type=website` and the same 1200×630 social image. The referenced `/social-preview.jpg` returned **200 image/jpeg, 105,135 bytes**; the Person image `/profile-2026.png` returned **200 image/png, 340,117 bytes**. These are accessibility/availability checks, not visual image review. Optional improvement: accurate article OG type and approved contextual article/project imagery; do not promise ranking benefits or alter OneRide metadata/images.

## Structured-data identity check

All captured JSON-LD blocks parse. Current inventory: **40 Person nodes**, **20 CreativeWork nodes**, **16 BlogPosting nodes**. **No node has an `@id`.** The Person object is copied from `index.html:95`; route nodes are generated in `src/data/routeMetadata.js:27–30`. This is an opportunity for clear entity linking, not evidence of invalid syntax. Project and article authors are embedded fresh Person objects; pages have no explicit WebPage identity, breadcrumb relationship, or central author reference.

**P1 after visible HTML:** add stable owner-controlled IDs to approved Person/WebSite/WebPage/Article/CreativeWork entities, reuse the Person reference, and use BreadcrumbList only where matching visible breadcrumbs exist. Confirm name variants refer to the same real person and keep evidence-backed profile/sameAs links. Keep CreativeWork for general case studies; do not falsely label all projects SoftwareApplication or invent ratings, outcomes, Organization/LocalBusiness facts, publication dates or FAQ content. Schema must describe visible content. Existing article dates and richer eligibility fields require editorial verification. [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

## OneRide preservation gate

OneRide is completely read-only, including existing portfolio references, content, schemas, screenshots, route and generated/deployed output. Apply that protection conservatively to `/blog/building-oneride-balingasag` and its embedded screenshots too.

Captured public `/projects/oneride`: **200, 6,993 bytes**, SHA-256 **`f1d9105fc74f240d98c550ffba7a7660fb73a475189573c68e2c9a6f75e277c5`**. The route's raw HTML is saved. `oneride-local-boundary-sha256.json` freezes dedicated source/media files plus existing local built route. `oneride-shared-data-baseline.json` freezes OneRide's project, case study, preview/story, metadata, schema and blog data extracted read-only from shared modules.

Existing local `dist/projects/oneride/index.html` SHA-256 is **`59b2f76ceea025c0e7b73b3102ec8784538d27a90229565928dcd6afda6220d0`**. It differs from public HTML only in the entry JS URL: local `index-oA-cj2pZ.js`, public `index-DI_SMPGr.js`; see `oneride-local-vs-live.diff`. Do not equate existing local dist with the live deployment baseline.

**P0 release constraint:** merely skipping OneRide in a future route loop is insufficient: Vite builds shared entry/chunk URLs into the route shell, global templates and Person schema currently propagate into it, and OneRide is embedded in shared page components/data. A universal rendering/schema/router update must explicitly exclude `/projects/oneride`, its OneRide blog, and existing embedded OneRide sections. Any permitted eventual release must prove preservation of actual OneRide HTML, assets/dependency behavior and sections; normalized hashes may explain expected build noise but cannot prove byte-for-byte unchanged output. A frozen legacy shell/assets route or independent deployment boundary may be needed. No feasible deployment-level exclusion was established in this audit, and a whole-site Vercel deployment cannot simply be described as “OneRide untouched.” Resolve that constraint before broad implementation or release.

## Verification plan and unknowns

Approved implementation acceptance: public raw HTML exposes the same page H1, visible main text and intended navigation anchors without JavaScript; response and rendered metadata agree; no duplicate body/JSON-LD or hydration errors; all eligible sitemap URLs return 200 with correct canonicals; sampled invalid routes remain 404; pre/post viewport and interaction checks preserve design/functionality; protected OneRide source/data/assets/sections/output pass the baseline comparisons. Build in an isolated output location so baseline dist and protected artifacts are not overwritten during evaluation.

Package scripts actually available (`package.json:9–17`): `build`, `test` (Node plus Python), `test:e2e`, `audit:site-security`, `test:production`, `dev`, `preview`, `deploy`. **No lint or typecheck script exists.** No full suite/build was run for this audit; some existing production tests submit or intercept contact traffic, so do not run a blanket production suite under a GET-only audit. No Lighthouse, PSI, CrUX, Search Console, Bing Webmaster Tools, search ranking, AI citation/answer inclusion, rendered-browser, or real-device result is claimed by this technical artifact. Those require separate explicit evidence. No assumptions about route deindexing, rich-result eligibility or guaranteed rankings follow from these measurements.

Reproduce a raw sample with public read-only requests:

```sh
curl --silent --show-error --include https://bboy.agency/projects/alex-hasti
curl --silent --show-error --include https://bboy.agency/projects/search-audit-nonexistent-20261202
curl --silent --show-error https://bboy.agency/robots.txt
curl --silent --show-error https://bboy.agency/sitemap.xml
curl --head https://www.bboy.agency/
```

Use `source-route-inventory.json` to enumerate the full tested route set. Compare captures and parsed evidence, rather than a browser's Elements view, when verifying initial HTML delivery.
