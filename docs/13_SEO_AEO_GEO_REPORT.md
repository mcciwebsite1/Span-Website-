# 13 — SEO, AEO & GEO Implementation Report

## 1. Per-Route Metadata (`src/utils/seo.ts`)

Every route invokes `usePageMeta({ title, description, schema? })` in `src/utils/seo.ts`, updating `document.title`, `<meta name="description">`, `og:title`, and `og:description` dynamically per route so shared links and crawlers receive distinct institutional context per page.

Default base tags in `index.html`:
- Language declaration: `<html lang="en">`
- Viewport & fallback description meta tags
- Preconnect links for Google Fonts (`Inter`, `Manrope`, `Playfair Display`)
- Structured JSON-LD (`@type: "NGO"`) injected cleanly via `HomePage.tsx` -> `usePageMeta({ schema })` (`#span-jsonld`) using strictly verified institutional facts (`SPAN Welfare Charitable Trust`, `foundingDate: "1991-04-30"`, `Plot No. 21, Al-Ameen Society, Market Yard, Pune 411037, IN`) with zero fabricated identifiers or unverified phone numbers.

## 2. Crawling & Discovery Files

- `public/robots.txt`: Permits standard crawling and references the sitemap path (`Sitemap: /sitemap.xml` — update with final production domain prior to deployment).
- `public/sitemap.xml`: Enumerates the public institutional routes (`/`, `/about`, `/initiatives`, `/initiatives/*`, `/impact`, `/news`, `/contact`, `/get-assistance`, `/volunteer`, `/privacy-policy`, `/terms`). Note: Domain prefix should be updated from placeholder example/relative base once the official canonical domain (`spanwelfare.org` / confirmed Trust domain) is configured by management.

## 3. AEO & GEO (Answer Engine & Generative Engine Optimization)

- Clear semantic `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<details>/<summary>` FAQ accordions, and `<footer>` structure on every route.
- Direct factual answers provided for genuine visitor questions on `Darul Qaza`, `SPAN Nikah`, `Education Scholarships`, `Meezan Family Counselling`, and `Community Welfare` pages—explicitly avoiding legal/medical overclaims or unverified schedules.
- Consistent naming (`Darul Qaza`, `SPAN Welfare Charitable Trust`, `SPAN International Academy`, `Muslim Chamber of Commerce & Industries`) and breadcrumb trails on secondary institutional pages.
- Strict verification via automated route audit: every route (including `/nonexistent-route`) contains exactly one `<h1>` (`h1Count: 1`).
