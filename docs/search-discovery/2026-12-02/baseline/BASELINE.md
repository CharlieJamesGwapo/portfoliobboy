# Search baseline — 2 December 2026

Audit before implementation. Source release: `b0d267ad13071ea71a2b4b12c8f581a4cc86f574`. No application changes, commits or deployments have been made in this audit.

## Crawl and discovery observations

- 40 sitemap/source routes returned HTTP200 with zero visible body text, headings or internal anchors in the initial HTML. Metadata exists; content currently depends on client JavaScript. This does not prove that Google cannot render or index it.
- Exactly40 unique sitemap entries; sampled unknown routes returned genuine404. Canonical and HTTPS/www routing generally pass.
- Current robots.txt permits crawling. Permission and a spoofed user-agent test do not prove indexing, genuine bot access or AI citation.
- JSON-LD parses but has no stable entity IDs.39 routes inherit a stale `meta[name=title]`, and the homepage raw description differs from its client route record.
- Public search sampling surfaced the legacy Vercel portfolio and known LinkedIn profile. The custom domain's indexed-page count was not independently established; a `site:` search is not an authoritative index count.

## Local Lighthouse lab samples

Version13.6.0, installed Chrome, default simulated-mobile settings; desktop uses the desktop preset. Scores below are medians for three mobile runs, and a single desktop sample. All are before-change measurements.

| URL / device | Samples | Performance (range) | Accessibility | Best practices | SEO | Median LCP | Median TBT | Median CLS (maximum) |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| `/` / desktop | 1 | 99 (99–99) | 97 | 100 | 100 | 0.680s | 18ms | 0.000 (0.000) |
| `/` / mobile | 3 | 95 (63–97) | 97 | 100 | 100 | 2.546s | 206ms | 0.000 (0.000) |
| `/blog/building-freelancepath` / mobile | 3 | 95 (77–97) | 100 | 100 | 100 | 2.591s | 30ms | 0.000 (0.391) |
| `/projects/zalio-crm` / mobile | 3 | 81 (62–82) | 100 | 100 | 100 | 4.990s | 0ms | 0.000 (0.350) |

The first homepage run scored63, followed by95 and97 without any implementation between runs. Do not present this variation as an optimization gain. The Zalio sample has a consistently slower median LCP near5seconds. Cold-path CLS spikes occurred in one case-study/article sample; Lighthouse attributed movement to the footer, and identified an unsized article image in the blog sample. Repeated medians of0 do not erase those spikes.

Full ten-run JSON reports are retained in the owner-only audit artifact folder; their hashes and condensed measurements are in [lighthouse-before.json](lighthouse-before.json). Source code and package manifests were not changed to run Lighthouse; the audit CLI was executed outside project dependencies.

**Field Core Web Vitals were not obtained.** The public PageSpeed API returned429 due to its shared project quota. Lab TBT is not field INP. These scores are not indexing, rankings, traffic, lead or AI-citation measurements. There are no after-implementation results yet.

## Search-account and analytics coverage

- Google Search Console: the inspected Chrome session opens the welcome/setup screen; no verified `bboy.agency` property or metrics were visible. Another account/property may exist.
- Bing Webmaster Tools: inspected session requires sign-in; no property metrics were read.
- No verified organic impressions, clicks, query rankings, branded/non-branded growth or index totals can therefore be reported from these sessions. Values remain unknown, not zero.
- The personal PostHog workspace was verified by its organization name before querying. Only anonymous aggregate action counts were read under proposed (not approved) metric definitions. The owner-only baseline is outside the repository.
- Existing telemetry excludes pageviews/referrers and uses a new random identifier per action. It cannot establish organic/AI traffic, unique people, qualified leads, or cross-event visitor conversion rates.

## Approval boundary

Application implementation, new articles, account/DNS verification, indexing requests, profile edits, outreach, commits and deployment remain pending the applicable owner approvals. OneRide evidence is frozen; see the [technical audit](../technical/technical-audit.md).
