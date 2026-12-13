import { sampleReport, type SeverityLevel } from '@content/sample-report.data';

export function SeverityBadge({ level }: { level: SeverityLevel }) {
  const styles: Record<SeverityLevel, string> = {
    HIGH: 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]',
    MEDIUM: 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]',
    LOW: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]',
  };

  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] ${styles[level]}`}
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
    <div className="overflow-hidden rounded-[12px] border border-hairline bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-soft px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="rounded-full border border-accent-border bg-accent-tint px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-accent-text">
            {sampleReport.bannerLabel}
          </span>
          <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
            {sampleReport.meta.reportId}
          </span>
        </div>
        <span className="font-mono text-[11px] text-ink-secondary">
          AWS · Sample sheet
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
          Prioritised Findings
        </p>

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

      <div className="border-t border-hairline bg-soft/60 p-4 sm:p-5">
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
                  <td className="whitespace-nowrap py-2 text-right font-mono text-xs font-semibold text-accent-text">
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
