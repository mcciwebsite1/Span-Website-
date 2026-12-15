import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { COMMUNITY_INITIATIVES, INSTITUTION_PILLARS } from '../data/institutions';
import { usePageMeta } from '../utils/seo';

export const InitiativesPage: React.FC = () => {
  usePageMeta({
    title: 'Our Initiatives — SPAN Welfare Charitable Trust, Pune',
    description:
      'Discover SPAN’s four institutional pillars (MCCI, SPAN International Academy, Darul Qaza, SPAN Nikah) and three community initiatives (Meezan, Scholarships, Community Welfare).',
  });

  return (
    <>
      {/* Page Opening */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-surface-ice to-surface-sky py-section border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-end">
            <div className="lg:col-span-8 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Our Initiatives · Institutional Directory
              </span>
              <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-surface text-balance">
                Different Needs. One Commitment.
              </h1>
              <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
                Four permanent institutional pillars and three community welfare programmes serving
                Pune with quiet consistency.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-sm lg:justify-end">
              <a
                href="#institutional-pillars"
                className="px-md py-sm rounded bg-surface border border-outline-subtle font-label text-label-sm text-primary hover:bg-surface-ice transition-colors"
              >
                Institutional Pillars
              </a>
              <a
                href="#community-initiatives"
                className="px-md py-sm rounded bg-surface border border-outline-subtle font-label text-label-sm text-primary hover:bg-surface-ice transition-colors"
              >
                Community Initiatives
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Group 1 — Four Institutional Pillars */}
      <section
        id="institutional-pillars"
        className="bg-surface py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Group 1 · Institutional Pillars
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Four Institutions Built to Serve Generations
            </h2>
          </div>

          <div className="flex flex-col gap-xl">
            {INSTITUTION_PILLARS.map((pillar, idx) => {
              const photoFirst = idx % 2 === 0;
              return (
                <React.Fragment key={pillar.id}>
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
                    <div className={`lg:col-span-6 ${photoFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                      <img
                        src={pillar.photo}
                        alt={pillar.photoAlt}
                        className="w-full aspect-video object-cover object-[50%_18%] rounded-lg"
                      />
                    </div>

                    <div
                      className={`lg:col-span-6 flex flex-col gap-md ${photoFirst ? 'lg:order-2' : 'lg:order-1'
                        }`}
                    >
                      <div className="flex items-center gap-md">
                        <img
                          src={pillar.logo}
                          alt={pillar.logoAlt}
                          className="h-12 w-auto max-w-[140px] object-contain shrink-0"
                        />
                        <div className="flex flex-col">
                          <h3 className="font-headline text-headline-md text-on-surface">
                            {pillar.name}
                          </h3>
                          <span className="font-label text-label-sm text-cyan-text">
                            {pillar.subtitle}
                          </span>
                        </div>
                      </div>
                      <p className="font-body text-body-md text-muted text-pretty">
                        {pillar.shortDesc}
                      </p>
                      <div className="pt-xs flex flex-wrap items-center gap-md">
                        <Link
                          to={pillar.route}
                          className="inline-flex items-center justify-center gap-sm px-lg py-sm rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
                        >
                          <span>Explore Institution</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        {pillar.externalUrl && (
                          <a
                            href={pillar.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary"
                          >
                            <span>{pillar.externalLabel || 'Official Website'}</span>
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>

                  {idx < INSTITUTION_PILLARS.length - 1 && (
                    <div className="h-14 flex items-center justify-center overflow-hidden" aria-hidden="true">
                      <svg
                        className="w-full max-w-3xl h-full"
                        viewBox="0 0 720 56"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <path
                          d={
                            idx % 2 === 0
                              ? 'M180 4 C 240 44, 480 12, 540 52'
                              : 'M540 4 C 480 44, 240 12, 180 52'
                          }
                          stroke="#7DD3FC"
                          strokeOpacity="0.45"
                          strokeWidth="14"
                          strokeLinecap="round"
                        />
                        <path
                          d={
                            idx % 2 === 0
                              ? 'M180 6 C 242 46, 482 14, 540 54'
                              : 'M540 6 C 482 46, 242 14, 180 54'
                          }
                          stroke="#00BCE4"
                          strokeOpacity="0.45"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* Group 2 — Community Initiatives */}
      <section
        id="community-initiatives"
        className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-2xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Group 2 · Community Initiatives
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Direct Support &amp; Welfare Directory
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-muted text-pretty">
                Ongoing Trust programmes offering confidential counselling, academic scholarships,
                and essential welfare relief.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-xl lg:gap-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl items-stretch">
            {COMMUNITY_INITIATIVES.map((item, idx) => (
              <article
                key={item.id}
                className={`flex flex-col justify-between gap-lg ${idx === 0 ? 'lg:pr-xl' : idx === 1 ? 'lg:px-xl' : 'lg:pl-xl'
                  }`}
              >
                <div className="flex flex-col gap-sm">
                  <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-md text-muted text-pretty">{item.description}</p>
                </div>
                <div>
                  <Link
                    to={item.route}
                    className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Support Pathways */}
      <section
        id="support-pathways"
        className="bg-gradient-to-b from-white to-surface-ice py-section-lg"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Guidance
              </span>
              <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Find the Right Support.
              </h2>
              <p className="font-body text-body-lg text-muted text-pretty">
                Unsure which institution or welfare desk to approach? Choose the pathway closest to
                your situation, or contact the Pune Trust office directly.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-xl divide-y divide-outline-subtle border-t border-outline-subtle">
              {[
                {
                  title: 'Schooling & Scholarships',
                  desc: 'Admissions at SPAN International Academy or tuition assistance.',
                  label: 'Go to Education Desk',
                  to: '/initiatives/scholarships',
                },
                {
                  title: 'Marriage & Family Guidance',
                  desc: 'Matrimonial profiles via SPAN Nikah, Darul Qaza, or Meezan counselling.',
                  label: 'Go to Family Desk',
                  to: '/initiatives/span-nikah',
                },
                {
                  title: 'Enterprise & Livelihood',
                  desc: 'Business networking through MCCI Pune or employment referrals.',
                  label: 'Go to Enterprise Desk',
                  to: '/initiatives/mcci',
                },
                {
                  title: 'General Trust Inquiry',
                  desc: 'Speak with our Pune office for medical aid or general guidance.',
                  label: 'Contact Trust Office',
                  to: '/contact',
                },
              ].map((row) => (
                <Link
                  key={row.title}
                  to={row.to}
                  className="group py-lg flex flex-col justify-between gap-sm hover:bg-surface-sky/35 px-sm -mx-sm transition-colors"
                >
                  <div className="flex flex-col gap-xs">
                    <span className="font-headline text-headline-sm text-on-surface group-hover:text-primary">
                      {row.title}
                    </span>
                    <span className="font-body text-body-sm text-muted">{row.desc}</span>
                  </div>
                  <span className="font-label text-label-sm text-primary inline-flex items-center gap-xs">
                    <span>{row.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
