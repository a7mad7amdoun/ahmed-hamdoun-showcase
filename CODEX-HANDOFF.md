# Codex Handoff — Ahmed Hamdoun Interactive Showcase

> **GitHub repository:** `https://github.com/a7mad7amdoun/ahmed-hamdoun-showcase`  
> **Live local preview:** `http://127.0.0.1:4173/`  
> **Project folder:** `/Users/ilyas/Documents/ATNIGRAVITY-GEMINI/ahmed-hamdoun-showcase/`  
> **Last updated:** Dec 30, 2026

## Key Files
- `index.html` — Main interactive portfolio showcase (8 workbenches, 4 decision labs, UTC+1 overlap, FAQ, outreach studio, `⌘K` command palette, fullscreen lightbox).
- `styles.css` — Modern Cyber-Midnight / Daylight dual-theme design system (`Space Grotesk`, `Inter`, `JetBrains Mono`, `Noto Naskh Arabic`), floating glass pill header, SVG grain noise overlay, coordinate grid background, electric cyan/violet gradient accents.
- `app.js` — Interactive workbench engine, hero dual-device preview (`1440×900` desktop / `390×844` mobile / Light / Dark / Arabic RTL), hiring lens filter (`?track=all|design|ecom|ops`), lab simulators, and copyable outreach templates.
- `pitch-deck.html` & `Ahmed-Hamdoun-Futuristic-Showcase.pdf` — Synchronized 8-slide landscape executive pitch deck.
- `MASTER-SHOWCASE-PROMPT.md` — Complete project forensics, collaborator attribution rules, and design system spec.
- `REALISTIC-ELIGIBILITY-AND-90DAY-PLAN.md` — Honest local (Tetouan/Tangier) vs. global remote B2B contractor eligibility assessment, 90-day plan, and direct job links.
- `assets/verified-captures/` — Verified Desktop (`1440×900`) + Mobile (`390×844`) × Light / Dark / Arabic RTL captures.
- `assets/codex-proof/` — High-resolution design direction plates from Codex & workspace histories.

## How to Run Locally
```bash
cd /Users/ilyas/Documents/ATNIGRAVITY-GEMINI/ahmed-hamdoun-showcase
python3 -m http.server 4173
# Open http://127.0.0.1:4173/
```

## Copy-Paste Prompt for Codex
```text
Open and inspect my interactive portfolio showcase at /Users/ilyas/Documents/ATNIGRAVITY-GEMINI/ahmed-hamdoun-showcase/ (live locally at http://127.0.0.1:4173/).

Key files to read first:
- index.html, styles.css, app.js (the modern showcase with floating glass pill header, Cyber-Midnight / Daylight themes, noise/grid overlays, dual-device 1440x390 frames, and Arabic RTL)
- CODEX-HANDOFF.md
- MASTER-SHOWCASE-PROMPT.md
- REALISTIC-ELIGIBILITY-AND-90DAY-PLAN.md
- pitch-deck.html / Ahmed-Hamdoun-Futuristic-Showcase.pdf

Context & strict guardrails:
- Name: Ahmed Hamdoun, Tetouan/Tangier, Morocco (UTC+1)
- Education: Moroccan Baccalaureate (13.84/20), no completed university degree — do NOT invent or imply a degree.
- Languages: Arabic Native, English IELTS Speaking 7.0 (~B2+), French ~B1, Spanish ~A2+ (14 months live Spanish/Arabic support at HMN Call Center Tangier).
- Attribution: Credit Hamza Abdul-Tawwaab transparently on shared production projects (Musayyir, A Room to Pray, Life Is Temporary, Inheriting Islam, First Adhan, ScholarComp).
- Never invent metrics or fake links; keep all verified asset paths intact.

What I want you to do next:
1. Review the current modern overhaul visually and structurally (including mobile responsiveness, fixed floating header spacing, contrast in both light and dark modes, and all interactive states).
2. Complete any remaining polish, modern motion/reveal interactions (note `.reveal` exists in styles.css), or deployment prep to publish this publicly (e.g. GitHub Pages under https://a7mad7amdoun.github.io/).
3. Sync any requested updates into the 90-day job search / outreach kit and README.
```


## Codex release-polish handoff — Dec 30, 2026

Implemented in the review branch:
- Measured fixed-header clearance and responsive breakpoint; scroll compacting, drawer outside-click/Escape dismissal, no hidden drawer on desktop.
- One-time, progressive reveals that never hide content, respect reduced motion, and avoid keyboard focus animation.
- Higher-contrast light/dark tokens, theme persistence, keyboard focus, state ARIA and FAQ associations; selected project mode is reconciled whenever a route changes.
- Lightbox and command palette keyboard controls/focus restoration, pointer-enabled comparison, truthful labels for mixed desktop/mobile study captures, and track-filter ordering that follows DOM order.
- Outreach templates link to the current hosted HTTPS portfolio with its selected track; localhost remains a placeholder.
- All referenced capture paths preserved. No new project metrics, external evidence links, or degrees. Language and education wording on the main page now matches the supplied constraints.

### Validation status

Source checks: JavaScript syntax, static HTML unique IDs/anchor/ARIA references, and all literal referenced image paths resolved from retrieved GitHub files. Representative semantic color pairs calculated above 4.5:1; this is not a full contrast audit. The PDF filename was confirmed in the GitHub commit inventory but the connector could not retrieve its bytes; the original PDF and HTML deck have not been changed. The workspace Chromium executable was missing, so browser screenshots, the interactive smoke test, full contrast/overflow, and final Pages verification remain outstanding.

Read README's release steps. Run `python3 scripts/prepare-pages.py --check` in a complete checkout, then stage with `--output` and run `node scripts/smoke-test.cjs` against the served build. The expected GitHub Pages project address is `https://a7mad7amdoun.github.io/ahmed-hamdoun-showcase/` but never send that link until you verify that it serves the correct build.

The working repository is public; keep internal research and job-search documents out of the public Pages artifact and review their repository exposure. Check the deck's contact details, language wording, collaborator credit, and evidence permission before publishing.

## Hiring-first second pass

The homepage now emphasizes frontend/design, e-commerce, and QA/operations case studies, with a concise role-first introduction, role filters near the hero and a direct contact panel. The top filter and workbench filter stay synchronized. `recruiter-brief.html` is a print-friendly overview, not a complete chronological CV. Duplicate appearance selections are consolidated without altering capture files; shared device studies stay accurately labeled. Outreach templates are available on demand in the contact section and now adapt to the hiring lens.

The source and review branch are editable through GitHub. Mac localhost is not accessible to this environment. The expected GitHub Pages project URL returned HTTP 404 on Dec 30, 2026. Browser QA and PDF verification still require a complete local or deployable environment.

### Verified release-check result

GitHub Actions workflow run 1 passed public-file staging (116 files, including basic PDF integrity) and actual Chromium smoke tests at 1440, 1280, 1024, 768, 390 and 320px: https://github.com/a7mad7amdoun/ahmed-hamdoun-showcase/actions/runs/52650974860. Manual visual/print inspection and published Pages verification remain open.
