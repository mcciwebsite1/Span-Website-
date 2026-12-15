import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { RiverDivider } from '../components/layout/RiverDivider';
import { FaqAccordion } from '../components/shared/FaqAccordion';
import { ExternalPortalCta } from '../components/shared/ExternalPortalCta';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const SpanNikahPage: React.FC = () => {
  usePageMeta({
    title: 'SPAN Nikah — Marriage Information Service · SPAN Welfare Charitable Trust, Pune',
    description:
      'Operating uninterrupted since 1988, SPAN Nikah is a free, volunteer-run Marriage Information Service by SPAN Welfare Charitable Trust in Pune.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Our Initiatives', to: '/initiatives' },
          { label: 'SPAN Nikah' },
        ]}
        logo={SITE_CONFIG.logos.spanNikah}
        logoAlt="Official SPAN Nikah Logo"
        title="Helping Families Take the First Step."
        subtitle="A free, non-commercial Marriage Information Service by SPAN Welfare Charitable Trust—serving families since 1988 with dignity, privacy, and volunteer guidance."
        image="/assets/institutions/span-nikah-hero.webp"
        imageAlt="Welcoming family consultation lounge representing the SPAN Nikah office in Pune"
        actions={[
          {
            label: 'Visit SPAN Nikah Website',
            href: SITE_CONFIG.externalPortals.spanNikah,
            external: true,
            variant: 'primary',
          },
          { label: 'Office Visiting Details', href: '#visiting-info', variant: 'secondary' },
        ]}
      />

      {/* About the Service */}
      <section id="about-service" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                About the Service
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                A Free, Structured &amp; Community-Oriented Matrimonial Service.
              </h2>
              <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
                “Facilitating meaningful introductions without commercial barriers.”
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-lg">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                Begun in 1988 by Mr. Ross Masood Shaikh and Mrs. Nadera Masood Shaikh on Sundays
                from their bungalow porch—and housed in a dedicated ground-floor flat purchased by
                Mrs. Nadera—the SPAN Marriage Information Center has served families uninterrupted
                for over three decades.
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                Powered solely by dedicated volunteers and word-of-mouth trust across Maharashtra,
                today SPAN Nikah pairs in-person office support at Al-Ameen Society with the
                dedicated online portal at spannikah.com.
              </p>
              <div className="border-l-2 border-accent-cyan pl-md py-xs">
                <p className="font-body text-body-sm text-on-surface text-pretty">
                  <strong>100% Free Matrimonial Information Service:</strong> Registration, bio-data
                  submission, profile viewing, and volunteer office guidance are provided free of
                  cost by SPAN Welfare Charitable Trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RiverDivider bgClass="bg-surface-ice" />

      {/* Our Approach — 4 Open Columns */}
      <section
        id="our-approach"
        className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Our Approach
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Principles Guiding Every Introduction
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md lg:py-0 lg:pr-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Free Community Service
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Operated strictly as a charitable, volunteer-led Trust service free of brokerage or
                commercial intermediaries.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Structured Verification
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Standardised bio-data registration and Trust access guidelines help families review
                reliable information.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Privacy &amp; Discretion
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                No public directory of applicant profiles or identifiable photographs is published
                on the SPAN Trust website.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:pl-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">Family-Led Dialogue</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Candidates and families contact prospective matches directly and continue at their
                own pace.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Approved 4-Step Procedure */}
      <section id="process" className="bg-surface-ice py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Service Procedure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md lg:py-0 lg:pr-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">1</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">Registration</h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Register via the official SPAN Nikah website (spannikah.com) or visit our Market
                  Yard office in Pune.
                </p>
              </div>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">2</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Bio-Data Submission
                </h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Submit structured family bio-data in accordance with SPAN Marriage Information
                  Service guidelines.
                </p>
              </div>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">3</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">Profile Viewing</h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Registered applicants review suitable profiles privately as per the Trust’s set
                  access process.
                </p>
              </div>
            </article>

            <article className="py-md lg:py-0 lg:pl-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">4</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">Direct Contact</h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Candidates and families contact prospective matches directly and proceed
                  independently.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Visiting & Verification Info */}
      <section id="visiting-info" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Visiting Information
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Visiting Days, Contact &amp; Guidelines
              </h2>
              <p className="font-body text-body-md text-muted text-pretty">
                Families visiting our Market Yard office for in-person assistance are kindly
                requested to confirm current visiting days and timings beforehand.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-outline-subtle border-t border-b border-outline-subtle">
              <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm sm:gap-lg items-baseline">
                <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  Office Location
                </span>
                <div className="sm:col-span-8 flex flex-col gap-xs">
                  <p className="font-headline text-headline-sm text-on-surface">
                    Market Yard / Gultekadi, Pune
                  </p>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Ground Floor, Plot No. 21, Gulshan Apartments, Survey No. 586/1A, Al-Ameen
                    Society, Gultekadi / Market Yard, Pune 411037
                  </p>
                </div>
              </div>

              <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm sm:gap-lg items-baseline">
                <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  SPAN Nikah Desk
                </span>
                <div className="sm:col-span-8 flex flex-col gap-xs">
                  <p className="font-headline text-headline-sm text-on-surface">
                    +91 80874 44364 · info@spannikah.com
                  </p>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Administrator contact listed on official spannikah.com portal.
                  </p>
                </div>
              </div>

              <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm sm:gap-lg items-baseline">
                <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  Visiting Days &amp; Timings
                </span>
                <div className="sm:col-span-8 flex flex-col gap-xs">
                  <p className="font-headline text-headline-sm text-on-surface">
                    Confirm Before Visiting
                  </p>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Exact office visiting days, hours, and back-page registration form document
                    list pending management insertion · Service fee: Free of charge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        bgClass="bg-surface-ice"
        title="Frequently Asked Questions"
        subtitle="Helpful answers for families learning how SPAN Nikah works."
        items={[
          {
            question: 'Is SPAN Nikah a free matrimonial service?',
            answer:
              'Yes. Per Trust records and management confirmation, SPAN Welfare Charitable Trust operates the Marriage Information Service free of cost through volunteer support.',
            defaultOpen: true,
          },
          {
            question: 'Where do we register or view profiles?',
            answer:
              'Online registration and profile browsing take place on the dedicated SPAN Nikah website (spannikah.com), or in person at our Al-Ameen Society office in Pune.',
          },
          {
            question: 'Why are no matrimonial profiles displayed on this Trust website?',
            answer:
              'To protect family privacy and avoid duplicating the independent SPAN Nikah system, no public directory of matrimonial applicants is hosted here.',
          },
          {
            question: 'Can families from outside Pune use the service?',
            answer:
              'Yes. Families across Maharashtra and beyond have visited and registered with SPAN’s Marriage Information Service.',
          },
        ]}
      />

      <ExternalPortalCta
        eyebrow="Free Matrimonial Information Service"
        title="Visit the Official SPAN Nikah Website"
        description="Continue to the dedicated SPAN Nikah portal to register, submit family bio-data, or explore matches securely."
        buttonLabel="Visit SPAN Nikah Website"
        href={SITE_CONFIG.externalPortals.spanNikah}
      />
    </>
  );
};
