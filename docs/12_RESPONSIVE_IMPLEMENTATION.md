# 12 — Responsive Implementation Report

## 1. Breakpoint & Grid Architecture

The responsive design uses Tailwind CSS standard mobile-first breakpoints paired with container widths capped at `max-w-[1280px]` (and `max-w-[1440px]` for the three-zone central Ecosystem composition):

- **Mobile (`320px` – `639px`):** Single-column stacked flow, hamburger drawer navigation (`#mobile-nav-drawer`), mobile touch-swipe hero slideshow, compact 4-branch radial river SVG above 2x2 tap selector buttons (`RiverEcosystem`), left-corridor vertical winding SVG river (`MOBILE_RIVER_PATH`) on `RiverTimeline`, and stacked border-separated rows in place of desktop vertical column dividers.
- **Tablet (`768px` – `1023px`):** Two-column transitions (`sm:grid-cols-2` / `md:grid-cols-2` / `md:grid-cols-12`), tablet-friendly mobile drawer before desktop single-row header activates at `lg` (`1024px`).
- **Desktop (`1024px` – `1920px+`):** Single-row sticky header (`h-20`, responsive link sizing `text-sm xl:text-label-lg`, Trust subtitle shown cleanly at `2xl:`), full 3-column open Ecosystem (`23% / 52% / 25%`), alternating left/right chronological river milestones, and 2/3/4 open-column sections with `lg:divide-x divide-outline-subtle`.

## 2. Playwright Multi-Viewport Overflow Matrix

Tested against production build (`vite preview` at `http://127.0.0.1:4173`) using headless Google Chrome:

| Width (px) | Document `scrollWidth` | Viewport `innerWidth` | Horizontal Overflow | Mobile Menu Drawer Verified |
|---|---|---|---|---|
| `320` | `320` | `320` | None (`false`) | Tested at 390px |
| `360` | `360` | `360` | None (`false`) | Tested at 390px |
| `390` | `390` | `390` | None (`false`) | `true` (`#mobile-nav-drawer` opens & closes cleanly) |
| `430` | `430` | `430` | None (`false`) | Tested at 390px |
| `768` | `768` | `768` | None (`false`) | Mobile/Tablet drawer active |
| `1024` | `1024` | `1024` | None (`false`) | Desktop single-row bar active |
| `1280` | `1280` | `1280` | None (`false`) | Desktop single-row bar active |
| `1440` | `1440` | `1440` | None (`false`) | Desktop + Trust subtitle active |
| `1920` | `1920` | `1920` | None (`false`) | Desktop + Trust subtitle active |

## 3. Defects Discovered & Resolved During Testing

1. **Header Overflow at `1024px` and `1280px`:** Initial audit detected `scrollWidth: 1296` caused by non-wrapping desktop nav items alongside the horizontal subtitle at `lg`/`xl`. Resolved in `src/components/layout/SiteHeader.tsx` by tuning responsive spacing (`gap-md xl:gap-lg`, `text-sm xl:text-label-lg`) and displaying the extra header subtitle at `2xl:`. Re-verified `overflow: false` (`scrollWidth === innerWidth`) across all 9 tested widths and all 19 routes.
2. **Ecosystem Right Panel Wrapping on Narrow Desktop (`1280px`):** Adjusted `RiverEcosystem.tsx` active institution lockup to stack the institutional logo cleanly above the heading so wider logos (`SPAN International Academy`, `SPAN Nikah`) do not wrap headings onto cramped 3-line blocks.
