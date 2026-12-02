# Keyword intelligence methodology

Research date: 2026-12-02 (Asia/Manila). Scope: research and planning only for Charlie James Abejo / BBOY Agency at https://bboy.agency/. No application code, publication, account changes, commits, or deployments.

## What this dataset means

The CSV contains **162 unique query hypotheses, 18 per service cluster**. **18 exact queries were submitted to live web search**; 144 were derived from repository-documented delivery and terminology on actual provider pages. A sampled search establishes what the research tool returned for that query at that time. It does not establish meaningful demand, search frequency, indexation of BBOY, stable Google results, a ranking opportunity, or a future conversion rate. Extra exploratory searches informed the research, but only the 18 individually logged exact queries are marked sampled.

The search tool is a general web search interface, not a licensed keyword research dataset or a controlled, logged-in Google session. No country-specific IP, city-level localization, device, personalization state, or Google location setting was controlled. Australian, US, UK, and Philippine modifiers express proposed buyer markets, not verified local search impressions. Search responses mixed provider pages, directories, jobs, news, and documentation. Source notes name observed results without assigning organic positions.

Every numerical keyword difficulty and monthly search volume field is **Unavailable**. No Keyword Planner, Ahrefs, Semrush, paid keyword dataset, Google Search Console query export, impression export, traffic analytics, or conversion export was available to this research task. Missing measurements are not zero. No cost-per-click, ranking position, traffic forecast, expected lead count, or numerical difficulty has been invented.

## Column interpretation

- `query`: candidate phrase; exact spelling is preserved for sampled searches.
- `cluster`: primary ownership among nine service topics. Similar terms should contribute to one useful page, not generate a page per phrase.
- `intent`: editorial classification of likely purpose. Service procurement and commercial investigation can coexist.
- `market`: Cebu and the Philippines are the actual location in the profile. Australia, the US, and UK are **remote service markets**. Global English means no location modifier.
- `commercial_intent`: **estimated**, never measured. High means explicit development, developer, integration, service, cost, or procurement language. Medium means the sampled response was substantially mixed with jobs or documentation. Low means a how-to query. These labels describe wording and sample composition; they are not conversion probabilities.
- `qualitative_opportunity`: an editorial prioritization rubric below, not keyword difficulty or likelihood of ranking.
- `measurement_status` and `serp_sampled`: distinguish sampled searches from derived hypotheses. Sampled never means demand-validated.
- `competitor_positioning`: short cluster-level theme from a primary provider page, coded C01–C09 in source-notes.md. This does not mean that competitor appeared for every row in the cluster.
- `evidence_url`: portfolio context for the matching or adjacent capability. These canonical URLs were mapped from current repository routes, not verified as rendered live pages by this keyword subtask. The web tool could not retrieve the BBOY homepage or the two tried case-study pages. The homepage is used for the private Hasti Client App because it has no dedicated case-study route; the precise local source is in `capacity_basis`.
- `proposed_destination`: a future service URL or an existing article route found in the repository. A proposed URL is not a currently published URL.
- `capacity_basis`: explains the level of support. Similar prior delivery does not prove that every proposed integration or buyer workflow already exists.
- `competitor_source_url` and `serp_sample_reference`: allow the editorial basis and exact sample to be reviewed.

## Opportunity rubric

**P1 - proof led (34 queries):** a specific stack, integration, or operational workflow overlaps the documented delivery. Start by assessing its fit and clarifying the proof. This is a relevance and differentiation judgment, not a claim of low competition or high volume.

**P2 - build relevance (122 queries):** a broader service, geography, adjacent workflow, cost question, or useful informational phrase fits the developer's overall capacity, but the exact engagement or buyer demand has not been established. It requires differentiation, a scoped offer, and measurement after implementation.

**P3 - validate (6 queries):** either the exact sample was mixed with jobs/documentation (four queries), or the toolkit is offered without a deployed portfolio workflow (Make and Zapier). Validate buyer wording or obtain project evidence before emphasizing it. Do not turn tool knowledge into a client-results claim.

These labels use explicit, reproducible editorial rules: named stack/workflow overlap goes to P1, broad/adjacent or informational queries go to P2, and the stated four mixed searches plus two offer-only queries go to P3. A P1 page can still face strong incumbents; an unsampled P1 is still a query hypothesis.

## Capacity checks and claim boundaries

Current local sources reviewed: `src/data/portfolioData.js`, `src/data/caseStudies.js`, `src/data/blogPosts.js`, and `src/data/independentProducts.js`.

- Alex / Hasti documents LiveKit, OpenAI, Twilio SIP, callbacks, request verification, consent capture, transcript-backed review, and CRM handoff. Public callback-demo claims are repository claims; no calls were placed or callback forms submitted. See [case-study context](https://bboy.agency/projects/alex-hasti).
- Zalio CRM documents SMS/WhatsApp/email, replay-safe webhooks, lead merge, calling, bookings, and retention. Its module and source are private. Public product marketing is not private-interface or performance evidence. See [CRM context](https://bboy.agency/projects/zalio-crm).
- The n8n Automation Layer is specifically documented in portfolioData.js:265–276. Scale With Accounting documents GoHighLevel and durable retries, not unrestricted expertise in every third-party CRM. See [integration context](https://bboy.agency/projects/scale-with-accounting).
- Mobile booking engagements document React Native plus a separate Java/Kotlin Android application. Hasti Client App documents Expo Router, Fastify/PostgreSQL and push notifications at portfolioData.js:279–291. Its release figures were not independently audited and are not used in keyword prioritization. See [mobile context](https://bboy.agency/projects/mobile-booking).
- Fitness CRM and OMJI support subscription/member records, reconciliation, billing operations, and role-aware products. This supports scoped SaaS work, not a claim that every generic multi-tenant MVP already shipped. See [fitness CRM](https://bboy.agency/projects/fitness-crm) and [billing context](https://bboy.agency/projects/omji-billing).
- Make, Zapier, and Insighto.ai are explicitly offered toolkit items without established deployed linked workflows. Only Make and Zapier appear in this list, and both are P3.
- AgentForge optional adapters remain in development/untested; ContextPilot voice is proposed; AutoFlow integrations are planned. None is used as deployed provider, autonomous-agent, or production voice evidence. ZERO → HERO DEV's guides make no model calls.
- No OneRide content, query target, or proposed destination is added here. No OneRide file was edited.

## Nine page owners and overlap control

| Proposed page | Primary buyer problem | Keep distinct from |
|---|---|---|
| /services/ai-development | Build custom software with an AI feature or bounded agent | Workflow automation and phone-specific integration |
| /services/ai-automation | Add AI-assisted steps to existing operations | Deterministic process automation |
| /services/ai-voice-agents | Answer/callback, review, book, and hand off calls | Generic chatbot and broad AI development |
| /services/full-stack-development | Engineer or modernize interfaces, APIs, data, and integrations | Portal/dashboard buying problem |
| /services/web-application-development | Build a portal, dashboard, booking app, or internal business app | Full stack technology and modernization detail |
| /services/mobile-app-development | Build customer or staff iOS/Android workflows | Generic MVP planning |
| /services/saas-mvp-development | Scope and launch a first SaaS product or module | CRM-specific operational implementation |
| /services/custom-crm-development | Connect leads, conversations, bookings, member operations | Generic workflow automation |
| /services/business-process-automation | Replace recurring manual handoffs with reliable integrations | AI-specific reasoning and generation |

The six informational queries map to **five existing article URLs**: Alex voice engineering (two queries), Rooche client dashboards, Android booking, Zalio CRM, and OMJI billing. Cost queries remain on the relevant service owner as honest scoping FAQs; no invented prices or separate cost doorway pages.

These are nine possible useful service owners, not a requirement to publish nine thin pages. Write them only when each has distinct scope, useful decision support, and matching proof. If full stack/web apps, AI/automation, or SaaS/CRM cannot support distinct content, consolidate and update the CSV. Avoid country/city clones, geo footers implying offices, hundreds of keyword pages, and unsupported niche vertical claims. Australia/US/UK can be covered truthfully in one remote-working section.

## Recommended use and validation

Start with the strongest proof clusters: voice-to-CRM handoff, gym CRM, n8n/GoHighLevel integrations, mobile booking/Expo, and scoped operational web apps. These are capacity-based priorities; they are not measured revenue or demand rankings.

Before implementation, choose primary page phrases and review fresh location-specific search results for the buyer markets actually pursued. If the owner later authorizes account access, measure current Search Console impressions, clicks, page/query overlap, and enquiry attribution; obtain licensed volume/difficulty separately with documented location, language, matching mode, and date. Do not overwrite Unavailable with guessed numbers or treat this list as a baseline rank tracker.
