import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { VISITOR_PATHWAYS } from '../data/institutions';
import { usePageMeta } from '../utils/seo';

export const GetAssistancePage: React.FC = () => {
  usePageMeta({
    title: 'Get Assistance — SPAN Welfare Charitable Trust, Pune',
    description:
      'Find the exact SPAN Welfare Charitable Trust department or community programme in Pune for matrimonial guidance, family counselling, schooling, scholarships, MCCI, or volunteering.',
  });

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Get Assistance' }]}
        eyebrow="Visitor Assistance Directory"
        title="How SPAN Can Help You."
        subtitle="Select the area closest to your need to reach the right institution, desk, or visiting procedure directly."
        compact
      />

      <section className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-2xl divide-y md:divide-y-0 border-t border-outline-subtle">
            {VISITOR_PATHWAYS.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group py-xl border-b border-outline-subtle flex flex-col justify-between gap-md hover:bg-surface-ice px-sm -mx-sm transition-colors"
              >
                <div className="flex flex-col gap-xs">
                  <h2 className="font-headline text-headline-sm text-on-surface group-hover:text-primary">
                    {item.title}
                  </h2>
                  <p className="font-body text-body-sm text-muted text-pretty">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-xs font-label text-label-lg text-primary">
                  <span>Open Pathway</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
