import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CURRENT_TRUSTEES, FOUNDING_TRUSTEES_1991 } from '../data/trustees';
import { usePageMeta } from '../utils/seo';

export const AboutPage: React.FC = () => {
  usePageMeta({
    title: 'About SPAN — SPAN Welfare Charitable Trust, Pune',
    description:
      'Origins of SPAN Welfare Charitable Trust (est. 1991), complete narrative of founder Mr. Ross Masood Shaikh, institutional philosophy, and the seven-member Board of Trustees.',
  });

  const officeBearers = CURRENT_TRUSTEES.filter((t) => t.group === 'office-bearer');
  const trustees = CURRENT_TRUSTEES.filter((t) => t.group === 'trustee');

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About SPAN' }]}
        eyebrow="About SPAN · Pune · Est. 1991"
        title="A Journey of Meaningful Service."
        heritageQuote="From neighborhood care in Pune to enduring institutions serving education, enterprise, and family life."
        image="/assets/institutions/academy-gathering.webp"
        imageAlt="SPAN Welfare Charitable Trust leadership with students in Pune"
        compact
      />

      {/* Origins & 1991 Charter */}
      <section id="our-story" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Rooted in community service, built to endure.
              </h2>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-lg">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                SPAN Welfare Charitable Trust began in Pune in 1988 when Mr. Ross Masood Shaikh and
                Mrs. Nadera Masood Shaikh started assisting families with marriage alliances from
                their bungalow porch on Sundays. As more families turned to them, Mrs. Nadera
                dedicated a one-bedroom ground-floor flat so visitors could meet with dignity and
                privacy.
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                Formally registered on 30 April 1991 alongside founding trustees Dr. Javed A. Shaikh,
                Mr. Kafeel A. Shaikh, and Mr. M. Zubair Shaikh, the Trust expanded into student
                scholarships, medical emergency aid, and employment referrals—later giving rise to
                Darul Qaza (November 2011), MCCI Pune (2011–12), and SPAN International Academy
                (2012).
              </p>

              <div className="pt-md border-t border-outline-subtle">
                <span className="block font-label text-label-sm text-cyan-text uppercase tracking-wider mb-sm">
                  Founding Trustees (30 April 1991)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
                  {FOUNDING_TRUSTEES_1991.map((ft) => (
                    <div key={ft.name} className="flex flex-col">
                      <span className="font-label text-label-lg text-on-surface">{ft.name}</span>
                      <span className="font-body text-body-sm text-muted">{ft.qualification}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Founder Narrative (R.M.Shaikh (1).doc) */}
      <section
        id="founder"
        className="bg-gradient-to-b from-surface-ice via-surface-sky to-surface-ice py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-xl">
              <div className="flex flex-col gap-xs">
                <picture>
                  <source srcSet="/assets/founder/ross-masood-shaikh.webp" type="image/webp" />
                  <img
                    src="/assets/founder/ross-masood-shaikh.jpg"
                    alt="Mr. Ross Masood Shaikh, Founder and Trustee of SPAN Welfare Charitable Trust"
                    className="w-full aspect-[3/4] object-cover rounded-lg"
                    loading="lazy"
                  />
                </picture>
                <span className="font-body text-body-sm text-muted">
                  Mr. Ross Masood Shaikh at SPAN International Academy, Pune
                </span>
              </div>

              <div className="flex flex-col gap-xs">
                <picture>
                  <source srcSet="/assets/institutions/academy-trophy.webp" type="image/webp" />
                  <img
                    src="/assets/institutions/academy-trophy.jpg"
                    alt="Mr. Ross Masood Shaikh presenting House Trophy to SPAN International Academy students"
                    className="w-full aspect-video object-cover rounded-lg"
                    loading="lazy"
                  />
                </picture>
                <span className="font-body text-body-sm text-muted">
                  Presenting awards to students at SPAN International Academy
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-xl lg:pl-xl">
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  The Founder
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  Mr. Ross Masood Shaikh
                </h2>
                <p className="font-body text-body-sm text-secondary">
                  Founder &amp; Trustee · Born December 1945 · B.E. Mechanical (1970)
                </p>
              </div>

              <div className="flex flex-col gap-lg divide-y divide-outline-subtle border-t border-outline-subtle pt-lg">
                <div className="pt-md first:pt-0 flex flex-col gap-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Upbringing &amp; Education
                  </h3>
                  <p className="font-body text-body-md text-muted text-pretty">
                    Born in December 1945, Mr. Ross Masood Shaikh was raised by parents who both
                    served as principals of Urdu D.Ed. training colleges. He completed his schooling
                    at Camp Education School (Marathi Medium, SSC 1963) and earned his Bachelor of
                    Engineering in Mechanical Engineering in 1970 from the University of Madras.
                  </p>
                </div>

                <div className="pt-lg flex flex-col gap-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Engineering Career at Thermax (1970–1985)
                  </h3>
                  <p className="font-body text-body-md text-muted text-pretty">
                    He served 15 years at Thermax Ltd. in Pune across planning, R&amp;D, design, and
                    servicing of process heat equipment. As project in-charge, he led designs for
                    a compact 2,000 kg/hr marine steam boiler for an Indian Navy frigate, a
                    truck-mounted 100 kg/sq. cm boiler for ONGC oil fields, and a containerised
                    steam boiler engineered for -40°C conditions in Siberia.
                  </p>
                </div>

                <div className="pt-lg flex flex-col gap-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Entrepreneurship &amp; Purpose
                  </h3>
                  <p className="font-body text-body-md text-muted text-pretty">
                    Guided from childhood by a quiet resolve to help working families—deepened
                    after performing Hajj in 1987—he founded Ross Enterprises (1987) to design and
                    manufacture industrial boilers and create dignified employment, followed by
                    Spantek Projects (food-processing equipment) and Paradise Food Products.
                  </p>
                </div>

                <div className="pt-lg flex flex-col gap-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Transition to Full-Time Community Service (2000–Present)
                  </h3>
                  <p className="font-body text-body-md text-muted text-pretty">
                    In 2000, he retired from business, handing Ross Enterprises to his sons and
                    Spantek to his uncle and nephew, to devote himself to community stewardship—guiding
                    SPAN’s marriage information center, Darul Qaza, MCCI Pune, book compilations
                    (*Simply Islam*, *Search*), and the establishment of SPAN International Academy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Philosophy — 4 Open Columns */}
      <section id="philosophy" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Our Philosophy
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Principles guiding every institution we steward.
            </h2>
            <p className="font-body text-body-sm text-muted">
              Editorial summary derived from SPAN Welfare Charitable Trust’s documented aims and
              operational approach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-xl lg:gap-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <div className="lg:pr-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">Accessibility</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Keeping essential welfare, marriage guidance, and educational pathways open and
                welcoming without unnecessary barriers.
              </p>
            </div>

            <div className="lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">Responsibility</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Managing Zakat, community donations, and confidential family matters with
                accountability and interest-free stewardship.
              </p>
            </div>

            <div className="lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">
                Community-Centred Service
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Responding to real needs in Pune—supporting dignity, education, and economic
                self-reliance over dependency.
              </p>
            </div>

            <div className="lg:pl-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">
                Long-Term Institution Building
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Building self-sustaining schools, chambers, and advisory centres designed to serve
                beyond any single individual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* River of Time Bridge */}
      <section
        id="history-bridge"
        className="relative overflow-hidden bg-gradient-to-r from-surface-ice via-surface-sky to-surface-ice py-section border-b border-outline-subtle"
      >
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-40 180 C 320 90, 640 240, 1020 120 C 1220 60, 1360 150, 1480 100"
            stroke="#7DD3FC"
            strokeWidth="28"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />
          <path
            d="M-40 180 C 320 90, 640 240, 1020 120 C 1220 60, 1360 150, 1480 100"
            stroke="#00BCE4"
            strokeWidth="2.5"
            strokeDasharray="10 8"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 max-w-[1280px] mx-auto px-lg lg:px-xl flex flex-col lg:flex-row lg:items-center justify-between gap-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Our History
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Trace the River of Time from 1988 to Present Day.
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Follow the scroll-driven River of Time on our homepage to see how each institution
              emerged across four decades.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/#timeline"
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
            >
              <span>Explore the Historical Timeline</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Board of Trustees — Open Portrait Gallery */}
      <section id="trustees" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-2xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Governance &amp; Stewardship
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Board of Trustees
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-muted text-pretty">
                SPAN Welfare Charitable Trust is guided by seven honorary trustees committed to
                continuity, accountability, and community service in Pune.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2xl">
            {/* Office Bearers */}
            <div className="flex flex-col gap-lg">
              <div className="border-b border-outline-subtle pb-sm">
                <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  Office Bearers
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl">
                {officeBearers.map((member) => (
                  <article key={member.id} className="flex flex-col gap-md">
                    {member.portrait ? (
                      <img
                        src={member.portrait}
                        alt={member.portraitAlt || member.name}
                        className="w-full aspect-[4/5] object-cover rounded-lg"
                        loading="lazy"
                      />
                    ) : (
                      <div className="aspect-[4/5] rounded-lg bg-gradient-to-b from-surface-ice to-surface-sky flex flex-col items-center justify-center p-lg text-center">
                        <span className="font-headline text-headline-lg text-secondary select-none">
                          {member.initials}
                        </span>
                        <span className="font-label text-label-sm text-muted mt-xs">
                          Portrait Pending
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col gap-xs">
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {member.name}
                      </h3>
                      <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                        {member.designation}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Trustees */}
            <div className="flex flex-col gap-lg">
              <div className="border-b border-outline-subtle pb-sm">
                <span className="font-label text-label-sm text-muted uppercase tracking-wider">
                  Trustees
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-xl">
                {trustees.map((member) => (
                  <article key={member.id} className="flex flex-col gap-md">
                    {member.portrait ? (
                      <img
                        src={member.portrait}
                        alt={member.portraitAlt || member.name}
                        className="w-full aspect-[4/5] object-cover object-top rounded-lg"
                        loading="lazy"
                      />
                    ) : (
                      <div className="aspect-[4/5] rounded-lg bg-gradient-to-b from-surface-ice to-surface-sky flex flex-col items-center justify-center p-lg text-center">
                        <span className="font-headline text-headline-lg text-secondary select-none">
                          {member.initials}
                        </span>
                        <span className="font-label text-label-sm text-muted mt-xs">
                          Portrait Pending
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col gap-xs">
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {member.name}
                      </h3>
                      <span className="font-label text-label-sm text-cyan-text">
                        {member.designation}
                      </span>
                      {member.note && (
                        <p className="font-body text-body-sm text-muted">{member.note}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-gradient-to-b from-white via-surface-ice to-surface-sky py-section-lg">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl text-center flex flex-col items-center gap-lg">
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance max-w-2xl">
            See how the Trust’s work continues across Pune.
          </h2>
          <p className="font-body text-body-lg text-muted max-w-prose text-pretty">
            Explore our four permanent institutions and community support programmes.
          </p>
          <div className="pt-xs">
            <Link
              to="/initiatives"
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
            >
              <span>Explore Our Initiatives</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

