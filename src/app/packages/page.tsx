import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { PackagesComparison } from '@/components/sections/PackagesComparison';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Starter, Growth, and Advanced cloud audit scopes for 5–100 person software teams, plus explicit scope exclusions.',
  alternates: { canonical: '/packages' },
};

export default function PackagesPage() {
  return (
    <>
      <Section tone="soft" className="bg-cloud-grid">
        <Eyebrow>Packages</Eyebrow>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          Three audit scopes sized to your cloud footprint
        </h1>
        <p className="mt-3 max-w-[58ch] text-base text-ink-secondary">
          All four pillars included. Fixed fee agreed in writing before work starts.
        </p>
        <div className="mt-6">
          <OpenAuditButton>Request an audit</OpenAuditButton>
        </div>
      </Section>

      <Section tone="white">
        <PackagesComparison />
      </Section>

      <Section tone="soft">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[12px] border border-hairline bg-white p-6 lg:col-span-6">
            <Eyebrow>Not included</Eyebrow>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              {siteConfig.notIncluded.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="font-mono text-ink-muted">×</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-hairline pt-3 text-xs font-medium text-ink">
              {siteConfig.postAuditNote}
            </p>
          </div>

          <div className="rounded-[12px] border border-accent-border bg-accent-tint p-6 lg:col-span-6">
            <Eyebrow>Founding Client Program &amp; Policy</Eyebrow>
            <p className="mt-3 text-sm text-ink">
              {siteConfig.operatingModel.foundingClientProgram.summary}
            </p>
            <p className="mt-4 border-t border-accent-border pt-3 text-sm font-medium text-ink">
              {siteConfig.operatingModel.satisfactionPolicy}
            </p>
            <p className="mt-3 text-xs text-ink-secondary">
              For access rules, see{' '}
              <Link href="/security" className="editorial-link text-ink">
                Security &amp; data handling
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white" noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-hairline bg-soft p-6">
          <p className="text-xl font-bold text-ink">Not sure which tier fits?</p>
          <div className="flex flex-wrap gap-3">
            <OpenAuditButton>Request an audit</OpenAuditButton>
            <Link
              href="/contact"
              className="rounded-[8px] border border-border-strong bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink"
            >
              Book a free 15-minute call
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
