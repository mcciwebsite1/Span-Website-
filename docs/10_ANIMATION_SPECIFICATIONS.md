# 10. Animation Specifications

1. **Hero Photographic Slideshow (`HeroSlideshow`):**
   - 4 slides (`MCCI`, `SPAN International Academy`, `Darul Qaza`, `SPAN Nikah`), single photograph per slide.
   - 6,000 ms display per slide, 800 ms CSS opacity crossfade (`ease-out`), ~24 s full cycle.
   - Stationary bottom-left SPAN branding (never fades, translates, or reanimates).
   - Autoplay pauses immediately on manual interaction (`prev`, `next`, dot, or pause toggle) and respects `prefers-reduced-motion: reduce`.
2. **Four-Pillar River Ecosystem (`RiverEcosystem`):**
   - 4 independent asymmetric SVG rivers emerging from the central SPAN symbol (`01-span-symbol-only`) to each institutional destination.
   - Active river highlights (`#06448F` -> `#075BB5` -> `#00BCE4` -> `#38BDF8`) with continuous GSAP/RAF downstream `stroke-dashoffset` flow on the cyan current & white surface reflections moving from center outward toward the selected institution.
   - Non-selected rivers remain visible in translucent pale sky-blue (`#BAE6FD` / `#7DD3FC`).
   - Synchronized hover, focus, click, and mobile tap selection with zero layout shift (`CLS = 0`).
3. **River of Time Historical Timeline (`HistoricalTimeline`):**
   - Continuous vertical winding SVG river (`viewBox="0 0 1200 3400"` on desktop; dedicated curved SVG path on mobile).
   - Pale-blue dormant riverbed underlying the active masked water layer (`#activeWaterMask`).
   - GSAP ScrollTrigger (`scrub: 0.4`) drives the waterfront gradient mask smoothly **both forward and reverse** as the user scrolls, while a subtle continuous downstream `stroke-dashoffset` animation animates water reflections & cyan current along the filled water.
   - Milestones reveal gently (opacity + year emphasis) as the waterfront reaches them; `prefers-reduced-motion: reduce` displays full water and all milestones immediately.
4. **Supporting Interactions:**
   - Accessible `<details>`/`button` accordions with smooth chevron rotation (`180ms ease-out`).
   - Header dropdowns and mobile drawer with `180ms` transitions and Escape-key dismissal.
