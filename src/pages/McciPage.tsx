import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { RiverDivider } from '../components/layout/RiverDivider';
import { ExternalPortalCta } from '../components/shared/ExternalPortalCta';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const McciPage: React.FC = () => {
  usePageMeta({
    title: 'MCCI — SPAN Welfare Charitable Trust, Pune',
    description:
      'Muslim Chamber of Commerce & Industries (MCCI Pune), established out of SPAN Welfare Charitable Trust’s employment service to foster business networking and entrepreneurship.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Our Initiatives', to: '/initiatives' },
          { label: 'MCCI' },
        ]}
        logo={SITE_CONFIG.logos.mcci}
        logoAlt="Official MCCI Logo"
        title="Connecting Businesses. Creating Opportunities."
        subtitle="Established in Pune to unite traders, professionals, and entrepreneurs—fostering ethical commerce, mentorship, and shared economic resilience."
        image="/assets/institutions/mcci-hero.webp"
        imageAlt="Muslim Chamber of Commerce and Industries (MCCI) Pune Business Summit"
        actions={[
          {
            label: 'Visit MCCI Website',
            href: SITE_CONFIG.externalPortals.mcci,
            external: true,
            variant: 'primary',
          },
          {
            label: 'SPAN & MCCI Story',
            href: '#span-connection',
            variant: 'secondary',
          },
        ]}
      />

      {/* Shared Roots */}
      <section id="span-connection" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                About MCCI · Shared Roots
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                From Charitable Relief to Economic Self-Reliance.
              </h2>
              <p className="font-body text-body-lg text-on-surface text-pretty">
                Alongside SPAN Welfare Charitable Trust’s early scholarships and medical aid, the
                Trust operated an Employment Information Service—connecting graduates and youth
                with Pune industries and placement agencies.
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                As documented in SPAN’s Trust records, that employment initiative evolved into the
                Muslim Chamber of Commerce and Industries (MCCI) in Pune (initiated in 2011–12 from
                the SWCT office, and operating its independent chamber platform since 2017)—uniting
                MSMEs, startups, traders, and professionals.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-xs">
              <picture>
                <source srcSet="/assets/institutions/mcci-mentorship.webp" type="image/webp" />
                <img
                  src="/assets/institutions/mcci-mentorship.jpg"
                  alt="MCCI internship and entrepreneurship seminar at Poona College, Pune"
                  className="w-full aspect-[4/3] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
              <span className="font-body text-body-sm text-muted">
                MCCI Pune internship &amp; industry-academia gathering in Pune
              </span>
            </div>
          </div>
        </div>
      </section>

      <RiverDivider bgClass="bg-surface-ice" />

      {/* Mandatory 4-Column Open Layout (Section 8.3) */}
      <section
        id="focus-areas"
        className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Areas of Focus
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              How MCCI Supports Enterprise in Pune
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-xl lg:gap-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="lg:pr-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">Business Networking</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Bringing traders, manufacturers, and service providers together through structured
                forums, trade summits, and dialogue.
              </p>
            </article>

            <article className="lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">
                Entrepreneurship Development
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Encouraging emerging founders and MSMEs with practical mentorship, compliance
                workshops, and industrial perspective.
              </p>
            </article>

            <article className="lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">
                Professional Connections
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Bridging experienced industry leaders with younger professionals, internships, and
                job placement opportunities in Pune.
              </p>
            </article>

            <article className="lg:pl-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">Collective Growth</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Advancing inclusive economic resilience and ethical business practices that benefit
                the wider community.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Open Institutional Photo Gallery */}
      <section id="gallery" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-2xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Institutional Gallery
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Moments of Dialogue &amp; Enterprise
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-sm text-muted text-pretty">
                Authentic photographs from MCCI Pune Business Summit and institutional forums.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-xs">
              <picture>
                <source srcSet="/assets/institutions/mcci-dialogue.webp" type="image/webp" />
                <img
                  src="/assets/institutions/mcci-dialogue.jpg"
                  alt="MCCI Pune Business Summit participants and business owners"
                  className="w-full aspect-[16/10] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
              <span className="font-body text-body-sm text-muted">
                Participants at MCCI Business Summit in Pune
              </span>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-xs">
              <picture>
                <source srcSet="/assets/institutions/mcci-forum.webp" type="image/webp" />
                <img
                  src="/assets/institutions/mcci-forum.jpg"
                  alt="MCCI Pune forum keynote speaker addressing members"
                  className="w-full aspect-[4/3] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
              <span className="font-body text-body-sm text-muted">
                Keynote address at MCCI Pune forum · Office: Al-Ameen Society, Market Yard
                (muslimchambers@gmail.com)
              </span>
            </div>
          </div>
        </div>
      </section>

      <ExternalPortalCta
        eyebrow="Independent Institutional Portal"
        title="Continue to the Official MCCI Website"
        description="For chamber membership, trade services, leadership details, and current MCCI Pune events, visit the dedicated MCCI website directly."
        buttonLabel="Visit MCCI Website"
        href={SITE_CONFIG.externalPortals.mcci}
      />
    </>
  );
};
