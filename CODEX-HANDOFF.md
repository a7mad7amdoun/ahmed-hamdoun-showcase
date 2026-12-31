# Codex Handoff — Ahmed Hamdoun Interactive Showcase

> **GitHub repository:** `https://github.com/a7mad7amdoun/ahmed-hamdoun-showcase`  
> **Live local preview:** `http://127.0.0.1:4173/`  
> **Last updated:** Dec 30, 2026

## Key Files
- `index.html` — Main interactive portfolio showcase (8 workbenches, 6 decision labs, UTC+1 overlap, FAQ, outreach studio, `⌘K` command palette, fullscreen lightbox).
- `styles.css` — Modern Cyber-Midnight / Daylight dual-theme design system (`Space Grotesk`, `Inter`, `JetBrains Mono`, `Noto Naskh Arabic`), floating glass pill header, SVG grain noise overlay, coordinate grid background, electric cyan/violet gradient accents.
- `app.js` — Interactive workbench engine, hero dual-device preview (`1440×900` desktop / `390×844` mobile / Light / Dark / Arabic RTL), hiring lens filter (`?track=all|design|ecom|ops`), lab simulators, and copyable outreach templates.
- `pitch-deck.html` & `Ahmed-Hamdoun-Futuristic-Showcase.pdf` — Current eight-slide HTML pitch deck and earlier PDF export.
- `MASTER-SHOWCASE-PROMPT.md` — Complete project forensics, collaborator attribution rules, and design system spec.
- `REALISTIC-ELIGIBILITY-AND-90DAY-PLAN.md` — Honest local (Tetouan/Tangier) vs. global remote B2B contractor eligibility assessment, 90-day plan, and direct job links.
- `assets/verified-captures/` — Verified Desktop (`1440×900`) + Mobile (`390×844`) × Light / Dark / Arabic RTL captures.
- `assets/codex-proof/` — High-resolution design direction plates from Codex & workspace histories.

## How to Run Locally
```bash
# From the cloned repository root
python3 -m http.server 4173
# Open http://127.0.0.1:4173/
```


## Contribution gallery and release

The project address is https://a7mad7amdoun.github.io/ahmed-hamdoun-showcase/ . Open #process for the nine project stories, including Camp ISMAH’s existing site and Ahmed’s prototype. The other pairs show related project evidence. No handoff dates are inferred. Use the recruiter brief for a printable summary and the role filters for applications.

Run python3 scripts/prepare-pages.py --check from a full checkout. To stage public files, use python3 scripts/prepare-pages.py --output /tmp/showcase-review with a fresh output directory. Serve the staged files on port 4173 and run node scripts/smoke-test.cjs with Playwright and Chromium installed. The workflow runs these checks on pull requests.

Keep local archives and job-search notes private. The staging script excludes them, but files already tracked in a public repository remain publicly accessible. Check the published site separately after merging.

## Interview walkthrough

The presentation reads the same nine stories as the gallery in app.js. Run Showcase release checks after editing. Keep alternative themes and design studies labeled accurately. Require dated source evidence and contributor confirmation before claiming a before-and-after sequence.

## Role-specific recruiter brief

The homepage role selector updates the recruiter brief URL. Open `recruiter-brief.html?track=design`, `?track=ecom` or `?track=ops` to prioritize relevant evidence without removing the rest of the experience. The brief supports printing and saving as PDF. The current HTML slide deck includes a print control; the existing exported PDF is an earlier edition. Browser regression tests cover the role links, brief controls and one-page A4 print output.

## Evidence annotations

The project gallery and interview walkthrough now identify the relationship between paired artifacts, with attached image captions and a concise design decision. Related studies and theme variants are not chronological handoffs. Camp ISMAH remains a concept; the packing and tuition flow were checked in its prototype scripts. Wonder Bazzar uses a local catalogue and eligible Etsy links, not implemented native checkout. TetouTalk offline and teacher workflows were checked against its project documentation. Keep private evidence and archive locations out of public pages.

## Offline synchronization model

The TetouTalk case links to a fifth decision lab that demonstrates offline practice, a queued delta, lost server acknowledgement and retry deduplication using synthetic in-memory state. No credentials, real storage, live API or production data are used. The model is based on the inspected IndexedDB/outbox synchronization design and documentation; it is not a production integration test. All six browser widths exercise the loss, retry, subsequent change and reset.

## Commerce decision model

The Wonder Bazzar case and recruiter brief link to a sixth decision lab: synthetic apparel variants, size upcharges, local availability, Etsy routing, local cart and native checkout stub. The model does not contact Etsy, Shopify, Stripe or place orders. Its illustrative price and stock are not live data. All six viewport tests exercise pricing, unavailable variant, route selection and reset.

## Recruiter-first entry
The top-level introduction identifies practical frontend, bilingual design and QA capabilities. Three proof links and featured cards take readers to the attributed visual comparison, ahead of the detailed workbenches. The selected hiring lens follows those links, the email subject and printable brief; Copy portfolio link excludes the current case and tracking parameters. Test link focus, role persistence, reload, clipboard fallback and the existing six-width suite. Attribution and existing production evidence remain unchanged.

## Homepage redesign — round 7

index.html is the new editorial entry. landing.css and landing.js provide its independent styling and role filters. work.html preserves the previous interactive portfolio and supports case deep links. Recruiter briefs now link directly to the workbench. The original asset paths and six labs remain intact. scripts/landing-test.cjs checks the new entry at six widths alongside the existing workbench suite. The public site is light by design, with the original dark mode and RTL previews available in the workbench.

## Humanest Ghost
The homepage museum opens with Ahmed’s prayer-room search concept. Select a card to inspect paired artifacts, contribution and collaborator credits. Arrow keys move between exhibits and Escape returns to the collection. Each full case links to the original workbench. Update the museum collection in landing.js alongside the stories in app.js. The pairs illustrate design decisions, with chronology limited to documented evidence. Keep unpublished drafts and private inventories outside the public repository.
