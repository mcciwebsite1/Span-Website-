import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { RiverDivider } from '../components/layout/RiverDivider';
import { FaqAccordion } from '../components/shared/FaqAccordion';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const DarulQazaPage: React.FC = () => {
  usePageMeta({
    title: 'Darul Qaza — SPAN Welfare Charitable Trust, Pune',
    description:
      'Established in November 2011 and approved by the All India Muslim Personal Law Board, Darul Qaza offers respectful personal-law and family dispute guidance on Thursdays in Pune.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Our Initiatives', to: '/initiatives' },
          { label: 'Darul Qaza' },
        ]}
        logo={SITE_CONFIG.logos.darulQaza}
        logoAlt="Official Darul Qaza — SPAN Welfare Charitable Trust Logo"
        title="A Place to Seek Guidance."
        subtitle="A quiet, respectful setting within SPAN Welfare Charitable Trust where individuals and families can seek thoughtful religious guidance on personal, marital, and property matters in confidence."
        image="/assets/institutions/darul-qaza-hero.webp"
        imageAlt="Calm sunlit community guidance and reading room representing Darul Qaza at SPAN Trust Pune"
        actions={[
          { label: 'Consultation Information', href: '#consultation-info', variant: 'primary' },
          { label: 'Visiting & Privacy', href: '#visiting', variant: 'secondary' },
        ]}
      />

      {/* About Darul Qaza */}
      <section id="about-darul-qaza" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                About Darul Qaza
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Religious Guidance Grounded in Fairness, Reconciliation, and Dignity.
              </h2>
              <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
                “Every visitor is received with patience, discretion, and respect.”
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-lg">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                Established in November 2011 and approved by the All India Muslim Personal Law
                Board, Darul Qaza at SPAN Welfare Charitable Trust provides economical, timely, and
                thoughtful resolution of marital and property disputes as per Islamic principles.
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                Recognizing the community’s need for respectful mediation, SPAN collaborated with
                sister social organizations to sponsor Qazi training so families could access
                dependable religious guidance locally in Pune.
              </p>
              <div className="border-l-2 border-accent-cyan pl-md py-xs">
                <p className="font-body text-body-sm text-muted text-pretty">
                  <strong className="text-on-surface font-medium">Community Guidance Service:</strong>{' '}
                  Darul Qaza functions as a peaceful religious and community guidance forum within
                  SPAN Trust—focused on understanding and reconciliation rather than statutory
                  judicial authority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RiverDivider bgClass="bg-surface-ice" />

      {/* Areas of Guidance — 4 Open Columns */}
      <section
        id="areas-of-guidance"
        className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Areas of Guidance
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Documented Areas of Personal-Law &amp; Family Guidance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md lg:py-0 lg:pr-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Marriage-Related Matters
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Religious guidance on nikah obligations, marital rights and responsibilities, and
                constructive reconciliation between spouses.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">Family Concerns</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Calm, patient dialogue for households navigating misunderstandings, with referrals to
                Meezan Family Counselling where helpful.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">Inheritance Matters</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Clarification on Islamic inheritance principles, family shares, and ethical
                resolution of property matters among heirs.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:pl-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Personal-Law Questions
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Attentive religious counsel from the Qazi Sahib on related Muslim personal-law
                questions and mutual agreements.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Consultation Information — Open Typographic Rows */}
      <section id="consultation-info" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Consultation Information
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Visiting Hours, Appointments &amp; Confidentiality
              </h2>
              <p className="font-body text-body-md text-muted text-pretty">
                Consultations are conducted in person at the SPAN Trust premises in Pune to ensure
                privacy and attentive hearing. Visitors are advised to confirm Thursday availability
                before visiting.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-outline-subtle border-t border-b border-outline-subtle">
              <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm sm:gap-lg items-baseline">
                <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  Documented Day
                </span>
                <div className="sm:col-span-8 flex flex-col gap-xs">
                  <p className="font-headline text-headline-sm text-on-surface">Every Thursday</p>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Documented in Trust records (SWCT Report Slide 7) for weekly personal-law
                    consultations.
                  </p>
                </div>
              </div>

              <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm sm:gap-lg items-baseline">
                <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  Visiting Hours
                </span>
                <div className="sm:col-span-8 flex flex-col gap-xs">
                  <p className="font-headline text-headline-sm text-on-surface">
                    9:30 AM – 12:30 PM
                  </p>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Documented Thursday Qazi hours in SWCT Report Slide 7 (please confirm current
                    reception schedule with the Trust office before visiting).
                  </p>
                </div>
              </div>

              <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm sm:gap-lg items-baseline">
                <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  Fee Policy
                </span>
                <div className="sm:col-span-8 flex flex-col gap-xs">
                  <p className="font-headline text-headline-sm text-on-surface">Nominal Cost</p>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Documented in Trust records as available at nominal cost to help sustain the
                    Qazi’s services.
                  </p>
                </div>
              </div>

              <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm sm:gap-lg items-baseline">
                <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  Privacy
                </span>
                <div className="sm:col-span-8 flex flex-col gap-xs">
                  <p className="font-headline text-headline-sm text-on-surface">
                    Strictly Confidential
                  </p>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Discussions are held privately in person; no sensitive personal or family-case
                    details are collected through this website.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three-Step Process */}
      <section id="process" className="bg-surface-ice py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Three Simple Steps to Connect
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md md:py-0 md:pr-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">1</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">Visit SPAN</h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Come to the Darul Qaza at our Market Yard office during the designated Thursday
                  hours (9:30 AM – 12:30 PM, subject to office confirmation).
                </p>
              </div>
            </article>

            <article className="py-md md:py-0 md:px-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">2</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Share Your Concern
                </h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Explain your question or family situation respectfully in person to the Mufti /
                  Qazi Sahib without disclosing sensitive case details online beforehand.
                </p>
              </div>
            </article>

            <article className="py-md md:py-0 md:pl-xl flex flex-col gap-md">
              <span className="font-headline text-display-lg text-primary leading-none">3</span>
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">Seek Guidance</h3>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Receive thoughtful religious guidance based on applicable Islamic principles and
                  the circumstances of your matter.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Statutory Legal Distinction */}
      <section
        id="important-information"
        className="bg-gradient-to-b from-surface-sky/50 to-surface py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Important Information
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Religious Guidance &amp; Statutory Legal Matters
              </h2>
            </div>

            <div className="lg:col-span-7 border-l-2 border-accent-cyan pl-lg flex flex-col gap-md">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                Darul Qaza at SPAN Welfare Charitable Trust offers religious and personal-law
                guidance only. It is not a statutory court of law, does not exercise government
                judicial authority, and its guidance does not substitute for formal legal
                proceedings.
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                Specific legal matters requiring statutory or court-based advice, enforceable civil
                orders, or property registration must be addressed with a qualified legal
                professional or the appropriate statutory forum.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        title="Frequently Asked Questions"
        subtitle="Clear answers to help visitors prepare calmly before reaching out."
        items={[
          {
            question: 'Who can seek guidance at Darul Qaza?',
            answer:
              'Individuals, couples, and families from the community seeking respectful guidance on Muslim personal law, marital matters, or inheritance questions are welcome.',
            defaultOpen: true,
          },
          {
            question: 'Is my visit and conversation kept confidential?',
            answer:
              'Yes. Privacy and dignity are central to our service. We do not collect sensitive personal or family-case information through public website forms.',
          },
          {
            question: 'When are consultations available?',
            answer:
              'Per Trust documentation (SWCT Report Slide 7), the Qazi Sahib is available every Thursday between 9:30 AM and 12:30 PM. Visitors are advised to confirm with the Market Yard office prior to visiting.',
          },
          {
            question: 'Is there a fee for consultation?',
            answer:
              'Trust records note a nominal administrative fee to help cover the Qazi’s services, keeping the process economical and accessible.',
          },
          {
            question: 'How does this connect with Meezan Family Counselling?',
            answer:
              'Both initiatives share SPAN’s commitment to family wellbeing. Where ongoing family counselling is helpful, visitors may also connect with Meezan Family Counselling.',
          },
        ]}
      />

      {/* Visiting & Discreet Contact (No Public Case-Detail Form) */}
      <section
        id="visiting"
        className="bg-gradient-to-b from-surface-ice via-surface-sky to-surface-ice py-section-lg"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-md">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Contact &amp; Visiting Information
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Visit SPAN Trust in Pune
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              To protect your privacy, we do not ask for personal or family-case details online.
              Please confirm Thursday consultation availability at our Market Yard office.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-outline-subtle border-t lg:border-t-0 pt-lg lg:pt-0">
            <div className="pb-md sm:pb-0 sm:pr-lg flex flex-col gap-xs">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Address
              </span>
              <p className="font-body text-body-sm text-on-surface text-pretty">
                SPAN Welfare Charitable Trust
                <br />
                No. 21, Al-Ameen Society, Market Yard,
                <br />
                Pune 411037, Maharashtra
              </p>
            </div>

            <div className="pt-md sm:pt-0 sm:pl-lg flex flex-col gap-xs">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Schedule &amp; Reception
              </span>
              <p className="font-body text-body-sm text-muted text-pretty">
                Consultations: Thursdays, 9:30 AM – 12:30 PM (SWCT Report)
                <br />
                Trust Reception Phone: {SITE_CONFIG.contact.trustPhonePlaceholder}
                <br />
                Trust Email: {SITE_CONFIG.contact.trustEmailPlaceholder}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
