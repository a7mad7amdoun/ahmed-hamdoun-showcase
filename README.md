# Ahmed Hamdoun — Interactive Multi-State Portfolio & Executive Dossier

Local showcase: `http://127.0.0.1:4173/`. 

## What This Showcase Demonstrates
Built from scratch to inspect Ahmed Hamdoun's work across **8 project domains, spanning shipped products, prototypes, storefronts, and QA tooling**, using real captured screenshots across:
- **Viewports:** Desktop (`1440×900`) macOS Chrome frame & Mobile (`390×844`) Titanium iPhone frame
- **Themes & Locales:** Light Mode, Dark Mode (`Night Sanctuary`, `Lamplight`, `Indigo Night`, `Sepia`), and Native Arabic RTL (`مسيّر`, `الدليل بالعربية`)
- **Codex & Claude Proof Archive:** Care courtyards (`care-dark`, `care-light`, `care-mobile`), 4 Remembrance card identities (`remembrance-dark`, `remembrance-light`), Musayyir *Friday Groceries* & *Operating Core v15*, Camp ISMAH illustrated Care cards, and Open Qur'an navigation plates
- **Hiring Lens Routing:** `?track=all | design | ecom | ops`, plus `60s Executive Brief`, `⌘K` Command Palette, 4 Hands-On Decision/QA Labs, UTC+1 Overlap Matrix, FAQ Accordion, Outreach Studio, and the synced **8-Slide Executive PDF Deck** (`Ahmed-Hamdoun-Futuristic-Showcase.pdf`).

## Key Files
- `index.html`, `styles.css`, `app.js` — Main multi-device, multi-theme interactive portfolio showcase
- `MASTER-SHOWCASE-PROMPT.md` — Definitive research & specification document mapping every project, collaborator credit, dark/light/mobile capture, and career positioning strategy
- `pitch-deck.html` & `Ahmed-Hamdoun-Futuristic-Showcase.pdf` — Current 8-slide HTML and earlier landscape PDF dossier
- `assets/verified-captures/` — Verified Desktop (`1440×900`) + Mobile (`390×844`) × Light + Dark (+ Arabic RTL) captures
- `assets/codex-proof/` — High-resolution design direction plates from Codex & workspace histories

## Run & validate

```sh
python3 -m http.server 4173
# open http://127.0.0.1:4173/
node --check app.js
python3 scripts/prepare-pages.py --check
```

Optional browser regression run (requires Node.js, Playwright, Chromium and a running server):

```sh
npm install --no-save playwright
npx playwright install chromium
node scripts/smoke-test.cjs
```

The smoke test covers 1440, 1280, 1024, 768, 390 and 320px widths, theme persistence, drawer and dialog interactions, route/viewport/mode switching, hiring lenses, decision labs and FAQ. It is a regression test, not a substitute for visual review or manual accessibility checks. Use `SHOWCASE_URL` to test an alternate HTTP(S) deployment.

## Release polish (Dec 30, 2026)

- Adaptive floating header with measured anchor offset, collapsed mobile/tablet navigation and scroll compacting; reduced-motion-safe, one-time section reveals.
- Theme preference remembered locally, higher-contrast semantic tokens, visible keyboard focus and accessible state labels.
- Scope-aware workbench switches reset to an available mode on route changes; lens ordering matches keyboard order. Mixed companion studies are identified rather than presented as matching captures.
- Keyboard-accessible fullscreen previews, modal focus restoration, command palette search/arrow keys, and pointer- or keyboard-controlled comparison slider.
- Outreach Studio shows the current public URL with the chosen hiring lens on HTTPS; localhost uses a placeholder until publication.


## Contribution gallery and release

The project address is https://a7mad7amdoun.github.io/ahmed-hamdoun-showcase/ . Open #process for the nine project stories, including Camp ISMAH’s existing site and Ahmed’s prototype. The other pairs show related project evidence. No handoff dates are inferred. Use the recruiter brief for a printable summary and the role filters for applications.

Run python3 scripts/prepare-pages.py --check from a full checkout. To stage public files, use python3 scripts/prepare-pages.py --output /tmp/showcase-review with a fresh output directory. Serve the staged files on port 4173 and run node scripts/smoke-test.cjs with Playwright and Chromium installed. The workflow runs these checks on pull requests.

Keep local archives and job-search notes private. The staging script excludes them, but files already tracked in a public repository remain publicly accessible. Check the published site separately after merging.

## Interview walkthrough

Select a project in [What I contributed](./index.html#process) and choose **Present my work**. Use the arrow keys or Back and Next to move through nine stories. Escape returns to the gallery.

## Role-specific recruiter brief

The homepage role selector updates the recruiter brief URL. Open `recruiter-brief.html?track=design`, `?track=ecom` or `?track=ops` to prioritize relevant evidence without removing the rest of the experience. The brief supports printing and saving as PDF. The current HTML slide deck includes a print control; the existing exported PDF is an earlier edition. Do not represent either export as source evidence. Browser regression tests cover the role links, brief controls and one-page A4 print output.

## Evidence annotations

The project gallery and interview walkthrough now identify the relationship between paired artifacts, with attached image captions and a concise design decision. Related studies and theme variants are not chronological handoffs. Camp ISMAH remains a concept; the packing and tuition flow were checked in its prototype scripts. Wonder Bazzar uses a local catalogue and eligible Etsy links, not implemented native checkout. TetouTalk offline and teacher workflows were checked against its project documentation. Keep private evidence and archive locations out of public pages.

## Offline synchronization model

The TetouTalk case links to a fifth decision lab that demonstrates offline practice, a queued delta, lost server acknowledgement and retry deduplication using synthetic in-memory state. No credentials, real storage, live API or production data are used. The model is based on the inspected IndexedDB/outbox synchronization design and documentation; it is not a production integration test. All six browser widths exercise the loss, retry, subsequent change and reset.

## Commerce decision model

The Wonder Bazzar case and recruiter brief link to a sixth decision lab: synthetic apparel variants, size upcharges, local availability, Etsy routing, local cart and native checkout stub. The model does not contact Etsy, Shopify, Stripe or place orders. Its illustrative price and stock are not live data. All six viewport tests exercise pricing, unavailable variant, route selection and reset.

### Recruiter-first entry
The homepage starts with three contribution proof links and a concise selection before the full visual gallery. Links open the matching comparison while preserving the chosen hiring lens; deep links work after reloading or opening in a new tab. The contact email subject and one-page brief follow the selected role, and Copy portfolio link shares a clean role-specific landing URL. The copy fallback is selectable when clipboard permission is unavailable. These are navigation improvements, not measured hiring outcomes.

## Homepage redesign — round 7

The new homepage uses a light editorial design with a curated identity preview, nine project cards, role filters, a short profile and direct contact. The full interactive workbench remains in work.html with its existing themes, RTL captures, labs and credits. Older case and gallery links redirect from the homepage. Recruiter briefs link directly to the workbench.

The public homepage uses existing assets. No new artwork or employment metrics were generated. The role filter updates the URL and supports browser history. The release workflow runs scripts/landing-test.cjs and scripts/smoke-test.cjs at six widths. Run both against the staged site after installing Playwright and Chromium.

## Humanest Ghost
The homepage museum opens with Ahmed’s prayer-room search concept. Select a card to inspect paired artifacts, contribution and collaborator credits. Arrow keys move between exhibits and Escape returns to the collection. Each full case links to the original workbench. Update the museum collection in landing.js alongside the stories in app.js. The pairs illustrate design decisions, with chronology limited to documented evidence. Keep unpublished drafts and private inventories outside the public repository.
