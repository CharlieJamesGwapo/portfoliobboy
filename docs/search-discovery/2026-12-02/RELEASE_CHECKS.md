# Approved search implementation — release checks

2 December 2026. Source baseline `b0d267ad13071ea71a2b4b12c8f581a4cc86f574`. The owner explicitly approved implementation and production deployment, conditional on successful critical tests. No DNS, provider permissions or unrelated infrastructure changes are included.

## Implemented

Nine service pages: `/services/ai-development`, `/services/ai-automation`, `/services/ai-voice-agents`, `/services/full-stack-development`, `/services/web-application-development`, `/services/mobile-app-development`, `/services/saas-mvp-development`, `/services/custom-crm-development`, `/services/business-process-automation`.

Each has a distinct buyer problem, practical scope, relevant documented evidence, working approach, limitations, native FAQs, related services and existing enquiry/booking/Alex actions. The brand is Charlie James Abejo's professional brand, without invented company, staff, office, review or outcome claims. International enquiries use one English architecture; there are no duplicate location pages or unsupported regional targeting.

The same React application now generates initial HTML for 47 nonprotected routes. Lazy route CSS and module preloads come from the client manifest; the browser hydrates without duplicate content. URL-driven project filters/product/voice tabs synchronize after deterministic initialization. The current design, theme, animations and existing workflows are retained. Article images receive measured intrinsic dimensions. Contact submission remains unavailable before JavaScript initializes, with a POST safeguard and visible email fallback.

Canonical head fields and stable Person/Brand/WebSite/WebPage identities are consistent; services connect to the person provider and visible breadcrumbs, existing articles/projects retain accurate authorship. All49 routes are in the sitemap. The162-query research and private measurement workflow remain available; numerical keyword volume/difficulty and unavailable search metrics are not fabricated.

## Verified before publication

- Production build succeeds in isolated `dist-search`; original main/dist unchanged.
- 287 JavaScript tests +2 Python tests pass; dependency audit reports0 vulnerabilities.
- Production browser suite:93 pass,1 conditional scheduler test skipped; explicit configured-scheduler rerun:1 pass. Together all94 test cases exercised successfully.
- New no-JavaScript check covers all47 rendered routes;49 sitemap URLs, metadata/canonicals/JSON-LD, nine mobile service pages, native keyboard FAQs and hard-navigation boundary pass.
- Existing contact, Alex text/voice mocks, one-minute timeout/farewell cleanup, transcript, downloads, booking/privacy, project shortlist, keyboard/mobile and health-reporting tests pass. Tests do not send real enquiries or schedule appointments.
- Independent final review: no P0/P1 findings.

## OneRide boundary

Dedicated source/media hashes:10 unchanged, including original main/dist. Eight shared-data snapshots match. Both protected HTML documents and147 static files (16,097,941bytes) are restored exactly and never rendered with the new entry. All16 corruption/collision/closure/offline preservation tests pass. Both direct routes, observed resources, walkthrough/article images and2 native navigations pass. All12 homepage embedded DOM+PNG states match the old production-build preview exactly at390/1440px, without tolerance/alignment.

This proves immutable application artifacts, not an independently deployed OneRide service. Shared hosting/provider APIs are unchanged. The frozen legacy app retains outbound SPA navigation until a new document load; its existing uncached offline fallback can show the cached homepage. See [preservation evidence and limitations](../../../preserved/oneride/README.md).

## Production follow-through

The release operator must verify the pushed commit, READY deployment and production alias, HTTPS/www redirects, all49 URLs, real404s, canonical/schema/sitemap/robots,148 frozen resource hashes, public security headers and browser flows. The managed BotID challenge is a runtime dependency, not an immutable asset. Record actual post-deployment Lighthouse samples alongside the retained10 before samples; report median/range and do not equate Lighthouse SEO100 with indexing or rankings.

Search Console and Bing ownership verification/submission remain pending account access. Prefer an existing property or permitted non-DNS verification method under this task's no-DNS boundary. Submit `https://bboy.agency/sitemap.xml`, export the initial query/impression/click/index reports and fill the reporting template once data is available. No improvement in search visibility is claimed before those measurements exist.

## Cloud packaging correction

The first cloud build failed closed because `.vercelignore` excluded the frozen `social-preview.jpg`. The exact preserved input is now explicitly included; generated output folders are excluded from source upload. `vercel deploy --dry --prod` confirms all148 frozen inputs are included. `node scripts/verify_deployment_upload.mjs UPLOAD_REPORT.json` checks the actual CLI file listing, and unit/preservation checks are included in CI. The owner requested completion after the reported failure; the corrected build must reach READY before production promotion.

## Public-browser refinements

Public checks found1:1 dark-theme contrast on the service booking/Alex links; scoped theme colors now restore readable actions, with all9 service pages tested against4.5:1 minimum contrast. A remote navigation assertion now waits for the actual legacy module tag before checking it. The first148-file audit also exposed a capture classification error: one Vercel-managed BotID challenge had been included as a static file. Only the exact managed c.js/p.js endpoints are now runtime dependencies; all147 static records/hashes are unchanged. The original25,206-byte script and complete record remain archived, not deleted. The parser still rejects arbitrary missing JavaScript dependencies.

## Measured performance follow-through

The interim production Lighthouse samples exposed a485,296-byte lazy PNG as Zalio's LCP image. Its nonprotected case-study branch now uses the existing59,158-byte WebP with identical1440×900 dimensions, eager loading and high fetch priority. The original PNG, WebP and OneRide media are unchanged. Navigation/head fields now use a lightweight shared service-metadata module; full service briefs load with the service page. A browser regression test checks actual eager JavaScript bodies and initial image attributes. Before/after measurements are taken again after the final production deployment; the interim measurements are retained separately rather than discarded.
