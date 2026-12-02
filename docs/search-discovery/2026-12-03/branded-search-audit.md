# Branded search audit and release scope

Date: 3 December 2026 (Asia/Manila).

## Baseline before this release

The production site has 50 crawlable, canonical routes and nine substantive service pages. It already publishes robots.txt, a sitemap, documented case studies and engineering articles. This audit does not establish a measured Google ranking or search-volume baseline.

A dedicated page explaining Charlie James Abejo's identity and relationship to BBOY Agency was missing. The shared Person name used an initialed spelling, the site-name declaration combined brand and person, article authors did not link to a personal profile, and the owner's GitHub website field was blank.

Search discovery samples returned legitimate LinkedIn profiles and cached older portfolio references. Search results vary with location, time and personalization; a sampled search is not proof of indexing status or an average position. Two LinkedIn profile URLs appeared; neither account was modified.

In the signed-in Google Search Console owner account, https://bboy.agency/ required ownership verification. Google's actual downloaded HTML proof is included unchanged in public/. Bing Webmaster Tools was signed out. No impression, click, CTR, lead or ranking increase is claimed. New-property reporting can remain unavailable while processing.

## Priority work in this release

1. Add /charlie-james-abejo with the actual developer's portrait, factual experience, official profiles, concise identity answers and documented work links. Keep the résumé and contact routes available.
2. Connect ProfilePage.mainEntity to the stable existing Person ID. Use the exact public name, legitimate spelling variants, official sameAs links and the BBOY Agency Brand relationship. Retain Brand rather than inventing an organization or office.
3. Use BBOY Agency as the WebSite and Open Graph site name; use the exact person and brand in the homepage title and visible identity links. Link article bylines, the homepage and footer to the profile.
4. Consolidate only the 51 exact known HTML routes on portfoliobboy.vercel.app with permanent redirects to their canonical bboy.agency paths. Preserve query parameters; retain APIs, media, assets and verification files on the old host.
5. Publish Google's actual HTML verification file and then complete ownership verification and sitemap submission in the existing account when available. No DNS change is required.
6. Add tested, opt-in IndexNow notification tooling. Keep its build setting out of source and browser bundles; generate the intentionally public verification file and verify it before notification. Submit only canonical public routes. A successful notification does not establish indexing or rankings.
7. Set only the existing owner's GitHub website field to https://bboy.agency. Do not change identity, biography, other repositories or account permissions.

## Validation and release gate

Run Node/Python tests, the prerendered production build, mobile/desktop/no-JavaScript browser checks, Alex/contact/project regressions, archive hashes and deployment-upload checks. Review the branch independently and correct any material findings before committing. Stage with production configuration, verify the staged output, then push and promote under the owner's existing explicit approval. Check live canonicals, all 51 routes, sitemap, robots.txt, redirect scope, security headers and representative Lighthouse results. Store exact deployment and submission evidence in the release artifacts, without private messages or credentials.

Project text, screenshot sources and immutable historical capture assets are outside this change. No paid backlinks, fabricated credentials/reviews/results, keyword stuffing, location doorway pages, new tracking or special AI-search claims are introduced.

## Measurement after submission

Use Search Console for actual indexed-page status, impressions, clicks, CTR and average position, grouped by the exact-name/brand queries and separately by non-branded service queries. Establish the first available complete reporting period before comparing later periods. Retain existing privacy-safe lead/booking analytics; do not put enquiries or transcripts in reports. Bing Webmaster Tools still requires its own signed-in dashboard access if account-based reporting is desired. IndexNow provides a notification receipt, not a replacement for measurement.

Next content work should improve documented engineering evidence and consistent legitimate professional links. Do not create more near-duplicate brand/location pages. Rankings and AI citations remain determined by each search system.

## Primary guidance

- [Google site names](https://developers.google.com/search/docs/appearance/site-names)
- [Google ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Google AI features and websites](https://developers.google.com/search/docs/appearance/ai-features)
- [Google redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
- [Vercel redirects](https://vercel.com/docs/routing/redirects)
- [IndexNow protocol](https://www.indexnow.org/documentation)

## Observed search-engine submission results

Google HTML-file ownership verification succeeded in the existing owner's account. The sitemap status is **Success**, with **51 discovered pages** and zero discovered videos. Both the homepage and /charlie-james-abejo indexing requests were accepted into Google's priority crawl queue. At inspection time the homepage was **Discovered - currently not indexed** and the new profile was **URL is unknown to Google**. These are point-in-time inspection results, not a promise of later indexing or position. Search performance reports are processing.

The opt-in IndexNow call submitted the same 51 canonical routes and returned HTTP202. This acknowledges receipt; verification or processing can still be pending. It does not establish indexing. The GitHub website field now points to https://bboy.agency; profile name, biography and social-account entries were left intact. The existing GitHub CLI lacked profile-write scope, so the website field was saved through the signed-in browser without expanding credential permissions.

A live browser check exposed an early-scroll Suspense hydration race on the walkthrough. A nonurgent scroll update and native disabled controls until their handlers mount address the race. A delayed-dependency regression check covers it. Project narratives, source screenshots and historical capture assets remain unchanged.
