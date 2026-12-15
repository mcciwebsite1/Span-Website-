import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const VolunteerPage: React.FC = () => {
  usePageMeta({
    title: 'Volunteer With SPAN — SPAN Welfare Charitable Trust, Pune',
    description:
      'Contribute your time, skills, and community stewardship to SPAN Welfare Charitable Trust initiatives in Pune.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Volunteer With SPAN' }]}
        eyebrow="Volunteerism"
        title="Join the SPAN Caravan."
        subtitle="Since 1988, SPAN’s Marriage Information Service, welfare desks, and institutional stewardship have grown through selfless volunteers who contribute time and expertise."
        compact
      />

      <section className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-md">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Areas of Contribution
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Ways Volunteers Support SPAN
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Management plans to provide a dedicated volunteer registration Google Form with basic
              details. Until that link is supplied, enquiries are coordinated via the Pune office.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-outline-subtle border-t border-b border-outline-subtle">
            <div className="py-lg flex flex-col gap-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Student Mentorship &amp; Scholarship Coordination
              </h3>
              <p className="font-body text-body-sm text-muted">
                Assisting with student academic guidance and reviewing educational support
                enquiries.
              </p>
            </div>
            <div className="py-lg flex flex-col gap-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Marriage Information Desk Support
              </h3>
              <p className="font-body text-body-sm text-muted">
                Welcoming visiting families in Pune and assisting with structured bio-data
                coordination.
              </p>
            </div>
            <div className="py-lg flex flex-col gap-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Professional &amp; Institutional Expertise
              </h3>
              <p className="font-body text-body-sm text-muted">
                Educators, engineers, healthcare professionals, and administrators supporting
                community initiatives on an honorary basis.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-ice py-section-lg">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="border-l-2 border-accent-cyan pl-lg py-sm flex flex-col gap-md max-w-2xl">
            <div className="flex items-center gap-sm">
              <Info className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-headline-sm text-on-surface">
                Volunteer Registration Form Link Pending
              </h2>
            </div>
            <p className="font-body text-body-md text-muted text-pretty">
              {SITE_CONFIG.contact.volunteerFormNote}
            </p>
            <div>
              <Link
                to="/contact#enquiry"
                className="inline-flex items-center justify-center px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors"
              >
                <span>Submit Volunteer Enquiry via Contact Page</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
