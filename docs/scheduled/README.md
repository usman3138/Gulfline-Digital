# Scheduled bilingual articles

The publisher and first batch were staged locally on 2026-11-04. Some first-batch articles are already present in this checkout's blog publication ledger. The 13 articles added on 2026-11-30 are staged only. Pushing main publishes the site.

## Editorial scope

Both batches use the staged English/Arabic article template, preserving analytics, AdSense, navigation, footer, WhatsApp and the construction banner. Each has paired `data-lang` bodies, a hypothetical worked example, an accessible inline SVG and a primary-source list. Sources were reviewed on 4 November 2026 for the first batch and 30 November 2026 for the second.

The manifest records English and Arabic body counts separately. The combined target is **900–1,500 words per page**, excluding navigation, diagrams, source lists and footer. Read both versions during editorial review. Both calendars were explicitly requested by the owner.

EasyToolbox destinations were checked in `E:/Projects/Easytoolbox/pages/`: `qr-code-generator.html`, `word-counter.html`, `percentage-calculator.html`. No invoice generator or SEO helper was invented. Related-site/app links are normal links in a modest shared footer; articles use tool or money-tracking links only in relevant passages. Each staged post has the same family footer as the existing pages.

## Calendar

5 November is Thursday; 5 December is Saturday. The 13 Monday/Wednesday/Friday dates within the requested inclusive window are:

| Dubai date | Article / staged filename |
|---|---|
| Fri 2026-11-06 | [Home-visit tutor Business Profile eligibility](google-business-profile-home-visit-eligibility.html) |
| Mon 2026-11-09 | [Permission-first WhatsApp follow-up](whatsapp-marketing-permission-workflow.html) |
| Wed 2026-11-11 | [Online-service licence launch checklist](uae-online-service-licence-launch-checklist.html) |
| Fri 2026-11-13 | [Domain and hosting handover](domain-hosting-handover-owner-checklist.html) |
| Mon 2026-11-16 | [Low-traffic website speed experiments](pagespeed-lab-field-data-small-site.html) |
| Wed 2026-11-18 | [Arabic service-page search intent](arabic-service-page-search-intent.html) |
| Fri 2026-11-20 | [Payment-link reconciliation](uae-payment-link-reconciliation.html) |
| Mon 2026-11-23 | [Service pricing-page copy](service-page-pricing-copy-workshop.html) |
| Wed 2026-11-25 | [Fair client review requests](client-review-request-without-incentives.html) |
| Fri 2026-11-27 | [Monthly Search Console review](search-console-service-page-monthly-review.html) |
| Mon 2026-11-30 | [Printed QR campaign measurement](qr-code-offline-campaign-test.html) |
| Wed 2026-12-02 | [Booking deposit confirmation](booking-deposit-confirmation-workflow.html) |
| Fri 2026-12-04 | [Redesign while preserving URLs](website-redesign-preserve-urls-checklist.html) |

The next batch was staged on 30 November for the following Dubai dates.

| Dubai date | Article / staged filename |
|---|---|
| Mon 2026-12-07 | [Enquiry form error recovery](contact-form-error-recovery.html) |
| Wed 2026-12-09 | [Business Profile special hours](business-profile-special-hours-workflow.html) |
| Fri 2026-12-11 | [Search ads query review](search-ads-query-review.html) |
| Mon 2026-12-14 | [Portfolio image alt text](service-gallery-image-alt-text.html) |
| Wed 2026-12-16 | [Storefront relocation on Maps](storefront-relocation-maps-checklist.html) |
| Fri 2026-12-18 | [Local presence targeting for search ads](search-ads-local-presence-targeting.html) |
| Mon 2026-12-21 | [Service demo captions and transcript](service-demo-video-captions-transcript.html) |
| Wed 2026-12-23 | [Business Profile interactions and front-desk logs](business-profile-interactions-to-front-desk.html) |
| Fri 2026-12-25 | [Campaign UTM naming register](campaign-utm-naming-register.html) |
| Mon 2026-12-28 | [LocalBusiness structured data audit](local-business-structured-data-audit.html) |
| Wed 2026-12-30 | [Confirmed enquiry key events in GA4](ga4-confirmed-enquiry-key-event.html) |
| Fri 2027-01-01 | [Newsletter sender authentication](newsletter-sender-authentication-check.html) |
| Mon 2027-01-04 | [Accessible service brochure PDF](accessible-service-brochure-pdf.html) |

## Publication contract

- Run `python docs/scheduled/publish.py` from any directory. Python 3.10+; standard library only.
- The normal clock is Dubai (UTC+4). `TODAY=YYYY-MM-DD` overrides it for disposable test fixtures or deliberate recovery. It is not a dry-run flag.
- Select the earliest due unpublished post, ordered by date then slug. Future entries remain staged. Missed dates catch up at most one per subsequent day, including weekends; the manifest retains planned dates and published metadata records the actual day.
- Validate manifest metadata, slugs, sources' existence, insertion marker and XML before any publication writes. Preserve staging HTML. Existence in `blog/` is the per-post publication ledger; `last-published-date.txt` is the daily guard. Same-day retries and earlier-date overrides make no changes after a successful run.
- Add a native `.card`/`.card-body` entry below `<!-- scheduled-posts -->`, with English and Arabic title/category/description/read link, and add the post to the existing Blog JSON-LD. Update `blog/rss.xml`, `sitemap.xml` and `CHANGELOG.md` without altering existing URLs.
- The workflow has one concurrency group and runs at Dubai 08:17, 12:17 and 16:17. It executes publisher regression tests, the publisher and both Node checks before saving publication outputs. Default branch Actions/write permissions and repository scheduling must allow this; not verified locally. A manual dispatch obeys the same day guard.
- Workflow commit/push commands are future requested automation. No git commit or push was run while creating it. The workflow stages an explicit publication path list, not unrelated repository edits. A rejected push fails rather than force-pushing.

## Validation

```text
node tests/check-site.mjs
node tests/check-scheduled.mjs
python tests/scheduled-publisher.test.py
```

The Python suite uses temporary copies. It covers future dates, scheduled dates, Dubai midnight versus UTC, retry byte equality, overdue backlog, actual dates, all 26 publications in sequence, exhaustion, XML entries, bilingual cards, invalid input, missing source/marker and locking. It resets previously published fixture entries so tests remain useful after the series starts. The staging check also validates both batch calendars and review dates, publication-relative links, source sections, original paragraph uniqueness, article word counts, required scripts, metadata and shared footer equality across all pages.

For preview, serve a disposable copy with each staged file at its eventual `/blog/` path. `docs/` is intentionally blocked by the live `.htaccess`; staging is not public-site publication, though repository files remain public. Do not add staged URLs to the live RSS/index/sitemap early. Both languages share each article URL; a working toggle does not establish a separately indexed Arabic URL.

## Failure and recovery

Writes use a temporary sibling and replacement per output, not a multi-file transaction. An interrupted process can leave some outputs updated, a `.tmp` sibling or a `.publisher.lock`. If any duplicate listing is detected, the next run fails closed. Do not delete the date stamp or lock to force another article out.

Inspect the failed Actions log and repository diff. When a run fails before commit, its disposable runner changes have not been pushed. For an interrupted local run, restore incomplete publication outputs from the last reviewed state, preserving unrelated work; remove only confirmed stale temporary/lock files, then rerun the checks in a disposable copy. If publication was already saved, verify the HTML, index, RSS, sitemap, changelog and stamp together before choosing any recovery. A successful local test does not prove that a workflow push deployed on Hostinger.

After the first manager-approved push, check the Actions run, published article, EN/AR toggle, index card, RSS item, sitemap entry, footer and live docs/tests access restrictions. Recheck official policy sources before relying on the articles at a later date. No live payment, messaging campaign, account integration or AdSense approval was tested here.
