import Link from 'next/link';
import { Check } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { TestimonialsCarouselClient } from './TestimonialsCarouselClient';

export function FoundingAccentBand() {
  const showStories =
    siteConfig.features.showTestimonials && siteConfig.testimonials.length > 0;
  const showStudies =
    siteConfig.features.showCaseStudies && siteConfig.caseStudies.length > 0;
  const program = siteConfig.operatingModel.foundingClientProgram;

  return (
    <Band tone="accent">
      {showStories ? (
        <TestimonialsCarouselClient stories={siteConfig.testimonials} />
      ) : (
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <svg
              viewBox="0 0 88 64"
              fill="none"
              aria-hidden="true"
              className="mb-3 h-10 w-14 text-dark/20"
            >
              <path
                d="M20 8C8 14 2 24 2 38V56H34V28H18C18 20 22 15 30 12L20 8ZM72 8C60 14 54 24 54 38V56H86V28H70C70 20 74 15 82 12L72 8Z"
                fill="currentColor"
              />
            </svg>
            <Eyebrow on="accent">{program.title}</Eyebrow>
            <h2 className="mt-2 font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-dark sm:text-[2.75rem]">
              First 3 to 5 clients
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-dark/90">
              {program.summary}
            </p>
            <div className="mt-6">
              <TriggerAuditButton variant="dark">
                Apply for a founding-client audit
              </TriggerAuditButton>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            {program.benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3.5 rounded-[16px] border border-dark/10 bg-white p-4 text-dark shadow-md"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-dark text-cyan">
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <p className="text-sm font-semibold text-dark">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {showStudies && (
        <div className="mt-10 grid grid-cols-1 gap-5 border-t border-dark/15 pt-10 md:grid-cols-3">
          {siteConfig.caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="rounded-[20px] bg-white p-6 text-dark shadow-lg transition-transform hover:-translate-y-1"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-ink">
                {cs.industry}
              </p>
              <h3 className="mt-2 font-heading text-lg font-bold">{cs.title}</h3>
              <p className="mt-2 text-xs text-ink-secondary">{cs.summary}</p>
            </Link>
          ))}
        </div>
      )}
    </Band>
  );
}
