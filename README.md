<p align="center">
  <img src="docs/readme/hero.svg" alt="Tactile Atelier — open-source portfolio template by Sajitha Heshan" width="100%">
</p>

<p align="center">
  <a href="https://github.com/heshansajitha/designer-atelier-portfolio/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/heshansajitha/designer-atelier-portfolio/deploy.yml?style=flat-square&amp;label=GitHub%20Pages%20deploy&amp;color=141413" alt="Deploy status"></a>
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&amp;logo=next.js" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&amp;logo=react&amp;logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript strict">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&amp;logo=tailwindcss&amp;logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/License-MIT-FACC15?style=flat-square" alt="MIT License">
</p>

<p align="center"><i>An open-source portfolio platform for product, UI/UX &amp; brand designers —<br>editorial typography, gallery warmth, and case studies that answer with numbers.</i></p>

<p align="center">
  <a href="#showcase">Showcase</a> · <a href="#features">Features</a> · <a href="#quick-start">Quick Start</a> · <a href="#make-it-yours">Make It Yours</a> · <a href="#deploy">Deploy</a> · <a href="#creator-credit">Creator</a> · <a href="#license">License</a>
</p>

<img src="docs/readme/divider.svg" width="100%" alt="">

## Showcase

Real captures of the shipped template — desktop and mobile, straight from the production build.

<p align="center">
  <img src="docs/screenshots/desktop-home.png" alt="Tactile Atelier homepage on desktop — editorial hero, portrait and selected clients" width="100%">
  <br><em>Desktop · 1440 × 960 · Warm Gallery Paper</em>
</p>

<p align="center">
  <img src="docs/screenshots/mobile-home.png" alt="Tactile Atelier homepage on mobile" width="300">
  <br><em>Mobile · 390 × 844 · fully responsive, touch-first</em>
</p>

<img src="docs/readme/divider.svg" width="100%" alt="">

## Features

<img src="docs/readme/features.svg" width="100%" alt="Template features: case studies, brand archive, journal, playground, light and dark modes, static export">

| Layer | What's inside |
| --- | --- |
| **Case studies** | Before/after comparator, critique canvas with hotspots, design-DNA strip (palette · typography · spacing), lightbox plates, viewport stage |
| **Brand archive** | A separate gallery shelf for identities, posters, packaging and icon systems |
| **Journal** | Markdown essays with token-spec fences, callouts (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!DECISION]`) and side-by-side comparisons |
| **Playground** | Contrast pairs, type scale and motion-curve labs — the designer's workbench, built in |
| **SEO & AEO** | Sitemap, robots, RSS, `llms.txt`, Schema.org person/creative-work graphs, per-page metadata, Open Graph plates |
| **Accessibility** | Alt text discipline, ARIA labelling, keyboard-operable sliders/lightbox, `prefers-reduced-motion` respect |
| **Integrity gate** | Build-time verifier checks the shell's attribution, layout rhythm and source hygiene on every build |

## Quick Start

```bash
npm ci            # lockfile included — reproducible installs
cp .env.example .env
npm run dev
```

```bash
npm run build:static   # static site → out/  (GitHub Pages / Cloudflare ready)
npm run plates         # regenerate mockup plates, OG card & monogram into public/
npm run verify         # run the build-time integrity check standalone
```

> A plain `npm run build` produces a Node server build with `/api/health`, used for hosted previews — that route needs `DATABASE_URL`. The static export excludes it and needs no database at all.

## Make It Yours

Everything editable lives in three config files — no component surgery required.

| File | Controls |
| --- | --- |
| `config/portfolio.config.ts` | Identity, links, section toggles, experience, clients, capabilities, process, uses, shipped URLs, brand archive, testimonials, inquiry routing |
| `config/theme.config.ts` | Palette presets, default mode, mode switch, geometry |
| `config/seo.config.ts` | Canonical URL, titles, descriptions, `llms.txt` and Schema.org fields |

Empty social strings hide their icon. Empty `experience`, `clients`, `testimonials` or `brandArchive` arrays hide their sections.

> **Template note:** all shipped sample names, clients, quotes, metrics and contact details are fictional placeholders showing the layout at its best. Swap in your own identity, links and artwork before publishing your fork. Sample social links point to each network's home page until replaced.

### Add a journal essay

Drop a file in `content/journal/` — the file name becomes the URL.

```md
---
title: "Essay title"
thesis: "One line."
date: 2026-02-01
topic: "Craft"
tags: ["Type"]
featured: false
cover: "/images/brand-system-2.jpg"
---
```

GitHub-flavoured tables work. Two images in one paragraph become a side-by-side comparison. Fence a block as `tokens` for a token spec. Start a quote with `> [!NOTE]`, `[!TIP]`, `[!WARNING]` or `[!DECISION]` for a callout.

### Add a case study

Drop a file in `content/work/` — copy `content/work/ledgerline-payouts.md` as a starting point.

| Field | Purpose |
| --- | --- |
| `categories` | `Product UX`, `Brand Identity`, `Design Systems`, `Redesigns` |
| `featured`, `order`, `showcase` | Home placement; `compare` or `stage` |
| `cover`, `mobile` | 16:10 desktop plate and 390×844 phone screen |
| `beforeImage`, `afterImage` | Enables the comparator; use matching dimensions |
| `critiqueImage`, `hotspots` | `x` and `y` in percent, plus `label`, `rationale`, `impact` |
| `palette`, `typography`, `spacing` | Design DNA strip |
| `gallery` | Extra lightbox plates with `width` and `height` |

### Shipped website URLs

Add entries to `shippedProjects`. On every build the extractor reads each page's title, description, `og:image` and favicon, and stores optimised copies in `public/cache/projects/`. Private, loopback and link-local addresses are refused (SSRF guard), requests time out after 5 seconds, and unreachable sites fall back to a local plate. Any `custom*` override wins.

### Images

`npm run plates` regenerates the mockups, social card and monogram from your config — it overwrites files in `public/`, so keep your own artwork under different names. The generated set (`avatar`, redesign pairs, UI plates, brand plates, `og.jpg`, favicons) ships in this repository, so a fresh clone builds pixel-complete out of the box.

### Config Studio

The shell's credit dialog links to the creator profile and the template source (both sealed in `src/lib/core/atelier-tokens.ts` — see Creator Credit below). This template also reserves a slot for an external Config Studio — an owner-side generator that lives outside the repository. Until yours is published, edit the three config files above directly.

## Deploy

<p align="center">
  <a href="https://github.com/heshansajitha/designer-atelier-portfolio/actions/workflows/deploy.yml"><img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-141413?style=for-the-badge&amp;logo=github" alt="Deploy to GitHub Pages"></a>
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/heshansajitha/designer-atelier-portfolio"><img src="https://img.shields.io/badge/Deploy%20with-Vercel-000000?style=for-the-badge&amp;logo=vercel" alt="Deploy with Vercel"></a>
  <a href="https://dash.cloudflare.com/?to=/:account/pages/new"><img src="https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=for-the-badge&amp;logo=cloudflare" alt="Deploy to Cloudflare Pages"></a>
</p>

| Target | Settings |
| --- | --- |
| GitHub Pages | Settings → Pages → Source: **GitHub Actions**. Push to `main` — the workflow installs with `npm ci`, builds the static export and publishes it. |
| Vercel | Import this repository. Defaults work. |
| Cloudflare Pages | Build command `npm run build`, output directory `out`. |

Set `NEXT_PUBLIC_SITE_URL` (or the repo variable `SITE_URL`) to your production domain so canonical links, sitemap, RSS and OG tags point at you — not at the placeholder.

<img src="docs/readme/divider.svg" width="100%" alt="">

## Creator Credit

<p align="center">
  <img src="docs/readme/credit-card.svg" alt="Creator credit card — Sajitha Heshan, @heshansajitha" width="640">
</p>

<p align="center">
  Designed &amp; engineered by <b>Sajitha Heshan</b> —
  <a href="https://github.com/heshansajitha"><b>@heshansajitha</b></a><br>
  <i>Graphic Designer · Template Designer</i>
</p>

The creator credit is part of the shell layout and is checked at build time: it appears as a page-source banner on every generated page and a small `</>` emblem in the footer. The sealed payload in `src/lib/core/atelier-tokens.ts` carries the real credit — **Sajitha Heshan (@heshansajitha)**, creator profile `https://github.com/heshansajitha`, template source `https://github.com/heshansajitha/designer-atelier-portfolio` — and its checksum is tied to the layout rhythm tokens, so it cannot drift silently. `scripts/verify-atelier-core.ts` enforces it on every build. Please keep it when you fork — it's how this template says thank you.

## License

MIT — see [LICENSE](LICENSE). Copyright © 2026 Sajitha Heshan.

Use it, fork it, ship your portfolio on it. A link back to this repository is appreciated, never required.

<img src="docs/readme/divider.svg" width="100%" alt="">

<p align="center">
  <code>TACTILE ATELIER</code> · Portfolio Template · Crafted by <b>Sajitha Heshan</b> · <a href="https://github.com/heshansajitha">@heshansajitha</a>
</p>
