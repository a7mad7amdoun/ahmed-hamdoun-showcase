# Codex Handoff — Ahmed Hamdoun Interactive Showcase

> **Live public site:** `https://a7mad7amdoun.github.io/ahmed-hamdoun-showcase/`  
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
