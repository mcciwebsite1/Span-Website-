# 11. Technical Architecture

- **Stack:** React 19 + TypeScript + Vite + Tailwind CSS v3.4 + React Router v7 + GSAP 3 (`ScrollTrigger`) + Lucide functional icons.
- **Directory Structure:**
  - `src/app/` — App shell, router, scroll-to-top & document metadata (`usePageMeta`, JSON-LD structured data).
  - `src/components/layout/` — `SiteHeader` (with Initiatives dropdown & mobile drawer), `SiteFooter`, `Layout`, `PageHero`, `Breadcrumbs`, `RiverDivider`.
  - `src/components/hero/` — `HeroSlideshow`.
  - `src/components/ecosystem/` — `RiverEcosystem` (desktop SVG + responsive mobile interactive ecosystem).
  - `src/components/timeline/` — `RiverTimeline` (GSAP ScrollTrigger + mobile SVG river).
  - `src/components/shared/` — `OpenColumns`, `FaqAccordion`, `DocumentaryPlayer`, `ExternalPortalCta`, `SectionHeader`.
  - `src/components/forms/` — `GeneralEnquiryForm` (client-side validation, honest mailto/office-preview routing without fabricated server success).
  - `src/data/` — Structured factual datasets (`institutions.ts`, `timeline.ts`, `trustees.ts`, `news.ts`, `siteConfig.ts`) derived strictly from `Assets/` and verified institutional sources.
  - `src/pages/` — Complete page implementations for all 18 routes.
  - `public/assets/` — Optimized WebP/PNG logos (with clean transparent backgrounds) and authentic institutional photography.
- **Security & Privacy:** Original `.doc`, `.docx`, `.pptx`, `.txt`, and `.stitch/` working files remain outside `public/` and are never exposed in the production bundle (`dist/`). No unapproved backend/payment gateway or fake submission confirmation is included.
