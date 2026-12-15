# 15 — Performance Optimization & Measurement Report

## 1. Optimization Architecture

- **Image Compression & Formats:** Source logos and campus/institutional photography were converted into WebP with PNG/JPEG fallbacks using `<picture><source type="image/webp" /><img /></picture>` where appropriate (and optimized WebP/JPEG dimensions in `public/assets/`).
- **Hero Preload Strategy:** Slide 1 (`MCCI`) loads with `loading="eager"` and `decoding="sync"`, while subsequent hero slides preload only the next slide dynamically (`useEffect` in `HeroSlideshow.tsx`) to avoid downloading all heavy assets at initial first paint.
- **IntersectionObserver Animation Throttling:** `RiverEcosystem.tsx` observes `#ecosystem` visibility and clears `data-active` animation cycling when offscreen, avoiding continuous GPU repaints while scrolled elsewhere.
- **Route-Based Lazy Loading (`App.tsx`):** Secondary routes load cleanly with Vite bundle chunking (`vendor`, `gsap`, main app chunk).
- **No Unnecessary 3D Libraries:** Rejected Three.js in favor of lightweight GPU-composited CSS `stroke-dashoffset` + GSAP ScrollTrigger SVG mask updates (`gsap` gzipped chunk: `27.67 kB`).

## 2. Production Build Bundle Sizes (`vite build`)

| Output Artifact | Raw Size | Gzipped Size |
|---|---|---|
| `dist/index.html` | `1.37 kB` | `0.68 kB` |
| `dist/assets/index-DQvSYjDw.css` | `33.29 kB` | `6.68 kB` |
| `dist/assets/vendor-CkrFOpor.js` | `49.96 kB` | `17.66 kB` |
| `dist/assets/gsap-I1jVCVBc.js` | `70.47 kB` | `27.67 kB` |
| `dist/assets/index-CnoJemTa.js` | `490.29 kB` | `130.02 kB` |

## 3. Observed Core Web Vitals & Timing (`vite preview` at `1280x800`)

Measured in headless Google Chrome via `PerformanceObserver` (`run_audit.js` against `/` on initial load):

- **Largest Contentful Paint (`LCP`):** **`1932 ms`** (`~1.93 s` — passes `< 2.5 s` target)
- **Cumulative Layout Shift (`CLS`):** **`0.0018`** (passes `< 0.1` target; stabilized by locking Hero bottom-right panel height and explicit `aspect-video` / `aspect-[4/5]` dimensions)
- **DOMContentLoaded:** `1289 ms`
- **Load Event End:** `1292 ms`
- **Total Initial Requests / Transferred Payload:** `21` resources, `1090 KB` transferred
