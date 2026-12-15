import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

export const NotFoundPage: React.FC = () => {
  usePageMeta({
    title: 'Page Not Found — SPAN Welfare Charitable Trust',
    description: 'The requested page on SPAN Welfare Charitable Trust could not be found.',
  });

  return (
    <section className="py-section-lg bg-gradient-to-b from-surface-ice to-surface border-b border-outline-subtle">
      <div className="max-w-[1280px] mx-auto px-lg lg:px-xl flex flex-col items-start gap-lg">
        <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">404</span>
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface">
          Page Not Found
        </h1>
        <p className="font-body text-body-lg text-muted max-w-prose">
          The page you requested could not be found. Return to the homepage or browse our visitor
          assistance directory.
        </p>
        <div className="flex flex-wrap gap-md">
          <Link
            to="/"
            className="inline-flex items-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/get-assistance"
            className="inline-flex items-center gap-sm px-lg py-md rounded bg-surface text-primary border border-outline-subtle font-label text-label-lg hover:bg-surface-ice"
          >
            <span>Get Assistance</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
