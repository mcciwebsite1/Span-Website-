import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface HeroAction {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
  variant?: 'primary' | 'secondary';
}

interface PageHeroProps {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
  badgeText?: string;
  logo?: string;
  logoAlt?: string;
  title: string;
  subtitle?: string;
  heritageQuote?: string;
  image?: string;
  imageAlt?: string;
  actions?: HeroAction[];
  compact?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({
  breadcrumbs,
  eyebrow,
  badgeText,
  logo,
  logoAlt,
  title,
  subtitle,
  heritageQuote,
  image,
  imageAlt,
  actions,
  compact = false,
}) => {
  return (
    <section
      className={`relative overflow-hidden bg-surface-ice border-b border-outline-subtle ${
        compact ? 'min-h-[400px]' : 'min-h-[500px]'
      } flex items-center`}
    >
      {image ? (
        <>
          <img
            src={image}
            alt={imageAlt || title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-white/95 via-surface-ice/90 to-surface-sky/55"
            aria-hidden="true"
          />
        </>
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-b from-surface-sky via-surface-ice to-surface"
          aria-hidden="true"
        />
      )}

      {/* Restrained River Current Motif */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-24 opacity-60"
        viewBox="0 0 1440 96"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-20 68 C 320 28, 660 88, 1020 44 C 1220 20, 1360 58, 1460 38"
          stroke="#7DD3FC"
          strokeWidth="2"
        />
        <path
          d="M-20 80 C 340 42, 680 94, 1040 54 C 1240 32, 1380 68, 1460 48"
          stroke="#00BCE4"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-lg lg:px-xl py-section">
        <div className="max-w-2xl flex flex-col gap-lg">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-xs font-label text-label-sm text-muted">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="hover:text-primary transition-colors duration-state-change"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-cyan-text">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          {eyebrow && (
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              {eyebrow}
            </span>
          )}

          {badgeText && (
            <span className="inline-flex items-center gap-xs self-start px-md py-xs rounded-full bg-surface border border-outline-subtle font-label text-label-sm text-primary">
              {badgeText}
            </span>
          )}

          {logo && (
            <img
              src={logo}
              alt={logoAlt || title}
              className="h-14 w-auto object-contain self-start"
            />
          )}

          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-surface text-balance">
            {title}
          </h1>

          {heritageQuote && (
            <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
              {heritageQuote}
            </p>
          )}

          {subtitle && (
            <p className="font-body text-body-lg text-muted max-w-prose text-pretty">
              {subtitle}
            </p>
          )}

          {actions && actions.length > 0 && (
            <div className="pt-xs flex flex-wrap items-center gap-md">
              {actions.map((action) => {
                const isPrimary = action.variant !== 'secondary';
                const cls = isPrimary
                  ? 'inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2'
                  : 'inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-surface text-primary border border-outline-subtle font-label text-label-lg transition-colors duration-state-change hover:bg-surface-ice focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary';

                if (action.href && action.external) {
                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cls}
                    >
                      <span>{action.label}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  );
                }
                if (action.href) {
                  return (
                    <a key={action.label} href={action.href} className={cls}>
                      <span>{action.label}</span>
                    </a>
                  );
                }
                return (
                  <Link key={action.label} to={action.to || '/'} className={cls}>
                    <span>{action.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
