import React from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { RiverDivider } from '../components/layout/RiverDivider';
import { FaqAccordion } from '../components/shared/FaqAccordion';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const ScholarshipsPage: React.FC = () => {
  usePageMeta({
    title: 'Education Scholarships — SPAN Welfare Charitable Trust, Pune',
    description:
      'Supporting deserving students with educational fee, book, and uniform assistance funded through Zakat and community donations in Pune.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Our Initiatives', to: '/initiatives' },
          { label: 'Education Scholarships' },
        ]}
        badgeText="Community Service Initiative"
        title="Supporting Educational Journeys."
        subtitle="Helping deserving students from financially constrained households continue their education without financial interruption."
        image="/assets/institutions/academy-classroom.webp"
        imageAlt="Students studying in a science classroom in Pune"
        actions={[
          { label: 'Scholarship Enquiry', href: '#enquiry', variant: 'primary' },
          { label: 'Eligibility & Documents', href: '#eligibility', variant: 'secondary' },
        ]}
      />

      {/* About the Initiative */}
      <section id="about-initiative" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
            <div className="lg:col-span-5">
              <picture>
                <source srcSet="/assets/institutions/academy-hero.webp" type="image/webp" />
                <img
                  src="/assets/institutions/academy-hero.jpg"
                  alt="Students supported by educational programmes in Pune"
                  className="w-full h-[360px] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  About the Initiative
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  Practical Support for Continuing Learners.
                </h2>
                <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
                  “Talent should not stop because of financial circumstances.”
                </p>
              </div>

              <p className="font-body text-body-lg text-on-surface text-pretty">
                Since its establishment in 1991, SPAN Welfare Charitable Trust has supported poor
                and deserving students with tuition fees, textbooks, and uniforms—funded through
                Zakat and community donations from generous well-wishers.
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                The sections below outline general considerations and enquiry steps from Trust
                documentation. Specific annual cycle dates, award amounts, and exact document
                checklists await Trust confirmation prior to publication.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RiverDivider bgClass="bg-surface-ice" />

      {/* Eligibility — 4 Open Columns */}
      <section
        id="eligibility"
        className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Eligibility
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Scholarship Support Considerations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md lg:py-0 lg:pr-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">Financial Need</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Support is directed toward deserving students facing genuine financial hardship in
                meeting school fees, books, or uniforms.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Educational Commitment
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Students demonstrating sincere commitment to continuing their academic or
                vocational studies.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Academic &amp; Course Scope
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Eligible grade levels, course categories, and residency scope are confirmed
                directly by the Trust scholarship committee.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:pl-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Committee Assessment
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Each application is reviewed individually according to criteria determined by the
                Trust and available Zakat/welfare funds.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Application Process — 3 Open Numbered Columns */}
      <section id="application-process" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Application Process
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              How to Enquire &amp; Apply
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md md:py-0 md:pr-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">1</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Enquire at Trust Office
                </h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Contact or visit SPAN Welfare Charitable Trust in Market Yard to confirm current
                  scholarship cycle dates and obtain the application guidance.
                </p>
              </div>
            </article>

            <article className="py-md md:py-0 md:px-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">2</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Submit Verification Records
                </h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Provide academic progress records, institution fee details, and supporting
                  identity documents as advised by the office.
                </p>
              </div>
            </article>

            <article className="py-md md:py-0 md:pl-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">3</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Trust Review &amp; Support
                </h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  The Trust reviews applications carefully and assists selected students toward
                  tuition, books, or uniforms.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Required Documents & Pending Confirmation Note */}
      <section
        id="required-documents"
        className="bg-surface-ice py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Checklist &amp; Schedule
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Documents &amp; Cycle Confirmation
              </h2>
              <p className="font-body text-body-md text-muted text-pretty">
                Exact required documents, opening dates, and submission deadlines are confirmed by
                the Trust office each academic cycle.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-outline-subtle border-t border-b border-outline-subtle">
              <div className="py-md flex flex-col gap-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Academic &amp; Admission Records
                </h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Previous academic mark sheets and current enrollment or bonafide details from the
                  educational institution.
                </p>
              </div>

              <div className="py-md flex flex-col gap-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Fee Statement &amp; Educational Needs
                </h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Official institution fee schedule or book/uniform requirement details as
                  applicable.
                </p>
              </div>

              <div className="py-md flex flex-col gap-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Identity &amp; Cycle Dates
                </h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Student/guardian identification and current academic-year deadline details (confirm
                  with Market Yard office before submitting).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        title="Frequently Asked Questions"
        subtitle="Practical guidance for students and parents preparing an enquiry."
        items={[
          {
            question: 'Who may apply for SPAN scholarship support?',
            answer:
              'Deserving students facing financial need who are committed to continuing their education may enquire with the Trust office. Exact grade levels and criteria are confirmed per cycle.',
            defaultOpen: true,
          },
          {
            question: 'When do applications open and close?',
            answer:
              'Opening dates and submission deadlines are not fixed online; please contact the Market Yard office ahead of the academic term.',
          },
          {
            question: 'What types of educational help are provided?',
            answer:
              'Trust records document support toward school/college fees, textbooks, and uniforms based on verified need and available funds.',
          },
        ]}
      />

      {/* Scholarship Enquiry CTA */}
      <section
        id="enquiry"
        className="bg-gradient-to-b from-surface-ice via-surface-sky to-surface-ice py-section-lg"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl flex flex-col lg:flex-row lg:items-center justify-between gap-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Scholarship Desk · Pune
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Have Questions About Eligibility or Dates?
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Reach out to {SITE_CONFIG.trustName} at {SITE_CONFIG.address.short} or send a brief
              general enquiry through our Contact page.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
            >
              <span>Contact Scholarship Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
