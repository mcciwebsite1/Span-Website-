import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { usePageMeta } from '../utils/seo';

export const ImpactPage: React.FC = () => {
  usePageMeta({
    title: 'Our Impact — SPAN Welfare Charitable Trust, Pune',
    description:
      'Verified institutional milestones and documented historical records from SWCT Report and founder archives, presented with exact reporting dates.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Impact' }]}
        eyebrow="Verified Impact & Records"
        title="Stewardship Measured in Continuity."
        subtitle="Only figures directly documented in Trust reports and founder records are published here, each anchored to its verified reporting period."
        compact
      />

      {/* Deep Blue Headline Metrics */}
      <section className="bg-gradient-to-br from-primary-blue via-royal-blue to-primary-blue text-on-surface-deep py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-xl lg:gap-y-0 lg:divide-x divide-sky-blue/30">
            <div className="flex flex-col gap-xs lg:pr-xl">
              <span className="font-headline text-display-lg text-white tabular-nums">1988</span>
              <span className="font-label text-label-lg text-pale-sky-blue">
                Marriage Service Origins
              </span>
              <span className="font-body text-body-sm text-pale-sky-blue">
                Continuous free matrimonial assistance in Pune (SWCT Report &amp; Transcript).
              </span>
            </div>

            <div className="flex flex-col gap-xs lg:px-xl">
              <span className="font-headline text-display-lg text-white tabular-nums">1991</span>
              <span className="font-label text-label-lg text-pale-sky-blue">Trust Charter</span>
              <span className="font-body text-body-sm text-pale-sky-blue">
                Registered 30 April 1991; 4 institutional pillars + 3 community initiatives active.
              </span>
            </div>

            <div className="flex flex-col gap-xs lg:px-xl">
              <span className="font-headline text-display-lg text-white tabular-nums">100%</span>
              <span className="font-label text-label-lg text-pale-sky-blue">
                Inaugural IGCSE Batch (2020)
              </span>
              <span className="font-body text-body-sm text-pale-sky-blue">
                All 14 students in the first Grade X batch passed Edexcel IGCSE (R.M. Shaikh
                record).
              </span>
            </div>

            <div className="flex flex-col gap-xs lg:pl-xl">
              <span className="font-headline text-display-lg text-white tabular-nums">7</span>
              <span className="font-label text-label-lg text-pale-sky-blue">
                Honorary Trustees
              </span>
              <span className="font-body text-body-sm text-pale-sky-blue">
                Current Board of Trustees &amp; SIA leadership serving without compensation.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Figures with Reporting Context */}
      <section className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Historical Programme Records
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Documented Growth Across Institutions
            </h2>
            <p className="font-body text-body-md text-muted">
              Historical figures below belong to their stated reporting period and are not
              extrapolated into unverified current totals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md md:py-0 md:pr-xl flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                SPAN International Academy
              </span>
              <h3 className="font-headline text-headline-md text-primary tabular-nums">
                50 → 480+ Students (2012–2018)
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Opened with 50 students near NIBM (AY 2012–13), grew to 165 in Kausarbaugh (2013),
                reached ~480 in 2018 (SWCT Report Slide 9), and moved to the 2.25-acre Pisoli
                campus in June 2021.
              </p>
            </article>

            <article className="py-md md:py-0 md:px-xl flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                SPAN Marriage Service
              </span>
              <h3 className="font-headline text-headline-md text-primary tabular-nums">
                ~100 Weekly Visitors
              </h3>
              <span className="font-label text-label-sm text-muted">
                As reported in SPAN Heroes Transcript
              </span>
              <p className="font-body text-body-sm text-muted text-pretty">
                Operated uninterruptedly from Mrs. Nadera Masood Shaikh’s dedicated ground-floor
                flat free of cost through volunteer support.
              </p>
            </article>

            <article className="py-md md:py-0 md:pl-xl flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Pending Audit Figures
              </span>
              <h3 className="font-headline text-headline-md text-secondary">
                Cumulative Welfare Totals
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Aggregate cumulative counts of scholarship recipients, medical-aid beneficiaries,
                and counselling cases await formal Trust audit confirmation before publication.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-surface-ice py-section-lg">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl flex flex-col sm:flex-row sm:items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              Explore the Full Historical Timeline
            </h2>
            <p className="font-body text-body-sm text-muted">
              Trace each institutional milestone along the River of Time from 1988 to the present
              day.
            </p>
          </div>
          <Link
            to="/#timeline"
            className="inline-flex items-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors self-start"
          >
            <span>View River of Time</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
};
