import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { StickyAuditStory } from '@/components/home/StickyAuditStory';
import { SecurityVaultIllustration } from '@/components/illustrations/CloudIllustrations';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'Step-by-step overview of how InfraEnc scopes, reviews with read-only IAM roles, and delivers fixes in 5 to 10 days.',
  alternates: { canonical: '/how-it-works' },
};

const READ_ONLY_ROLES = [
  { cloud: 'AWS', role: 'ReadOnlyAccess + BillingReadOnly (IAM Role w/ ExternalId)' },
  { cloud: 'Azure', role: 'Reader + Cost Management Reader scoped per subscription' },
  { cloud: 'Google Cloud', role: 'roles/viewer + Billing Account Viewer' },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Dark Split Hero */}
      <section className="bg-dark pt-28 pb-20 text-white sm:pt-32">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <Eyebrow on="dark">Process & IAM Model</Eyebrow>
            <h1 className="mt-3 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-5xl">
              From 15-minute intro to actionable fix plan in 5–10 days
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-on-dark-muted">
              {siteConfig.operatingModel.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <TriggerAuditButton>Request an audit</TriggerAuditButton>
              <Link
                href="/security"
                className="inline-flex items-center justify-center rounded-[12px] border border-dark-border bg-dark-card px-6 py-3.5 text-sm font-medium text-white hover:border-cyan"
              >
                Security boundaries
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <SecurityVaultIllustration className="w-full max-w-sm" />
          </div>
        </div>
      </section>

      {/* Light Read-Only IAM Summary (breaks Dark Hero -> Dark Sticky Story cleanly) */}
      <Band tone="light">
        <Eyebrow>Permissions Matrix</Eyebrow>
        <h2 className="mt-2 font-heading text-2xl font-bold text-dark sm:text-3xl">
          Standard read-only roles used across clouds
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {READ_ONLY_ROLES.map((item) => (
            <div
              key={item.cloud}
              className="rounded-[18px] border border-light-border bg-tinted/50 p-6"
            >
              <p className="font-mono text-xs font-bold text-cyan-ink">
                {item.cloud}
              </p>
              <p className="mt-2 text-sm font-medium text-dark">{item.role}</p>
            </div>
          ))}
        </div>
      </Band>

      {/* Dark 6-Step Sticky Scroll Story */}
      <StickyAuditStory />

      {/* Tinted Closing Note */}
      <Band tone="tinted">
        <div className="flex flex-col justify-between gap-6 rounded-[22px] border border-light-border bg-white p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-heading text-2xl font-bold text-dark">
              {siteConfig.operatingModel.satisfactionPolicy}
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              {siteConfig.postAuditNote}
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-[12px] bg-dark px-6 py-3.5 text-sm font-semibold text-white hover:bg-dark-card"
          >
            Book a free 15-minute call
          </Link>
        </div>
      </Band>
    </>
  );
}

