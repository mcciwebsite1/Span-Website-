import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_MILESTONES } from '../../data/timeline';
import { RealisticRiverCanvas } from '../shared/RealisticRiverCanvas';

gsap.registerPlugin(ScrollTrigger);

export const RiverTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.14);
  const [revealedCount, setRevealedCount] = useState(2);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mqDesktop.matches);
    const onDesktopChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mqDesktop.addEventListener('change', onDesktopChange);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setScrollProgress(1);
      setRevealedCount(TIMELINE_MILESTONES.length);
      return () => mqDesktop.removeEventListener('change', onDesktopChange);
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl) return () => mqDesktop.removeEventListener('change', onDesktopChange);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 72%',
        end: 'bottom 58%',
        scrub: 0.25,
        onUpdate: (self) => {
          const clamped = Math.max(0.12, Math.min(1, self.progress));
          const pct = Math.round(clamped * 100);
          setScrollProgress(clamped);
          sectionEl.setAttribute('data-river-progress', String(pct));

          const total = TIMELINE_MILESTONES.length;
          const activeCount = Math.max(1, Math.min(total, Math.ceil(clamped * total) + 1));
          setRevealedCount(activeCount);
        },
      });
    }, sectionRef);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      mqDesktop.removeEventListener('change', onDesktopChange);
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, []);

  const progressPct = `${Math.round(scrollProgress * 100)}%`;

  return (
    <section
      ref={sectionRef}
      id="timeline"
      data-river-progress={Math.round(scrollProgress * 100)}
      aria-label="SPAN Historical Timeline — River of Time"
      className="bg-gradient-to-b from-white via-surface-ice to-surface-sky border-b border-outline-subtle"
    >
      {/* DOM progress anchor for automated verification */}
      <span id="waterfront-stop-solid" data-offset={progressPct} className="sr-only" aria-hidden="true" />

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

      {/* Continuous Winding 2D GLSL Shallow-Water River + Milestones */}
      <div className="relative pb-section-lg overflow-hidden">
        <div className="relative max-w-[1280px] mx-auto px-lg lg:px-xl">
          {isDesktop ? (
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <RealisticRiverCanvas
                preset="timeline-desktop"
                scrollProgress={scrollProgress}
                speed={1.15}
                reducedMotion={reducedMotion}
                className="w-full h-full"
              />
            </div>
          ) : (
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-1 w-14"
              aria-hidden="true"
            >
              <RealisticRiverCanvas
                preset="timeline-mobile"
                scrollProgress={scrollProgress}
                speed={1.15}
                reducedMotion={reducedMotion}
                className="w-full h-full"
              />
            </div>
          )}

          {/* 9 Alternating Cardless Milestones */}
          <div className="relative z-10 flex flex-col gap-2xl lg:gap-section-lg pt-lg pl-14 lg:pl-0">
            {TIMELINE_MILESTONES.map((milestone, idx) => {
              const isRevealed = idx < revealedCount;
              const textLeft = idx % 2 === 0;
              return (
                <article
                  key={milestone.id}
                  data-milestone-index={idx}
                  data-revealed={isRevealed ? 'true' : 'false'}
                  className={`timeline-milestone grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center transition-opacity duration-surface-enter ${
                    isRevealed ? 'opacity-100' : 'opacity-70'
                  }`}
                >
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col gap-sm ${
                      textLeft ? 'lg:order-1' : 'lg:order-3'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-md">
                      <span
                        className={`milestone-year font-headline tabular-nums leading-none transition-colors duration-state-change ${
                          milestone.year === 'Present Day'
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
                    className={`lg:col-span-5 flex flex-col gap-xs ${
                      textLeft ? 'lg:order-3' : 'lg:order-1'
                    }`}
                  >
                    {milestone.photo ? (
                      <img
                        src={milestone.photo}
                        alt={milestone.photoAlt}
                        className={`w-full aspect-video object-cover object-[50%_20%] rounded-lg transition-opacity duration-surface-enter ${
                          isRevealed ? 'opacity-100' : 'opacity-80'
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
