import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const TermsPage: React.FC = () => {
  usePageMeta({
    title: 'Terms & Disclosures — SPAN Welfare Charitable Trust, Pune',
    description:
      'Informational terms and institutional disclosures for SPAN Welfare Charitable Trust, Pune.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms & Disclosures' }]}
        eyebrow="Trust Governance"
        title="Terms & Trust Disclosures"
        subtitle="Clarifying the informational purpose of this website and the boundaries of SPAN’s community services."
        compact
      />

      <section className="bg-surface py-section-lg">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl max-w-3xl flex flex-col gap-xl divide-y divide-outline-subtle">
          <div className="flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              1. Informational Purpose
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              This website provides verified institutional overview, heritage, and contact pathways
              for {SITE_CONFIG.trustName} (registered {SITE_CONFIG.registeredDate}, Pune).
            </p>
          </div>
          <div className="pt-lg flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              2. Guidance &amp; Legal Distinction
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Darul Qaza and Meezan Family Counselling provide religious and community family
              guidance only. Neither acts as a statutory court of law, clinical medical practice, or
              substitute for qualified legal representation.
            </p>
          </div>
          <div className="pt-lg flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              3. Financial &amp; Registration Disclosures
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              SPAN Welfare Charitable Trust does not process online donations or publish bank
              account details on this site without explicit management authorization. Please contact
              the Pune office directly ({SITE_CONFIG.address.short}) for contribution guidance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
