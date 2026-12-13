'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';
import { useEnquiryModal } from '@/components/modals/EnquiryContext';

export function TestimonialsOrFoundingSection() {
  const { openModal } = useEnquiryModal();
  const [index, setIndex] = useState(0);

  const showTestimonials =
    siteConfig.features.showTestimonials && siteConfig.testimonials.length > 0;

  if (showTestimonials) {
    const items = siteConfig.testimonials;
    const current = items[index] ?? items[0];
    const total = String(items.length).padStart(2, '0');
    const currentNum = String(index + 1).padStart(2, '0');

    return (
      <div className="rounded-[12px] border border-hairline bg-white p-7 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Eyebrow>Client Feedback</Eyebrow>
          <span className="font-mono text-xs text-ink-muted">
            {currentNum} / {total}
          </span>
        </div>

        <blockquote className="mt-4 max-w-3xl text-lg font-medium leading-relaxed text-ink sm:text-xl">
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
          <div>
            <p className="text-sm font-semibold text-ink">{current.name}</p>
            <p className="text-xs text-ink-secondary">
              {current.role}, {current.company}
              {current.linkedinUrl ? (
                <>
                  {' '}
                  ·{' '}
                  <a
                    href={current.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-text hover:underline"
                  >
                    LinkedIn
                  </a>
                </>
              ) : null}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              {items.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`View quote ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-5 bg-accent' : 'w-2 bg-border-strong'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                setIndex((prev) => (prev - 1 + items.length) % items.length)
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-hairline text-ink hover:bg-soft"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setIndex((prev) => (prev + 1) % items.length)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-hairline text-ink hover:bg-soft"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Honest substitute while showTestimonials is false: Founding Client Program
  const program = siteConfig.operatingModel.foundingClientProgram;
  return (
    <div className="grid grid-cols-1 gap-8 rounded-[12px] border border-accent-border bg-white p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7">
        <Eyebrow>{program.title}</Eyebrow>
        <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-ink">
          Discounted audits for early clients
        </h2>
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-secondary">
          {program.summary}
        </p>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => openModal('Not sure')}
            className="rounded-[8px] bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Apply for a founding-client audit
          </button>
        </div>
      </div>

      <ul className="space-y-3 rounded-[10px] border border-hairline bg-soft p-5 lg:col-span-5">
        {program.benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2.5 text-sm text-ink">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" strokeWidth={2} />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
