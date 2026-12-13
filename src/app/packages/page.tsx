import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Ban } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { ClosingDarkBand } from '@/components/home/ClosingDarkBand';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Starter, Growth, and Advanced read-only cloud audit packages with written scope and one free revision.',
  alternates: { canonical: '/packages' },
};

export default function PackagesPage() {
  const showPrices = siteConfig.features.showPrices;
  const showPopularLabel = siteConfig.features.showPopularPackageLabel;

  return (
    <>
      {/* Light Architectural Hero */}
      <Band tone="light" innerClassName="pb-10 lg:pb-12">
        <div className="max-w-3xl">
          <Eyebrow>Packages & Scope</Eyebrow>
          <h1 className="mt-3 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-dark sm:text-5xl">
            Three fixed-price audit tiers
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            Written scope agreed before work starts. Access removed within 2 days of delivery.
          </p>
        </div>
      </Band>

      {/* Tinted 3-Column Pricing Cards (Middle Card Elevated) */}
      <Band tone="tinted">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {siteConfig.packages.map((pkg, idx) => {
            const isMiddle = idx === 1;
            const hasRealPrices =
              showPrices &&
              Boolean(pkg.priceFromInr?.trim() || pkg.priceFromUsd?.trim());

            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-[24px] border p-7 sm:p-8 ${
                  isMiddle
                    ? 'border-cyan bg-dark text-white shadow-2xl lg:-translate-y-2'
                    : 'border-light-border bg-white text-dark shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                        isMiddle ? 'text-cyan' : 'text-cyan-ink'
                      }`}
                    >
                      {pkg.timeline}
                    </p>
                    {isMiddle && showPopularLabel && (
                      <span className="rounded-full bg-cyan px-3 py-0.5 font-mono text-[10px] font-bold text-dark">
                        Most chosen
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-heading text-2xl font-bold">
                    {pkg.name}
                  </h2>
                  <p
                    className={`mt-1.5 text-xs ${
                      isMiddle ? 'text-ink-on-dark-muted' : 'text-ink-secondary'
                    }`}
                  >
                    {pkg.idealFor}
                  </p>

                  <div
                    className={`mt-5 border-y py-4 ${
                      isMiddle ? 'border-dark-border' : 'border-light-border'
                    }`}
                  >
                    {hasRealPrices ? (
                      <p className="font-mono text-2xl font-bold">
                        {pkg.priceFromInr || pkg.priceFromUsd}
                      </p>
                    ) : (
                      <p className="font-mono text-sm font-semibold text-amber">
                        {siteConfig.defaultPriceLabel}
                      </p>
                    )}
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isMiddle ? 'text-ink-on-dark-muted' : 'text-ink-body'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {pkg.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isMiddle ? 'text-cyan' : 'text-cyan-ink'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <TriggerAuditButton
                    variant={isMiddle ? 'primary' : 'dark'}
                    className="w-full"
                  >
                    Request an audit
                  </TriggerAuditButton>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center font-mono text-xs text-ink-secondary">
          {siteConfig.pricingFooterNote}
        </p>
      </Band>

      {/* Light: Single Canonical Exclusions Panel ("Not included") */}
      <Band tone="light">
        <div className="grid grid-cols-1 gap-8 rounded-[24px] border border-light-border bg-tinted/40 p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Scope Boundaries</Eyebrow>
            <h2 className="mt-2 font-heading text-2xl font-bold text-dark">
              What is not included
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Keeping audits strictly focused avoids noisy filler and guarantees clear ownership boundaries.
            </p>
            <Link
              href="/security"
              className="mt-5 inline-block font-mono text-xs font-semibold text-cyan-ink hover:underline"
            >
              Read data-handling rules →
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {siteConfig.notIncluded.map((ex: string) => (
              <li
                key={ex}
                className="flex items-start gap-2.5 rounded-[14px] border border-light-border bg-white p-4 text-sm text-dark"
              >
                <Ban className="mt-0.5 h-4 w-4 shrink-0 text-amber-ink" />
                <span>{ex}</span>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <ClosingDarkBand />
    </>
  );
}
