import React from 'react';
import { ExternalLink } from 'lucide-react';

interface ExternalPortalCtaProps {
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
}

export const ExternalPortalCta: React.FC<ExternalPortalCtaProps> = ({
  eyebrow,
  title,
  description,
  buttonLabel,
  href,
}) => {
  return (
    <section className="bg-gradient-to-b from-surface-ice via-surface-sky to-surface-ice py-section-lg border-b border-outline-subtle">
      <div className="max-w-[1280px] mx-auto px-lg lg:px-xl flex flex-col lg:flex-row lg:items-center justify-between gap-xl">
        <div className="flex flex-col gap-sm max-w-2xl">
          <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
            {eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            {title}
          </h2>
          <p className="font-body text-body-md text-muted text-pretty">{description}</p>
        </div>
        <div className="shrink-0">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
          >
            <span>{buttonLabel}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
