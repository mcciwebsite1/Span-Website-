import React, { useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

interface DocumentarySectionProps {
  eyebrow?: string;
  title?: string;
  quote?: string;
  description?: string;
  caption?: string;
}

export const DocumentarySection: React.FC<DocumentarySectionProps> = ({
  eyebrow = 'Stories & Documentary',
  title = 'Three Decades in Pune, Told in Firsthand Voices.',
  quote = '“Preserving the lived memory of the families, teachers, and elders who shaped SPAN.”',
  description = 'Watch the historical narration by Trustee Mr. Suhail Bashir Ansari chronicling SPAN Welfare Charitable Trust’s early Pune years and the journey of SPAN International Academy.',
  caption = 'Historical SPAN Documentary — The Story of SPAN Schools (@ Faizan Ansari’s channel)',
}) => {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="documentary"
      className="bg-gradient-to-b from-surface-ice to-white py-section-lg border-b border-outline-subtle"
    >
      <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-md">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              {eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {title}
            </h2>
            <p className="font-heritage italic text-heritage-md text-secondary text-pretty">
              {quote}
            </p>
            <p className="font-body text-body-md text-muted text-pretty">{description}</p>
            <div className="pt-xs">
              <a
                href={SITE_CONFIG.externalPortals.documentaryYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-secondary transition-colors"
              >
                <span>Open Documentary on YouTube</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-xs">
            {!playing ? (
              <div className="relative aspect-video rounded-lg overflow-hidden bg-dark-navy">
                <picture>
                  <source srcSet="/assets/media/documentary-thumb.webp" type="image/webp" />
                  <img
                    src="/assets/media/documentary-thumb.jpg"
                    alt="Thumbnail for the historical SPAN Welfare Charitable Trust documentary film featuring Mr. Suhail Bashir Ansari"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-dark-navy/25 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label="Play SPAN Historical Documentary"
                    className="w-20 h-20 rounded-full bg-surface text-primary border-2 border-sky-blue shadow-sm flex items-center justify-center transition-transform duration-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                  >
                    <Play className="w-8 h-8 fill-primary ml-1" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative aspect-video rounded-lg overflow-hidden bg-dark-navy">
                <iframe
                  src={`${SITE_CONFIG.externalPortals.documentaryEmbed}&autoplay=1`}
                  title="SPAN Welfare Charitable Trust Historical Documentary"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <button
                  type="button"
                  onClick={() => setPlaying(false)}
                  aria-label="Close video and return to thumbnail"
                  className="absolute top-3 right-3 inline-flex items-center gap-xs px-sm py-xs rounded bg-dark-navy/80 text-white border border-sky-blue/40 font-label text-label-sm hover:bg-dark-navy"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            )}
            <div className="flex items-center justify-between gap-md pt-xs">
              <span className="font-body text-body-sm text-muted">{caption}</span>
              <span className="font-label text-label-sm text-cyan-text shrink-0">Archival Film</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

