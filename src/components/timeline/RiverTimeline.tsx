import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_MILESTONES } from '../../data/timeline';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_RIVER_PATH =
  'M600 10 C 600 160, 658 250, 652 420 C 646 590, 544 670, 548 850 C 552 1030, 656 1100, 650 1280 C 644 1460, 544 1540, 550 1720 C 556 1900, 656 1970, 650 2150 C 644 2330, 546 2410, 552 2590 C 558 2770, 654 2840, 648 3010 C 642 3160, 596 3260, 600 3380';
const DESKTOP_OFFSET_PATH =
  'M595 14 C 594 166, 650 254, 645 424 C 639 596, 550 676, 555 854 C 559 1034, 649 1104, 643 1284 C 637 1464, 551 1544, 557 1724 C 563 1904, 649 1974, 643 2154 C 637 2334, 553 2414, 559 2594 C 565 2774, 647 2844, 641 3014 C 635 3164, 598 3262, 600 3380';
const DESKTOP_REFLECTION_PATH =
  'M605 16 C 606 162, 662 252, 656 422 C 650 592, 541 672, 545 852 C 549 1032, 660 1102, 654 1282 C 648 1462, 542 1542, 548 1722 C 554 1902, 660 1972, 654 2152 C 648 2332, 544 2412, 550 2592 C 556 2772, 658 2842, 652 3012 C 646 3162, 594 3260, 600 3380';
const DESKTOP_CYAN_PATH =
  'M597 12 C 596 164, 653 251, 647 421 C 641 591, 547 671, 551 851 C 555 1031, 652 1101, 646 1281 C 640 1461, 547 1541, 553 1721 C 559 1901, 652 1971, 646 2151 C 640 2331, 549 2411, 555 2591 C 561 2771, 650 2841, 644 3011 C 638 3161, 597 3260, 600 3380';

const MOBILE_RIVER_PATH =
  'M24 0 C 38 140, 10 280, 26 430 C 40 580, 12 720, 26 870 C 38 1020, 16 1120, 24 1200';

export const RiverTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const solidStopRef = useRef<SVGStopElement>(null);
  const fadeStopRef = useRef<SVGStopElement>(null);
  const mobileSolidStopRef = useRef<SVGStopElement>(null);
  const mobileFadeStopRef = useRef<SVGStopElement>(null);
  const [revealedCount, setRevealedCount] = useState(2);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setRevealedCount(TIMELINE_MILESTONES.length);
      solidStopRef.current?.setAttribute('offset', '100%');
      fadeStopRef.current?.setAttribute('offset', '100%');
      mobileSolidStopRef.current?.setAttribute('offset', '100%');
      mobileFadeStopRef.current?.setAttribute('offset', '100%');
      return;
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 72%',
        end: 'bottom 58%',
        scrub: 0.35,
        onUpdate: (self) => {
          const pct = Math.max(8, Math.min(100, Math.round(self.progress * 100)));
          const solidVal = `${Math.min(98, pct)}%`;
          const fadeVal = `${Math.min(100, pct + 6)}%`;
          solidStopRef.current?.setAttribute('offset', solidVal);
          fadeStopRef.current?.setAttribute('offset', fadeVal);
          mobileSolidStopRef.current?.setAttribute('offset', solidVal);
          mobileFadeStopRef.current?.setAttribute('offset', fadeVal);

          sectionEl.setAttribute('data-river-progress', String(pct));
          const total = TIMELINE_MILESTONES.length;
          const activeCount = Math.max(1, Math.min(total, Math.ceil((pct / 100) * total) + 1));
          setRevealedCount(activeCount);
        },
      });
    }, sectionRef);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      aria-label="SPAN Historical Timeline — River of Time"
      className="bg-gradient-to-b from-white via-surface-ice to-surface-sky border-b border-outline-subtle"
    >
      {/* Editorial Header */}
      <div className="pt-section-lg pb-2xl">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-end">
            <div className="lg:col-span-8 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Heritage &amp; Historical Timeline
              </span>
              <h2 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-surface text-balance">
                A Legacy That Continues to Flow.
              </h2>
              <p className="font-heritage italic text-heritage-lg text-secondary text-pretty">
                “From quiet community relief in Pune to enduring institutions across generations.”
              </p>
            </div>
            <div className="lg:col-span-4 lg:pb-xs">
              <p className="font-body text-body-sm text-muted text-pretty">
                As water moves along the riverbed, each verified chapter of SPAN Welfare Charitable
                Trust unfolds from 1988 to the present day.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Winding River + Milestones */}
      <div className="relative pb-section-lg overflow-hidden">
        <div className="relative max-w-[1280px] mx-auto px-lg lg:px-xl">
          {/* Desktop Continuous Winding River SVG */}
          <div className="hidden lg:block pointer-events-none absolute inset-0" aria-hidden="true">
            <svg
              id="timeline-river-svg"
              className="w-full h-full"
              viewBox="0 0 1200 3400"
              fill="none"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="riverbedDormant"
                  x1="600"
                  y1="0"
                  x2="600"
                  y2="3400"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.55" />
                  <stop offset="65%" stopColor="#E0F2FE" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient
                  id="riverBankActive"
                  x1="600"
                  y1="0"
                  x2="600"
                  y2="3400"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.38" />
                  <stop offset="85%" stopColor="#BAE6FD" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient
                  id="riverFlowActive"
                  x1="600"
                  y1="0"
                  x2="600"
                  y2="3400"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#06448F" stopOpacity="0.75" />
                  <stop offset="50%" stopColor="#075BB5" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#00BCE4" stopOpacity="0.62" />
                </linearGradient>
                <linearGradient
                  id="riverCyanCurrent"
                  x1="600"
                  y1="0"
                  x2="600"
                  y2="3400"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#00BCE4" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.82" />
                </linearGradient>
                <linearGradient
                  id="waterfrontMaskGrad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="3400"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="white" stopOpacity="1" />
                  <stop
                    id="waterfront-stop-solid"
                    ref={solidStopRef}
                    offset="14%"
                    stopColor="white"
                    stopOpacity="1"
                  />
                  <stop
                    id="waterfront-stop-fade"
                    ref={fadeStopRef}
                    offset="20%"
                    stopColor="white"
                    stopOpacity="0"
                  />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id="activeWaterMask">
                  <rect x="0" y="0" width="1200" height="3400" fill="url(#waterfrontMaskGrad)" />
                </mask>
              </defs>

              {/* Dormant Pale-Blue Riverbed */}
              <path
                d={DESKTOP_RIVER_PATH}
                stroke="url(#riverbedDormant)"
                strokeWidth="64"
                strokeLinecap="round"
              />
              <path
                d={DESKTOP_RIVER_PATH}
                stroke="#BAE6FD"
                strokeOpacity="0.5"
                strokeWidth="26"
                strokeLinecap="round"
              />

              {/* Scroll-Synchronized Active Flowing River */}
              <g mask="url(#activeWaterMask)">
                <path
                  d={DESKTOP_RIVER_PATH}
                  stroke="url(#riverBankActive)"
                  strokeWidth="70"
                  strokeLinecap="round"
                />
                <path
                  d={DESKTOP_RIVER_PATH}
                  stroke="url(#riverFlowActive)"
                  strokeWidth="36"
                  strokeLinecap="round"
                />
                <path
                  d={DESKTOP_OFFSET_PATH}
                  stroke="#00BCE4"
                  strokeOpacity="0.34"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <path
                  d={DESKTOP_REFLECTION_PATH}
                  stroke="#FFFFFF"
                  strokeOpacity="0.48"
                  strokeWidth="3"
                  strokeDasharray="76 44"
                  strokeLinecap="round"
                  className={reducedMotion ? '' : 'timeline-water-flow'}
                />
                <path
                  d={DESKTOP_CYAN_PATH}
                  stroke="url(#riverCyanCurrent)"
                  strokeOpacity="0.65"
                  strokeWidth="2.5"
                  strokeDasharray="72 48"
                  strokeLinecap="round"
                  className={reducedMotion ? '' : 'timeline-water-flow'}
                />
              </g>
            </svg>
          </div>

          {/* Mobile Adapted Left-Corridor Winding River SVG */}
          <div
            className="lg:hidden pointer-events-none absolute top-0 bottom-0 left-2 w-12"
            aria-hidden="true"
          >
            <svg
              className="w-full h-full"
              viewBox="0 0 48 1200"
              fill="none"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="mobileWaterMaskGrad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1200"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="white" stopOpacity="1" />
                  <stop
                    id="mobile-waterfront-stop-solid"
                    ref={mobileSolidStopRef}
                    offset="14%"
                    stopColor="white"
                    stopOpacity="1"
                  />
                  <stop
                    id="mobile-waterfront-stop-fade"
                    ref={mobileFadeStopRef}
                    offset="20%"
                    stopColor="white"
                    stopOpacity="0"
                  />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id="mobileActiveWaterMask">
                  <rect x="0" y="0" width="48" height="1200" fill="url(#mobileWaterMaskGrad)" />
                </mask>
              </defs>
              <path
                d={MOBILE_RIVER_PATH}
                stroke="#BAE6FD"
                strokeOpacity="0.55"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <g mask="url(#mobileActiveWaterMask)">
                <path
                  d={MOBILE_RIVER_PATH}
                  stroke="#075BB5"
                  strokeOpacity="0.72"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d={MOBILE_RIVER_PATH}
                  stroke="#00BCE4"
                  strokeOpacity="0.72"
                  strokeWidth="2.5"
                  strokeDasharray="72 48"
                  strokeLinecap="round"
                  className={reducedMotion ? '' : 'timeline-water-flow'}
                />
              </g>
            </svg>
          </div>

          {/* 9 Alternating Cardless Milestones */}
          <div className="relative z-10 flex flex-col gap-2xl lg:gap-section-lg pt-lg pl-12 lg:pl-0">
            {TIMELINE_MILESTONES.map((milestone, idx) => {
              const isRevealed = idx < revealedCount;
              const textLeft = idx % 2 === 0;
              return (
                <article
                  key={milestone.id}
                  data-milestone-index={idx}
                  data-revealed={isRevealed ? 'true' : 'false'}
                  className={`timeline-milestone grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center transition-opacity duration-surface-enter ${isRevealed ? 'opacity-100' : 'opacity-70'
                    }`}
                >
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col gap-sm ${textLeft ? 'lg:order-1' : 'lg:order-3'
                      }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-md">
                      <span
                        className={`milestone-year font-headline tabular-nums leading-none transition-colors duration-state-change ${milestone.year === 'Present Day'
                            ? 'text-headline-lg-mobile lg:text-headline-lg'
                            : 'text-display-xl-mobile lg:text-display-xl'
                          } ${isRevealed ? 'text-primary' : 'text-secondary'}`}
                      >
                        {milestone.year}
                      </span>
                      <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                        {milestone.category}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-on-surface text-balance">
                      {milestone.title}
                    </h3>
                    <p className="font-body text-body-md text-muted text-pretty">
                      {milestone.story}
                    </p>
                  </div>

                  {/* Center River Corridor Spacer */}
                  <div className="hidden lg:flex lg:col-span-2 lg:order-2 justify-center" aria-hidden="true" />

                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col gap-xs ${textLeft ? 'lg:order-3' : 'lg:order-1'
                      }`}
                  >
                    {milestone.photo ? (
                      <img
                        src={milestone.photo}
                        alt={milestone.photoAlt}
                        className={`w-full aspect-video object-cover object-[50%_20%] rounded-lg transition-opacity duration-surface-enter ${isRevealed ? 'opacity-100' : 'opacity-80'
                          }`}
                      />
                    ) : (
                      <div className="w-full aspect-video rounded-lg bg-gradient-to-br from-surface via-surface-ice to-surface-sky border border-outline-subtle flex flex-col items-center justify-center p-lg text-center">
                        <span className="font-headline text-display-lg text-primary/80 tabular-nums">
                          {milestone.year}
                        </span>
                        <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider mt-xs">
                          {milestone.category}
                        </span>
                      </div>
                    )}
                    <span className="font-body text-body-sm text-muted">
                      {milestone.photoCaption}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
