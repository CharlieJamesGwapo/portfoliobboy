# Rendering recovery and approved file restoration

The owner explicitly authorized restoring the existing missing files, completing the rendering fix, testing, pushing and deploying on 3 December 2026.

## Restored inputs

All 11 previously identified missing tracked files were restored exclusively from commit `7145d1848c2af3f9cbc66dc5a181cf8f113e281c` and checked byte-for-byte: three earlier technical-audit HTML captures, four public Zalio/Hasti image files and their four historical capture counterparts. Their original content remains unchanged, so the restoration itself produces no Git content diff. Archive integrity checks retain 145 deployed static assets and all 147 original upload inputs.

## Resulting behavior

- Decorative scroll state updates use startTransition, allowing lazy route hydration to finish without the React421 interruption.
- Walkthrough screenshot buttons remain natively disabled until their handlers mount, then support the first selection and existing keyboard controls. The profile and project narrative remain crawlable before JavaScript.
- Cold lab-entry and game-list buttons also stay disabled until their handlers mount, preserving their first available launch on a fresh visit.
- Arcade entry focuses its exit control on mount. It no longer has a delayed timer that can steal focus from an already-open leaderboard. Tab containment, Escape and return focus remain covered.

## Regression evidence

The delayed-case-study test was observed failing before the readiness fix and passing afterward. It holds the real caseStudies dependency, scrolls before hydration completes, checks readiness and the first PIN selection, and rejects browser errors.

The arcade test uses a controlled clock to open the nested leaderboard before the former entry delay and then advances past it. It failed at the focus assertion before removing the timer; all 3 arcade scenarios passed after the fix.

Broader UI checks exposed outdated fixtures. Contact-draft checks now use the existing test-only BotID challenge while intercepting their contact requests; hosted verification is unchanged. Brief tests locally fulfill permitted analytics, reject unintended submissions and verify that private draft phrases are absent. Catalogue checks explicitly expand six featured cards to all 18, retaining the complete-card assertions. Audio tests press Play before expecting the intentionally on-demand recording to load, retaining playback, transcript and failure recovery checks.

Fresh release checks and exact deployment/commit evidence are recorded in the release report. The release gate includes Node/Python, a production build, 104 production browser scenarios, 204 broader Chromium UI scenarios, independent review, staged production verification, live SEO/asset/security checks and GitHub CI. Production assignment waits for successful checks. Voice/provider and enquiry tests use controlled fixtures rather than paid conversations or real emails.

No DNS, unrelated infrastructure, provider accounts, project narratives, screenshot originals or capture contents were changed.

Live cold-load checks exposed the lab-entry gap after the first promotion. The same readiness guard is covered by a second delayed-chunk test that keeps the lab entry and all nine game rows disabled until loading finishes, then verifies a first launch opens all nine choices without browser errors.
