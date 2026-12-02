# Homepage and software-brand release

## Audit and intended result

Search Console showed the homepage as “Crawled — currently not indexed”, with a successful smartphone fetch and crawling allowed. The personal profile is indexed. A non-personalized Google sample showed the personal profile for Charlie James Abejo, while BBOY Agency results primarily described unrelated dance businesses. This is not evidence of a robots, TLS or rendering block, nor a reason to promise a ranking.

Keep the existing homepage, professional headline, navigation destinations, project content, contact form and Alex. Make the software brand unambiguous in the homepage title, visible wordmark, introductory copy, service explanation and entity relationships. Keep the indexed personal profile as the Person's canonical identity. Do not create duplicate brand/location pages, invent an incorporated company or change DNS.

## Execution and verification

1. Add regression coverage for the homepage's Brand entity, distinct personal identity and crawlable brand/service/evidence links; observe the new assertions fail before implementation.
2. Align homepage metadata, app identity and visible brand copy. Retain existing service cards and their working enquiry actions.
3. Run unit tests, production build, all prerendered route checks and browser regressions. Compare archived assets and project source against the starting commit `27a3b4ee8f31c7da91569d345b21ab364e3a0950`.
4. Obtain one fresh review, verify a staged production deployment, push the approved changes and promote the tested release. Verify HTTPS, canonicals, redirects, robots, sitemap, key user journeys and mobile performance on production.
5. Use Search Console's live homepage test and request indexing once after the material update. Record Google's actual response; an accepted request is not confirmed indexing.

Google guidance: [consistent site names](https://developers.google.com/search/docs/appearance/site-names), [recrawl requests](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl). No ranking or indexing guarantees.

## Ledger

- Audit complete. No infrastructure or crawl-control changes are justified by the available evidence.
- Ruling: use the existing service introduction for the brand explanation rather than add a second brand landing page. This keeps the homepage useful and avoids duplicating the indexed personal profile.
- The new identity regression failed against the old homepage title, then passed after the metadata and entity changes.
- Ruling: retain the existing web-app manifest byte-for-byte. The archive collision gate correctly rejected its attempted branding update; preserving historical assets takes precedence over changing this optional install label. No archive checks were weakened.
- Search Console recheck: the homepage still says “Crawled — currently not indexed”, but now associates the submitted sitemap successfully. No additional submission is needed before publishing the changed page.
- The first production browser run passed 104 checks and exposed a viewport-test timing race: it could send a synthetic resize before Alex's effect installed the listener. The test now waits for the initial viewport size, verifies the changed size and polls the original geometry bounds. No runtime change or relaxed bounds; the full suite must pass again before deployment.
- Final local gates: 309 Node tests and two Python tests passed; all 105 production browser checks and 39 focused visitor-flow checks passed on Chromium. Build generated 51 complete routes. All 145 archived static assets (16,083,472 bytes), project source and app manifest are unchanged. Upload validation includes all 147 archive inputs; dependency audit reports zero vulnerabilities.
- Fresh read-only branch review and follow-up review of the viewport-test readiness change found no actionable issues. Mobile screenshots retain the existing layout and both primary actions remain above the fold.
- Production authorization: the owner explicitly requested test, push and deployment in the current task. Stage checks and post-release evidence are recorded outside the public site under the local `bboy-homepage-brand` release artifact directory.
