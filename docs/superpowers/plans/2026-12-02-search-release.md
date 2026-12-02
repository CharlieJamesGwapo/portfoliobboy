# BBOY Agency search release implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to execute this plan.

**Goal:** Publish nine grounded service pages and accessible crawlable portfolio HTML with consistent entities, preserving existing interactions and OneRide.
**Architecture:** Existing Vite/React UI, shared data and build-time server rendering. Protected routes use immutable live HTML and their old asset graph, restored after the new build. Native navigation crosses that delivery boundary.
**Tech Stack:** React 18, Vite 8, Node 24, Playwright, existing Vercel project.
**Spec:** docs/search-discovery/2026-12-02/SEARCH_PLAN.md. Owner approved implementation and production deployment on 2 December 2026.

## Global Constraints
- No DNS or unrelated infrastructure changes. No fabricated claims, overseas offices, credentials or ranking promises.
- Keep OneRide source/data/media and protected live artifacts unchanged. New renderer excludes both protected URLs; old asset graph remains immutable. Check embedded homepage initial and interactive subtrees.
- No real contact, voice or booking submissions in tests. Keep private messages and analytics counts out of repository and reports.
- Build in this isolated checkout with a new output directory. Preserve original checkout and personal untracked files.
- Critical release check failure prevents push/deployment. All publication authorization is already present; no new permission needed for this release.

## Review Focus
Correct no-JavaScript content, route/schema/canonical parity, preservation boundary, accessible mobile UI, existing enquiry/Alex flows, real 404s and production commit/alias correspondence.

## Tasks
1. Freeze protected HTML/assets and source/media/data baselines. Write tests detecting corruption and collisions; prove passing before integrating build output.
2. Create services data and ServicePage UI. First test nine unique slugs, distinct scope/evidence, factual limitations and safe enquiry links; implement and pass.
3. Add stable entity graph and service metadata. First test provider/brand/website identifiers, canonicals, article relationships and exact legacy protected schemas; implement and pass.
4. Add server rendering entry using the same App, route injection and completed lazy boundaries. First test generated content/head/sitemap/robots with JS disabled; implement render pipeline and restore protected artifacts. Hydrate consistently without duplicate UI.
5. Add contextual service links and visible brand identity outside OneRide. Reserve nonprotected article media geometry. Keep image URLs and embedded OneRide markup unchanged.
6. Run unit/Python, static SEO and protection checks, build, complete production browser suite plus service/no-JS/mobile/keyboard checks. Independent review, fix actual defects, rerun affected checks.
7. Only after successful release gates: commit approved files, push existing GitHub main, deploy/promote existing Vercel project, verify HTTPS/redirects/real404/canonical/sitemap/schema/content and OneRide immutable bytes. Repeat comparable Lighthouse samples and report honest medians/ranges.

## Ledger
- Initial main checkout b0d267ad13071ea71a2b4b12c8f581a4cc86f574 clean except audit docs, personal resume and tmp. All remain preserved.
- Isolated managed worktree codex/bboy-search-release created. Audit docs copied; dependencies reused via ignored node_modules link.
- Separate agents own protected delivery, services and entity graph. Root owns renderer/integration and release checks. No commits or deployment yet.
