# Biyaheng Bali evidence and service discovery — 3 December 2026

## Authorized scope

The owner's current request renames the former OneRide portfolio presentation to Biyaheng Bali and adds official Google Play screenshot proof. This supersedes the earlier portfolio presentation freeze. The product application, external repositories, DNS and unrelated infrastructure are outside this release.

## Evidence and continuity

Eight original 1080×1920 WebP screenshots and the official icon were exported from the current Google Play page using Chrome computer use. Source URLs, collection date, bytes and SHA256 values are recorded in `public/projects/biyaheng-bali/provenance.json`. Images show published demo workflows and example values; they do not establish a completed trip, sale or customer outcome. Original source images are unchanged. Smaller 540×960 WebP display copies have separate hashes and reference their original hashes in provenance; full-size originals remain linked. Display copies total 239286 bytes versus 744026 bytes for the originals (68% less).

Visible branding is Biyaheng Bali across the hero, project archive, case study, blog, skills evidence, recruiter metadata and Alex answers. `/projects/oneride`, `/blog/building-oneride-balingasag`, internal IDs and saved shortlist keys remain stable. Previous-name aliases still resolve in Alex.

All original files under `preserved/oneride` and old media remain untouched. Current HTML is rendered from current source. The release restores only the 145 verified archival static dependencies for cached older clients, rather than overwriting the two updated documents with frozen HTML. Historical byte-comparison scripts still describe the old archived release; use current browser tests and `verifyArchiveAssets` for this release.

## Visitor improvements

- Eight-screen keyboard-accessible walkthrough: Home, Fare, Rider, PIN, Tracking, Delivery, Stores and Rider console. Original images open separately, with truthful failed-image states and dated sources.
- Recover failed previews even when an image fails before React hydration, with a controlled delayed-JavaScript regression check.
- Curated Home/Fare/Tracking images for compact homepage and case-study galleries.
- New `/services` overview groups all nine existing service briefs by visitor need and links each to relevant project evidence.
- Service pages have desktop section navigation and a compact native disclosure on mobile.
- Service enquiry links prepare static, editable context in visit memory. Existing subject/message drafts survive; no private content enters URLs, analytics or persistent storage. Visitors review before sending.

## Verification

Local final build: 50 current prerendered routes and 145 retained archival static assets. Original capture verification also checks all 147 source files, including historical HTML. Node tests: 301 passed. Python tests: 2 passed. Dependency audit: zero vulnerabilities. Independent code/provenance/archive review found no remaining actionable issue.

Production browser and visual regression results, deployment identity and after-release performance are recorded in the external release report after verification. Network-failure tests block service workers so their request interception exercises the intended failure; dedicated production tests separately cover service-worker/offline behavior.

## Performance baseline

Fresh production Lighthouse 13.6.0 mobile samples before release: homepage Performance94 / Accessibility97 / Best Practices100 / SEO100; previous project page Performance95 / Accessibility100 / Best Practices100 / SEO100. Both recorded CLS0. Single lab samples vary with execution conditions and are not field Core Web Vitals or ranking evidence.
