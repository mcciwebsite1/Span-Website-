---
name: "SPAN Welfare Charitable Trust — Institutional Design System"
description: "A dignified, photography-led, sky-blue gradient design system for SPAN Welfare Charitable Trust, Pune (est. 1991), anchored by the flowing river motif."
---

## Overview

SPAN Welfare Charitable Trust (Pune, established 1991) requires a **quietly authoritative, photography-led institutional design system** that feels peaceful, dignified, and rooted in three decades of community service. Rather than mimicking generic NGO templates or SaaS dashboards, the visual language pairs expansive white-to-sky-blue atmospheric gradients with disciplined 12-column editorial typography and generous whitespace.

The **flowing river** is SPAN's signature visual motif—an organically winding current rendered with translucent sky-blue water, subtle ripples, and cyan (`#00BCE4`) highlights. It symbolizes service flowing continuously from the Trust into its educational, social welfare, and community institutions across generations.

### Mandatory Do's and Don'ts

- **Do** use predominantly white (`#FFFFFF`) to ice-blue (`#F0F9FF`) and pale-sky (`#E0F2FE`) gradients, reserving `#06448F` and `#075BB5` for primary actions, focal headers, and institutional anchors.
- **Do** use the official uploaded SPAN and institutional logos (`02-span-horizontal-lockup-a8864d.jpg` in navigation, `01-span-symbol-only-16339d.jpg` in the river ecosystem, `04-span-name-panel-81519d.jpg` / `03-span-stacked-lockup-2fdec0.jpg` in hero and footer) without recreating them in text or generic icons.
- **Do** structure multi-item informational sections, services, values, and statistics in **open-column layouts** directly on the shared section background with thin dividers and generous whitespace.
- **Do** feature the flowing river prominently in the institutional ecosystem and historical timeline, and subtly elsewhere as a quiet architectural thread.
- **Do** keep copy authentic, concise, and grounded in verifiable facts (est. 1991, Pune; MCCI, SPAN International Academy, Darul Qaza, SPAN Nikah, Scholarships, Medical Aid).
- **Don't** invent historical photographs, statistics, testimonials, or institutional achievements; use clearly labeled replaceable placeholders where authentic media is unavailable.
- **Don't** use card-based grids, rounded rectangular boxes, drop shadows on informational columns, decorative icon holders above headings, heavy glassmorphism (`backdrop-blur`), cream-dominant palettes, or decorative numbering (`01 / 02 / 03`).

## Colors

The color system is anchored on SPAN's official deep-to-sky blue spectrum, paired with crisp white grounds and dark navy (`#102A43`) ink for effortless long-form legibility.

- **Primary Blue (`#06448F`) & Royal Blue (`#075BB5`):** Institutional authority, primary CTAs, active navigation, and deep structural anchors.
- **Cyan (`#00BCE4`) & Sky Blue (`#7DD3FC`):** Flowing river highlights, subtle directional accents, and active water-current strokes. Never used as small body text on white.
- **Ice Blue (`#F0F9FF`) & Pale Sky Blue (`#E0F2FE`):** Atmospheric section washes and soft tonal bands that separate content cleanly without heavy borders.
- **Dark Navy (`#102A43`) & Slate Secondary (`#526779`):** Primary and secondary typography ink across white, ice-blue, and pale-sky surfaces.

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

Designed for a **1440px desktop viewport** using a consistent **12-column grid** with a **1280px maximum content width** (`max-w-[1280px]` centered with `80px` desktop horizontal gutters on 1440px, stepping down gracefully to `24px` on mobile). Sections breathe through generous vertical rhythm (`64px`–`96px` section spacing) rather than tight card packing. All multi-column grids collapse cleanly to single-column stacks below `lg` (`1024px`) for responsive adaptation.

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

## Elevation & Depth

Hierarchy relies on **tonal surface transitions** (`white` → `surface-ice` → `surface-sky`) and **ultra-subtle sky-tinted outlines** (`outline-subtle`) rather than heavy drop shadows or frosted glass. Where a floating element or featured photograph needs lift, use a whisper-soft navy-tinted ambient shadow (`0 12px 32px -12px rgba(6, 68, 143, 0.08)`). Heavy glassmorphism and thick borders are prohibited.

## Shapes

Architectural, composed geometry with restrained corner radii. Buttons and badges use a calm `8px` or pill (`9999px`) radius depending on hierarchy; editorial photo frames and institutional panels use `12px` to `16px`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried and fluid—like calm water. Interactive hover transitions settle in `180ms` with smooth deceleration; nothing bounces, pulses, or loops purely for decoration. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Dignified, sincere, and factual. Speaks clearly about community service without promotional exaggeration.
- **Capitalisation:** Sentence case for headings, navigation links, and button labels; proper nouns capitalized (SPAN Welfare Charitable Trust, SPAN International Academy, SPAN Nikah, Darul Qaz'a, Pune).
- **Content integrity:** Never fabricate statistics, archival dates, quotes, or achievements. Use authentic facts or explicit replaceable placeholders where supplied media or records are pending.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
