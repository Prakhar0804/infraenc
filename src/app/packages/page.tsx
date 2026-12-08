import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { FaqSection } from '@/components/sections/FaqSection';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Starter, Growth, and Advanced cloud infrastructure audit packages for SaaS and software teams of 5 to 100 people.',
  alternates: { canonical: '/packages' },
};

export default function PackagesPage() {
  const showPrices = siteConfig.features.showPrices;

  return (
    <>
      <Section>
        <Eyebrow>Scope &amp; Engagement Tiers</Eyebrow>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          Three audit scopes sized to your cloud footprint
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink-secondary">
          Every package covers all four core areas—Cost, Backups &amp; recovery,
          Monitoring &amp; alerts, and Reliability—with one fixed fee agreed upfront.
        </p>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {siteConfig.packages.map((pkg, idx) => (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between rounded-[6px] border p-6 sm:p-7 ${idx === 1
                  ? 'border-accent bg-elevated'
                  : 'border-hairline bg-elevated'
                }`}
            >
              <div>
                <div className="border-b border-hairline pb-4">
                  <span className="font-mono text-xs text-ink-muted">
                    {pkg.timeline}
                  </span>
                  <h2 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                    {pkg.name}
                  </h2>
                </div>

                <div className="mt-4 rounded-[4px] border border-hairline bg-paper px-3.5 py-2.5">
                  {showPrices && (pkg.priceUsd || pkg.priceInr) ? (
                    <p className="font-mono text-sm font-medium text-ink">
                      {[pkg.priceInr, pkg.priceUsd].filter(Boolean).join(' · ')}
                    </p>
                  ) : (
                    <p className="font-mono text-xs text-accent">
                      {siteConfig.defaultPriceLabel}
                    </p>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {pkg.summary}
                </p>
                <p className="mt-2 text-xs text-ink-muted">
                  <strong className="font-medium text-ink">Best fit:</strong>{' '}
                  {pkg.idealFor}
                </p>

                <div className="mt-5 border-t border-hairline pt-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
                    Scope
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-ink-secondary">
                    {pkg.scope.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="font-mono text-accent">—</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-hairline pt-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
                    Deliverables
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-ink">
                    {pkg.deliverables.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="font-mono text-accent">✓</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 pt-4">
                <Link
                  href="/request-audit"
                  className={`block w-full rounded-[5px] px-4 py-2.5 text-center text-sm font-medium transition-colors ${idx === 1
                      ? 'bg-accent text-white hover:bg-accent-hover'
                      : 'border border-border-strong bg-paper text-ink hover:bg-subtle'
                    }`}
                >
                  Request a quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-[6px] border border-hairline bg-subtle/50 p-6 lg:col-span-6">
            <Eyebrow>Not Included in Any Package</Eyebrow>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              {siteConfig.notIncluded.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="font-mono text-ink-muted">×</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[6px] border border-accent-border bg-accent-tint/60 p-6 lg:col-span-6">
            <Eyebrow>Founding Client Program &amp; Guarantee</Eyebrow>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {siteConfig.operatingModel.foundingClientProgram.description}
            </p>
            <p className="mt-4 border-t border-accent-border/70 pt-4 text-sm leading-relaxed text-ink">
              {siteConfig.operatingModel.satisfactionPolicy}
            </p>
          </div>
        </div>
      </Section>

      <Section noBorder>
        <FaqSection
          items={siteConfig.faqs}
          title="Questions about scope and fixed pricing"
        />
      </Section>
    </>
  );
}
