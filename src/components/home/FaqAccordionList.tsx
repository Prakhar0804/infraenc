'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@content/site.config';

export function FaqAccordionList({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-[18px] border border-light-border bg-white transition-colors"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-heading text-base font-bold text-dark">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-cyan-ink transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-light-border px-6 pt-3.5 pb-5 text-sm leading-relaxed text-ink-secondary">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

