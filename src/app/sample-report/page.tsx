import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { sampleReport } from '@content/sample-report.data';
import { Section, Eyebrow } from '@/components/ui/Section';
import { SeverityBadge } from '@/components/report/ReportExcerpt';
import { SampleReportGateForm } from '@/components/forms/SampleReportGateForm';
import { ReportStructureDiagram } from '@/components/diagrams/ReportStructureDiagram';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

export const metadata: Metadata = {
  title: 'Sample report',
  description:
    'Highlights from an illustrative InfraEnc cloud infrastructure audit report with fictional data, plus PDF download.',
  alternates: { canonical: '/sample-report' },
};

export default function SampleReportPage() {
  return (
    <>
      <Section tone="soft" className="bg-cloud-grid">
        <div className="inline-flex items-center rounded-full border border-accent-border bg-accent-tint px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent-text">
          {sampleReport.bannerLabel}
        </div>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          Inside an InfraEnc audit report
        </h1>
        <p className="mt-3 max-w-[58ch] text-base text-ink-secondary">
          Four highlights from a fictional AWS account report. Download the full
          PDF below to review every section.
        </p>
        <div className="mt-6">
          <OpenAuditButton>Request an audit</OpenAuditButton>
        </div>
      </Section>

      {siteConfig.features.enableSampleReportEmailGate && (
        <Section tone="white">
          <SampleReportGateForm />
        </Section>
      )}

      <Section tone="soft">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[12px] border border-hairline bg-white p-6 lg:col-span-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent-text">
              Highlight 01 · Executive Summary
            </p>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              {sampleReport.meta.fictionalClient}
            </p>
            <p className="mt-3 border-l-2 border-accent pl-3 text-sm leading-relaxed text-ink-secondary">
              {sampleReport.executiveSummary[1]}
            </p>
            <p className="mt-3 text-xs text-ink-muted">
              Environment: {sampleReport.meta.environment}
            </p>
          </div>

          <div className="rounded-[12px] border border-hairline bg-white p-6 lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent-text">
              Highlight 02 · Prioritised Findings
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border-strong text-[11px] text-ink-muted">
                    <th className="py-2 pr-3 font-mono uppercase">ID</th>
                    <th className="py-2 pr-3 font-mono uppercase">Severity</th>
                    <th className="py-2 font-mono uppercase">Finding</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {sampleReport.findings.slice(0, 4).map((f) => (
                    <tr key={f.id} className="align-top">
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-xs text-ink">
                        {f.id}
                      </td>
                      <td className="whitespace-nowrap py-2.5 pr-3">
                        <SeverityBadge level={f.severity} />
                      </td>
                      <td className="py-2.5 text-ink">
                        <span className="font-medium">{f.title}</span>
                        <span className="block font-mono text-[11px] text-ink-muted">
                          {f.resource}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[12px] border border-hairline bg-white p-6 lg:col-span-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent-text">
              Highlight 03 · Cost Savings Map
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <tbody className="divide-y divide-hairline tabular-nums">
                  {sampleReport.costSavingsMap.slice(0, 3).map((row) => (
                    <tr key={row.id}>
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-xs text-ink-muted">
                        {row.id}
                      </td>
                      <td className="py-2.5 pr-3 font-medium text-ink">
                        {row.item}
                      </td>
                      <td className="whitespace-nowrap py-2.5 text-right font-mono text-xs font-semibold text-accent-text">
                        {row.estimatedSavingsUsd}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[12px] border border-hairline bg-white p-6 lg:col-span-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent-text">
              Highlight 04 · Remediation Roadmap
            </p>
            <div className="mt-3 divide-y divide-hairline">
              {sampleReport.roadmap.map((step) => (
                <div key={step.phase} className="py-2.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-medium text-ink">{step.phase}</span>
                    <span className="text-ink-muted">
                      {step.findingIds.join(', ')}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">{step.action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <Eyebrow>Report Blueprint</Eyebrow>
        <div className="mt-4">
          <ReportStructureDiagram />
        </div>
      </Section>

      <Section tone="soft" noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-hairline bg-white p-6 shadow-sm">
          <p className="text-xl font-bold text-ink">
            Want this report for your own cloud account?
          </p>
          <div className="flex flex-wrap gap-3">
            <OpenAuditButton>Request an audit</OpenAuditButton>
            <Link
              href="/contact"
              className="rounded-[8px] border border-border-strong bg-soft px-5 py-3 text-sm font-medium text-ink hover:bg-white"
            >
              Book a free 15-minute call
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
