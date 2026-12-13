import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, Eyebrow } from '@/components/ui/Section';
import { AuditProcessDiagram } from '@/components/diagrams/AuditProcessDiagram';
import { ReportStructureDiagram } from '@/components/diagrams/ReportStructureDiagram';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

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
      <Section tone="soft" className="bg-cloud-grid">
        <Eyebrow>Process</Eyebrow>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          Four steps in 5 to 10 working days
        </h1>
        <p className="mt-3 max-w-[58ch] text-base text-ink-secondary">
          Clear timeline, read-only permissions, and zero interruption to shipping.
        </p>
        <div className="mt-6">
          <OpenAuditButton>Request an audit</OpenAuditButton>
        </div>
      </Section>

      <Section tone="white">
        <AuditProcessDiagram />

        <div className="mt-8 divide-y divide-hairline rounded-[12px] border border-hairline bg-white px-5">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="font-mono text-xs font-medium text-accent-text sm:col-span-2">
                {step.num} · {step.timing}
              </div>
              <h2 className="text-lg font-semibold text-ink sm:col-span-4">
                {step.title}
              </h2>
              <p className="text-sm text-ink-secondary sm:col-span-6">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <ReportStructureDiagram />
        <p className="mt-4 text-xs text-ink-secondary">
          Full access and deletion rules are covered on our{' '}
          <Link href="/security" className="editorial-link text-ink">
            Security &amp; data handling
          </Link>{' '}
          page.
        </p>
      </Section>

      <Section tone="white" noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-hairline bg-soft p-6">
          <p className="text-xl font-bold text-ink">
            Ready to start or inspect sample output?
          </p>
          <div className="flex flex-wrap gap-3">
            <OpenAuditButton>Request an audit</OpenAuditButton>
            <Link
              href="/sample-report"
              className="rounded-[8px] border border-border-strong bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink"
            >
              See a sample report
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
