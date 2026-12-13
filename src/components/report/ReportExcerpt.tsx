import { sampleReport, type SeverityLevel } from '@content/sample-report.data';

export function SeverityBadge({ level }: { level: SeverityLevel }) {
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
    ? sampleReport.findings.slice(0, 2)
    : sampleReport.findings.slice(0, 5);
  const savings = compact
    ? sampleReport.costSavingsMap.slice(0, 2)
    : sampleReport.costSavingsMap;

  return (
    <div className="overflow-hidden rounded-[6px] border border-border-strong bg-elevated">
      {/* Document chrome header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-subtle px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="rounded-[4px] border border-accent-border bg-accent-tint px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-accent">
            {sampleReport.bannerLabel}
          </span>
          <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
            {sampleReport.meta.reportId}
          </span>
        </div>
        <span className="font-mono text-[11px] text-ink-secondary">
          AWS · Fictional report sheet
        </span>
      </div>

      {/* Findings snippet */}
      <div className="p-4 sm:p-5">
        <div className="mb-2.5 flex items-baseline justify-between gap-2">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
            Prioritised Findings
          </p>
          <span className="font-mono text-[11px] text-ink-muted">
            By severity
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border-strong text-[11px] font-medium text-ink-muted">
                <th className="py-2 pr-3 font-mono uppercase">ID</th>
                <th className="py-2 pr-3 font-mono uppercase">Severity</th>
                <th className="py-2 pr-3 font-mono uppercase">Finding</th>
                <th className="py-2 font-mono uppercase">Effort</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {findings.map((finding) => (
                <tr key={finding.id} className="align-top">
                  <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-xs font-medium text-ink">
                    {finding.id}
                  </td>
                  <td className="whitespace-nowrap py-2.5 pr-3">
                    <SeverityBadge level={finding.severity} />
                  </td>
                  <td className="min-w-[200px] py-2.5 pr-3">
                    <p className="font-medium text-ink">{finding.title}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                      {finding.resource}
                    </p>
                  </td>
                  <td className="whitespace-nowrap py-2.5 font-mono text-xs text-ink-secondary">
                    {finding.effort}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost savings map snippet */}
      <div className="border-t border-hairline bg-paper/70 p-4 sm:p-5">
        <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
          Cost Savings Map
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <tbody className="divide-y divide-hairline tabular-nums">
              {savings.map((row) => (
                <tr key={row.id}>
                  <td className="whitespace-nowrap py-2 pr-3 font-mono text-xs text-ink-muted">
                    {row.id}
                  </td>
                  <td className="py-2 pr-3 font-medium text-ink">{row.item}</td>
                  <td className="whitespace-nowrap py-2 text-right font-mono text-xs font-medium text-accent">
                    {row.estimatedSavingsUsd}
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
