import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { SampleReportGateForm } from '@/components/forms/SampleReportGateForm';

export const metadata: Metadata = {
  title: 'Sample Report',
  description:
    'Inspect an illustrative sample cloud infrastructure audit report and download the full 5-part PDF.',
  alternates: { canonical: '/sample-report' },
};

const SAMPLE_PDF_PATH = '/samples/InfraEnc_Sample_Report.pdf';

export default function SampleReportPage() {
  return (
    <>
      {/* Tinted Showcase Hero */}
      <Band tone="tinted">
        <div className="max-w-3xl">
          <div className="inline-flex rounded-full border border-amber-border bg-amber-tint px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-ink">
            Illustrative sample, fictional data
          </div>
          <h1 className="mt-4 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-dark sm:text-5xl">
            Inside a 5-part InfraEnc audit report
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            Preview the summary metrics, severity findings, and Cost Savings Map delivered in every engagement.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#download"
              className="rounded-[12px] bg-dark px-6 py-3.5 text-sm font-semibold text-white hover:bg-dark-card"
            >
              Download full sample (PDF)
            </a>
            <TriggerAuditButton>Request an audit</TriggerAuditButton>
          </div>
        </div>
      </Band>

      {/* Light Visual Excerpts */}
      <Band tone="light">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Deliverable Outline */}
          <div className="rounded-[22px] border border-light-border bg-white p-7 shadow-sm lg:col-span-5">
            <Eyebrow>5 Report Deliverables</Eyebrow>
            <h2 className="mt-2 font-heading text-xl font-bold text-dark">
              What the PDF contains
            </h2>
            <ol className="mt-5 space-y-3">
              {siteConfig.reportDeliverables.map((item) => (
                <li
                  key={item.code}
                  className="rounded-[14px] border border-light-border bg-tinted/50 p-3.5"
                >
                  <p className="font-mono text-xs font-bold text-cyan-ink">
                    {item.code} · {item.title}
                  </p>
                  <p className="mt-1 text-xs text-ink-secondary">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Fictional Finding Cards */}
          <div className="space-y-4 lg:col-span-7">
            <Eyebrow>Illustrative Findings · Fictional Data</Eyebrow>
            <div className="grid grid-cols-1 gap-4">
              {siteConfig.sampleFindingsCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-[20px] border border-light-border bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-ink">
                      {card.id} · {card.pillar}
                    </span>
                    <span className="text-xs text-ink-secondary">{card.summary}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-bold text-dark">
                    {card.title}
                  </h3>
                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {card.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-[12px] border border-light-border bg-tinted/60 p-3"
                      >
                        <p className="font-mono text-[10px] text-ink-secondary">
                          {m.label}
                        </p>
                        <p className="mt-0.5 font-mono text-xs font-bold text-dark">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Band>

      {/* Dark Download Band */}
      <Band tone="dark" id="download">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow on="dark">Illustrative sample, fictional data</Eyebrow>
            <h2 className="mt-2 font-heading text-3xl font-bold text-white">
              Download the full sample PDF
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-on-dark-muted">
              Includes the executive brief, full Risk Matrix, itemised Cost Savings Map, and 30/60/90-day sequence.
            </p>
          </div>
          <div className="lg:col-span-6">
            <SampleReportGateForm
              gated={siteConfig.features.enableSampleReportEmailGate}
              pdfPath={SAMPLE_PDF_PATH}
            />
          </div>
        </div>
      </Band>
    </>
  );
}
