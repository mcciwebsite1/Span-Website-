# 14 — Accessibility Report (WCAG 2.2 AA Alignment)

## 1. Implemented Accessibility Controls

- **Keyboard Navigation & Focus Management:**
  - Visible focus outlines (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan` / `ring-secondary`) across all header links, dropdowns, mobile drawer, hero controls, ecosystem nodes, accordions, forms, and footer links.
  - Header Initiatives dropdown (`SiteHeader.tsx`) supports click/keyboard activation, `aria-expanded`, `aria-controls="initiatives-dropdown"`, outside-click close, and `Escape` key dismissal.
  - Hero slideshow (`HeroSlideshow.tsx`) supports left/right arrow keys (`onKeyDown`), manual Prev/Next buttons, slide indicator buttons (`aria-current`), Play/Pause toggle (`aria-pressed`), automatic pause upon user interaction, and `aria-live="polite"` announcements without layout shifts.
  - Mobile drawer and site search overlay dismiss cleanly on `Escape` and route transition.
- **Reduced Motion Compliance (`prefers-reduced-motion: reduce`):**
  - `src/styles/index.css` disables infinite CSS downstream flow animations and smooth scrolling under `prefers-reduced-motion: reduce`.
  - `HeroSlideshow.tsx` stops autoplay and removes opacity transition duration under reduced motion.
  - `RiverTimeline.tsx` renders 100% filled riverbed (`offset="100%"`) and all 9 milestones revealed immediately when reduced motion is enabled.
- **Landmarks, Semantics & Screen Readers:**
  - Verified on all 19 tested routes: `header: 1`, `main: 1`, `footer: 1`, `h1Count: 1`.
  - Decorative river SVG containers carry `aria-hidden="true"` and `pointer-events-none` so screen readers bypass ornamental paths cleanly.
  - `FaqAccordion.tsx` uses native HTML `<details>` and `<summary>` elements with semantic disclosure indicators.

## 2. Automated Chromium Accessibility Check Results (`run_audit.js`)

| Check | Scope | Observed Result |
|---|---|---|
| Single `<h1>` per page | All 19 routes | **Pass** (`h1Count: 1` on every route) |
| Image `alt` attributes present | All 19 routes (`imgCount` up to 33) | **Pass** (`missingAlt: 0` across all 19 routes) |
| Form field accessible labels | `/contact` & header search | **Pass** (`unlabeledInputs: 0` across all 19 routes) |
| Buttons & Links non-empty accessible labels | All 19 routes | **Pass** (`emptyButtons: 0` after adding footer logo `aria-label`) |
| Reduced motion timeline visibility | `/` with `reducedMotion: 'reduce'` | **Pass** (`offset: "100%"`, `revealedMilestones: 9`) |
| Keyboard `Escape` dropdown dismissal | `/` header dropdown | **Pass** (`dropdownClosedOnEsc: true`) |

*Limitation Note:* Automated checks verified semantic DOM structure, attributes, labels, landmarks, reduced-motion fallback, and keyboard handlers via Playwright. Manual screen-reader walkthroughs (NVDA/JAWS) and manual `axe-core` contrast sweeps across hover transitions are recommended prior to public domain launch.
