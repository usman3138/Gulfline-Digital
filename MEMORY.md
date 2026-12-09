# Gulfline Digital documentation handoff

Last updated: 2026-12-09.

2026-12-09: Implemented bilingual project intake at `/start-project.html` and `/ar/start-project.html` with a local message preview and WhatsApp, email and copy actions. Site check and bilingual Node URL round trips passed. Browser and delivery checks remain open. The pages are unpublished and excluded from the sitemap.

Current phase: Editorial review of the second batch. Thirteen English/Arabic articles are staged for 2026-12-07 through 2027-01-04, alongside the first 13 retained entries. See the [publisher guide and calendar](docs/scheduled/README.md).

Agreed decisions: preserve existing code layout and documentation; adopt the shared standard through [the documentation index](docs/DOCUMENTATION_INDEX.md). Work in Projects/Gulfline-Digital, not the old home-directory copy. Preserve URLs and both languages. A push to main publishes automatically; the repository is public.

Open questions/blockers: Supabase placeholders and sign-in activation remain pending; historic AdSense/SEO status must be rechecked before current claims. No live service was checked in this task.

2026-11-04 evidence: site/staging Node checks and six Python publisher regressions pass. Local Chrome desktop/mobile EN/AR checks cover home, Arabic home, index and all queued posts; external HTTPS resources blocked. No device, production or Actions verification. No commit/push. Shared standard path `C:/Users/Usman/AGENTS.md` was missing; supplied protocol followed. Article body counts apply to the combined bilingual page, with per-language counts in the manifest.

2026-11-30 evidence: Both Node checks and six Python publisher regressions passed, including publication of all 26 entries in a temporary fixture. The second batch remains staged. Editorial review can check Arabic terminology and rendering and refresh time-sensitive platform instructions before publication. The shared standard path was unavailable in this checkout environment.

Read [project status](docs/PROJECT_STATUS.md), [project guide](docs/PROJECT_GUIDE.md), [README](README.md) and relevant feature docs before work. Historical checks and release evidence remain in their original records; documentation adoption did not rebuild or publish the app.
