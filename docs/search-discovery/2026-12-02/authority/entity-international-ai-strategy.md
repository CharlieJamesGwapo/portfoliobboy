# Entity, international and AI discovery strategy

Research date: 2 December 2026, Asia/Manila. Status: reviewable recommendations only. No profiles edited, accounts created, messages sent, content published, indexing submitted or application code changed. Sources were public pages and the local portfolio data; private client accounts were not read.

Public GET observations, timestamps, response status and the captured homepage identity schema are recorded in `public-identity-evidence.json`. These observations do not establish browser rendering, search indexing or verified crawler access.

## Identity check

| Evidence checked | Finding | Practical implication |
| --- | --- | --- |
| [Live homepage](https://bboy.agency/), HTTP GET 200 | Title identifies Charlie James Abejo as Lead Full-Stack Developer; embedded schema is a `Person` named Charlie James Z. Abejo, with Cebu City, Philippines and GitHub/LinkedIn links. Captured response body contains no meaningful page text before JavaScript. | The public identity currently supports a personal portfolio. Metadata alone does not establish an agency, company, team or readable service proposition. Technical rendering findings are covered separately. |
| `src/data/portfolioData.js`, `index.html` | Same person, location and profile links. `70+ Custom builds` is explicitly an owner-supplied inventory. | Do not repackage inventory, commits or credentials as independently verified client outcomes. |
| [GitHub](https://github.com/CharlieJamesGwapo), public GET 200 | Display name Charlie James Zapico Abejo; bio BBOY; the same LinkedIn URL is present. `bboy.agency` was absent from captured profile HTML. | Confirm preferred professional name and connect the portfolio from the profile after approval. A matching name/link is identity evidence, not platform verification or an endorsement. |
| [LinkedIn](https://www.linkedin.com/in/charlie-james-abejo-2b625a3a5/) | URL is linked by the portfolio and GitHub. Anonymous HTTP request returned 999. | Treat it as a repository-linked identity URL. Current profile copy, ownership controls and availability were not independently inspected. |
| `src/data/independentProducts.js` | BBOY also names a personal macOS AI assistant. | Distinguish “BBOY Agency” the proposed services brand from “BBOY” the desktop product. |

Only GitHub and LinkedIn are currently supported by the portfolio's `sameAs` list. Do not add guessed Facebook, Instagram, X, company-directory, Wikipedia or Wikidata identities.

## Brand and Person relationship

Recommended positioning for owner review: **“BBOY Agency is the software development brand of Charlie James Abejo, a full-stack developer based in Cebu City, Philippines.”** Keep Charlie's authorship, contribution and contact visible. Use “I” for delivery unless a real team and its roles are documented. A domain ending in `.agency` does not establish incorporation, offices, staff or an agency track record.

For a future authorized implementation, retain one stable Person identifier, for example `https://bboy.agency/#charlie`, and a distinct proposed Brand identifier `https://bboy.agency/#bboy-agency`. Schema.org permits a business person to maintain a `Brand` using the `brand` property. This describes the intended relationship without asserting a separate legal company. Match the visible page wording first; do not create `legalName`, tax IDs, employee counts, awards, office addresses, aggregate ratings or client relationships without proof. [Schema.org brand](https://schema.org/brand), [Brand definition](https://schema.org/Brand), checked 2026-12-02.

Use the Person as the author of engineering articles; connect it consistently from article and profile pages. `ProfilePage` can describe a page focused on that person when its actual content qualifies. Organization markup may later describe a real operating organization if its facts are established; it is not necessary to invent one to use the requested brand. Google says Organization markup can help disambiguation, and only relevant applicable properties should be supplied. Neither markup choice guarantees a knowledge panel or citation. [Google ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [Google Organization guidance](https://developers.google.com/search/docs/appearance/structured-data/organization), checked 2026-12-02.

## International targeting check

Start with one useful English site that states **based in Cebu City, Philippines**, offering remote project work to teams in the Philippines, Australia, the US and the UK. This is a proposed service market, not a claim that clients have already been served in every country. Confirm availability, contractual scope and meeting overlap before promising them.

| Market | Useful content or proof | Claims to withhold |
| --- | --- | --- |
| Philippines | School feedback, alumni records, café POS and internet billing experience; transparent project roles | “Leading Philippine agency,” unverified adoption or institutional endorsement |
| Australia | Voice reception and CRM workflows; Hasti/Zalio contribution material only with permission | Australian office, registered company, local staff, guaranteed revenue or response-time gains |
| US | Reliable integrations, CRM architecture and local-first tools; explain remote handoff and acceptance criteria | US office, US client roster, compliance certification |
| UK | Maintainable systems, operational workflows and scoped remote delivery | UK office, UK company, blanket GDPR compliance |

Do not create four pages by swapping country names. A regional page earns its place when it provides distinct buyer information, real evidence, relevant delivery constraints and an honest service offer. Google's spam policy identifies substantially similar region/city funnel pages as doorway abuse. [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse), checked 2026-12-02.

`hreflang` describes actual alternate language/region versions; it is not a country-ranking switch. Do not add it for four markets pointing to a single unchanged page. If substantive equivalents are later published, use valid `en-PH`, `en-AU`, `en-US`, `en-GB` codes, fully qualified URLs and reciprocal/self references; consider a generic English fallback. [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions), checked 2026-12-02.

Do not create an overseas Google Business Profile or a virtual-office location. Google requires an eligible business with customer visits or in-person service and accurate real-world details. Eligibility for Charlie's present delivery model is unverified. Remote availability alone does not establish it. [Google business representation rules](https://support.google.com/business/answer/3038177?hl=en), checked 2026-12-02.

## AI discovery and crawler check

The [live robots.txt](https://bboy.agency/robots.txt), fetched 2026-12-02, is `User-agent: *`, `Allow: /`, with a sitemap reference. This is general crawl permission. It does not prove that individual services fetched, rendered, indexed or cited the pages, or that a CDN/WAF permits their real traffic.

| Surface | Current primary-source guidance | Recommended review task, not an applied change |
| --- | --- | --- |
| Google Search AI Overviews / AI Mode | Ordinary SEO foundations apply. Supporting pages need indexing and snippet eligibility; there is no special AI schema or required AI text file. [Google AI features](https://developers.google.com/search/docs/appearance/ai-features) | Make primary content readable, linked and accurate; verify indexing rather than equating HTTP 200 with indexed. |
| Google Search generative AI participation | The current control help page says a separate Search Console **Settings → Search generative AI** control rolled out worldwide on 2026-08-31. Include is the default; child properties can inherit/override. It does not alter ordinary Search inclusion/ranking. [Current control documentation](https://support.google.com/webmasters/answer/16908024) | Owner should inspect the actual relevant property and inherited setting. Account state and feature visibility are unknown to this research; no account was opened or setting changed. Prefer this newer control documentation over older blanket statements that only snippet controls govern participation. |
| Gemini Apps and non-Search Google AI | `Google-Extended` governs specified foundation-model training and non-Search grounding; it is not a standalone crawler and does not control ordinary Search inclusion/ranking. The current page points Search AI participation to the separate control above. Google says explicitly allowing Google-Extended makes sites eligible for Gemini Apps grounding. [Google-Extended, updated 2026-11-24](https://developers.google.com/crawling/docs/google-extended), [Google announcement, 2026-10-30](https://developers.google.com/search/blog/2026/10/ai-training-control) | Keep Gemini Apps distinct from AI features in Google Search. Discuss the owner's training/grounding preference before changing policy. A shared AI-training signal is planned for 2027, not a current requirement. |
| ChatGPT Search | `OAI-SearchBot` is the search crawler. `GPTBot` is the foundation-model training crawler; choices are independent. `ChatGPT-User` is user-triggered access and does not determine search eligibility. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) | Ensure intended search access and verify legitimate crawler IPs if needed. Do not promise that allowing training produces recommendations. |
| Perplexity | `PerplexityBot` supports search, not foundation-model training. `Perplexity-User` handles user requests and generally ignores robots.txt because access is user initiated. Official IP lists are published. [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | Review verified-bot/WAF access rather than trusting a spoofed User-Agent. Access permits consideration, not guaranteed citation. |
| Bing / Microsoft Copilot | Bing guidance connects sound discovery, indexing and clear content with AI grounding eligibility. Its AI Performance report measures visible citations across supported experiences; citations are not clicks or a ranking/authority score. [Bing guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a), [AI Performance](https://www.bing.com/webmasters/help/?topicid=9f8e7d6c) | Owner can later inspect verified-property indexing/citation data and consider appropriate IndexNow notifications for real changes. Nothing was submitted here. |

All references in this table were checked 2026-12-02. Provider guidance and product availability change; recheck before implementation. Do not block ordinary visitors or weaken application security to “allow AI.”

## Authority tasks in priority order

1. **Resolve the foundation:** approve the person/brand sentence and preferred name; address the separate technical audit's crawlable-content and index-quality findings before scaling content.
2. **Connect existing identities:** after owner review, use matching factual copy and a canonical portfolio link on the existing GitHub and LinkedIn profiles. Record the actual public result. Do not create broad directory listings merely for volume.
3. **Improve proof:** obtain authorized role statements, publishable diagrams, synthetic demos and carefully scoped evidence for the existing strongest articles. See `content-plan-and-proof-requests.md`.
4. **Earn relevant mentions:** useful technical contributions, demonstrations, community talks and client-approved contributor credits. See `profile-and-outreach-drafts.md`. Editorial acceptance, profile eligibility and links are unverified; no coverage is promised.
5. **Measure separately:** log indexed URLs, branded/nonbranded impressions, country-level qualified visits, enquiry quality, referrals and actual cited URLs. Use approved owner exports or account inspection later. Manually sampled AI answers must record product, date, exact question, region/language if known and source URLs; one answer is a volatile observation, not a market-wide rank.

No first-page, “top AI recommendation,” knowledge-panel, backlink or lead-volume guarantee is supportable. The useful objective is a clear, corroborated identity with accessible evidence people can inspect.
