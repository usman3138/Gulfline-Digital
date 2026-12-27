# Changelog

- 2026-12-27 - Location card on `contact.html` and `ar/contact.html` now says clients can meet in person anywhere in the UAE or work online (EN and AR).
- 2026-12-23 - Added a "Hire me on Fiverr" button under the "Our work" cards on `index.html` and `ar/index.html`, linking to the website gig.
- 2026-12-23 - Replaced the "Our work" section on `index.html` and `ar/index.html` with eight labelled project cards and a filter; added sample sites in `samples/` (hotel, restaurant, store, garage concept), `noindex` and not in the sitemap.
- 2026-12-21 - Published `blog/service-demo-video-captions-transcript.html` (scheduled 2026-12-21); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-12-18 - Published `blog/search-ads-local-presence-targeting.html` (scheduled 2026-12-18); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-12-17 - Added `leads/find_leads.py` (Google Places API New text search for businesses with no website; key from `GOOGLE_PLACES_KEY`, `.env` git-ignored). Internal tool, not part of the site, nothing deployed. Logic checked with mock data; live API run pending a key.
- 2026-12-16 - Published `blog/storefront-relocation-maps-checklist.html` (scheduled 2026-12-16); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-12-15 - Published `blog/service-gallery-image-alt-text.html` (scheduled 2026-12-14); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-12-12 - Published `blog/search-ads-query-review.html` (scheduled 2026-12-11); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-12-09 - Published `blog/business-profile-special-hours-workflow.html` (scheduled 2026-12-09); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-12-09 - Added English and Arabic project-intake pages and contact links, with local validation and a message preview for WhatsApp, email or copying. Published (page is noindex and not in the sitemap).
- 2026-12-07 - Published `blog/contact-form-error-recovery.html` (scheduled 2026-12-07); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-12-04 - Published `blog/website-redesign-preserve-urls-checklist.html` (scheduled 2026-12-04); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-12-02 - Published `blog/booking-deposit-confirmation-workflow.html` (scheduled 2026-12-02); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-30 - Published `blog/qr-code-offline-campaign-test.html` (scheduled 2026-11-30); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-30 - Staged 13 bilingual articles for 2026-12-07 through 2027-01-04 in `docs/scheduled/`; the batch is not published.
- 2026-11-27 - Published `blog/search-console-service-page-monthly-review.html` (scheduled 2026-11-27); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-25 - Published `blog/client-review-request-without-incentives.html` (scheduled 2026-11-25); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-23 - Published `blog/service-page-pricing-copy-workshop.html` (scheduled 2026-11-23); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-20 - Published `blog/uae-payment-link-reconciliation.html` (scheduled 2026-11-20); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-18 - Published `blog/arabic-service-page-search-intent.html` (scheduled 2026-11-18); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-16 - Published `blog/pagespeed-lab-field-data-small-site.html` (scheduled 2026-11-16); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-13 - Published `blog/domain-hosting-handover-owner-checklist.html` (scheduled 2026-11-13); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-11 - Published `blog/uae-online-service-licence-launch-checklist.html` (scheduled 2026-11-11); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-09 - Published `blog/whatsapp-marketing-permission-workflow.html` (scheduled 2026-11-09); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-06 - Published `blog/google-business-profile-home-visit-eligibility.html` (scheduled 2026-11-06); updated bilingual blog card, RSS and sitemap. Sources reviewed on the article.
- 2026-11-04 - Implemented Dubai-day scheduled bilingual publishing with guarded retries, native blog cards/JSON-LD, RSS/sitemap/changelog updates and future Actions automation; staged 13 original EN/AR guides for 6 November–4 December with reviewed primary sources, worked examples and original SVG diagrams. Added bilingual family footer to all 25 existing pages and staged posts, shared styles and blog language controls; updated operation/status docs. Site/staging Node checks and six Python regressions passed; local Chrome desktop/mobile EN/AR checks completed with external HTTPS resources blocked. Not committed, pushed, published or deployed; live workflow/Hostinger delivery unverified.
- 2026-10-18 - Neumorphism look across the site: new `neumorphism.css` (soft raised and pressed surfaces in one sand colour: header, language toggle, feature/service/blog/contact/FAQ/checkout cards, buttons, form fields) linked at the end of `<head>` on all 25 pages (`?v=1`). Gold and navy brand colours, dark hero and footer are unchanged; no text or layout changes. Home and Services checked in headless Chrome (desktop); Arabic pages, blog, checkout, mobile width not looked at. `node tests/check-site.mjs` passes.
- 2026-10-11 - Adopted the shared documentation standard: added/extended AGENTS.md, MEMORY.md, docs/DOCUMENTATION_INDEX.md, docs/PROJECT_STATUS.md and docs/PROJECT_GUIDE.md; linked README and preserved existing feature/setup/release records. Documentation validation recorded in PROJECT_STATUS.md. Documentation only; no application build, version change or publication.

One line per change, newest first. Entries before 2026-10-02 are taken from the git history.

- 2026-10-06 — Added Google tag (gtag.js, G-D6BXRT8FXQ) to every page, right after the Tag Manager script in `<head>`.
- 2026-10-06 — Added Google Tag Manager (GTM-588P5J29) to every page: script in `<head>`, noscript after `<body>`.
- 2026-10-02 — Added project structure and docs: CLAUDE, CHANGELOG, `.env.example`, `docs/`, `tests/`; README brought up to date. Automated site check `tests/check-site.mjs`. New `.htaccess` keeps `.md`, `.env*`, `docs/` and `tests/` off the public site.
- 2026-09-30 — Blog added: 10 articles with photos, blog index, RSS feed, sitemap entries.
- 2026-09-22 — Under-construction banner toned down for AdSense review.
- 2026-09-09 — Google AdSense script added to all pages; `ads.txt` added.
- 2026-07-14 — Dismissible under-construction banner added site-wide.
- 2026-07-11 — Arabic-first `/ar/` pages with hreflang; account sign-in scaffolding (Supabase).
- 2026-07-10 — Real photography across the site; "Our Work" section; product photos on price and services cards.
- 2026-07-09 — Services page; checkout page with PayPal (charged in USD); SEO and social media advertising products; social media setup add-on.
- 2026-07-09 — About, Contact, Privacy and Terms pages; SEO overhaul; branded `og:image`.
- 2026-07-09 — Fixes: Arabic text leaking into English mode, WhatsApp number scrambled in Arabic mode, pricing card overlap on mobile.
- 2026-07-08 — First upload of the site.
