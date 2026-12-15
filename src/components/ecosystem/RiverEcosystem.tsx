import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INSTITUTION_PILLARS } from '../../data/institutions';
import { SITE_CONFIG } from '../../data/siteConfig';

const DESKTOP_RIVERS = [
  {
    id: 0,
    main: 'M364,228 C332,172 288,162 246,138 C212,120 186,126 146,136',
    sub: 'M358,232 C328,180 286,167 242,143 C210,126 186,130 150,139',
    glint: 'M355,223 C325,171 282,158 240,135 C208,118 184,124 148,134',
    gradId: 'ecoActiveRiverTL',
    x1: 380,
    y1: 240,
    x2: 146,
    y2: 136,
  },
  {
    id: 1,
    main: 'M358,256 C322,282 298,334 252,354 C216,368 184,358 148,348',
    sub: 'M362,260 C326,287 302,338 256,358 C220,372 188,362 152,351',
    glint: 'M352,259 C318,284 294,335 248,355 C214,368 186,360 150,349',
    gradId: 'ecoActiveRiverBL',
    x1: 380,
    y1: 240,
    x2: 148,
    y2: 348,
  },
  {
    id: 2,
    main: 'M400,224 C442,202 476,144 524,132 C554,124 580,130 614,136',
    sub: 'M403,228 C446,207 480,148 528,136 C556,128 582,133 610,139',
    glint: 'M406,220 C448,199 482,140 528,129 C555,121 580,127 610,134',
    gradId: 'ecoActiveRiverTR',
    x1: 380,
    y1: 240,
    x2: 614,
    y2: 136,
  },
  {
    id: 3,
    main: 'M402,256 C446,294 476,318 522,340 C552,354 580,350 614,346',
    sub: 'M398,260 C442,299 472,322 518,344 C548,358 576,354 610,349',
    glint: 'M408,259 C450,297 480,320 526,342 C554,355 580,351 610,347',
    gradId: 'ecoActiveRiverBR',
    x1: 380,
    y1: 240,
    x2: 614,
    y2: 346,
  },
];

export const RiverEcosystem: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const active = INSTITUTION_PILLARS[activeIndex];

  const renderNodeButton = (idx: number, alignClass = '') => {
    const pillar = INSTITUTION_PILLARS[idx];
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
        className={`eco-node group flex items-center gap-sm px-xs py-xs border-b-2 text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded-t ${isActive
            ? 'border-accent-cyan'
            : 'border-transparent hover:border-secondary/50'
          } ${alignClass}`}
      >
        <img
          src={pillar.logo}
          alt={pillar.logoAlt}
          className={`h-10 w-auto max-w-[160px] object-contain shrink-0 transition-transform duration-state-change ${isActive ? 'scale-[1.04]' : 'opacity-90 group-hover:opacity-100'
            }`}
        />
        {pillar.id === 'mcci' ? (
          <span
            className={`font-headline text-label-lg leading-tight ${isActive ? 'text-primary' : 'text-on-surface'
              }`}
          >
            MCCI
          </span>
        ) : (
          <span className="sr-only">{pillar.name}</span>
        )}
      </button>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="ecosystem"
      aria-label="SPAN Institutional Ecosystem"
      className="relative overflow-hidden bg-gradient-to-br from-surface via-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
    >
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

          {/* CENTRE ZONE (~52%): Desktop Radial Rivers + Responsive Mobile Ecosystem */}
          <div className="w-full lg:w-[52%] relative lg:min-h-[480px] flex flex-col items-center justify-center">
            {/* Desktop Organic Rivers SVG */}
            <svg
              className="pointer-events-none absolute inset-0 w-full h-full hidden lg:block"
              viewBox="0 0 760 480"
              fill="none"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                {DESKTOP_RIVERS.map((r) => (
                  <linearGradient
                    key={r.gradId}
                    id={r.gradId}
                    x1={r.x1}
                    y1={r.y1}
                    x2={r.x2}
                    y2={r.y2}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#06448F" />
                    <stop offset="48%" stopColor="#075BB5" />
                    <stop offset="85%" stopColor="#00BCE4" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                ))}
                <linearGradient id="ecoQuietRiver" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.65" />
                  <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.78" />
                  <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.55" />
                </linearGradient>
              </defs>

              {DESKTOP_RIVERS.map((river) => {
                const isActive = activeIndex === river.id;
                return (
                  <g
                    key={river.id}
                    id={`eco-river-${river.id}`}
                    className="eco-river"
                    data-active={isActive && inView ? 'true' : 'false'}
                  >
                    <path
                      className="river-bank"
                      d={river.main}
                      stroke="#BAE6FD"
                      strokeWidth={isActive ? 34 : 28}
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      className="river-body"
                      d={river.main}
                      stroke={isActive ? `url(#${river.gradId})` : 'url(#ecoQuietRiver)'}
                      strokeWidth={isActive ? 16 : 14}
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      className={`river-body ${isActive && inView ? 'river-current-flow' : ''}`}
                      d={river.sub}
                      stroke="#00BCE4"
                      strokeWidth={isActive ? 5.5 : 3}
                      strokeDasharray={isActive ? '72 48' : undefined}
                      strokeLinecap="round"
                      fill="none"
                      opacity={isActive ? 0.65 : 0.3}
                    />
                    <path
                      className="river-glint"
                      d={river.glint}
                      stroke="#FFFFFF"
                      strokeWidth={isActive ? 2.5 : 1.75}
                      strokeDasharray="76 44"
                      strokeLinecap="round"
                      fill="none"
                      opacity={isActive ? 0.68 : 0.35}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Desktop 3-Column Unboxed Nodes */}
            <div className="relative z-10 w-full hidden lg:grid grid-cols-3 items-center gap-md py-md">
              <div className="flex flex-col gap-2xl items-end">
                {renderNodeButton(0)}
                {renderNodeButton(1)}
              </div>

              <div className="flex items-center justify-center py-md">
                <div
                  className="w-40 h-40 rounded-full flex items-center justify-center p-md bg-[radial-gradient(circle,rgba(255,255,255,0.98)_48%,rgba(224,242,254,0.65)_78%,transparent_100%)]"
                  title="Official SPAN Welfare Charitable Trust Symbol"
                >
                  <picture>
                    <source srcSet={SITE_CONFIG.logos.symbolOnly} type="image/webp" />
                    <img
                      src={SITE_CONFIG.logos.symbolOnlyFallback}
                      alt="Official SPAN Welfare Charitable Trust Symbol"
                      className="w-full h-full object-contain"
                      width={128}
                      height={80}
                    />
                  </picture>
                </div>
              </div>

              <div className="flex flex-col gap-2xl items-start">
                {renderNodeButton(2)}
                {renderNodeButton(3)}
              </div>
            </div>

            {/* Mobile & Tablet Compact Interactive Ecosystem (< lg) */}
            <div className="w-full lg:hidden flex flex-col items-center gap-md py-sm">
              <div className="w-28 h-28 rounded-full flex items-center justify-center p-md bg-[radial-gradient(circle,rgba(255,255,255,0.98)_50%,rgba(224,242,254,0.6)_82%,transparent_100%)]">
                <picture>
                  <source srcSet={SITE_CONFIG.logos.symbolOnly} type="image/webp" />
                  <img
                    src={SITE_CONFIG.logos.symbolOnlyFallback}
                    alt="Official SPAN Welfare Charitable Trust Symbol"
                    className="w-full h-full object-contain"
                  />
                </picture>
              </div>

              {/* Compact Mobile River Branches SVG */}
              <svg
                className="w-full max-w-sm h-14"
                viewBox="0 0 360 56"
                fill="none"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
              >
                {[45, 135, 225, 315].map((tx, idx) => {
                  const isActive = activeIndex === idx;
                  const pathD = `M180,2 C180,26 ${tx},24 ${tx},54`;
                  return (
                    <g key={tx}>
                      <path
                        d={pathD}
                        stroke={isActive ? '#075BB5' : '#BAE6FD'}
                        strokeWidth={isActive ? 6 : 3.5}
                        strokeLinecap="round"
                      />
                      {isActive && (
                        <path
                          d={pathD}
                          stroke="#00BCE4"
                          strokeWidth="2"
                          strokeDasharray="10 8"
                          strokeLinecap="round"
                          className={inView ? 'timeline-water-flow' : ''}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="w-full grid grid-cols-2 gap-sm">
                {INSTITUTION_PILLARS.map((pillar, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      data-eco-mobile-node={idx}
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`flex flex-col items-center justify-center gap-xs py-sm px-xs border-b-2 transition-colors ${isActive ? 'border-accent-cyan bg-white/60' : 'border-outline-subtle/60'
                        }`}
                    >
                      <img
                        src={pillar.logo}
                        alt={pillar.logoAlt}
                        className="h-8 w-auto max-w-[120px] object-contain"
                      />
                      <span
                        className={`font-label text-label-sm ${isActive ? 'text-primary' : 'text-muted'
                          }`}
                      >
                        {pillar.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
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
