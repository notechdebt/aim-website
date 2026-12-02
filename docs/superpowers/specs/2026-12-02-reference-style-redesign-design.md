# Redesign modelled on forensicfinancialsllc.com

Date: 2026-12-02. Status: approved by owner.

## Goal

Make aimbusinessinc.com look as close as possible to https://forensicfinancialsllc.com/
(a Lovable / React + Tailwind build) while keeping AIM's own content, the Eleventy
setup, all URLs, meta, structured data, and the CI checks (html-validate,
`scripts/check-site.mjs`, Lighthouse ≥ 0.9 perf / 0.95 a11y / 0.95 BP / 1.0 SEO).

## Approach

Restyle in place in plain CSS (no Tailwind, no JS framework). CSS stays inlined
via `{% inline "css/site.css" %}`; JS stays a small inlined vanilla script.

## Visual system (measured from the reference CSS)

| Token | Value | Reference var |
|---|---|---|
| page bg | `#FAFAFA` | `--background 0 0% 98%` |
| text | `#1A1A1A` | `--foreground 0 0% 10%` |
| card | `#FFFFFF` | |
| primary / navy-800 | `#1D2025` | `220 12% 13%` |
| navy-700 | `#26292F` | `220 10% 17%` |
| navy-900 | `#101113` | `220 14% 7%` |
| navy-100 | `#EDEEF0` | `220 6% 93%` |
| gold (accent) | `#D99726` | `38 70% 50%` |
| gold-400 / 600 | `#E0A43A` / `#BC7A1B` | |
| secondary band | `#F0F0F0` | `0 0% 94%` |
| muted text | `#6B6B6B` | `0 0% 42%` |
| border | `#DBDBDB` | `0 0% 86%` |

- Gradients: `.gradient-navy` 135° navy-700 → navy-900; `.gradient-gold` 135° gold-400 → gold-600.
- Type: Playfair Display (600/700) headings, Inter body. Self-hosted woff2 (latin).
- Radius: buttons 6px, cards 16px (`rounded-2xl`), small cards 12px.
- Shadows: Tailwind sm/md/lg/xl values from the reference `:root`.
- Container 80rem max, side padding 1/1.5/2rem; section padding 4/6/8rem at <768/768/1024.
- Eyebrow labels: gold, 14px, semibold, uppercase, `tracking-wider`.
- Dark mode removed (reference has none).

## Homepage sections

1. **Header** — fixed; transparent with white text over the hero, white 95% + blur + shadow
   after 20px scroll. AIM wordmark left; links About / Services / How We Work /
   Testimonials / FAQ / Contact; phone (icon + number ≥1024px) and gold "Request
   Consultation" button. Below 1024px a hamburger opens a white panel under the bar.
2. **Hero** — `min-height:100vh`, stock photo (desk/documents) with `rgba(0,0,0,.65)`
   overlay. Two columns ≥1024px. Left: pill badge "Serving Astoria, Queens", H1
   (existing text), subhead (existing), gold + outline buttons, divider, 3 stats
   (12 Services under one roof / Notary & Apostille / Steinway St, Astoria). Right
   (≥1024px only): white card with 3 service rows (icon tile navy-100, Playfair title,
   muted text) and two decorative offset squares (gold/20, navy-400/30).
3. **About** (`#about`, bg page) — left: eyebrow "About Us", H2, two paragraphs, 4-item gold
   check list, grey credential callout (Certified Accountant). Right: portrait card
   (12rem, rounded, shadow) with name + title, white card "Accuracy, integrity…",
   navy-700 card "One trusted point of contact".
4. **Services** (`#services`, bg secondary) — centred eyebrow/H2/intro; 2×2 grid of cards
   from `services.js`: navy gradient icon tile (scales on hover), title, blurb, gold-dot
   item list, "Learn more →" link to the service page.
5. **How We Work** (`#process`, bg page) — 4 steps with navy gradient icon tiles + gold
   number badges, horizontal connector line ≥1024px; then navy-700 banner (text left,
   photo right).
6. **Testimonials** (`#testimonials`, bg secondary) — 3 cards, gold-gradient quote badge
   overlapping top, 5 gold stars, quote, attribution. Existing placeholder quotes kept
   (TODO comment stays).
7. **FAQ** (`#faq`) — existing questions; accordion restyled as bordered white cards.
   Markup keeps `.qa details > summary` + `.ans` (checked against JSON-LD by CI).
8. **Contact** (`#contact`, bg secondary) — left: eyebrow, H2, intro, icon rows Phone /
   Email / Office. Right: white form card "Tell Us About Your Business": Full Name*,
   Email*, Phone, Company, Message*, gold "Submit Inquiry", privacy note. Posts to
   Web3Forms via fetch; success and error states rendered inline.
9. **Footer** — navy gradient; 4 columns (wordmark + tagline, Services, Company links,
   Contact with gold icons); bottom bar with © and "Back to top".

The floating mobile "Call" pill is kept, restyled gold.

## Service pages

Same header/footer/tokens. Compact dark hero (same photo + overlay) with breadcrumbs,
H1, lede, buttons. "What's included" as a card grid; prose sections in a narrow column;
"How it works" with the numbered step style; FAQ; related services as cards; contact
section with form. All front-matter data unchanged.

## Contact form

- Endpoint `https://api.web3forms.com/submit`, key in `site.web3formsKey`.
- Until the owner adds the key the value is `""`; the form then shows a message asking
  visitors to call or email instead (no silent failure). A TODO in `site.js` explains
  how to get the key.
- Honeypot field `botcheck` (Web3Forms convention).
- Without JS the form still posts to Web3Forms normally.

## Assets

- Hero photo: free Unsplash photo, self-hosted WebP, ~1920px wide desktop + ~900px mobile
  (`<picture>`/`srcset`), with width/height and alt (CI requires both).
- Fonts: Playfair Display and Inter woff2; old Bodoni / Hanken files removed.

## Out of scope

Office hours (no data), new testimonials, logo image, any copy changes beyond fitting
existing text into the new sections.
