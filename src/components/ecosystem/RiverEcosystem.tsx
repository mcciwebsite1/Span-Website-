import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INSTITUTION_PILLARS } from '../../data/institutions';
import { SITE_CONFIG } from '../../data/siteConfig';
import { RealisticRiverCanvas } from '../shared/RealisticRiverCanvas';

const NODE_POSITIONS: Array<{ left: string; top: string }> = [
  { left: '16%', top: '25%' }, // 0: MCCI (Top-Left)
  { left: '16%', top: '76%' }, // 1: SPAN International Academy (Bottom-Left)
  { left: '84%', top: '25%' }, // 2: Darul Qaza (Top-Right)
  { left: '84%', top: '76%' }, // 3: SPAN Nikah (Bottom-Right)
];

export const RiverEcosystem: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const active = INSTITUTION_PILLARS[activeIndex];

  return (
    <section
      id="ecosystem"
      aria-label="SPAN Institutional Ecosystem"
      className="relative overflow-hidden bg-gradient-to-br from-surface via-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
    >
      {/* Screen-readable channel activation state metadata */}
      <div className="sr-only" aria-hidden="true">
        {INSTITUTION_PILLARS.map((p, idx) => (
          <span
            key={p.id}
            id={`eco-river-${idx}`}
            data-active={activeIndex === idx ? 'true' : 'false'}
          />
        ))}
      </div>

      <div className="max-w-[1440px] mx-auto px-lg lg:px-2xl py-md">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-xl">
          {/* LEFT ZONE (~23%): Editorial Introduction */}
          <div className="w-full lg:w-[23%] flex flex-col gap-md shrink-0">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              OUR ECOSYSTEM
            </span>
            <h2 className="font-headline text-display-xl-mobile lg:text-headline-lg text-on-surface">
              <span className="block lg:whitespace-nowrap">One Trust.</span>
              <span className="block lg:whitespace-nowrap">Four Pillars.</span>
              <span className="block lg:whitespace-nowrap font-heritage italic text-secondary font-normal">
                One Purpose.
              </span>
            </h2>
            <p className="font-body text-body-md text-muted text-pretty pt-xs">
              Like a river branching into fertile channels, SPAN sustains four distinct institutions
              serving Pune.
            </p>
          </div>

          {/* CENTRE ZONE (~52%): 2D Custom GLSL Shallow-Water Ecosystem + Institutional Anchors */}
          <div className="w-full lg:w-[52%] relative">
            {isDesktop ? (
              <div className="relative w-full h-[480px]">
                {/* Real-time 2D GLSL Shallow-Water Shader Layer */}
                <RealisticRiverCanvas
                  preset="ecosystem-desktop"
                  activeBranch={activeIndex}
                  speed={1.2}
                  className="absolute inset-0 w-full h-full"
                />

                {/* Central Official SPAN Symbol Source */}
                <div
                  style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                  className="absolute z-10 w-32 h-32 rounded-full flex items-center justify-center p-md bg-white/92 backdrop-blur-sm border border-sky-accent/60 shadow-sm"
                  title="Official SPAN Welfare Charitable Trust Symbol"
                >
                  <picture>
                    <source srcSet={SITE_CONFIG.logos.symbolOnly} type="image/webp" />
                    <img
                      src={SITE_CONFIG.logos.symbolOnlyFallback}
                      alt="Official SPAN Welfare Charitable Trust Symbol"
                      className="w-full h-full object-contain"
                      width={112}
                      height={70}
                    />
                  </picture>
                </div>

                {/* Four Interactive Institutional Endpoints Mounted Cleanly Over River Pools */}
                {INSTITUTION_PILLARS.map((pillar, idx) => {
                  const pos = NODE_POSITIONS[idx];
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      data-eco-node={idx}
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      style={{ left: pos.left, top: pos.top, transform: 'translate(-50%, -50%)' }}
                      className={`eco-node group absolute z-10 flex items-center gap-sm px-sm py-xs rounded-lg backdrop-blur-md border transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                        isActive
                          ? 'bg-white/95 border-accent-cyan shadow-md scale-[1.04]'
                          : 'bg-white/85 border-outline-subtle/90 hover:bg-white/95 hover:border-secondary/60'
                      }`}
                    >
                      <img
                        src={pillar.logo}
                        alt={pillar.logoAlt}
                        className="h-9 w-auto max-w-[145px] object-contain shrink-0"
                      />
                      {pillar.id === 'mcci' ? (
                        <span
                          className={`font-headline text-label-lg leading-tight ${
                            isActive ? 'text-primary' : 'text-on-surface'
                          }`}
                        >
                          MCCI
                        </span>
                      ) : (
                        <span className="sr-only">{pillar.name}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Compact Mobile Interactive 2D GLSL River Branching (< lg) */
              <div className="w-full flex flex-col items-center gap-sm py-xs">
                <div className="relative w-full h-56">
                  <RealisticRiverCanvas
                    preset="ecosystem-mobile"
                    activeBranch={activeIndex}
                    speed={1.2}
                    className="absolute inset-0 w-full h-full"
                  />
                  <div
                    style={{ left: '50%', top: '16%', transform: 'translate(-50%, -50%)' }}
                    className="absolute z-10 w-24 h-24 rounded-full flex items-center justify-center p-sm bg-white/92 backdrop-blur-sm border border-sky-accent/60 shadow-sm"
                  >
                    <picture>
                      <source srcSet={SITE_CONFIG.logos.symbolOnly} type="image/webp" />
                      <img
                        src={SITE_CONFIG.logos.symbolOnlyFallback}
                        alt="Official SPAN Welfare Charitable Trust Symbol"
                        className="w-full h-full object-contain"
                      />
                    </picture>
                  </div>
                </div>

                <div className="w-full grid grid-cols-2 gap-sm">
                  {INSTITUTION_PILLARS.map((pillar, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        data-eco-node={idx}
                        data-eco-mobile-node={idx}
                        aria-pressed={isActive}
                        onClick={() => setActiveIndex(idx)}
                        className={`flex flex-col items-center justify-center gap-xs py-sm px-xs border-b-2 transition-colors ${
                          isActive ? 'border-accent-cyan bg-white/80' : 'border-outline-subtle/70'
                        }`}
                      >
                        <img
                          src={pillar.logo}
                          alt={pillar.logoAlt}
                          className="h-8 w-auto max-w-[120px] object-contain"
                        />
                        <span
                          className={`font-label text-label-sm ${
                            isActive ? 'text-primary' : 'text-muted'
                          }`}
                        >
                          {pillar.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT ZONE (~25%): Selected Institution Editorial Showcase */}
          <div className="w-full lg:w-[25%] shrink-0 flex flex-col gap-md" aria-live="polite">
            <div className="eco-photo-organic w-full h-56 overflow-hidden shadow-sm border border-outline-subtle bg-surface">
              <img
                src={active.photo}
                alt={active.photoAlt}
                className="w-full h-full object-cover object-[50%_20%] transition-opacity duration-surface-enter"
              />
            </div>

            <div className="flex flex-col gap-sm pt-xs">
              <div className="flex flex-col items-start gap-xs min-h-[82px]">
                <img
                  src={active.logo}
                  alt={active.logoAlt}
                  className="h-9 w-auto max-w-[165px] object-contain shrink-0"
                />
                <div className="flex flex-col">
                  <h3 className="font-headline text-headline-md text-primary leading-tight">
                    {active.name}
                  </h3>
                  <span className="font-label text-label-sm text-cyan-text mt-xs leading-tight">
                    {active.subtitle}
                  </span>
                </div>
              </div>

              <p className="font-body text-body-sm text-muted text-pretty min-h-[66px]">
                {active.shortDesc}
              </p>

              <div className="pt-xs">
                <Link
                  to={active.route}
                  className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
                >
                  <span>Explore Institution</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
