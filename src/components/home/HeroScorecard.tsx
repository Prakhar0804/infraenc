import { sampleReport } from '@content/sample-report.data';
import { SeverityBadge } from '@/components/report/ReportExcerpt';

const SCORECARD_ROWS = [
  {
    area: 'Cost',
    note: 'Idle staging & disks',
    severity: 'MEDIUM' as const,
  },
  {
    area: 'Backups',
    note: '7d retention, 0 tests',
    severity: 'HIGH' as const,
  },
  {
    area: 'Monitoring',
    note: 'No disk/pool alarms',
    severity: 'HIGH' as const,
  },
  {
    area: 'Reliability',
    note: 'Single-AZ DB, TCP check',
    severity: 'LOW' as const,
  },
];

export function HeroScorecard() {
  return (
    <div className="rounded-[12px] border border-hairline bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3.5">
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-accent-text">
            {sampleReport.bannerLabel}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-ink">
            Audit Summary Scorecard
          </p>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-hairline bg-soft px-2.5 py-1 font-mono text-[10px] text-ink-muted">
          AWS · Read-only
        </span>
      </div>

      <div className="mt-4 divide-y divide-hairline">
        {SCORECARD_ROWS.map((row) => (
          <div
            key={row.area}
            className="flex items-center justify-between gap-3 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-ink">{row.area}</p>
              <p className="text-xs text-ink-secondary">{row.note}</p>
            </div>
            <SeverityBadge level={row.severity} />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-[8px] border border-hairline bg-soft px-3.5 py-2.5 font-mono text-[11px]">
        <span className="text-ink-secondary">5–10 days</span>
        <span className="font-medium text-accent-text">5-part PDF</span>
      </div>
    </div>
  );
}

const JOURNEY_STEPS = [
  { step: '01', label: 'Scope' },
  { step: '02', label: 'Read-only access' },
  { step: '03', label: 'Review' },
  { step: '04', label: 'Report' },
];

export function AuditJourneyStrip() {
  return (
    <div className="mt-10 rounded-[12px] border border-hairline bg-white px-4 py-3.5 sm:px-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {JOURNEY_STEPS.map((item, idx) => (
          <div
            key={item.step}
            className="flex items-center gap-2.5 border-hairline sm:border-r sm:pr-3 sm:last:border-r-0"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-tint font-mono text-[11px] font-medium text-accent-text">
              {item.step}
            </span>
            <span className="text-xs font-medium text-ink sm:text-sm">
              {item.label}
            </span>
            {idx < JOURNEY_STEPS.length - 1 && (
              <span className="ml-auto hidden font-mono text-xs text-ink-muted sm:inline">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
