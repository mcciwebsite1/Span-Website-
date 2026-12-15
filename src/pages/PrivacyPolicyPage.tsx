import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const PrivacyPolicyPage: React.FC = () => {
  usePageMeta({
    title: 'Privacy Policy — SPAN Welfare Charitable Trust, Pune',
    description:
      'Privacy and confidentiality commitments of SPAN Welfare Charitable Trust regarding general enquiries, matrimonial guidance, Darul Qaza, and counselling.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        eyebrow="Trust Governance"
        title="Privacy & Confidentiality"
        subtitle="How SPAN Welfare Charitable Trust protects visitor dignity and personal boundaries."
        compact
      />

      <section className="bg-surface py-section-lg">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl max-w-3xl flex flex-col gap-xl divide-y divide-outline-subtle">
          <div className="flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              1. Minimal Information Collection
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              This informational website does not collect matrimonial applicant bio-data, Darul Qaza
              dispute details, Meezan counselling records, or student financial documents online.
              Visitors are requested never to enter sensitive personal or family-case information
              into general enquiry fields.
            </p>
          </div>
          <div className="pt-lg flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              2. Independent Institutional Portals
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              External portals operated independently by SPAN institutions—including{' '}
              <a href={SITE_CONFIG.externalPortals.spanNikah} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                spannikah.com
              </a>
              ,{' '}
              <a href={SITE_CONFIG.externalPortals.academy} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                span-edu.in
              </a>
              , and{' '}
              <a href={SITE_CONFIG.externalPortals.mcci} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                muslimchambers.org
              </a>
              —maintain their own separate privacy policies and systems.
            </p>
          </div>
          <div className="pt-lg flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              3. Cookies &amp; Analytics
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              This website does not embed third-party advertising trackers. Embedded documentary
              playback uses privacy-enhanced YouTube embeds (`youtube-nocookie.com`) only when
              explicitly activated by clicking play.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
