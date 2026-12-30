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


## Contribution gallery and release

The project address is https://a7mad7amdoun.github.io/ahmed-hamdoun-showcase/ . Open #process for the seven illustrated comparisons, including Camp ISMAH’s existing site and Ahmed’s prototype. The other pairs show related project evidence. No handoff dates are inferred. Use the recruiter brief for a printable summary and the role filters for applications.

Run python3 scripts/prepare-pages.py --check from a full checkout. To stage public files, use python3 scripts/prepare-pages.py --output /tmp/showcase-review with a fresh output directory. Serve the staged files on port 4173 and run node scripts/smoke-test.cjs with Playwright and Chromium installed. The workflow runs these checks on pull requests.

Keep local archives and job-search notes private. The staging script excludes them, but files already tracked in a public repository remain publicly accessible. Check the published site separately after merging.

## Interview walkthrough

The presentation reads the same seven stories as the gallery in app.js. Run Showcase release checks after editing. Keep alternative themes and design studies labeled accurately. Require dated source evidence and contributor confirmation before claiming a before-and-after sequence.
