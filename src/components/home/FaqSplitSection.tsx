import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { FaqAccordionList } from './FaqAccordionList';

export function FaqSplitSection() {
  const bookingUrl = siteConfig.brand.bookingUrl.trim();

  return (
    <Band tone="tinted" className="cv-auto">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-2 font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-dark sm:text-[2.75rem]">
            Common questions
          </h2>

          <div className="mt-7 rounded-[20px] border border-light-border bg-white p-6 shadow-sm">
            <p className="font-heading text-base font-bold text-dark">
              Still have questions?
            </p>
            <div className="mt-4">
              {bookingUrl ? (
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[12px] bg-dark px-5 py-2.5 text-xs font-semibold text-white hover:bg-dark-card"
                >
                  <Calendar className="h-3.5 w-3.5 text-cyan" />
                  <span>Book a call</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[12px] bg-dark px-5 py-2.5 text-xs font-semibold text-white hover:bg-dark-card"
                >
                  <Calendar className="h-3.5 w-3.5 text-cyan" />
                  <span>Book a call</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <FaqAccordionList items={siteConfig.faqs.slice(0, 6)} />
        </div>
      </div>
    </Band>
  );
}
