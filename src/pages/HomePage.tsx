import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { HeroSlideshow } from '../components/hero/HeroSlideshow';
import { RiverEcosystem } from '../components/ecosystem/RiverEcosystem';
import { RiverTimeline } from '../components/timeline/RiverTimeline';
import { RiverDivider } from '../components/layout/RiverDivider';
import { DocumentarySection } from '../components/shared/DocumentaryPlayer';
import { COMMUNITY_INITIATIVES, VISITOR_PATHWAYS } from '../data/institutions';
import { NEWS_UPDATES } from '../data/news';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const HomePage: React.FC = () => {
  usePageMeta({
    title: 'SPAN Welfare Charitable Trust — Pune (Est. 1991)',
    description:
      'Established in Pune in 1991, SPAN Welfare Charitable Trust sustains MCCI, SPAN International Academy, Darul Qaza, SPAN Nikah, family counselling, and student scholarships.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'NGO',
      name: SITE_CONFIG.trustName,
      foundingDate: '1991-04-30',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 21, Al-Ameen Society, Market Yard',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411037',
        addressCountry: 'IN',
      },
    },
  });

  return (
    <>
      {/* 1 & 2. Four-Institution Hero Slideshow (SPAN-01) */}
      <HeroSlideshow />

      {/* 3. Signature Four-Pillar River Ecosystem (SPAN-02) */}
      <RiverEcosystem />

      {/* 4. About SPAN Introduction (SPAN-04 + SPAN-01 Heritage) */}
      <section
        id="about-span"
        className="relative overflow-hidden bg-gradient-to-b from-white to-surface-ice py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-lg">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                About SPAN
              </span>
              <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                A Trust Built Around Real Needs.
              </h2>
              <p className="font-body text-body-lg text-muted max-w-prose text-pretty">
                Registered in Pune on 30 April 1991, SPAN Welfare Charitable Trust brings together
                education, personal-law guidance, free marriage information support, business
                mentorship, and essential welfare relief under one accountable roof.
              </p>
              <p className="font-body text-body-md text-muted max-w-prose text-pretty">
                Every program responds to a practical need voiced by families in our community—sustained
                quietly across decades rather than built for spectacle.
              </p>
              <div className="pt-xs">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-xs">
              <picture>
                <source srcSet="/assets/institutions/academy-gathering.webp" type="image/webp" />
                <img
                  src="/assets/institutions/academy-gathering.jpg"
                  alt="Founder Mr. Ross Masood Shaikh and Principal Ms. Sameera Shaikh with SPAN International Academy students in Pune"
                  className="w-full aspect-[4/3] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
              <span className="font-body text-body-sm text-muted">
                SPAN leadership with students in Pune · SPAN International Academy
              </span>
            </div>
          </div>
        </div>
      </section>

      <RiverDivider bgClass="bg-surface" />

      {/* 5. Historical Timeline — River of Time (SPAN-03) */}
      <RiverTimeline />

      {/* 6. Founder Introduction (SPAN-04) */}
      <section id="founder" className="bg-surface pt-2xl pb-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
            <div className="lg:col-span-4 flex flex-col gap-xs">
              <picture>
                <source srcSet="/assets/founder/ross-masood-shaikh.webp" type="image/webp" />
                <img
                  src="/assets/founder/ross-masood-shaikh.jpg"
                  alt="Mr. Ross Masood Shaikh, Founder of SPAN Welfare Charitable Trust"
                  className="w-full aspect-[3/4] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
              <span className="font-body text-body-sm text-muted">
                Mr. Ross Masood Shaikh presenting awards at SPAN International Academy, Pune
              </span>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-lg lg:pl-xl">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                The Founder
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Ross Masood Shaikh — An Engineer’s Dedication to Public Service
              </h2>
              <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
                “Stepping back from industry so that enterprise, education, and relief could serve
                the wider community.”
              </p>
              <p className="font-body text-body-md text-muted max-w-prose text-pretty">
                After earning his B.E. in Mechanical Engineering (1970, University of Madras), serving
                15 years at Thermax Ltd., and founding Ross Enterprises and Spantek Projects, Mr. Ross
                Masood Shaikh established SPAN Welfare Charitable Trust in 1991 alongside dedicated
                peers—and retired from business in 2000 to devote his energy to community institutions.
              </p>
              <div className="pt-xs">
                <Link
                  to="/about#founder"
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-surface-sky text-on-surface-sky border border-outline-subtle font-label text-label-lg transition-colors duration-state-change hover:bg-surface-ice focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <span>Read the Founder’s Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Additional Community Initiatives — Three Open Columns (SPAN-04) */}
      <section
        id="initiatives"
        className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-2xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Community Initiatives
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Everyday support for families, students, and livelihoods.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-muted text-pretty">
                Beyond our four institutional pillars, three ongoing community programs offer direct,
                confidential, and practical assistance across Pune.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-xl lg:gap-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl items-stretch">
            {COMMUNITY_INITIATIVES.map((item, idx) => (
              <article
                key={item.id}
                className={`flex flex-col gap-md ${
                  idx === 0 ? 'lg:pr-xl' : idx === 1 ? 'lg:px-xl' : 'lg:pl-xl'
                }`}
              >
                <img
                  src={item.photo}
                  alt={item.photoAlt}
                  className="w-full aspect-video rounded-lg object-cover"
                  loading="lazy"
                />
                <div className="flex-1 flex flex-col justify-between gap-md pt-xs">
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                      {item.eyebrow}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-md text-muted text-pretty">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <Link
                      to={item.route}
                      className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary transition-colors duration-state-change"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Visitor Assistance Directory (SPAN-04) */}
      <section id="directory" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Visitor Directory
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                What Brings You to SPAN Today?
              </h2>
              <p className="font-body text-body-md text-muted text-pretty">
                Select the area of support you are looking for to reach the right office,
                institution, or community desk directly.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-xl border-t border-outline-subtle">
              {VISITOR_PATHWAYS.map((pathway) => (
                <Link
                  key={pathway.title}
                  to={pathway.to}
                  className="group py-lg border-b border-outline-subtle flex items-center justify-between gap-md hover:bg-surface-ice px-sm -mx-sm rounded transition-colors duration-state-change"
                >
                  <div className="flex flex-col gap-xs">
                    <span className="font-headline text-headline-sm text-on-surface group-hover:text-primary">
                      {pathway.title}
                    </span>
                    <span className="font-body text-body-sm text-muted">{pathway.description}</span>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-secondary shrink-0 mt-xs group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Verified Institutional Impact (SPAN-04) */}
      <section
        id="impact"
        className="relative overflow-hidden bg-gradient-to-br from-primary-blue via-royal-blue to-primary-blue text-on-surface-deep py-section-lg"
      >
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-40 opacity-30"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-40 120 C 320 60, 680 150, 1040 90 C 1240 55, 1380 105, 1480 80"
            stroke="#7DD3FC"
            strokeWidth="2"
          />
          <path
            d="M-40 140 C 360 85, 720 165, 1080 110 C 1280 80, 1400 120, 1480 100"
            stroke="#00BCE4"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-2xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-sky-blue uppercase tracking-wider">
                Verified Impact
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-deep text-balance">
                Stewardship measured in continuity, not inflated claims.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-sm">
              <p className="font-body text-body-sm text-pale-sky-blue text-pretty">
                Figures below reflect verified Trust and SWCT Report records with explicit historical
                context. Cumulative current totals await formal audit verification.
              </p>
              <Link
                to="/impact"
                className="inline-flex items-center gap-xs font-label text-label-lg text-sky-blue hover:text-white self-start"
              >
                <span>View Verified Impact Records</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-xl lg:gap-y-0 lg:divide-x divide-sky-blue/30 pt-lg border-t border-sky-blue/30">
            <div className="flex flex-col gap-xs lg:pr-xl">
              <span className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface-deep tabular-nums">
                1988
              </span>
              <span className="font-label text-label-lg text-pale-sky-blue">
                Marriage Service Started
              </span>
              <span className="font-body text-body-sm text-pale-sky-blue">
                Continuous free matrimonial assistance since 1988 in Pune.
              </span>
            </div>

            <div className="flex flex-col gap-xs lg:px-xl">
              <span className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface-deep tabular-nums">
                1991
              </span>
              <span className="font-label text-label-lg text-pale-sky-blue">Trust Registered</span>
              <span className="font-body text-body-sm text-pale-sky-blue">
                Formally registered 30 April 1991 as a public charitable trust in Pune.
              </span>
            </div>

            <div className="flex flex-col gap-xs lg:px-xl">
              <span className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface-deep tabular-nums">
                2.25 ac
              </span>
              <span className="font-label text-label-lg text-pale-sky-blue">
                Pisoli Campus Land (2016)
              </span>
              <span className="font-body text-body-sm text-pale-sky-blue">
                Permanent Academy campus acquired through community donations &amp; Qarz-e-Hasna.
              </span>
            </div>

            <div className="flex flex-col gap-xs lg:pl-xl">
              <span className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface-deep tabular-nums">
                100%
              </span>
              <span className="font-label text-label-lg text-pale-sky-blue">
                First Grade X IGCSE (2020)
              </span>
              <span className="font-body text-body-sm text-pale-sky-blue">
                Inaugural 14-student cohort passed Pearson Edexcel IGCSE (R.M. Shaikh record).
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Historical Documentary & Stories */}
      <DocumentarySection />

      {/* 11. News & Updates (SPAN-04) */}
      <section id="news" className="bg-surface-ice py-section border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                News &amp; Updates
              </span>
              <h2 className="font-headline text-headline-md text-on-surface text-balance">
                Trust Announcements
              </h2>
              <p className="font-body text-body-sm text-muted text-pretty">
                Official notices, admissions windows, and community circulars published as needed.
              </p>
              <Link
                to="/news"
                className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary pt-xs"
              >
                <span>View All Updates</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-8 flex flex-col divide-y divide-outline-subtle border-y border-outline-subtle">
              {NEWS_UPDATES.map((item) => (
                <article
                  key={item.slug}
                  className="py-lg flex flex-col sm:flex-row sm:items-start justify-between gap-lg"
                >
                  <div className="flex flex-col gap-xs">
                    <div className="flex items-center gap-md">
                      <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                        {item.dateLabel}
                      </span>
                      <span className="font-body text-body-sm text-muted">{item.category}</span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      <Link to={`/news/${item.slug}`} className="hover:text-primary">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="font-body text-body-sm text-muted max-w-prose text-pretty">
                      {item.excerpt}
                    </p>
                  </div>
                  {item.externalUrl ? (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary shrink-0 pt-xs"
                    >
                      <span>View Details</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={`/news/${item.slug}`}
                      className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary shrink-0 pt-xs"
                    >
                      <span>Read Notice</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. Volunteer & Support (SPAN-04) */}
      <section
        id="volunteer"
        className="relative overflow-hidden bg-gradient-to-b from-white via-surface-ice to-surface-sky py-section-lg"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Volunteer &amp; Support
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Be Part of the Journey.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-xl lg:gap-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <div className="flex flex-col justify-between gap-lg lg:pr-2xl">
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Volunteer Your Time &amp; Expertise
                </h3>
                <p className="font-body text-body-md text-muted max-w-prose text-pretty">
                  Educators, counselors, healthcare professionals, and community mentors in Pune can
                  contribute directly to student guidance, scholarship reviews, and family welfare
                  programs.
                </p>
              </div>
              <div>
                <Link
                  to="/volunteer"
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
                >
                  <span>Apply as a Volunteer</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-lg lg:pl-2xl">
              <div className="flex flex-col gap-sm">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Support &amp; Partner with the Trust
                </h3>
                <p className="font-body text-body-md text-muted max-w-prose text-pretty">
                  Connect with our Market Yard office in Pune to support student scholarships,
                  medical relief, or institutional development with transparent charitable
                  stewardship.
                </p>
              </div>
              <div>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-surface text-primary border border-outline-subtle font-label text-label-lg transition-colors duration-state-change hover:bg-surface-ice focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <span>Contact the Trust</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
