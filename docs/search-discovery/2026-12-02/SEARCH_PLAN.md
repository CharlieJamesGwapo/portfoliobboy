# BBOY Agency search discovery — proposed implementation plan

Prepared 2 December 2026. **Status: audit and design for owner approval; application implementation is not approved by this document.** Production publication, commits, external profile edits and search-account verification remain separate approval gates.

## Decision proposed

Implement a staged search foundation and all nine useful service pages on the existing Vite/React portfolio. Keep the current visual identity, animations, mobile interactions, Alex, booking, enquiry handling and private-message protections. Treat BBOY Agency as Charlie James Abejo's professional brand; do not imply an incorporated company, team or overseas office.

The intended result is accessible, evidence-backed public information that search systems can retrieve and people can evaluate. No indexing, citation, knowledge-panel or ranking outcome is guaranteed. Google states that its AI search features use the usual search foundations and need no special AI schema or text file. [Google AI features](https://developers.google.com/search/docs/appearance/ai-features).

## Evidence before implementation

- All 40 published routes return metadata but no page text, headings or links inside their initial HTML. The current prerender script replaces head fields only. Google can render JavaScript; reliance on a later rendering step is a discovery/retrieval risk, not proof that Google cannot index the site. [Technical audit](technical/technical-audit.md), [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).
- Sitemap URLs, unique canonicals and HTTPS/www redirects generally pass. Sampled nonexistent URLs return genuine 404s. Keep these working behaviors.
- The 162-query research file contains 18 exact sampled searches and 144 explicitly derived hypotheses. All numerical keyword difficulty and volume are unavailable. Opportunity tiers express relevance/proof judgments, not measured ranking probabilities. [Keyword research](keywords/methodology.md).
- Three mobile homepage Lighthouse runs scored 63/95/97: median 95, not a before/after improvement. Zalio mobile has roughly 5-second median LCP. Cold-path layout shifts appeared in sampled case-study/article runs; repeated medians and maxima are preserved. Lighthouse SEO scores of 100 do not establish indexing or authority. [Lab baseline](baseline/BASELINE.md).
- Google Search Console shows a welcome/setup screen for the inspected Chrome session; Bing Webmaster Tools is unauthenticated. This does not establish absence in every account. No search impressions, clicks, index totals, field INP or ranking baseline can currently be verified from those sessions.
- Existing PostHog instrumentation counts anonymous actions, uses a fresh ID per action and does not capture pageviews, referrers or visitor journeys. Owner-only aggregate counts are stored outside the repository. They cannot be converted into qualified leads or visitor conversion rates.

## Priority and acceptance plan

| Priority | Work | Reviewable result and acceptance |
| --- | --- | --- |
| P0 | Freeze OneRide boundaries | Preserve protected application/repository/deployment boundaries, portfolio case study, associated article, metadata, media, schema and existing behavior before any shared build changes. No silent exception. |
| P0 | Serve meaningful HTML | Build-time rendered content for approved non-protected routes from the same factual source as their visible React views. Headings, answers and internal links are present without JavaScript. Hydration/navigation do not duplicate or replace content inconsistently. |
| P0 | Entity and head consistency | Stable Person, Brand and WebSite identifiers; appropriate page-level WebPage, Service, Article and BreadcrumbList relations. Match visible facts, remove stale inherited titles on non-protected pages, validate URLs and JSON-LD. |
| P1 | Nine differentiated service pages | Use existing design components and distinct buyer problems, scope, evidence, limitations, process and FAQs. Each page has relevant contextual links and an existing contact/booking/Alex action. No duplicated city/country pages. |
| P1 | Performance and mobile quality | Improve slow case-study LCP, reserve lazy route/image dimensions and investigate cold-path CLS. Re-run the same lab configurations, publish all samples/ranges and distinguish field data from lab tests. Preserve reduced motion and accessibility. |
| P1 | Search-account baseline and private reporting | Confirm intended owner account, verify the custom-domain property when authorized, submit the correct sitemap, export initial GSC/Bing baselines and create a private reporting workflow. Unknown is not zero. |
| P2 | Experience-led topical content | Optimize existing non-protected articles; draft the eight grounded editorial briefs for author review. Each new article needs original implementation evidence, limitations and any client permission. Publish only approved material. |
| P2 | Profiles and genuine authority | Review consistent GitHub/LinkedIn copy and relevant documentation, then prepare legitimate community/publication contributions. External edits and messages require specific approval. No manufactured reviews or link purchases. |

## Proposed service destinations

| Page | Distinct purpose | Initial evidence |
| --- | --- | --- |
| `/services/ai-development` | AI features inside real products: tool contracts, structured outputs, evaluation and human review | Alex/Hasti, BBOY, development-stage AgentForge with status caveat |
| `/services/ai-automation` | AI-assisted operational decisions, extraction and routed follow-up | Alex/Hasti, documented n8n/CRM work; Make/Zapier remain offered options |
| `/services/ai-voice-agents` | Real-time conversations, call lifecycle, SIP, consent and handoff | Alex/Hasti public callback experience and clearly labeled illustrative recordings |
| `/services/full-stack-development` | End-to-end architecture and technical ownership across interface, API and operations | Zalio CRM, OMJI billing, documented modernization work |
| `/services/web-application-development` | Accessible browser workflows, roles, data and admin tools | IdeaLink, MOIST alumni, web/POS project records |
| `/services/mobile-app-development` | Mobile booking workflows, API integration and reliable synchronization | Mobile-booking record and documented Expo experience; OneRide excluded |
| `/services/saas-mvp-development` | Scoped SaaS product discovery, tenant boundaries, roles and a reliable first release | CRM/fintech/independent-product architecture; no unsupported revenue or shipped-integration claims |
| `/services/custom-crm-development` | Lead lifecycle, inboxes, SLA alerts, forms, retention and scheduling | Zalio CRM contribution; public website imagery does not expose its private CRM |
| `/services/business-process-automation` | Process mapping, deterministic triggers, retries, reconciliation and human exceptions | n8n, GoHighLevel imports/connectors, integration and operations records |

These are proposed pages, not already published URLs. Each service page is the primary destination for its related query cluster. Editorial and project evidence supports the service without creating a new page for every keyword. [Detailed briefs](SERVICE_PAGE_BRIEFS.md).

## OneRide preservation architecture

The current universal build changes a shared JavaScript entry whenever unrelated application code changes. Merely skipping OneRide's metadata loop is therefore insufficient under a strict preservation requirement.

Before implementation, retain the live `/projects/oneride` and `/blog/building-oneride-balingasag` HTML and their referenced asset/dependency graph, or establish another provably equivalent frozen delivery boundary. Keep dedicated source/media hashes, shared OneRide data snapshots and browser contracts. The local `dist` entry filename differs from live, so existing local output is not the authoritative live snapshot.

Develop in an isolated checkout with a new build-output directory. Do not run the current hardcoded `dist` prerender script unmodified in the main checkout: it would overwrite the protected OneRide output. Protected paths must be explicitly excluded from new rendering and retained through the proven frozen-delivery mechanism. Validate the untouched main checkout/output against the baseline after each build step.

OneRide applications, repositories and deployments remain read-only. Do not optimize its article, project metadata, case-study text, images or interactions, add new keyword targets for it, or route its dedicated portfolio pages through the new renderer. Before changing homepage rendering, capture its existing embedded OneRide subtrees in initial and interactive states, including markup, fixed IDs/attributes, text, selected controls, image URLs and gallery behavior. Require matching subtree snapshots and visual/interaction checks, rather than treating semantic similarity alone as preservation. No new SEO wrappers, copy, links or schema for that content. Public transport timestamps/deployment headers are not content evidence; document any shared hosting constraints rather than assuming permission to alter them.

**Stop gate:** if the frozen pages/assets or embedded subtrees cannot be retained safely, pause that implementation step for an explicit owner decision. A release additionally requires demonstrated deployment isolation for the protected OneRide delivery boundary. If that cannot be demonstrated, production remains blocked even when content hashes match. Production approval does not implicitly waive this read-only boundary. Do not normalize away changed dependency hashes and call the deployment unchanged. [Protection evidence](technical/technical-audit.md).

## Rendering and navigation design

Keep Vite/React and the current lightweight router. Add a build-time rendering path for approved marketing/service/article content using shared JSX/data. Prefer real HTML and compatible hydration/progressive enhancement over separate bot-only output. Do not introduce user-agent-dependent content, hidden keyword blocks or a framework migration merely for SEO. Preserve actual 404 responses and existing hashes/query links.

Use the existing heading system, typography, palette, responsive spacing and reduced-motion behavior. Reserve space for delayed route content and give article images known dimensions. New service actions prepare an editable enquiry using existing controls; they do not auto-send messages. Private conversation/form state stays out of URLs, markup, structured data, logs and reports.

## Entity, international and AI-search design

Proposed visible positioning: **BBOY Agency — software development and automation by Charlie James Abejo, based in Cebu City, Philippines.** Use Charlie as the provider and author. Separate the Agency Brand from the BBOY macOS product. Person `brand` and Service `provider` can express these relationships without invented legal-company claims. [Schema.org brand](https://schema.org/brand), [Schema.org Service](https://schema.org/Service).

Use one factual English service architecture for the Philippines and remote Australia/US/UK enquiries. No overseas addresses, local staff claims, fabricated regional clients, cloned location pages or `hreflang` until genuine alternate regional/language content exists. Confirm meeting/contract scope during discovery. No LocalBusiness/ProfessionalService location claim or Business Profile without eligibility evidence.

Use visible concise answers and real examples. Preserve eligibility distinctions: ordinary FAQs need not receive FAQPage rich-result markup. An optional curated `llms.txt` guide is lower priority and is not an indexing/ranking guarantee. Distinguish AI search crawling from model-training controls, and do not change training/grounding preferences without owner review. [Authority and crawler strategy](authority/entity-international-ai-strategy.md).

## Measurement and evaluation

Use Google Search Console/Bing for queries, impressions, clicks, CTR, average position and index reports when the intended accounts are verified. Keep branded/non-branded definitions explicit and avoid treating ambiguous `bboy` dance queries as confirmed brand traffic. Bing AI citations, where available, differ from clicks and rankings. [Google Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start), [Bing AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c).

Keep reporting private. Proposed additional referral measurement uses a closed source-category enum, never raw referrer URLs, visitor IDs, message text or form data; honor DNT/GPC. Identify only observable AI referrals, not all AI discovery. Keep event totals, confirmed appointments and manually qualified leads as separate measures. Do not derive visitor conversion rates from the current random-per-event contract. [Reporting workflow](MEASUREMENT_WORKFLOW.md).

Lighthouse targets remain performance 90+, accessibility 95+, best practices 95+ and SEO 100 where achievable without design/functionality sacrifices. Report medians and outliers; field LCP/CLS/INP require real-user data, not a relabeled lab proxy. A better lab score is not proof of ranking gains.

## Publication gates

1. Owner approves this design and scope for local implementation.
2. Implement approved code/content locally; retain all OneRide protection evidence.
3. Run applicable unit/security checks, static metadata/schema/link/sitemap tests, no-JavaScript and browser flows, mobile/keyboard/reduced-motion checks, an isolated-output production build and repeated Lighthouse comparisons. First prove that the build does not overwrite protected output and that the protected deployment boundary is isolated. The repository currently has no lint or TypeScript-check script; do not invent a passing result for one.
4. Present local diffs, preview/content drafts and before/after evidence. Request production approval for the exact release.
5. Only after that approval, commit/push to the verified repository and deploy the verified portfolio project. Check matching commit, CI, READY deployment, aliases and live behavior separately.
6. External profile publication, outreach, article publication, ownership verification or new account/API permissions receive their own concrete approval when needed. Never report external indexing or AI recommendations without evidence.

## Owner decision

Approve this complete scoped design for local implementation, or identify a scope correction. This is not a request to publish or to relax OneRide protection.
