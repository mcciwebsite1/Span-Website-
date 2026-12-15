import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { RiverDivider } from '../components/layout/RiverDivider';
import { DocumentarySection } from '../components/shared/DocumentaryPlayer';
import { ExternalPortalCta } from '../components/shared/ExternalPortalCta';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const AcademyPage: React.FC = () => {
  usePageMeta({
    title: 'SPAN International Academy — SPAN Welfare Charitable Trust, Pune',
    description:
      'Pearson Edexcel IGCSE English-medium school in Pune combining academic clarity with Islamic values (Pisoli campus & SPAN Stars Pre-Primary, NIBM Road).',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Our Initiatives', to: '/initiatives' },
          { label: 'SPAN International Academy' },
        ]}
        logo={SITE_CONFIG.logos.academy}
        logoAlt="Official SPAN International Academy Logo"
        title="Education That Builds More Than Academic Results."
        subtitle="Managed by SPAN Welfare Charitable Trust in Pune, SPAN International Academy guides learners from Pre-Primary through Grade 10 on the Pearson Edexcel IGCSE pathway—uniting academic excellence with enduring moral character."
        image="/assets/institutions/academy-hero.webp"
        imageAlt="Students at SPAN International Academy, Pune"
        actions={[
          {
            label: 'Visit Academy Website',
            href: SITE_CONFIG.externalPortals.academy,
            external: true,
            variant: 'primary',
          },
          {
            label: 'Our Journey',
            href: '#academy-journey',
            variant: 'secondary',
          },
        ]}
      />

      {/* About the Academy */}
      <section id="about-academy" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                About the Academy
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                International Academics Rooted in Moral Character.
              </h2>
              <p className="font-body text-body-lg text-on-surface text-pretty">
                Operated on a self-sustained, interest-free basis under SPAN Welfare Charitable
                Trust, SPAN International Academy serves Nursery to Grade 10 at its Pisoli campus
                alongside the SPAN Stars Pre-Primary branch on NIBM Road.
              </p>
              <p className="font-body text-body-md text-muted text-pretty">
                Affiliated with Pearson Edexcel IGCSE, the curriculum integrates sciences,
                languages, STEM learning, and communication skills with Quran, Arabic, Islamic
                Studies, and ethical responsibility.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-xs">
              <picture>
                <source srcSet="/assets/institutions/academy-classroom.webp" type="image/webp" />
                <img
                  src="/assets/institutions/academy-classroom.jpg"
                  alt="Students learning in the science laboratory at SPAN International Academy, Pune"
                  className="w-full aspect-[4/3] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
              <span className="font-body text-body-sm text-muted">
                Science laboratory learning session at SPAN International Academy, Pune
              </span>
            </div>
          </div>
        </div>
      </section>

      <RiverDivider bgClass="bg-surface-ice" />

      {/* 4 Open Columns — Educational Philosophy */}
      <section
        id="philosophy"
        className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Educational Philosophy
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Four Pillars Shaping Every Learner.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <article className="py-md lg:py-0 lg:pr-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">Knowledge to learn.</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Inquiry-driven learning built around the Pearson Edexcel IGCSE framework from
                Pre-Primary through Grade 10.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">Discipline to grow.</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Consistent study habits, personal responsibility, and respectful conduct cultivated
                across daily school life.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:px-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">
                Confidence to participate.
              </h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Encouraging students to think critically, articulate ideas clearly, and engage the
                wider world with poise.
              </p>
            </article>

            <article className="py-md lg:py-0 lg:pl-xl flex flex-col gap-sm">
              <h3 className="font-headline text-headline-sm text-primary">Values to contribute.</h3>
              <p className="font-body text-body-sm text-muted text-pretty">
                Grounding academic growth in Quranic principles, ethical awareness, and service to
                community.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Historical Development */}
      <section id="academy-journey" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                The Academy’s Journey
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                From Early Classrooms to a Permanent Pune Campus.
              </h2>
              <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
                “Steady growth shaped by teachers, parents, and community stewardship.”
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-lg">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                Responding to parents’ requests and guided early on by Oasis International School
                (Bengaluru), Mr. Ross Masood Shaikh—together with Ms. Farha Suhail Shaikh and Ms.
                Sameera Nadeem Shaikh—established the Academy without interest-bearing loans, with
                trustees and management serving on an honorary basis.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-outline-subtle border-t border-outline-subtle pt-lg">
                <div className="pb-md sm:pb-0 sm:pr-lg flex flex-col gap-xs">
                  <span className="font-headline text-headline-sm text-primary">2012 – 2013</span>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Began with 50 students (Nursery–Grade II) near NIBM, then expanded to
                    Kausarbaugh with 165 students.
                  </p>
                </div>
                <div className="py-md sm:py-0 sm:px-lg flex flex-col gap-xs">
                  <span className="font-headline text-headline-sm text-primary">2016 – 2018</span>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    Purchased 2.25 acres in Pisoli (2016) and commenced campus construction (2018)
                    as enrolment reached ~480 students.
                  </p>
                </div>
                <div className="pt-md sm:pt-0 sm:pl-lg flex flex-col gap-xs">
                  <span className="font-headline text-headline-sm text-primary">2020 – 2021</span>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    First 14-student Grade X batch achieved 100% IGCSE pass (2020); shifted to
                    Pisoli campus in June 2021 while keeping SPAN Stars.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus & Learning Gallery */}
      <section id="gallery" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-2xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Campus &amp; Learning Environment
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Spaces Built for Focus &amp; Growth
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-sm text-muted text-pretty">
                Pisoli Campus (Survey #15/10, Jagdamba Road) &amp; SPAN Stars Pre-Primary (Kumar
                Pushpak, NIBM Road).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-xs">
              <picture>
                <source srcSet="/assets/institutions/academy-trophy.webp" type="image/webp" />
                <img
                  src="/assets/institutions/academy-trophy.jpg"
                  alt="Founder Mr. Ross Masood Shaikh presenting House Trophy to SPAN International Academy students"
                  className="w-full aspect-[16/10] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
              <span className="font-body text-body-sm text-muted">
                Student assembly and House Trophy presentation at SPAN International Academy
              </span>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-xs">
              <picture>
                <source srcSet="/assets/institutions/academy-gathering.webp" type="image/webp" />
                <img
                  src="/assets/institutions/academy-gathering.jpg"
                  alt="Mr. Ross Masood Shaikh and Principal Ms. Sameera Nadeem Shaikh with students"
                  className="w-full aspect-[4/3] object-cover rounded-lg"
                  loading="lazy"
                />
              </picture>
              <span className="font-body text-body-sm text-muted">
                Leadership and students · School hours Mon–Sat, 8:00 AM–3:00 PM
              </span>
            </div>
          </div>
        </div>
      </section>

      <DocumentarySection
        eyebrow="Archival Feature"
        title="The Academy’s Story in Motion"
        quote="“Educating a generation with clarity of mind and strength of character.”"
        description="Hear Trustee & Chairman Mr. Suhail Bashir Ansari narrate how parents, donors, and volunteers built SPAN International Academy from its first bungalow classrooms to Pisoli."
      />

      <ExternalPortalCta
        eyebrow="Official School Portal"
        title="Continue to the SPAN International Academy Website"
        description="For curriculum details, admissions enquiries, and campus contact information (+91 8956712240 / frontdesk@siaindia.com), visit the official Academy website."
        buttonLabel="Visit Academy Website"
        href={SITE_CONFIG.externalPortals.academy}
      />
    </>
  );
};
