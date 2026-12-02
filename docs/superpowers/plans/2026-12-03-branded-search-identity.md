# Branded Search Identity Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans inline; request one independent final branch review.

**Goal:** Make BBOY Agency and Charlie James Abejo easy to identify, verify and discover through a proper profile, consistent metadata and measured indexing setup.
**Architecture:** Existing React/Vite prerendered site, one lazy profile route and stable entity IDs. Node-only release notification helpers with encrypted build configuration; no extra browser dependencies.
**Tech Stack:** React18,Vite8,Node24,Playwright,Vercel,Google Search Console,IndexNow.
**Spec:** docs/superpowers/specs/2026-12-03-branded-search-identity.md.

## Tasks
- [x] Add failing tests for profile schema/content, exact-name/brand links, canonical route, safe legacy HTML redirects and IndexNow verification/allowlist failure boundaries.
- [x] Add lightweight search identity data, a substantive ProfilePage with factual work/FAQ and responsive styling; integrate lazy routing, SSR assets, preview rewrites, sitemap, hero/footer/article discovery links and metadata.
- [x] Add host-specific redirects for 51 exact known HTML routes only; retain APIs/assets/verification files and public query state. Copy Google's downloaded verification file.
- [x] Add tested Node-only IndexNow build-file and opt-in submission helpers. Generate notification key privately and store encrypted production configuration. Never log or bundle it; no timers/automation or invented indexing state.
- [x] Review the whole branch independently. Run Node/Python/build, browser/no-JS/mobile/privacy/project checks, redirect checks and upload guard. Preserve all project content/assets/capture hashes.
- [x] Stage and verify production build, push and promote under existing authorization. Check HTTPS/canonicals51routes, redirects/assets/API continuity, security and representative Lighthouse.
- [x] Verify Google HTML ownership in the existing owner account, submit sitemap and request inspection of important URLs where available. Submit canonical routes once through IndexNow and record response accurately. Set GitHub's existing owner website field to https://bboy.agency only.
- [x] Record baseline/processing limits and deployment evidence. No promises of #1 or confirmed indexing without platform evidence.

## Approved rendering follow-up

The owner explicitly authorized restoring all11 previously listed missing files, finishing the rendering fix, testing, pushing and deploying. Ruling: restore only those exact paths from HEAD with exclusive writes and verify their Git bytes; leave other changes intact. The restorations are complete and the 145-asset archive integrity check passes.

The rendering fix makes the decorative scroll update nonurgent and keeps native walkthrough controls disabled until handlers mount. Its delayed-dependency regression was observed failing before the fix and passing afterward. Project narratives and media remain unchanged. A full production-configuration run passes103 tests. A broader E2E run also identified an old all-POST assertion that incorrectly included permitted analytics; the updated check still rejects unintended submissions and verifies that analytics exclude private draft content.

- [x] Restore11 approved files and verify exact Git bytes, archive and upload inputs.
- [x] Rebuild51 routes and pass308 Node,2 Python and103 production browser tests.
- [x] Obtain independent review of the rendering fix and test correction.
Release sequence: finish the broad E2E gate, commit, stage, verify and deploy the same production configuration. Then recheck live rendering, SEO routes, immutable assets, security, performance and GitHub CI. The final release report records the observed deployment and check outcomes.

The broad run additionally reproduced an arcade entry-focus timer overriding a newly opened nested dialog. Removing that delay passed the deterministic clock regression and all three arcade scenarios. Test-fixture corrections also cover on-demand audio loading, six-to18 catalogue expansion and the existing test-only contact challenge.
