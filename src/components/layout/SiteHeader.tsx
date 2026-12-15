import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, ExternalLink, Menu, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const PILLAR_LINKS = [
  { label: 'MCCI', sub: 'Muslim Chamber of Commerce & Industries', to: '/initiatives/mcci' },
  { label: 'SPAN International Academy', sub: 'Pre-Primary to Grade 10 · IGCSE', to: '/initiatives/span-international-academy' },
  { label: 'Darul Qaza', sub: 'Personal-Law & Dispute Resolution', to: '/initiatives/darul-qaza' },
  { label: 'SPAN Nikah', sub: 'Free Marriage Information Service', to: '/initiatives/span-nikah' },
];

const COMMUNITY_LINKS = [
  { label: 'Meezan Family Counselling', sub: 'Family & Household Guidance', to: '/initiatives/meezan' },
  { label: 'Education Scholarships', sub: 'Student Tuition & Aid', to: '/initiatives/scholarships' },
  { label: 'Community Welfare', sub: 'Medical & Relief Support', to: '/initiatives/community-welfare' },
];

const SEARCH_ITEMS = [
  { title: 'Home', desc: 'SPAN Welfare Charitable Trust overview, river ecosystem, and historical timeline', to: '/' },
  { title: 'About SPAN', desc: 'Trust origins (1991), founder Ross Masood Shaikh, philosophy, and Board of Trustees', to: '/about' },
  { title: 'Our Initiatives', desc: 'Overview of all four institutional pillars and three community initiatives', to: '/initiatives' },
  { title: 'MCCI', desc: 'Muslim Chamber of Commerce & Industries, Pune — enterprise & networking', to: '/initiatives/mcci' },
  { title: 'SPAN International Academy', desc: 'Pearson Edexcel IGCSE school (Pisoli & SPAN Stars NIBM)', to: '/initiatives/span-international-academy' },
  { title: 'Darul Qaza', desc: 'AIMPLB-approved marriage & property dispute resolution (Thursdays 9:30 AM–12:30 PM)', to: '/initiatives/darul-qaza' },
  { title: 'SPAN Nikah', desc: 'Free marriage information service since 1988', to: '/initiatives/span-nikah' },
  { title: 'Meezan Family Counselling', desc: 'Family counselling by Suhail Shaikh (Meezan)', to: '/initiatives/meezan' },
  { title: 'Education Scholarships', desc: 'Student fee, book, and uniform assistance', to: '/initiatives/scholarships' },
  { title: 'Community Welfare', desc: 'Medical aid, employment referrals, and literature', to: '/initiatives/community-welfare' },
  { title: 'Our Impact', desc: 'Verified historical milestones and Trust records', to: '/impact' },
  { title: 'News & Updates', desc: 'Trust notices, admissions desk, and announcements', to: '/news' },
  { title: 'Get Assistance', desc: 'Directory of SPAN services based on your need', to: '/get-assistance' },
  { title: 'Volunteer With SPAN', desc: 'Contribute time and expertise to SPAN initiatives', to: '/volunteer' },
  { title: 'Contact Us', desc: 'Market Yard Pune office address, directions, and general enquiry', to: '/contact' },
];

export const SiteHeader: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isInitiativesActive = location.pathname.startsWith('/initiatives');

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery('');
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const filteredSearch = query.trim()
    ? SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.desc.toLowerCase().includes(query.toLowerCase()),
      )
    : SEARCH_ITEMS.slice(0, 6);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-label text-sm xl:text-label-lg py-xs transition-colors duration-state-change ease-state-change whitespace-nowrap ${
      isActive
        ? 'text-primary border-b-2 border-accent-cyan'
        : 'text-on-surface hover:text-primary border-b-2 border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-subtle">
      <div className="max-w-[1280px] mx-auto px-md sm:px-lg xl:px-xl h-20 flex items-center justify-between gap-sm xl:gap-md">
        <Link
          to="/"
          className="inline-flex items-center gap-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
          aria-label="SPAN Welfare Charitable Trust Home"
        >
          <picture>
            <source srcSet={SITE_CONFIG.logos.horizontalLockup} type="image/webp" />
            <img
              src={SITE_CONFIG.logos.horizontalLockupFallback}
              alt="SPAN"
              className="h-9 xl:h-10 w-auto object-contain"
              width={132}
              height={40}
            />
          </picture>
          <span className="hidden 2xl:inline-block border-l border-outline-subtle pl-sm font-label text-label-sm text-muted tracking-wide">
            Welfare Charitable Trust
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-md xl:gap-lg">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About SPAN
          </NavLink>

          {/* Our Initiatives Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <div className="inline-flex items-center gap-xs">
              <NavLink
                to="/initiatives"
                className={`font-label text-sm xl:text-label-lg py-xs transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                  isInitiativesActive
                    ? 'text-primary border-b-2 border-accent-cyan'
                    : 'text-on-surface hover:text-primary border-b-2 border-transparent'
                }`}
              >
                Our Initiatives
              </NavLink>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-controls="initiatives-dropdown"
                aria-label="Toggle Our Initiatives menu"
                onClick={() => setDropdownOpen((v) => !v)}
                className="p-xs rounded text-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-state-change ${dropdownOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {dropdownOpen && (
              <div
                id="initiatives-dropdown"
                className="absolute left-0 top-full mt-sm w-[560px] bg-surface border border-outline-subtle rounded-lg p-lg shadow-lg z-50"
              >
                <div className="grid grid-cols-2 gap-xl divide-x divide-outline-subtle">
                  <div className="flex flex-col gap-sm pr-md">
                    <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                      Institutional Pillars
                    </span>
                    <div className="flex flex-col divide-y divide-outline-subtle">
                      {PILLAR_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="py-sm group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
                        >
                          <span className="font-label text-label-lg text-on-surface group-hover:text-primary">
                            {item.label}
                          </span>
                          <span className="font-body text-body-sm text-muted">{item.sub}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-sm pl-lg">
                    <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                      Community Initiatives
                    </span>
                    <div className="flex flex-col divide-y divide-outline-subtle">
                      {COMMUNITY_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="py-sm group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
                        >
                          <span className="font-label text-label-lg text-on-surface group-hover:text-primary">
                            {item.label}
                          </span>
                          <span className="font-body text-body-sm text-muted">{item.sub}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="pt-sm border-t border-outline-subtle">
                      <Link
                        to="/initiatives"
                        className="font-label text-label-sm text-primary hover:text-secondary"
                      >
                        View All Initiatives →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/impact" className={navLinkClass}>
            Our Impact
          </NavLink>
          <NavLink to="/news" className={navLinkClass}>
            News &amp; Updates
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-sm shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search SPAN website"
            aria-expanded={searchOpen}
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-ice text-primary border border-outline-subtle hover:bg-surface-sky transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <a
            href={SITE_CONFIG.externalPortals.spanNikah}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-xs px-sm xl:px-md py-sm rounded bg-surface-ice text-primary border border-outline-subtle font-label text-sm xl:text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-surface-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span>SPAN Nikah</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>

          <Link
            to="/get-assistance"
            className="hidden sm:inline-flex items-center justify-center gap-sm px-md xl:px-lg py-sm rounded bg-primary text-on-primary font-label text-sm xl:text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
          >
            <span>Get Assistance</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-ice text-primary border border-outline-subtle hover:bg-surface-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Quick Search Bar */}
      {searchOpen && (
        <div className="border-t border-outline-subtle bg-surface-ice">
          <div className="max-w-[1280px] mx-auto px-lg lg:px-xl py-md">
            <div className="flex items-center gap-sm border-b border-outline pb-sm">
              <Search className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SPAN institutions, scholarships, Darul Qaza, MCCI, or contact..."
                aria-label="Search SPAN website"
                className="w-full bg-transparent font-body text-body-md text-on-surface placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-xs text-muted hover:text-primary"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md pt-md">
              {filteredSearch.length > 0 ? (
                filteredSearch.map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(item.to);
                    }}
                    className="text-left py-xs border-b border-outline-subtle/70 hover:border-primary transition-colors"
                  >
                    <span className="block font-label text-label-lg text-primary">{item.title}</span>
                    <span className="block font-body text-body-sm text-muted">{item.desc}</span>
                  </button>
                ))
              ) : (
                <p className="font-body text-body-sm text-muted py-sm">
                  No matching section found. Visit{' '}
                  <Link to="/get-assistance" className="text-primary underline">
                    Get Assistance
                  </Link>{' '}
                  or{' '}
                  <Link to="/contact" className="text-primary underline">
                    Contact Us
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-subtle bg-surface max-h-[80vh] overflow-y-auto"
        >
          <div className="max-w-[1280px] mx-auto px-lg py-lg flex flex-col gap-md">
            <div className="flex flex-col divide-y divide-outline-subtle">
              <Link to="/" className="py-sm font-label text-label-lg text-on-surface hover:text-primary">
                Home
              </Link>
              <Link to="/about" className="py-sm font-label text-label-lg text-on-surface hover:text-primary">
                About SPAN
              </Link>
              <Link to="/initiatives" className="py-sm font-label text-label-lg text-on-surface hover:text-primary">
                Our Initiatives
              </Link>
              <div className="py-sm pl-md flex flex-col gap-xs">
                <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                  Institutional Pillars
                </span>
                {PILLAR_LINKS.map((item) => (
                  <Link key={item.to} to={item.to} className="py-xs font-body text-body-sm text-muted hover:text-primary">
                    {item.label}
                  </Link>
                ))}
                <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider pt-xs">
                  Community Initiatives
                </span>
                {COMMUNITY_LINKS.map((item) => (
                  <Link key={item.to} to={item.to} className="py-xs font-body text-body-sm text-muted hover:text-primary">
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link to="/impact" className="py-sm font-label text-label-lg text-on-surface hover:text-primary">
                Our Impact
              </Link>
              <Link to="/news" className="py-sm font-label text-label-lg text-on-surface hover:text-primary">
                News &amp; Updates
              </Link>
              <Link to="/contact" className="py-sm font-label text-label-lg text-on-surface hover:text-primary">
                Contact
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-sm pt-sm border-t border-outline-subtle">
              <a
                href={SITE_CONFIG.externalPortals.spanNikah}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-surface-ice text-primary border border-outline-subtle font-label text-label-lg"
              >
                <span>SPAN Nikah</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/get-assistance"
                className="inline-flex items-center justify-center gap-sm px-lg py-sm rounded bg-primary text-on-primary font-label text-label-lg"
              >
                <span>Get Assistance</span>
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};

