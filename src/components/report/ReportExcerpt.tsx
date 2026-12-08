import { sampleReport, type SeverityLevel } from '@content/sample-report.data';

function SeverityBadge({ level }: { level: SeverityLevel }) {
  const styles: Record<SeverityLevel, string> = {
    HIGH: 'border-[#E5B8B5] bg-[#FBEAEA] text-[#8C1D18]',
    MEDIUM: 'border-[#E6CF91] bg-[#FEF6DF] text-[#854D0E]',
    LOW: 'border-[#B6D9CE] bg-[#E6F3EF] text-[#175447]',
  };

  return (
    <span
      className={`inline-block rounded-[4px] border px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.04em] ${styles[level]}`}
    >
      {level}
    </span>
  );
}

interface ReportExcerptProps {
  compact?: boolean;
}

export function ReportExcerpt({ compact = false }: ReportExcerptProps) {
  const findings = compact
    ? sampleReport.findings.slice(0, 4)
    : sampleReport.findings;
  const savings = compact
    ? sampleReport.costSavingsMap.slice(0, 3)
    : sampleReport.costSavingsMap;

  return (
    <div className="overflow-hidden rounded-[6px] border border-border-strong bg-elevated">
      {/* Honesty notice bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-subtle px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="rounded-[4px] border border-accent-border bg-accent-tint px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
            {sampleReport.bannerLabel}
          </span>
          <span className="font-mono text-xs text-ink-muted">
            {sampleReport.meta.reportId}
          </span>
        </div>
        <span className="font-mono text-xs text-ink-secondary">
          {sampleReport.meta.fictionalClient}
        </span>
      </div>

      {/* Findings table */}
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif text-lg font-medium text-ink">
            Excerpt 1 · Prioritised Infrastructure Findings
          </h3>
          <span className="font-mono text-xs text-ink-muted">
            Sorted by operational severity
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-strong text-xs font-medium text-ink-muted">
                <th className="py-2.5 pr-4 font-mono uppercase tracking-[0.06em]">
                  ID
                </th>
                <th className="py-2.5 pr-4 font-mono uppercase tracking-[0.06em]">
                  Severity
                </th>
                <th className="py-2.5 pr-4 font-mono uppercase tracking-[0.06em]">
                  Pillar
                </th>
                <th className="py-2.5 pr-4 font-mono uppercase tracking-[0.06em]">
                  Observation &amp; Resource
                </th>
                <th className="py-2.5 font-mono uppercase tracking-[0.06em]">
                  Effort
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {findings.map((finding) => (
                <tr key={finding.id} className="align-top">
                  <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs font-medium text-ink">
                    {finding.id}
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4">
                    <SeverityBadge level={finding.severity} />
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4 text-xs text-ink-secondary">
                    {finding.pillar}
                  </td>
                  <td className="min-w-[260px] py-3 pr-4">
                    <p className="font-medium text-ink">{finding.title}</p>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">
                      {finding.resource}
                    </p>
                    {!compact && (
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {finding.observation}
                      </p>
                    )}
                  </td>
                  <td className="whitespace-nowrap py-3 font-mono text-xs text-ink-secondary">
                    {finding.effort}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost savings map table */}
      <div className="border-t border-hairline bg-paper/60 p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif text-lg font-medium text-ink">
            Excerpt 2 · Cost Savings Map (Illustrative)
          </h3>
          <span className="font-mono text-xs text-ink-muted">
            Fictional monthly USD figures
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-strong text-xs font-medium text-ink-muted">
                <th className="py-2.5 pr-4 font-mono uppercase tracking-[0.06em]">
                  Ref
                </th>
                <th className="py-2.5 pr-4 font-mono uppercase tracking-[0.06em]">
                  Candidate Change
                </th>
                <th className="py-2.5 pr-4 font-mono uppercase tracking-[0.06em]">
                  Current
                </th>
                <th className="py-2.5 pr-4 font-mono uppercase tracking-[0.06em]">
                  Est. Savings
                </th>
                <th className="py-2.5 font-mono uppercase tracking-[0.06em]">
                  Risk
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline tabular-nums">
              {savings.map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs font-medium text-ink">
                    {row.id}
                  </td>
                  <td className="min-w-[240px] py-3 pr-4">
                    <p className="font-medium text-ink">{row.item}</p>
                    <p className="mt-0.5 text-xs text-ink-secondary">{row.action}</p>
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs text-ink-secondary">
                    {row.currentMonthlyUsd}
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs font-medium text-accent">
                    {row.estimatedSavingsUsd}
                  </td>
                  <td className="whitespace-nowrap py-3 font-mono text-xs text-ink-secondary">
                    {row.riskOfChange}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

