# One-Page Portfolio — "MONIR." (from sample.webp)

## Goal
Build a single-page, dependency-free portfolio that follows the structure and energy of `sample.webp`, uses `monir_img.webp` as the hero portrait, and reads as a hand-crafted site — no AI-slop (no purple gradients, glassmorphism, emoji icons, filler copy) and no editorial/serif display fonts.

## Step 0 — Plan file location
Plan mode can only write to `~/.commandcode/plans/`. On starting implementation, first copy this plan to `./PLAN.md` in the project root (keep the `~/.commandcode/plans/` copy as the approval record).

## Stack & Files
Static HTML/CSS/vanilla JS. No build step, no frameworks, opens directly via `index.html`.

```
PLAN.md         # copy of this plan (Step 0)
index.html      # all sections, semantic landmarks
styles.css      # tokens + layout + components (single stylesheet)
script.js       # mobile nav, marquee is CSS-only, slider, dialogs, reveal, counters
monir_img.webp  # existing hero portrait (used as-is)
sample.webp     # reference only, not shipped in the page
```
Do NOT copy the sample's name/email/testimonials. Persona: **Monir**, "Web Designer & Developer". All copy lives directly in `index.html` (easy to swap); placeholder links (socials, email) marked with HTML comments `<!-- EDIT -->`.

## Design Tokens
- **Type**: Display = `Archivo` 800/900, uppercase, tracking `-0.03em` (heavy industrial grotesque — NOT a serif/editorial face). Body = `DM Sans`. Labels/numbers = `IBM Plex Mono`. Loaded via Google Fonts `<link>` with system fallbacks. Explicitly no Playfair/Fraunces/Instrument Serif.
- **Palette** (sampled from reference):
  - paper `#F4F1EA`, ink `#111111`, muted `#5B5A54`
  - blue `#1F8FFF` (primary pills/links), coral `#FF4769` (ribbons, stats band), yellow `#FFC53D` (hero card)
  - hairline `rgba(17,17,17,.12)`
- **Shape**: pills for buttons, 20–24px radius cards, 2px borders on cards, no shadows heavier than `0 1px 0` hairline.

## Page Structure (mirrors sample.webp top to bottom)
1. **Header** (sticky, cream, hairline border appears on scroll): logo `MONIR.` | nav Home · About · Process · Work · Writing | black pill "Contact Me". Mobile: logo + "Menu" toggle opening an inline panel.
2. **Hero**: 2-col. Left = square portrait card on yellow: `monir_img.webp` in a rounded container, `mix-blend-mode: multiply` so the near-white photo backdrop takes the yellow (fallback: plain rounded photo if skin tone shifts too warm). Right = H1 "WEB DESIGNER / — & DEVELOPER" (two lines, em-dash line like reference), 2-line factual intro, blue pill "About Me →" (#about), ghost circular action "Let's Talk" (#contact) — replacing the reference's fake "Download CV", badge row `M.` + "Open for freelance — 2026".
3. **Marquee ribbons** (CSS only): two full-bleed strips, black `rotate(-2.5deg)` and coral `rotate(1.5deg)` overlapping, scrolling in opposite directions, tech names separated by small circles (HTML · CSS · JavaScript · React · Node.js · Figma · WordPress · Shopify). Duplicated track `aria-hidden`, pauses under `prefers-reduced-motion`.
4. **About** (#about): big H2 "ABOUT ME", lead paragraph (specific, no "passionate"), then 3 bullet columns: **Design** (UI/UX, Design systems, Prototyping, Branding), **Build** (HTML/CSS, JavaScript, React, Node.js), **Tooling** (Git, Figma, Vite, Lighthouse).
5. **Process** (#process): black band, centered white H2 "MY WORKING PROCESS". 3 rows: left `01. Research` (active in blue), center vertical dotted line with dots, right description. Active step follows scroll via IntersectionObserver.
6. **Work** (#work): H2 "SELECTED PROJECTS" left, blue "View All →" right. 2-col grid of 6 bordered cards (title, one-line concrete summary, "Case Study →", right-side thumbnail). **Thumbnails are CSS-drawn mini UI mockups** (browser chrome bar + colored blocks), not stock screenshots. "Case Study →" opens a shared native `<dialog>` populated from `data-*` attributes (overview, role, stack, outcome) — no dead links, no extra pages.
7. **Stats band**: coral full-bleed, 3 items — `60+` Projects shipped · `100%` Client satisfaction · `12` Ongoing. Subtle count-up on first view (skipped with reduced motion).
8. **Testimonials**: centered H2 "WHAT CLIENTS SAY", 2 cards per view (name, role, quote), 4 quotes total, working dots pager (1 per view on mobile).
9. **Writing** (#writing): H2 "NOTES ON THE WEB" + "View All →"; 3 cards with CSS/typographic covers (date, title, "Read More →") opening the same dialog with the post excerpt.
10. **Marquee ribbons** repeated.
11. **Contact** (#contact): centered "INTERESTED IN WORKING TOGETHER?", "Drop me an email:" + `mailto:` link (placeholder `hello@monir.dev`, flagged EDIT).
12. **Footer**: © 2026 Monir · GitHub / LinkedIn / Instagram pills · "Back to Top ↑".

## Interactions (script.js, ~150 lines total)
- Sticky-header border on scroll; mobile menu toggle (`aria-expanded`).
- Smooth anchor scroll (`scroll-behavior` with reduced-motion guard) + scroll-spy highlighting the current nav link.
- Reveal-on-scroll: 12px translate + opacity, once, IntersectionObserver; disabled under reduced motion.
- Process step activation; stat counters; testimonial pager; shared `<dialog>` for case studies/posts (native focus + Esc).
- `prefers-reduced-motion: reduce` kills marquee, reveals, counters.

## Responsive
- ≤1024px: hero stacks (portrait left-aligned, max 420px), project grid 2→1, process rows tighten.
- ≤720px: nav collapses to toggle, hero H1 clamps to ~44px, stats stack, ribbons keep full-bleed, dialog full-width minus 16px, no horizontal overflow (ribbons use `overflow-x: clip` on their wrapper).
- Fluid type via `clamp()`; grid/flex only; no fixed pixel widths on content.

## Accessibility & Performance
- Landmarks (`header/nav/main/section/footer`), one H1, skip link, visible `:focus-visible` outlines, alt text on portrait, `aria-label` on icon-only controls, marquee duplicates `aria-hidden`.
- Hero image: explicit `width/height`, `fetchpriority="high"`, no layout shift. Inline SVG favicon. Meta description + OG tags.
- Zero JS dependencies, zero external images beyond the local webp and fonts; CSS custom properties throughout.

## Verification
1. Open `index.html` directly and via `python -m http.server 8000` — no console errors, no 404s.
2. Check at 1440 / 1024 / 768 / 390 widths: no horizontal scroll, grids collapse, mobile menu works.
3. Click every nav anchor, "Case Study →", "Read More →", testimonial dots, "Back to Top" — all function; dialog closes with Esc and backdrop click.
4. Keyboard-only pass (Tab through header → hero → cards → dialog), check focus visibility.
5. Toggle reduced motion in devtools → marquee/reveals/counters stop.
6. Confirm no serif/editorial font is loaded anywhere (`document.fonts`), and hero portrait renders with yellow treatment without ugly tint.
