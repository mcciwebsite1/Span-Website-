import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { NEWS_UPDATES } from '../data/news';
import { usePageMeta } from '../utils/seo';

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = NEWS_UPDATES.find((n) => n.slug === slug);

  usePageMeta({
    title: article
      ? `${article.title} — SPAN Welfare Charitable Trust`
      : 'Notice Not Found — SPAN Welfare Charitable Trust',
    description: article?.excerpt || 'Trust announcements from SPAN Welfare Charitable Trust.',
  });

  if (!article) {
    return (
      <section className="py-section-lg bg-surface">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl flex flex-col gap-md">
          <h1 className="font-headline text-headline-lg text-on-surface">Announcement Not Found</h1>
          <p className="font-body text-body-md text-muted">
            The requested notice is not available or may have moved.
          </p>
          <Link to="/news" className="inline-flex items-center gap-xs font-label text-label-lg text-primary">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to News &amp; Updates</span>
          </Link>
        </div>
      </section>
    );
  }

  const related = NEWS_UPDATES.filter((n) => n.slug !== article.slug);

  return (
    <>
      <section className="bg-gradient-to-b from-surface-ice to-surface py-section border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-xs font-label text-label-sm text-muted mb-lg">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/news" className="hover:text-primary">News &amp; Updates</Link>
            <span aria-hidden="true">/</span>
            <span className="text-cyan-text">{article.category}</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-md">
            <div className="flex items-center gap-md">
              <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
                {article.dateLabel}
              </span>
              <span className="font-body text-body-sm text-muted">{article.category}</span>
            </div>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {article.title}
            </h1>
            <p className="font-body text-body-lg text-muted text-pretty">{article.excerpt}</p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-lg border-b border-outline-subtle">
        <div className="max-w-[1280px] mx-auto px-lg lg:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-lg">
            {article.photo && (
              <img
                src={article.photo}
                alt={article.photoAlt || article.title}
                className="w-full aspect-video object-cover rounded-lg"
              />
            )}
            <div className="flex flex-col gap-md">
              {article.body.map((para, i) => (
                <p key={i} className="font-body text-body-lg text-on-surface text-pretty">
                  {para}
                </p>
              ))}
            </div>

            <div className="pt-lg border-t border-outline-subtle flex flex-wrap items-center gap-md">
              {article.externalUrl && (
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-xs px-lg py-sm rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary"
                >
                  <span>{article.externalLabel || 'Open External Portal'}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {article.internalRoute && (
                <Link
                  to={article.internalRoute}
                  className="inline-flex items-center gap-xs px-lg py-sm rounded bg-surface-ice text-primary border border-outline-subtle font-label text-label-lg hover:bg-surface-sky"
                >
                  <span>{article.internalLabel || 'Related Page'}</span>
                </Link>
              )}
              <Link
                to="/news"
                className="inline-flex items-center gap-xs font-label text-label-lg text-muted hover:text-primary ml-auto"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to News</span>
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-md lg:border-l lg:border-outline-subtle lg:pl-xl">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              Other Trust Notices
            </span>
            <div className="flex flex-col divide-y divide-outline-subtle border-t border-outline-subtle">
              {related.map((rel) => (
                <Link key={rel.slug} to={`/news/${rel.slug}`} className="py-md group flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-muted">{rel.dateLabel}</span>
                  <span className="font-headline text-headline-sm text-on-surface group-hover:text-primary">
                    {rel.title}
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};
