# Reference-style Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the AIM Business Inc Eleventy site to match forensicfinancialsllc.com, per `docs/superpowers/specs/2026-12-02-reference-style-redesign-design.md`.

**Architecture:** Plain CSS inlined into every page via the `inline` shortcode, Nunjucks partials for shared sections, one small vanilla JS file inlined at the end of `<body>`. No new dependencies.

**Tech Stack:** Eleventy 3, Nunjucks, CSS, vanilla JS, html-validate, node-html-parser checks, Lighthouse CI.

## Global Constraints

- Every page: exactly one `<h1>`; every `<img>` has `alt`, `width`, `height`.
- FAQ markup stays `.qa details > summary` + `.ans` (JSON-LD is compared word for word).
- Every in-site `href="#x"` / `/page/#x` must resolve to an existing id.
- Lighthouse medians: performance ≥ 0.9, accessibility ≥ 0.95, best practices ≥ 0.95, SEO = 1.
- Titles, descriptions, canonical URLs, structured data and service front matter unchanged.
- Colours/fonts/radii exactly as in the spec's visual-system table.

The verification for every task is the existing suite: `npm run build && npm run check` (html-validate + `scripts/check-site.mjs`), plus a screenshot review at 1440px and 390px wide. Lighthouse (`npm run lighthouse`) runs once at the end.

---

### Task 1: Assets

**Files:** Create `src/fonts/playfair-display-latin.woff2`, `src/fonts/inter-latin.woff2`, `src/images/hero-desk.webp`, `src/images/hero-desk-900.webp`, `src/images/process-meeting.webp`. Delete `src/fonts/bodoni-moda-*.woff2`, `src/fonts/hanken-grotesk-latin.woff2`.

- [ ] Download the latin variable woff2 files for Playfair Display (wght 400–900) and Inter (wght 100–900) from Google Fonts.
- [ ] Download two free Unsplash photos (desk/documents for the hero; consultation for the process banner), convert to WebP at 1920 / 900 / 1000px wide, quality ~70, and view them to confirm they fit.
- [ ] Update the `preload` links in `src/_includes/layouts/base.njk`.

### Task 2: Design tokens and component CSS

**Files:** Rewrite `src/_includes/css/site.css`.

- [ ] `@font-face`, `:root` tokens, base type, `.container`, `.section`, `.eyebrow`, buttons (`.btn-gold`, `.btn-outline-light`, `.btn-navy`), `.card`, `.gradient-navy`, `.gradient-gold`.
- [ ] Component styles: header, hero, about, services, process, testimonials, FAQ, contact and form, footer, service-page hero, included grid, prose, steps, related, call pill.
- [ ] Responsive breakpoints at 640 / 768 / 1024px, and `prefers-reduced-motion` handling.

### Task 3: Shell (layout, header, footer, JS)

**Files:** Modify `base.njk`, `partials/header.njk`, `partials/footer.njk`, `js/site.js`.

- [ ] Header: transparent → `.solid` once `scrollY > 20`; mobile panel; nav links include `#process`.
- [ ] Footer: 4 columns on the navy gradient.
- [ ] JS: header state, mobile menu, FAQ animation (kept), reveal-on-scroll, form submit to Web3Forms with success/error states.

### Task 4: Homepage and contact

**Files:** Modify `src/index.njk`, `partials/contact.njk`, `partials/faq.njk`, `src/_data/site.js` (add `web3formsKey`, `tagline`).

- [ ] Build the hero, about, services, process, testimonials, FAQ and contact sections as the spec describes.
- [ ] Build, check, and review screenshots.

### Task 5: Service pages

**Files:** Modify `src/_includes/layouts/service.njk`.

- [ ] Page hero, included cards, prose, numbered steps, FAQ, related cards, contact.
- [ ] Build, check, and review screenshots for all 4 service pages.

### Task 6: Final verification

- [ ] `npm test` (build + check + Lighthouse). Fix anything that falls below the thresholds.
- [ ] Commit on branch `redesign-reference-style`.
