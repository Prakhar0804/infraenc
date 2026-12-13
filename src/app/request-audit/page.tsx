import type { Metadata } from 'next';
import { Section, Eyebrow } from '@/components/ui/Section';
import { AuditRequestForm } from '@/components/forms/AuditRequestForm';

export const metadata: Metadata = {
  title: 'Request an audit',
  description:
    'Request a fixed-price, read-only cloud infrastructure audit for AWS, Azure, or Google Cloud.',
  alternates: { canonical: '/request-audit' },
};

export default function RequestAuditPage() {
  return (
    <Section tone="soft" noBorder className="bg-cloud-grid">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Request an audit</Eyebrow>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.25rem]">
            Start with three details
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Share your company, work email, and cloud provider. We reply within
            24 hours with scope and a fixed quote.
          </p>

          <div className="mt-6 space-y-2.5 border-t border-hairline pt-5 font-mono text-xs text-ink">
            <p className="font-medium text-accent-text">
              Read-only access. NDA before any work.
            </p>
            <p className="text-ink-secondary">Delivered in 5–10 working days.</p>
            <p className="text-ink-secondary">One free report revision included.</p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <AuditRequestForm />
        </div>
      </div>
    </Section>
  );
}
