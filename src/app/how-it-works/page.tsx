import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { AuditProcessDiagram } from '@/components/diagrams/AuditProcessDiagram';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'Step-by-step cloud audit workflow: kickoff, read-only access instructions for AWS/Azure/GCP, technical analysis, written report, and review call.',
  alternates: { canonical: '/how-it-works' },
};

const steps = [
  {
    num: '01',
    title: 'Kickoff, scope & mutual NDA',
    timing: 'Day 0',
    body: 'After reviewing your intake form, we send a fixed-price quote within 24 hours along with a mutual NDA and written scope agreement listing the exact accounts and focus areas.',
  },
  {
    num: '02',
    title: 'Read-only access setup',
    timing: 'Day 1',
    body: 'We send copy-paste instructions for creating a read-only IAM role (AWS), Reader role (Azure), or Viewer role (Google Cloud). We confirm connectivity with zero write permissions.',
  },
  {
    num: '03',
    title: 'Automated inventory + manual review',
    timing: 'Days 2–5',
    body: 'Our vetted independent cloud specialists inspect compute utilisation, unattached storage, backup policies, alerting routes, and single points of failure across your environment.',
  },
  {
    num: '04',
    title: 'Gap, risk & cost savings analysis',
    timing: 'Days 5–7',
    body: 'Findings are scored by operational severity and ease of fix. Cost savings candidates are filtered so we never recommend risky downsizing on burst-sensitive workloads.',
  },
  {
    num: '05',
    title: 'Founder QA & written report delivery',
    timing: 'Days 7–9',
    body: 'The founders review the draft report for clarity and actionability before delivering the Executive Summary, Detailed Findings, Risk Matrix, Cost Savings Map, and 30/60/90-day Roadmap.',
  },
  {
    num: '06',
    title: 'Review meeting & clean exit',
    timing: 'Days 8–10',
    body: 'We walk through the findings on a 45–60 minute call with your engineering lead. Read-only access is removed within 2 days, and working data is deleted within 30 days.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Section>
        <Eyebrow>Process &amp; Access Requirements</Eyebrow>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          From kickoff to prioritised roadmap in 5 to 10 working days
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink-secondary">
          {siteConfig.operatingModel.summary}
        </p>
      </Section>

      <Section>
        <AuditProcessDiagram />

        <div className="mt-10 divide-y divide-hairline border-t border-b border-hairline">
          {steps.map((step) => (
            <div
              key={step.num}
              className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-start"
            >
              <div className="sm:col-span-3">
                <span className="font-mono text-xs text-accent">
                  STEP {step.num}
                </span>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  {step.timing}
                </p>
              </div>
              <div className="sm:col-span-4">
                <h2 className="font-serif text-xl font-medium text-ink">
                  {step.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary sm:col-span-5">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>What We Need From You</Eyebrow>
        <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
          Read-only access setup by cloud provider
        </h2>
        <p className="mt-2 max-w-[62ch] text-sm text-ink-secondary">
          Setting up access takes roughly 15 minutes for someone with account admin
          permissions. We never ask for your root account or persistent admin keys.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[6px] border border-hairline bg-elevated p-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
              AWS
            </p>
            <h3 className="mt-2 font-serif text-lg font-medium text-ink">
              Cross-account IAM Role
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Create a dedicated IAM role with an External ID and attach AWS-managed{' '}
              <code className="font-mono text-ink">ReadOnlyAccess</code> (or{' '}
              <code className="font-mono text-ink">ViewOnlyAccess</code> + Cost Explorer
              read permissions). No static access keys required.
            </p>
          </div>

          <div className="rounded-[6px] border border-hairline bg-elevated p-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
              Microsoft Azure
            </p>
            <h3 className="mt-2 font-serif text-lg font-medium text-ink">
              Subscription Reader Role
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Assign the built-in <code className="font-mono text-ink">Reader</code>{' '}
              and <code className="font-mono text-ink">Cost Management Reader</code>{' '}
              roles at the target subscription scope, scoped to a time-bound guest
              user or service principal.
            </p>
          </div>

          <div className="rounded-[6px] border border-hairline bg-elevated p-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
              Google Cloud
            </p>
            <h3 className="mt-2 font-serif text-lg font-medium text-ink">
              Project Viewer + Billing Viewer
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Grant <code className="font-mono text-ink">roles/viewer</code>,{' '}
              <code className="font-mono text-ink">roles/monitoring.viewer</code>, and{' '}
              <code className="font-mono text-ink">roles/billing.viewer</code> on the
              in-scope GCP projects.
            </p>
          </div>
        </div>
      </Section>

      <Section noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-border-strong bg-elevated p-7">
          <div>
            <h2 className="font-serif text-xl font-medium text-ink">
              Want to inspect the end deliverable first?
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Read our full illustrative sample report before scheduling a kickoff call.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/sample-report"
              className="rounded-[5px] border border-border-strong bg-paper px-4 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
            >
              See sample report
            </Link>
            <Link
              href="/request-audit"
              className="rounded-[5px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Request an audit
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

