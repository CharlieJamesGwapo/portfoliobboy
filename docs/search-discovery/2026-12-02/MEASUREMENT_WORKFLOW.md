# Private search visibility reporting workflow — proposed

Status: design only. No new dashboard, tracking event, account permission, indexing submission or scheduled job has been created.

## Source and definition contract

| Measure | System and definition | Current baseline availability |
| --- | --- | --- |
| Indexed pages | Google Search Console Page indexing and Bing index reports; do not substitute sitemap URLs | Not obtained from inspected sessions |
| Organic impressions/clicks/CTR | Each search provider's Performance report, with property, search type, period, country and device recorded | Not obtained |
| Search queries/average position | Provider report definitions; average position is not a universal fixed rank | Not obtained |
| Branded/non-branded growth | Owner-reviewed query classifier applied consistently to comparable periods; retain privacy-filtered/omitted query caveats | Not obtained |
| AI citation activity | Bing AI Performance where the property/account exposes it; citations are not clicks or rankings | Account/feature availability unverified |
| Identified AI/search referrals | Proposed closed source-category count when a usable referrer is present | Not instrumented in current portfolio contract |
| Booking-link activations | Existing anonymous action event; not a confirmed appointment | Private aggregate snapshot obtained from proposed definitions |
| Brief export requests | Existing text-export request event; not proof that a file was saved or read | Private aggregate snapshot obtained |
| Accepted contact messages | Server-confirmed acceptance by the email provider; not inbox receipt or lead qualification | Private aggregate snapshot obtained |
| Qualified leads | Owner-reviewed aggregate count using an agreed business definition, kept outside public analytics payloads | Not available; do not infer from accepted contacts |
| Field Core Web Vitals | Real-user LCP/CLS/INP with period/device/sample coverage, e.g. Search Console/CrUX | Not obtained; PageSpeed API returned quota error |
| Lab performance | Versioned Lighthouse runs, same URL/config/device assumptions; preserve medians and outliers | Ten baseline runs across three URLs, plus desktop homepage sample |

The existing PostHog project is under **Charlie Abejo Portfolio**. Its fixed event contract deliberately excludes conversation/form contents and creates a new identifier for each event. Event totals are useful, but distinct-ID totals do not represent people, and cross-event visitor funnels cannot be reconstructed from them. Existing metric definitions inspected in the catalog are proposed, not approved business KPIs. Keep the owner-only counts outside public repository commits.

## Initial account work, after specific approval

1. Confirm the intended owner Google account and whether an existing property already exists in another account. The inspected Chrome session showed Search Console's welcome/setup screen, which is not proof of account-wide absence.
2. Prepare a Domain property for `bboy.agency`; obtain the exact ownership-verification instructions. Confirm the destination account before adding a DNS TXT value or granting access. Preserve the existing DNS and email records.
3. Verify/import the corresponding Bing property after the owner approves the account and requested permissions. The inspected Bing session currently requires sign-in.
4. Submit the canonical sitemap only after approved production changes are live. Preserve its existing OneRide entries unchanged. Use representative non-protected URLs for inspection; no automatic mass indexing requests.
5. Capture the first available exports before making growth claims. Keep property, filters, extraction time, reporting lag, row limits and privacy omissions alongside the files. Legacy Vercel and custom-domain data must remain separately labeled until coverage is understood.

## Minimal reporting workspace

Keep a private reporting folder or existing private PostHog dashboard with three clearly separated sections:

1. **Search visibility:** Google and Bing values, query/page/country/device breakdowns and valid comparison periods. Do not combine two providers' position definitions into a fabricated average.
2. **Observed actions:** booking activations, text-export requests, print views and accepted contact messages under their precise event definitions. Keep owner/test traffic and limited attribution caveats visible.
3. **Quality and delivery:** crawl/metadata/schema checks, lab results, field-data status, release annotations and unresolved access/data gaps.

Use a simple CSV ledger with `as_of`, `source`, `property`, `metric`, `value`, `unit`, `period_start`, `period_end`, `filters`, `coverage_status`, `definition`, and `notes`. An unavailable value stays blank with a reason. It never becomes zero merely to fill a dashboard.

A concrete [14-row reporting ledger](baseline/search-report-template.csv) is included with missing-data states already distinguished from zero. Owner-only action counts remain outside this public template.

## Proposed privacy-safe referral extension

For approved non-protected pages, derive only a closed category such as `google`, `bing`, `chatgpt`, `perplexity`, `gemini`, `copilot`, `other_referral`, or `direct_or_unknown`. Parse locally and discard the raw URL, path and query. Never transmit referrer search terms, emails, contact/message contents, job descriptions, IPs or a stable visitor ID. Honor DNT/GPC and preserve the current no-cookies/no-profile event model.

This measures only identifiable referrals; apps and browsers can omit referrers. An AI referral is not proof of an AI citation, recommendation, or the total volume of AI discovery. Define the count unit (page load/action) explicitly. Avoid labeling it unique visitors, sessions or qualified leads. Do not extend OneRide tracking or its frozen runtime under this change.

## Review cadence and interpretation

Proposed manual cadence: review operational availability weekly and search trends over comparable monthly/28-day periods once sufficient data exists. This document does not create an automation. Annotate domain migration, releases and tracking-definition changes. Compare like-for-like property/device/market coverage, and retain query-privacy omissions.

Treat impressions, clicks, enquiries, qualified opportunities and won work as different stages. Correlation following a release is not proof that one optimization caused a ranking or revenue change. Investigate evidence and maintain a dated change log.

## Current primary references

- [Google Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start)
- [Google Search performance definitions](https://support.google.com/webmasters/answer/7576553)
- [Bing Search Performance](https://www.bing.com/webmasters/help/search-performance-c680da36)
- [Bing AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)
- [Public technical/lab baseline](baseline/BASELINE.md)

These are workflow specifications, not a claim that Google/Bing properties are already verified or that a new dashboard has been deployed.
