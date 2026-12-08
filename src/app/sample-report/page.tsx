import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { sampleReport } from '@content/sample-report.data';
import { Section, Eyebrow } from '@/components/ui/Section';
import { ReportExcerpt } from '@/components/report/ReportExcerpt';
import { SampleReportGateForm } from '@/components/forms/SampleReportGateForm';

export const metadata: Metadata = {
  title: 'Sample report',
  description:
    'An illustrative cloud infrastructure audit report with fictional data showing InfraEnc executive summary, risk matrix, findings, cost savings map, and remediation roadmap.',
  alternates: { canonical: '/sample-report' },
};

export default function SampleReportPage() {
  return (
    <>
      <Section>
        <div className="inline-flex items-center gap-2 rounded-[4px] border border-accent-border bg-accent-tint px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
          {sampleReport.bannerLabel}
        </div>
        <h1 className="mt-4 max-w-3xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          Illustrative Cloud Infrastructure Audit Report
        </h1>
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-ink-secondary">
          Below is a representative report demonstrating the exact format we deliver.
          All company details, resource names, and dollar figures are fictional.
        </p>

        <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-hairline pt-6 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
              Fictional Subject
            </dt>
            <dd className="mt-1 text-ink">{sampleReport.meta.fictionalClient}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
              Environment
            </dt>
            <dd className="mt-1 font-mono text-xs text-ink">
              {sampleReport.meta.environment}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
              Audit Window
            </dt>
            <dd className="mt-1 text-ink">{sampleReport.meta.auditWindow}</dd>
          </div>
        </dl>
      </Section>

      {siteConfig.features.enableSampleReportEmailGate && (
        <Section className="no-print">
          <SampleReportGateForm />
        </Section>
      )}

      {/* 1. Executive Summary */}
      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Section 01</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
              Executive Summary
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-ink-secondary lg:col-span-8">
            {sampleReport.executiveSummary.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* 2. Risk Matrix */}
      <Section>
        <Eyebrow>Section 02</Eyebrow>
        <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
          Risk Matrix
        </h2>
        <div className="mt-6 overflow-x-auto rounded-[6px] border border-hairline bg-elevated">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-strong bg-subtle/60 text-xs font-medium text-ink-muted">
                <th className="px-5 py-3 font-mono uppercase tracking-[0.06em]">
                  Likelihood
                </th>
                <th className="px-5 py-3 font-mono uppercase tracking-[0.06em]">
                  Impact
                </th>
                <th className="px-5 py-3 font-mono uppercase tracking-[0.06em]">
                  Severity
                </th>
                <th className="px-5 py-3 font-mono uppercase tracking-[0.06em]">
                  Findings
                </th>
                <th className="px-5 py-3 font-mono uppercase tracking-[0.06em]">
                  Summary
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {sampleReport.riskMatrix.map((row, idx) => (
                <tr key={idx}>
                  <td className="px-5 py-3.5 text-ink">{row.likelihood}</td>
                  <td className="px-5 py-3.5 text-ink">{row.impact}</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-medium text-ink">
                    {row.severity}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-ink-secondary">
                    {row.count}
                  </td>
                  <td className="px-5 py-3.5 text-ink-secondary">{row.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 3. Detailed Findings + Cost Savings Map */}
      <Section>
        <Eyebrow>Section 03 &amp; 04</Eyebrow>
        <h2 className="mt-2 mb-6 font-serif text-2xl font-medium text-ink">
          Detailed Findings &amp; Cost Savings Map
        </h2>
        <ReportExcerpt />
      </Section>

      {/* 4. Prioritised Remediation Roadmap */}
      <Section>
        <Eyebrow>Section 05</Eyebrow>
        <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
          Prioritised Remediation Roadmap
        </h2>
        <div className="mt-6 divide-y divide-hairline rounded-[6px] border border-hairline bg-elevated">
          {sampleReport.roadmap.map((step) => (
            <div
              key={step.phase}
              className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-12"
            >
              <div className="sm:col-span-3">
                <p className="font-mono text-xs font-medium text-accent">
                  {step.phase}
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  Refs: {step.findingIds.join(', ')}
                </p>
              </div>
              <p className="text-sm text-ink sm:col-span-6">{step.action}</p>
              <p className="font-mono text-xs text-ink-secondary sm:col-span-3 sm:text-right">
                Suggested owner: {step.ownerRole}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section noBorder className="no-print">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-border-strong bg-elevated p-7">
          <div>
            <h2 className="font-serif text-xl font-medium text-ink">
              Want a report like this for your actual environment?
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Delivered in 5 to 10 working days with a 45–60 minute review meeting.
            </p>
          </div>
          <Link
            href="/request-audit"
            className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Request an audit
          </Link>
        </div>
      </Section>
    </>
  );
}

