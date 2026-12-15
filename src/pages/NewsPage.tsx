import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { NEWS_UPDATES } from '../data/news';
import { usePageMeta } from '../utils/seo';

const CATEGORIES = ['All', 'Education', 'Welfare', 'Community Service'] as const;

export const NewsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  usePageMeta({
    title: 'News & Updates — SPAN Welfare Charitable Trust, Pune',
    description:
      'Official Trust notices, SPAN International Academy admissions links, scholarship updates, and weekly Darul Qaza guidance reminders.',
  });

  const filtered =
    selectedCategory === 'All'
      ? NEWS_UPDATES
      : NEWS_UPDATES.filter((n) => n.category === selectedCategory);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'News & Updates' }]}
        eyebrow="News & Updates"
        title="Trust Announcements"
        subtitle="Official notices, admissions windows, and community circulars published periodically as confirmed by SPAN management."
        compact
      />

      <section className="bg-surface py-section-lg">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <div className="flex flex-wrap items-center justify-between gap-md pb-lg border-b border-outline-subtle">
            <div className="flex flex-wrap items-center gap-sm" role="group" aria-label="Filter announcements by category">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`px-md py-xs rounded font-label text-label-sm transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-ice text-primary border border-outline-subtle hover:bg-surface-sky'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <span className="font-body text-body-sm text-muted">
              Showing {filtered.length} verified {filtered.length === 1 ? 'notice' : 'notices'}
            </span>
          </div>

          {filtered.length > 0 ? (
            <div className="flex flex-col divide-y divide-outline-subtle border-b border-outline-subtle">
              {filtered.map((item) => (
                <article
                  key={item.slug}
                  className="py-xl grid grid-cols-1 lg:grid-cols-12 gap-lg items-center"
                >
                  {item.photo && (
                    <div className="lg:col-span-3">
                      <img
                        src={item.photo}
                        alt={item.photoAlt || item.title}
                        className="w-full aspect-video object-cover rounded-lg"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className={`${item.photo ? 'lg:col-span-6' : 'lg:col-span-9'} flex flex-col gap-xs`}>
                    <div className="flex items-center gap-md">
                      <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                        {item.dateLabel}
                      </span>
                      <span className="font-body text-body-sm text-muted">{item.category}</span>
                    </div>
                    <h2 className="font-headline text-headline-sm text-on-surface">
                      <Link to={`/news/${item.slug}`} className="hover:text-primary">
                        {item.title}
                      </Link>
                    </h2>
                    <p className="font-body text-body-sm text-muted max-w-prose text-pretty">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="lg:col-span-3 flex lg:justify-end gap-md">
                    <Link
                      to={`/news/${item.slug}`}
                      className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    {item.externalUrl && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-xs font-label text-label-lg text-muted hover:text-primary"
                      >
                        <span>Portal</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-2xl text-center border-b border-outline-subtle">
              <p className="font-body text-body-md text-muted">
                No notices currently listed in this category. Select “All” to view active Trust
                announcements.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
