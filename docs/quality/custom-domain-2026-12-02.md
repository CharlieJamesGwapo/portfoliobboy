# Custom portfolio domain — 2 December 2026

The owner requested `bboy.agency` for the existing portfolio and specifically asked for computer use. Vercel configuration was performed in the authenticated Chrome UI.

## Saved configuration

- `bboy.agency` is attached to the existing `portfoliobboy` Production environment.
- `www.bboy.agency` has a 308 permanent redirect to `bboy.agency`.
- Vercel's domain UI shows its default `ns1.vercel-dns.com` and `ns2.vercel-dns.com` nameservers and automatically managed apex/wildcard ALIAS records. No manual nameserver changes or unrelated DNS edits were made.
- At the initial check, both addresses were waiting for nameservers and the apex returned a DNS name-resolution error. HTTPS readiness must be verified after propagation; a saved project assignment alone does not prove that readiness.

## Application changes

- Canonical metadata, social image URLs, sitemap, robots.txt, profile URL, comparison sharing, recruiter exports and project-brief exports use the custom domain.
- Exact HTTPS origin checks accept the apex, www and legacy Vercel hostname. Tests reject lookalike domains, unconfigured subdomains, paths, userinfo, nonstandard ports and HTTP.
- The existing Vercel address remains available. The independent health monitor continues checking it during DNS propagation to avoid false outage notifications.
- No project content or OneRide media/interactions were changed. Existing untracked resume output and `tmp/` files were left untouched.

## Verification

- 260 Node tests and 2 Python tests passed; dependency audit reported zero vulnerabilities.
- The configured production build emitted metadata for 40 routes.
- 89/89 production Chromium checks passed using an isolated preview on port 4287. The first attempts identified a missing local browser runtime and another project occupying port 4173; the official Playwright Chromium runtime was restored and the other preview was left running.
- Vercel subsequently reported Valid Configuration for the apex. Authoritative Vercel DNS and Google DNS returned website addresses; Cloudflare and the Mac resolver still returned cached negative answers.
- HTTPS probes against the authoritative DNS address returned 200 for the apex and 308 from www to the apex. Certificate validation remained enabled. This proves TLS/routing readiness while some recursive DNS caches are still propagating.
- Publication, live origin-policy checks and final deployment verification are pending.
