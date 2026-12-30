# Ahmed Hamdoun — Interactive Multi-State Portfolio & Executive Dossier

Local showcase: `http://127.0.0.1:4173/`. Public deployment is not yet verified.

## What This Showcase Demonstrates
Built from scratch to inspect Ahmed Hamdoun's work across **8 project domains, spanning shipped products, prototypes, storefronts, and QA tooling**, using real captured screenshots across:
- **Viewports:** Desktop (`1440×900`) macOS Chrome frame & Mobile (`390×844`) Titanium iPhone frame
- **Themes & Locales:** Light Mode, Dark Mode (`Night Sanctuary`, `Lamplight`, `Indigo Night`, `Sepia`), and Native Arabic RTL (`مسيّر`, `الدليل بالعربية`)
- **Codex & Claude Proof Archive:** Care courtyards (`care-dark`, `care-light`, `care-mobile`), 4 Remembrance card identities (`remembrance-dark`, `remembrance-light`), Musayyir *Friday Groceries* & *Operating Core v15*, Camp ISMAH illustrated Care cards, and Open Qur'an navigation plates
- **Hiring Lens Routing:** `?track=all | design | ecom | ops`, plus `60s Executive Brief`, `⌘K` Command Palette, 4 Hands-On Decision/QA Labs, UTC+1 Overlap Matrix, FAQ Accordion, Outreach Studio, and the synced **8-Slide Executive PDF Deck** (`Ahmed-Hamdoun-Futuristic-Showcase.pdf`).

## Key Files
- `index.html`, `styles.css`, `app.js` — Main multi-device, multi-theme interactive portfolio showcase
- `MASTER-SHOWCASE-PROMPT.md` — Definitive research & specification document mapping every project, collaborator credit, dark/light/mobile capture, and career positioning strategy
- `pitch-deck.html` & `Ahmed-Hamdoun-Futuristic-Showcase.pdf` — Synchronized 8-slide landscape dossier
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

## GitHub Pages release procedure

This repository name implies a **project-site** address, not the account-root address. The expected address (not yet verified live) is:

```text
https://a7mad7amdoun.github.io/ahmed-hamdoun-showcase/
```

1. Run the validation commands above from a complete checkout; inspect both theme modes and mobile widths. Review the existing PDF deck, its contact details, project evidence and permissions for public viewing; its bytes were not accessible during the Codex source review.
2. Stage only referenced public files into a fresh directory: `python3 scripts/prepare-pages.py --output /tmp/ahmed-showcase-pages`. Serve that directory and re-run the browser checks. The script preserves paths and includes the PDF; it excludes the handoff, research prompt, private job plan, and unreferenced assets.
3. Publish the reviewed staged directory as the root of a dedicated `gh-pages` branch (or equivalent reviewed Pages artifact); configure the repository's Pages source to that branch/root. Do not publish the entire working tree by default.
4. After deployment, open the actual HTTPS URL, verify `?track=design`, `?track=ecom`, `?track=ops`, and verify the PDF, media, mobile drawer and theme toggle. Only then use the public link in applications.

**Privacy:** the source repository is already public. Excluding internal files from the served website does not remove them from GitHub or its history. Review internal career strategy, proof artifacts and contact details before sharing the repository; if necessary keep a separate private working source and publish only approved assets.

## Profile integrity

Ahmed Hamdoun · Tetouan/Tangier, Morocco (UTC+1). Moroccan Baccalaureate (13.84/20), no completed university degree. Arabic native; IELTS Speaking 7.0 (~B2+); French ~B1; Spanish ~A2+, with 14 months of live Spanish/Arabic support at HMN Call Center Tangier. Shared project production and collaborator contributions are credited to Hamza Abdul-Tawwaab; no new metrics or external project links were introduced in the polish pass.

## Hiring-first landing experience

The landing page now leads with a role-oriented introduction, three selected cases, a shared hiring lens and a direct recruiter contact path. Each case shows specific contribution and scope. Outreach templates remain accessible in a collapsed section rather than competing with recruiter contact.
 
The print-friendly `recruiter-brief.html` is included in the public release allowlist. Its education, language and project attribution follow the same evidence boundaries. It is a compact brief, not a replacement for a date-complete CV. Review and print-test it before sending. Workbenches suppress duplicate appearance selections when they use identical captures, avoiding a false light/dark comparison.

### Latest automated verification

GitHub Actions release check #1 passed on Dec 30, 2026: staged 116 public files, passed browser smoke checks at 1440, 1280, 1024, 768, 390 and 320px, including the project controls, role lenses, modal keyboard behavior and labs. See [workflow run 1](https://github.com/a7mad7amdoun/ahmed-hamdoun-showcase/actions/runs/52650974860). This validates the staged build, not a deployed URL, a manual visual inspection or the printed layout of the full PDF/brief.
