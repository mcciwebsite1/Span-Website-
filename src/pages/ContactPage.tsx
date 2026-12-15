import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { GeneralEnquiryForm } from '../components/forms/GeneralEnquiryForm';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';

export const ContactPage: React.FC = () => {
  usePageMeta({
    title: 'Contact & Get Involved — SPAN Welfare Charitable Trust, Pune',
    description:
      'Visit SPAN Welfare Charitable Trust at Al-Ameen Society, Market Yard, Pune 411037, reach institutional desks, prepare an enquiry, or volunteer.',
  });

  const departments = [
    { name: 'MCCI', desc: 'Business networking, entrepreneurship, and chamber connections.', to: '/initiatives/mcci', label: 'Visit Page →' },
    { name: 'SPAN International Academy', desc: 'Pre-Primary through Grade 10 (Pearson Edexcel IGCSE).', to: '/initiatives/span-international-academy', label: 'Visit Page →' },
    { name: 'Darul Qaza', desc: 'Religious guidance on Muslim personal law and family matters.', to: '/initiatives/darul-qaza', label: 'Visit Page →' },
    { name: 'SPAN Nikah', desc: 'Free marriage information service and office guidance.', to: '/initiatives/span-nikah', label: 'Visit Page →' },
    { name: 'Meezan', desc: 'Respectful family counselling and household dialogue.', to: '/initiatives/meezan', label: 'Explore →' },
    { name: 'Education Scholarships', desc: 'Eligibility, documents, and enquiry details for students.', to: '/initiatives/scholarships', label: 'View Details →' },
    { name: 'Community Welfare', desc: 'Medical aid and essential household assistance.', to: '/initiatives/community-welfare', label: 'Explore →' },
  ];

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact & Get Involved' }]}
        eyebrow="Contact & Get Involved"
        title="Connect With SPAN."
        subtitle="Reach the right Trust department in Pune, prepare a general enquiry, or explore ways to volunteer and support SPAN Welfare Charitable Trust’s community work."
        actions={[
          { label: 'Send General Enquiry', href: '#enquiry', variant: 'primary' },
          { label: 'Volunteer With SPAN', to: '/volunteer', variant: 'secondary' },
        ]}
        compact
      />

      {/* Contact Info — 4 Open Columns */}
      <section id="contact-info" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="max-w-2xl flex flex-col gap-sm mb-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Contact Information
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              SPAN Welfare Charitable Trust, Pune
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Serving Pune since 1991. Visitors are encouraged to confirm department schedules ahead
              of visiting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-subtle border-t border-outline-subtle pt-xl">
            <div className="py-md lg:py-0 lg:pr-xl flex flex-col gap-xs">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Office Address
              </span>
              <p className="font-body text-body-sm text-on-surface text-pretty">
                {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2},{' '}
                {SITE_CONFIG.address.cityPin}
              </p>
            </div>

            <div className="py-md lg:py-0 lg:px-xl flex flex-col gap-xs">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Trust Reception Phone
              </span>
              <p className="font-body text-body-sm text-muted text-pretty">
                {SITE_CONFIG.contact.trustPhonePlaceholder}. (Institutional lines: Academy +91
                8956712240 · SPAN Nikah +91 80874 44364 · MCCI +91 8421031687)
              </p>
            </div>

            <div className="py-md lg:py-0 lg:px-xl flex flex-col gap-xs">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Email
              </span>
              <p className="font-body text-body-sm text-muted text-pretty">
                {SITE_CONFIG.contact.trustEmailPlaceholder}. (MCCI: muslimchambers@gmail.com ·
                Academy: frontdesk@siaindia.com · SPAN Nikah: info@spannikah.com)
              </p>
            </div>

            <div className="py-md lg:py-0 lg:pl-xl flex flex-col gap-xs">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Department Schedules
              </span>
              <p className="font-body text-body-sm text-muted text-pretty">
                Darul Qaza: Thursdays 9:30 AM–12:30 PM (SWCT Report).{' '}
                {SITE_CONFIG.contact.visitingHoursPlaceholder}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Department Directory */}
      <section
        id="departments"
        className="bg-gradient-to-b from-surface-ice to-surface-sky py-section-lg border-b border-outline-subtle"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Direct Pathways
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Find the Right Department
              </h2>
              <p className="font-body text-body-md text-muted text-pretty">
                Connect directly with the SPAN institution or community initiative best suited to
                your need.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-outline-subtle border-t border-b border-outline-subtle">
              {departments.map((dept) => (
                <Link
                  key={dept.name}
                  to={dept.to}
                  className="group py-md grid grid-cols-1 sm:grid-cols-12 gap-xs sm:gap-md items-center"
                >
                  <span className="sm:col-span-4 font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                    {dept.name}
                  </span>
                  <span className="sm:col-span-6 font-body text-body-sm text-muted">
                    {dept.desc}
                  </span>
                  <span className="sm:col-span-2 sm:text-right font-label text-label-sm text-primary">
                    {dept.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* General Enquiry Form */}
      <section id="enquiry" className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                General Enquiry
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Send a Message to the Trust Office
              </h2>
              <p className="font-body text-body-md text-muted text-pretty">
                Use this brief form to prepare a general question or office appointment enquiry.
              </p>

              <div className="border-l-2 border-accent-cyan pl-md py-xs flex flex-col gap-xs mt-sm">
                <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
                  Privacy Notice
                </span>
                <p className="font-body text-body-sm text-muted text-pretty">
                  Please do not include sensitive medical, financial, matrimonial, or family-case
                  details in this online form.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-outline-subtle pt-lg lg:border-t-0 lg:pt-0">
              <GeneralEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Location Map & Directions */}
      <section id="location" className="bg-surface-ice py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-md">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Location
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Visit Our Market Yard Office in Pune
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              {SITE_CONFIG.address.short}
            </p>
            <div className="pt-xs">
              <a
                href={SITE_CONFIG.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
              >
                <span>Get Directions</span>
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="relative overflow-hidden rounded-lg border border-outline-subtle bg-surface h-[320px]"
              role="img"
              aria-label="Schematic location map of SPAN Welfare Charitable Trust at Al-Ameen Society, Market Yard, Pune 411037"
            >
              <svg
                className="w-full h-full"
                viewBox="0 0 640 320"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
              >
                <rect width="640" height="320" fill="#F0F9FF" />
                <path d="M-20 75 L 660 115" stroke="#BAE6FD" strokeWidth="10" />
                <path d="M-20 220 L 660 185" stroke="#BAE6FD" strokeWidth="12" />
                <path d="M165 -20 L 135 340" stroke="#BAE6FD" strokeWidth="10" />
                <path d="M445 -20 L 475 340" stroke="#BAE6FD" strokeWidth="14" />
                <path d="M290 95 L 315 205" stroke="#7DD3FC" strokeWidth="4" />
                <path d="M150 148 L 460 162" stroke="#7DD3FC" strokeWidth="4" />
                <rect
                  x="210"
                  y="112"
                  width="190"
                  height="78"
                  rx="6"
                  fill="#E0F2FE"
                  stroke="#7DD3FC"
                  strokeWidth="1.5"
                />
                <text x="175" y="68" fill="#526779" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
                  Market Yard Rd
                </text>
                <text x="458" y="255" fill="#526779" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
                  Gultekdi · Pune 411037
                </text>
                <circle cx="305" cy="151" r="22" fill="#00BCE4" fillOpacity="0.18" />
                <circle cx="305" cy="151" r="8" fill="#06448F" stroke="#FFFFFF" strokeWidth="2.5" />
                <rect x="206" y="100" width="198" height="28" rx="4" fill="#FFFFFF" stroke="#BAE6FD" />
                <text
                  x="305"
                  y="118"
                  textAnchor="middle"
                  fill="#102A43"
                  fontFamily="Manrope, sans-serif"
                  fontSize="11"
                  fontWeight="700"
                >
                  SPAN Trust · Al-Ameen Society
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer & Support Two-Column Section */}
      <section
        id="volunteer"
        className="bg-gradient-to-b from-surface-ice via-surface-sky to-surface-ice py-section-lg"
      >
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-outline-subtle">
          <article className="pb-xl lg:pb-0 lg:pr-2xl flex flex-col gap-lg">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Get Involved
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Volunteer With SPAN
              </h2>
            </div>
            <p className="font-body text-body-md text-muted text-pretty">
              SPAN’s community work relies on committed volunteers who contribute their time,
              organizational care, and professional expertise across our initiatives.
            </p>
            <div className="mt-auto pt-md">
              <Link
                to="/volunteer"
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors"
              >
                <span>Volunteer Information</span>
              </Link>
            </div>
          </article>

          <article className="pt-xl lg:pt-0 lg:pl-2xl flex flex-col gap-lg">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                Community Partnership
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">Support SPAN</h2>
            </div>
            <p className="font-body text-body-md text-muted text-pretty">
              Individuals and institutions wishing to support SPAN’s educational, counselling, or
              community welfare programmes are invited to connect directly with our Pune office. No
              online payment gateway or unverified bank details are published here.
            </p>
            <div className="mt-auto pt-md">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-surface text-primary border border-outline-subtle font-label text-label-lg hover:bg-surface-ice transition-colors"
              >
                <span>Enquire With the Trust</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
};
