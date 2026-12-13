import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, Eyebrow } from '@/components/ui/Section';
import { AuditProcessDiagram } from '@/components/diagrams/AuditProcessDiagram';
import { ReportStructureDiagram } from '@/components/diagrams/ReportStructureDiagram';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'Four-step read-only cloud infrastructure audit workflow over 5 to 10 working days.',
  alternates: { canonical: '/how-it-works' },
};

const STEPS = [
  {
    num: '01',
    timing: 'Day 0',
    title: 'Scope, fixed quote & NDA',
    body: 'We quote a fixed price within 24 hours, confirm in-scope accounts, and sign a mutual NDA before touching anything.',
  },
  {
    num: '02',
    timing: 'Day 1',
    title: 'Read-only access setup',
    body: 'You grant AWS ReadOnlyAccess, Azure Reader, or GCP Viewer (~15 minutes). Zero write permissions.',
  },
  {
    num: '03',
    timing: 'Days 2–7',
    title: 'Technical audit & founder QA',
    body: 'Vetted cloud specialists inspect cost, backups, alerts, and SPOFs. The founders review every finding.',
  },
  {
    num: '04',
    timing: 'Days 8–10',
    title: 'Report delivery & review call',
    body: 'We deliver the 5-part report and walk through top fixes on a 45–60 minute call.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Section className="bg-blueprint-grid">
        <Eyebrow>Process</Eyebrow>
        <h1 className="mt-2 max-w-2xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          Four steps in 5 to 10 working days
        </h1>
        <p className="mt-3 max-w-[58ch] text-base text-ink-secondary">
          Clear timeline, read-only permissions, and zero interruption to shipping.
        </p>
        <div className="mt-6">
          <Link
            href="/request-audit"
            className="inline-block rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Request an audit
          </Link>
        </div>
      </Section>

      <Section>
        <AuditProcessDiagram />

        <div className="mt-8 divide-y divide-hairline border-t border-b border-hairline">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="font-mono text-xs text-accent sm:col-span-2">
                {step.num} · {step.timing}
              </div>
              <h2 className="font-serif text-xl font-medium text-ink sm:col-span-4">
                {step.title}
              </h2>
              <p className="text-sm text-ink-secondary sm:col-span-6">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <ReportStructureDiagram />
        <p className="mt-4 text-xs text-ink-secondary">
          Full access and deletion rules are covered on our{' '}
          <Link href="/security" className="editorial-link text-ink">
            Security &amp; data handling
          </Link>{' '}
          page.
        </p>
      </Section>

      <Section noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-border-strong bg-elevated p-6">
          <p className="font-serif text-xl font-medium text-ink">
            Ready to start or inspect the sample output?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/request-audit"
              className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Request an audit
            </Link>
            <Link
              href="/sample-report"
              className="rounded-[5px] border border-border-strong bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
            >
              See a sample report
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
