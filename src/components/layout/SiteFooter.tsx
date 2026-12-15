import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../data/siteConfig';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="bg-surface-ice border-t border-outline-subtle py-2xl">
      <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-xl pb-xl border-b border-outline-subtle">
          <div className="md:col-span-4 flex flex-col gap-md">
            <Link
              to="/"
              aria-label="SPAN Welfare Charitable Trust — Home"
              className="self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
            >
              <picture>
                <source srcSet={SITE_CONFIG.logos.stackedLockup} type="image/webp" />
                <img
                  src={SITE_CONFIG.logos.stackedLockupFallback}
                  alt="SPAN Welfare Charitable Trust"
                  className="h-14 w-auto object-contain"
                  width={78}
                  height={56}
                />
              </picture>
            </Link>
            <p className="font-body text-body-sm text-muted text-pretty">
              {SITE_CONFIG.address.short}
            </p>
            <p className="font-body text-body-sm text-muted">
              Established {SITE_CONFIG.establishedYear} · Public Charitable Trust, Pune
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-sm">
            <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
              Trust &amp; Heritage
            </span>
            <Link to="/about" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              About SPAN
            </Link>
            <Link to="/about#founder" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              The Founder
            </Link>
            <Link to="/#timeline" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Historical Timeline
            </Link>
            <Link to="/impact" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Our Impact
            </Link>
            <Link to="/news" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              News &amp; Updates
            </Link>
          </div>

          <div className="md:col-span-3 flex flex-col gap-sm">
            <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
              Initiatives &amp; Support
            </span>
            <Link to="/initiatives/mcci" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              MCCI Pune
            </Link>
            <Link to="/initiatives/span-international-academy" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              SPAN International Academy
            </Link>
            <Link to="/initiatives/darul-qaza" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Darul Qaza
            </Link>
            <Link to="/initiatives/span-nikah" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              SPAN Nikah
            </Link>
            <Link to="/initiatives/meezan" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Meezan Family Counselling
            </Link>
            <Link to="/initiatives/scholarships" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Education Scholarships
            </Link>
            <Link to="/initiatives/community-welfare" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Community Welfare
            </Link>
          </div>

          <div className="md:col-span-3 flex flex-col gap-sm">
            <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
              Connect &amp; External Portals
            </span>
            <Link to="/get-assistance" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Get Assistance
            </Link>
            <Link to="/volunteer" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Volunteer With SPAN
            </Link>
            <Link to="/contact" className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change">
              Contact Trust Office
            </Link>
            <a
              href={SITE_CONFIG.externalPortals.academy}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change"
            >
              Academy Website (span-edu.in) ↗
            </a>
            <a
              href={SITE_CONFIG.externalPortals.spanNikah}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change"
            >
              SPAN Nikah (spannikah.com) ↗
            </a>
            <a
              href={SITE_CONFIG.externalPortals.mcci}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-muted hover:text-primary transition-colors duration-state-change"
            >
              MCCI (muslimchambers.org) ↗
            </a>
            <div className="pt-xs flex items-center gap-md">
              <Link to="/privacy-policy" className="font-body text-body-sm text-muted hover:text-primary">
                Privacy Policy
              </Link>
              <Link to="/terms" className="font-body text-body-sm text-muted hover:text-primary">
                Terms
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md">
          <p className="font-body text-body-sm text-muted">
            © SPAN Welfare Charitable Trust, Pune. Established {SITE_CONFIG.establishedYear}.
          </p>
          <p className="font-heritage italic text-body-sm text-secondary">
            Service flowing through generations.
          </p>
        </div>
      </div>
    </footer>
  );
};

