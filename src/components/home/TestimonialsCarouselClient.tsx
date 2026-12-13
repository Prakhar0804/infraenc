'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TestimonialItem } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Band';

export function TestimonialsCarouselClient({
  stories,
}: {
  stories: TestimonialItem[];
}) {
  const [idx, setIdx] = useState(0);
  const current = stories[idx] ?? stories[0];
  const paddedIndex = String(idx + 1).padStart(2, '0');
  const paddedTotal = String(stories.length).padStart(2, '0');

  return (
    <div className="rounded-[24px] border border-dark/15 bg-white p-7 text-dark shadow-xl sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-border pb-4">
        <Eyebrow>Client Stories</Eyebrow>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-ink-secondary tabular-nums">
            {paddedIndex} / {paddedTotal}
          </span>
          <button
            type="button"
            aria-label="Previous client story"
            onClick={() => setIdx((p) => (p - 1 + stories.length) % stories.length)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-light-border hover:border-dark"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next client story"
            onClick={() => setIdx((p) => (p + 1) % stories.length)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-light-border hover:border-dark"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <blockquote className="mt-6 font-heading text-xl leading-snug font-semibold text-dark sm:text-2xl">
        &ldquo;{current.quote}&rdquo;
      </blockquote>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
        <p>
          <span className="font-semibold text-dark">{current.name}</span> ·{' '}
          {current.role}, {current.company}
        </p>
        {current.linkedinUrl && (
          <a
            href={current.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-cyan-ink hover:underline"
          >
            LinkedIn ↗
          </a>
        )}
      </div>
    </div>
  );
}

