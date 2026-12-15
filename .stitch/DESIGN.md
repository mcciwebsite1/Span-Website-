---
name: "SPAN Welfare Charitable Trust — Institutional Design System"
description: "A dignified, photography-led, sky-blue gradient design system for SPAN Welfare Charitable Trust, Pune (est. 1991), anchored by the flowing river motif."
sourceAsset: "assets/canvas_node_node_2527097642846293453"
---

## Overview

SPAN Welfare Charitable Trust (Pune, established 1991) requires a **quietly authoritative, photography-led institutional design system** that feels peaceful, dignified, and rooted in three decades of community service. Rather than mimicking generic NGO templates or SaaS dashboards, the visual language pairs expansive white-to-sky-blue atmospheric gradients with disciplined 12-column editorial typography and generous whitespace.

The **flowing river** is SPAN's signature visual motif—an organically winding current rendered with translucent sky-blue water, subtle ripples, and cyan (`#00BCE4`) highlights. It symbolizes service flowing continuously from the Trust into its educational, social welfare, and community institutions across generations.

### Mandatory Do's and Don'ts

- **Do** use predominantly white (`#FFFFFF`) to ice-blue (`#F0F9FF`) and pale-sky (`#E0F2FE`) gradients, reserving `#06448F` and `#075BB5` for primary actions, focal headers, and institutional anchors.
- **Do** use the official uploaded SPAN and institutional logos (`02-span-horizontal-lockup` in navigation, `01-span-symbol-only` in the river ecosystem, `04-span-name-panel` / `03-span-stacked-lockup` in hero and footer) without recreating them in text or generic icons.
- **Do** structure multi-item informational sections, services, values, and statistics in **open-column layouts** directly on the shared section background with thin dividers and generous whitespace.
- **Do** feature the flowing river prominently in the institutional ecosystem and historical timeline, and subtly elsewhere as a quiet architectural thread.
- **Do** keep copy authentic, concise, and grounded in verifiable facts (est. 1991, Pune; MCCI, SPAN International Academy, Darul Qaza, SPAN Nikah, Scholarships, Medical Aid).
- **Don't** invent historical photographs, statistics, testimonials, or institutional achievements; use clearly labeled replaceable placeholders where authentic media is unavailable.
- **Don't** use card-based grids, rounded rectangular boxes, drop shadows on informational columns, decorative icon holders above headings, heavy glassmorphism (`backdrop-blur`), cream-dominant palettes, or decorative numbering (`01 / 02 / 03`).

## Colors

```yaml
colors:
  primary-blue: "#06448F"
  royal-blue: "#075BB5"
  cyan: "#00BCE4"
  sky-blue: "#7DD3FC"
  pale-sky-blue: "#E0F2FE"
  ice-blue: "#F0F9FF"
  white: "#FFFFFF"
  dark-navy: "#102A43"
  primary: "#06448F"
  on-primary: "#FFFFFF"
  secondary: "#075BB5"
  on-secondary: "#FFFFFF"
  accent-cyan: "#00BCE4"
  on-accent-cyan: "#001F28"
  surface: "#FFFFFF"
  on-surface: "#102A43"
  surface-ice: "#F0F9FF"
  on-surface-ice: "#102A43"
  surface-sky: "#E0F2FE"
  on-surface-sky: "#102A43"
  surface-deep: "#06448F"
  on-surface-deep: "#FFFFFF"
  muted: "#526779"
  outline: "#B0C9E8"
  outline-subtle: "#D1E4FF"
  cyan-text: "#00677E"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

Typography pairs **Manrope** for structured, modern institutional headings with **Inter** for clear, neutral body copy. **Playfair Display** (styled in italic) is reserved exclusively for heritage-oriented statements, founding reflections, and milestone callouts.

```yaml
typography:
  display-xl:
    fontFamily: "Manrope"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -1px
  display-xl-mobile:
    fontFamily: "Manrope"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Manrope"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  heritage-lg:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: 0px
  heritage-md:
    fontFamily: "Playfair Display"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Designed for a **1440px desktop viewport** using a consistent **12-column grid** with a **1280px maximum content width** (`max-w-[1280px]` centered with `80px` desktop horizontal gutters on 1440px, stepping down gracefully to `24px` on mobile). Sections breathe through generous vertical rhythm (`64px`–`96px` section spacing).

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: 64px
  section-lg: 96px
```

## Elevation, Shapes & Motion

- Whisper-soft navy-tinted ambient shadow only where lift is genuinely needed (`0 12px 32px -12px rgba(6, 68, 143, 0.08)`).
- Radii: `sm: 4px`, `DEFAULT: 8px`, `md: 12px`, `lg: 16px`, `xl: 24px`, `full: 9999px`.
- Motion: `state-change: 180ms ease-out`, `surface-enter: 280ms cubic-bezier(0.2, 0, 0, 1)`, `surface-exit: 160ms cubic-bezier(0.3, 0, 1, 1)`.
