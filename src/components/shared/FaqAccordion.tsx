import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

interface FaqAccordionProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  items: FaqItem[];
  bgClass?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  eyebrow = 'Common Questions',
  title,
  subtitle,
  items,
  bgClass = 'bg-surface',
}) => {
  return (
    <section id="faq" className={`${bgClass} py-section-lg border-b border-outline-subtle`}>
      <div className="max-w-[1280px] mx-auto px-lg lg:px-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-md">
            <span className="font-label text-label-sm text-cyan-text uppercase tracking-wider">
              {eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {title}
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">{subtitle}</p>
          </div>

          <div className="lg:col-span-7 divide-y divide-outline-subtle border-t border-b border-outline-subtle">
            {items.map((item, idx) => (
              <details key={item.question} className="py-lg group" open={idx === 0 || item.defaultOpen}>
                <summary className="flex items-center justify-between gap-md cursor-pointer list-none font-headline text-headline-sm text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="w-5 h-5 text-primary shrink-0 transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="font-body text-body-sm text-muted mt-md text-pretty">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
