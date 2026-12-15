import React from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { RiverDivider } from '../components/layout/RiverDivider';
import { FaqAccordion } from '../components/shared/FaqAccordion';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const MeezanPage: React.FC = () => {
  usePageMeta({
    title: 'Meezan Family Counselling — SPAN Welfare Charitable Trust, Pune',
    description:
      'Family counselling initiative at SPAN Welfare Charitable Trust by Suhail Shaikh (Meezan), supporting households through calm dialogue and guidance.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Our Initiatives', to: '/initiatives' },
          { label: 'Meezan Family Counselling' },
        ]}
        badgeText="Community Service Initiative"
        title="Meezan Family Counselling."
        subtitle="Counselling in family matters by Suhail Shaikh (Meezan)—supporting respectful communication, household harmony, and thoughtful guidance within SPAN’s community framework."
        image="/assets/institutions/span-nikah-hero.webp"
        imageAlt="Quiet family consultation lounge for Meezan Family Counselling"
        actions={[
          { label: 'Consultation & Privacy', href: '#consultation', variant: 'primary' },
          { label: 'Related: Darul Qaza', to: '/initiatives/darul-qaza', variant: 'secondary' },
        ]}
      />

      {/* Introduction */}
      <section className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                About Meezan
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Thoughtful Guidance for Families Facing Difficult Conversations.
              </h2>
              <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
                “Balanced listening, patience, and dignity at the heart of every household conversation.”
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-lg">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                Included per Trust management guidance, Meezan Family Counselling offers families a
                calm, respectful setting to discuss marital and household matters with Mr. Suhail
                Shaikh (Meezan).
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                Alongside Darul Qaza’s religious dispute resolution and SPAN Nikah’s matrimonial
                support, Meezan reinforces SPAN’s commitment to strengthening family life in Pune.
              </p>
              <div className="border-l-2 border-accent-cyan pl-md py-xs">
                <p className="font-body text-body-sm text-muted text-pretty">
                  <strong className="text-on-surface font-medium">Scope Notice:</strong> Meezan
                  provides community family counselling and mediation support. It does not make
                  clinical psychiatric diagnoses or substitute for licensed medical/psychological
                  treatment or statutory legal representation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RiverDivider bgClass="bg-surface-ice" />

      {/* Open Columns: Focus Areas */}
      <section className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Areas of Support
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              How Meezan Supports Households
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md md:py-0 md:pr-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Family &amp; Marital Dialogue
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Facilitating calm, structured conversations between spouses and family members to
                address misunderstandings constructively.
              </p>
            </article>

            <article className="py-md md:py-0 md:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Discretion &amp; Trust
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                All discussions are handled privately in person; sensitive personal or family
                circumstances are never collected through public online forms.
              </p>
            </article>

            <article className="py-md md:py-0 md:pl-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Coordinated Pathways
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Where religious personal-law clarity is needed, families can seamlessly consult
                Darul Qaza at the same Trust office.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Consultation & Pending Details */}
      <section id="consultation" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-md">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Visiting &amp; Appointments
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Consultation Information
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Specific appointment schedules, counsellor credentials, and fee policies are awaiting
              management verification before publication.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-outline-subtle border-t border-b border-outline-subtle">
            <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm">
              <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Counsellor
              </span>
              <span className="sm:col-span-8 font-body text-body-sm text-on-surface">
                Mr. Suhail Shaikh (Meezan) — verified in management feedback; formal title &amp;
                qualifications pending confirmation.
              </span>
            </div>
            <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm">
              <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Schedule &amp; Booking
              </span>
              <span className="sm:col-span-8 font-body text-body-sm text-muted">
                Appointment days, hours, and booking desk details pending management confirmation.
                Please enquire via our Market Yard office.
              </span>
            </div>
            <div className="py-lg grid grid-cols-1 sm:grid-cols-12 gap-sm">
              <span className="sm:col-span-4 font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Location
              </span>
              <span className="sm:col-span-8 font-body text-body-sm text-on-surface">
                {SITE_CONFIG.address.short}
              </span>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        bgClass="bg-surface-ice"
        title="Frequently Asked Questions"
        subtitle="Clear boundaries and practical guidance before reaching out."
        items={[
          {
            question: 'Should I describe my family issue in an online form?',
            answer:
              'No. To protect your privacy, please do not submit sensitive personal or family-case details online. Use the Contact page only for general appointment routing.',
            defaultOpen: true,
          },
          {
            question: 'Is Meezan a medical or clinical therapy clinic?',
            answer:
              'No. Meezan provides community family counselling and mediation support within SPAN’s charitable framework, not clinical psychiatric or statutory legal services.',
          },
          {
            question: 'How do I confirm timings for a session?',
            answer:
              'Please reach out to the SPAN Trust office in Market Yard, Pune to confirm Mr. Suhail Shaikh’s current consultation schedule.',
          },
        ]}
      />

      <section className="bg-gradient-to-b from-surface-ice via-surface-sky to-surface-ice py-section-lg">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl flex flex-col lg:flex-row lg:items-center justify-between gap-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Discreet Office Enquiry
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Request Appointment Routing
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Connect with our Pune office for consultation availability without sharing private
              family details online.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors shrink-0"
          >
            <span>Contact Trust Office</span>
          </Link>
        </div>
      </section>
    </>
  );
};
