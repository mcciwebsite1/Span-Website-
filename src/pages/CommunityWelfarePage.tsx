import React from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { RiverDivider } from '../components/layout/RiverDivider';
import { usePageMeta } from '../utils/seo';

export const CommunityWelfarePage: React.FC = () => {
  usePageMeta({
    title: 'Community Welfare — SPAN Welfare Charitable Trust, Pune',
    description:
      'Medical aid, educational and financial relief, employment guidance origins, and community publications under SPAN Welfare Charitable Trust, Pune.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Our Initiatives', to: '/initiatives' },
          { label: 'Community Welfare' },
        ]}
        badgeText="Community Service Initiative"
        title="Support That Goes Beyond One Initiative."
        subtitle="From medical emergency relief and educational assistance to early employment guidance and literature—helping Pune families move forward with dignity."
        image="/assets/institutions/academy-gathering.webp"
        imageAlt="Community and educational engagement under SPAN Welfare Charitable Trust"
        actions={[
          { label: 'Assistance Enquiry', to: '/contact', variant: 'primary' },
          { label: 'Volunteer With SPAN', to: '/volunteer', variant: 'secondary' },
        ]}
      />

      <section className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Welfare Charter (Since 1991)
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Dignity, Access, and Practical Relief.
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-lg">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                SPAN Welfare Charitable Trust’s founding Aims and Objectives (SWCT Report Slide 4 &amp;
                6) emphasize practical assistance to needy and deserving individuals without fanfare
                or publicity, funded through Zakat and community donations from friends and
                well-wishers.
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                Below, documented ongoing relief avenues are clearly distinguished from earlier
                ground-level activities that later grew into standalone institutions like MCCI Pune.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RiverDivider bgClass="bg-surface-ice" />

      <section className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Documented Activities
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Areas of Welfare &amp; Community Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md lg:py-0 lg:pr-xl flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text">Ongoing Trust Aid</span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Medical Emergency Support
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Financial help for deserving patients facing urgent medical expenses, reviewed at
                the Trust office.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text">Ongoing Trust Aid</span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Educational &amp; Student Aid
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Supporting poor students with fees, textbooks, and uniforms alongside fee
                concessions at SPAN International Academy.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <span className="font-label text-label-sm text-muted">Historical Foundation</span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Employment Information Service
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Started in the Trust’s early years by connecting youth with Pune industries; later
                culminated in the establishment of MCCI Pune.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:pl-xl flex flex-col gap-sm">
              <span className="font-label text-label-sm text-muted">Documented Publications</span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Community Literature
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Compilation and printing of books explaining Islamic principles and fostering
                inter-community understanding (e.g., <em>Simply Islam</em>, <em>Search</em>).
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-lg">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl flex flex-col lg:flex-row lg:items-center justify-between gap-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Assistance &amp; Participation
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Reach the Trust Office or Volunteer
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Enquire at our Market Yard office for current welfare assistance availability or join
              as a community volunteer.
            </p>
          </div>
          <div className="flex flex-wrap gap-md shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors"
            >
              <span>Assistance Enquiry</span>
            </Link>
            <Link
              to="/volunteer"
              className="inline-flex items-center justify-center px-lg py-md rounded bg-surface-ice text-primary border border-outline-subtle font-label text-label-lg hover:bg-surface-sky transition-colors"
            >
              <span>Volunteer With SPAN</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
