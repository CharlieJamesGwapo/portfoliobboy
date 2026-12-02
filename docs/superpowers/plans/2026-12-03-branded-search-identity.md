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
- [ ] Stage and verify production build, push and promote under existing authorization. Check HTTPS/canonicals51routes, redirects/assets/API continuity, security and representative Lighthouse.
- [ ] Verify Google HTML ownership in the existing owner account, submit sitemap and request inspection of important URLs where available. Submit canonical routes once through IndexNow and record response accurately. Set GitHub's existing owner website field to https://bboy.agency only.
- [ ] Record baseline/processing limits and deployment evidence. No promises of #1 or confirmed indexing without platform evidence.
