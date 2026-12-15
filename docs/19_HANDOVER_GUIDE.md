# 19 — Technical & Editorial Handover Guide

## 1. Repository Layout (`C:\Span Trust Website`)

- `Assets/` — **Preserved Read-Only Originals.** Contains all official raw Trust logos (`01`–`04`, institutional logos) and institutional documentation (`.docx`, `.doc`, `.pptx`, `.txt`). Never copied to `public/` or served publicly.
- `.stitch/` — Complete imported Stitch design archive (`project-manifest.json`, `screen-inventory.json`, `DESIGN.md`, `designs/approved/SPAN-01..12`, `designs/reference-images/`, `assets/`). Outside `public/` and `dist/`.
- `public/assets/` — Production web-optimized assets (`logos/`, `institutions/`, `founder/`, `trustees/`, `media/`), plus `robots.txt` and `sitemap.xml`.
- `src/` — React + TypeScript application:
  - `data/`: Single source of truth (`siteConfig.ts`, `institutions.ts`, `timeline.ts`, `trustees.ts`, `news.ts`) — **edit here first** when updating phone numbers, Trustee portraits, news circulars, or timelines.
  - `components/`: `layout/` (`SiteHeader`, `SiteFooter`, `Layout`, `PageHero`, `RiverDivider`), `hero/` (`HeroSlideshow`), `ecosystem/` (`RiverEcosystem`), `timeline/` (`RiverTimeline`), `shared/` (`DocumentaryPlayer`, `FaqAccordion`, `ExternalPortalCta`), `forms/` (`GeneralEnquiryForm`).
  - `pages/`: All 18 application routes + `NotFoundPage`.
- `docs/` — Complete programme deliverables (`00_MASTER_PROJECT_OVERVIEW.md` through `19_HANDOVER_GUIDE.md`).

## 2. Development & Build Commands

Run from `C:\Span Trust Website`:

```powershell
# Install dependencies (already installed)
npm install

# Start local development server (http://localhost:5173)
npm run dev

# Run TypeScript compiler check
npm run typecheck

# Run ESLint check
npm run lint

# Build production bundle into ./dist
npm run build

# Preview production bundle locally (http://localhost:4173)
npm run preview
```

## 3. Common Content Update Workflows

### Adding Pending Reception Details or Google Form URL
Edit `src/data/siteConfig.ts`:
- Replace `trustPhone: null` and `trustEmail: null` with verified strings once management confirms them.
- Replace `volunteerFormUrl: null` with the approved Google Form URL (this automatically switches `VolunteerPage.tsx` and homepage CTAs from office-enquiry links to the external registration link).

### Adding Pending Trustee Portraits
1. Export cropped 4:5 portrait images as WebP + JPG into `public/assets/trustees/`.
2. Add `portrait: '/assets/trustees/<filename>.webp'` and `portraitAlt` to the corresponding entry in `src/data/trustees.ts`.

### Publishing New Announcements
Append a verified object to `NEWS_UPDATES` inside `src/data/news.ts` with a unique URL `slug`, verified `dateLabel`, `category`, `title`, `excerpt`, `body` paragraphs, and optional `photo`. New articles appear automatically on `/` (top 3), `/news`, and `/news/:slug`.

### Connecting the General Enquiry Form
Update `handleSubmit` inside `src/components/forms/GeneralEnquiryForm.tsx` to POST validated payload (`name`, `contact`, `category`, `message`) to your approved serverless endpoint / SMTP relay once credentials and spam protection (e.g., Turnstile/honeypot) are provisioned.

## 4. Deployment & Routing Notes

- This Vite SPA builds completely static assets into `dist/`.
- Configure your production host (Vercel, Cloudflare Pages, Netlify, or Nginx/Apache) to rewrite unknown paths back to `/index.html` (`try_files $uri /index.html;`) so deep links like `/initiatives/darul-qaza` load directly and invalid paths cleanly display `NotFoundPage`.
- Update `Sitemap:` in `public/robots.txt` and `<loc>` URLs in `public/sitemap.xml` to match your live HTTPS origin before going live.
