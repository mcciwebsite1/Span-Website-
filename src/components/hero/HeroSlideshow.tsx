import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { INSTITUTION_PILLARS } from '../../data/institutions';
import { SITE_CONFIG } from '../../data/siteConfig';

const SLIDE_INTERVAL_MS = 6000;

export const HeroSlideshow: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) setPaused(true);
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setPaused(true);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % INSTITUTION_PILLARS.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  // Preload next slide image cleanly
  useEffect(() => {
    const nextIdx = (current + 1) % INSTITUTION_PILLARS.length;
    const img = new Image();
    img.src = INSTITUTION_PILLARS[nextIdx].photo;
  }, [current]);

  const goTo = useCallback((idx: number, pauseOnInteract = true) => {
    const len = INSTITUTION_PILLARS.length;
    setCurrent(((idx % len) + len) % len);
    if (pauseOnInteract) setPaused(true);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(current + 1);
    }
  };

  const active = INSTITUTION_PILLARS[current];

  return (
    <section
      aria-label="SPAN Institutions Photographic Showcase"
      className="relative w-full h-[87vh] min-h-[600px] max-h-[880px] overflow-hidden bg-surface-ice border-b border-outline-subtle"
      onKeyDown={handleKeyDown}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        if (Math.abs(dx) > 45) {
          goTo(dx > 0 ? current - 1 : current + 1);
        }
        touchStartX.current = null;
      }}
    >
      {/* 4 Single-Photo Institutional Slides */}
      <div className="absolute inset-0">
        {INSTITUTION_PILLARS.map((pillar, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={pillar.id}
              data-slide-index={idx}
              aria-hidden={!isActive}
              className={`hero-slide absolute inset-0 ${
                reducedMotion ? '' : 'transition-opacity duration-[800ms] ease-out'
              } ${isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'}`}
            >
              <img
                src={pillar.photo}
                alt={pillar.photoAlt}
                className={`w-full h-full object-cover ${pillar.photoPosition || 'object-center'}`}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding={idx === 0 ? 'sync' : 'async'}
              />
            </div>
          );
        })}
      </div>

      {/* Bottom Atmospheric White-to-Sky-Blue Gradient for Readability */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[400px] z-[1]"
        style={{
          background:
            'linear-gradient(to top, rgba(255, 255, 255, 0.98) 0%, rgba(240, 249, 255, 0.94) 56%, rgba(224, 242, 254, 0.72) 78%, rgba(240, 249, 255, 0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Bottom Overlay Container */}
      <div className="relative z-10 h-full max-w-[1280px] mx-auto px-lg lg:px-xl pb-xl lg:pb-2xl flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-lg lg:gap-2xl">
          {/* BOTTOM LEFT: Stationary Official SPAN Branding (Never Fades or Moves) */}
          <div
            data-stationary-brand="true"
            className="inline-flex items-center gap-md self-start shrink-0"
          >
            <picture>
              <source srcSet={SITE_CONFIG.logos.horizontalLockup} type="image/webp" />
              <img
                src={SITE_CONFIG.logos.horizontalLockupFallback}
                alt="SPAN Official Logo"
                className="h-12 sm:h-14 w-auto object-contain"
                width={185}
                height={56}
              />
            </picture>
            <div className="flex flex-col border-l border-outline pl-md">
              <span className="font-label text-label-lg text-primary leading-tight">
                Welfare Charitable Trust
              </span>
              <span className="font-label text-label-sm text-muted leading-tight mt-xs">
                Pune · Established 1991
              </span>
            </div>
          </div>

          {/* BOTTOM RIGHT: Dynamic Active Institution Details & Minimal Controls */}
          <div className="w-full max-w-md flex flex-col justify-between gap-sm min-h-[172px]" aria-live="polite">
            <div className="flex items-center gap-md min-h-[52px]">
              <img
                src={active.logo}
                alt={active.logoAlt}
                className="h-11 sm:h-12 w-auto max-w-[140px] object-contain shrink-0"
              />
              <div className="flex flex-col">
                <h1 className="font-headline text-headline-sm text-on-surface leading-snug">
                  {active.name}
                </h1>
                <span className="font-label text-label-sm text-primary">{active.subtitle}</span>
              </div>
            </div>

            <p className="font-body text-body-sm text-on-surface/90 text-pretty min-h-[72px]">
              {active.shortDesc}
            </p>

            <div className="pt-sm border-t border-outline-subtle flex items-center justify-between gap-md">
              <Link
                to={active.route}
                className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
              >
                <span>{active.heroCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <div className="flex items-center gap-sm" role="group" aria-label="Slideshow controls">
                <div className="flex items-center gap-xs mr-xs">
                  {INSTITUTION_PILLARS.map((pillar, idx) => {
                    const isDotActive = idx === current;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => goTo(idx)}
                        aria-label={`Show ${pillar.name} slide`}
                        aria-current={isDotActive ? 'true' : 'false'}
                        className={`h-1.5 rounded-full transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                          isDotActive ? 'w-5 bg-primary' : 'w-2 bg-outline hover:bg-secondary/60'
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => goTo(current - 1)}
                  aria-label="Previous slide"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/85 text-primary border border-outline-subtle hover:bg-surface-sky transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(current + 1)}
                  aria-label="Next slide"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/85 text-primary border border-outline-subtle hover:bg-surface-sky transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                  aria-pressed={paused}
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/85 text-muted border border-outline-subtle hover:bg-surface-sky hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  {paused ? (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

