'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';

export function IndustriesVerticalTabs() {
  const [selectedSlug, setSelectedSlug] = useState(siteConfig.industries[0].slug);
  const current =
    siteConfig.industries.find((i) => i.slug === selectedSlug) ??
    siteConfig.industries[0];

  return (
    <Band tone="tinted" id="who-we-serve">
      <div className="max-w-2xl">
        <Eyebrow>Who We Serve</Eyebrow>
        <h2 className="mt-2 font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-dark sm:text-[2.75rem]">
          Teams without full-time DevOps
        </h2>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          role="tablist"
          aria-label="Industries served"
          className="flex flex-wrap gap-2.5 lg:col-span-4 lg:flex-col"
        >
          {siteConfig.industries.map((ind) => {
            const isSelected = ind.slug === current.slug;
            return (
              <button
                key={ind.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(ind.slug)}
                className={`rounded-[16px] border px-5 py-4 text-left transition-all ${
                  isSelected
                    ? 'border-dark bg-dark text-white shadow-md'
                    : 'border-light-border bg-white text-dark hover:border-cyan-ink'
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                    isSelected ? 'text-cyan' : 'text-cyan-ink'
                  }`}
                >
                  {ind.eyebrow}
                </p>
                <p className="mt-1 font-heading text-base font-bold">
                  {ind.name}
                </p>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="flex flex-col justify-between rounded-[22px] border border-light-border bg-white p-6 shadow-sm sm:p-9 lg:col-span-8"
        >
          <div>
            <Eyebrow>{current.eyebrow}</Eyebrow>
            <h3 className="mt-2 font-heading text-2xl font-bold text-dark sm:text-3xl">
              {current.headline}
            </h3>

            <ul className="mt-6 space-y-3 border-t border-light-border pt-5">
              {current.commonGaps.slice(0, 3).map((gap) => (
                <li key={gap.area} className="flex items-start gap-3 text-sm">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-ink"
                  />
                  <div>
                    <span className="font-semibold text-dark">{gap.area}:</span>{' '}
                    <span className="text-ink-secondary">{gap.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-light-border pt-6">
            <TriggerAuditButton>Request an audit</TriggerAuditButton>
            <Link
              href={`/industries/${current.slug}`}
              className="font-mono text-xs font-semibold text-cyan-ink hover:underline"
            >
              {current.shortTitle} guide →
            </Link>
          </div>
        </div>
      </div>
    </Band>
  );
}
