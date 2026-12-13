import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { CloudNetworkBackdrop } from '@/components/illustrations/CloudIllustrations';

const SCORECARD_ROWS = [
  { area: 'Cost', note: 'Idle staging tiers', sev: 'MEDIUM' as const },
  { area: 'Backups', note: '0 restore tests', sev: 'HIGH' as const },
  { area: 'Monitoring', note: 'Missing disk alerts', sev: 'HIGH' as const },
  { area: 'Reliability', note: 'Single-AZ DB', sev: 'LOW' as const },
];

function badgeStyle(sev: 'HIGH' | 'MEDIUM' | 'LOW') {
  if (sev === 'HIGH') return 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]';
  if (sev === 'MEDIUM') return 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]';
  return 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]';
}

export function HeroStage() {
  return (
    <section className="relative overflow-hidden bg-dark pt-28 pb-24 text-white sm:pt-32 sm:pb-28 lg:min-h-[88vh]">
      <div className="hero-radial-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <CloudNetworkBackdrop className="pointer-events-none absolute inset-y-0 right-0 h-full w-full opacity-55 lg:w-3/4" />

      <div className="relative z-10 mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left Column (55% / 7 cols) */}
        <div className="lg:col-span-7">
          <Eyebrow on="dark">AWS · Azure · Google Cloud</Eyebrow>
          <h1 className="mt-4 font-heading text-[2.5rem] leading-[1.04] font-bold tracking-[-0.03em] text-white sm:text-[3.5rem] lg:text-[4.25rem]">
            Cut cloud waste and prevent avoidable downtime.
          </h1>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-ink-on-dark-muted sm:text-lg">
            Read-only infrastructure audit and fix plan in 5 to 10 working days.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <TriggerAuditButton>Request an audit</TriggerAuditButton>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[12px] border border-dark-border bg-dark-card px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-cyan"
            >
              Book a free 15-minute call
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-dark-border/80 pt-5 font-mono text-xs text-ink-on-dark-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-cyan" />
              Read-only IAM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-cyan" />
              Mutual NDA
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-cyan" />
              Free revision
            </span>
          </div>
        </div>

        {/* Right Column (45% / 5 cols): Overlapping Stack of 3 Floating Cards */}
        <div className="relative py-4 lg:col-span-5">
          {/* Card 1 */}
          <div className="animate-float-alt relative z-20 mb-[-16px] ml-2 w-fit rounded-[16px] border border-cyan/50 bg-dark-card px-4 py-2.5 shadow-md sm:-ml-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
              Savings Map
            </p>
            <p className="mt-0.5 font-heading text-sm font-semibold text-white">
              3 idle tiers
            </p>
          </div>

          {/* Card 2 */}
          <div className="animate-float-slow relative z-10 rounded-[20px] border border-light-border bg-white p-5 text-ink shadow-lg sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-light-border pb-3">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-cyan-ink">
                  Illustrative sample
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-dark">
                  Audit Scorecard
                </p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-light-border bg-tinted px-2.5 py-1 font-mono text-[10px] font-medium text-ink">
                Read-only
              </span>
            </div>

            <div className="mt-2 divide-y divide-light-border">
              {SCORECARD_ROWS.map((row) => (
                <div
                  key={row.area}
                  className="flex items-center justify-between gap-2 py-2.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-dark">{row.area}</p>
                    <p className="text-xs text-ink-secondary">{row.note}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${badgeStyle(
                      row.sev
                    )}`}
                  >
                    {row.sev}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 */}
          <div className="animate-float-alt relative z-20 mt-[-14px] mr-2 ml-auto w-fit rounded-[16px] border border-amber bg-amber px-4 py-2.5 text-dark shadow-md sm:-mr-3">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
              Sample finding
            </p>
            <p className="font-heading text-xs font-bold">
              2 alerts missing
            </p>
          </div>
        </div>
      </div>

      {/* Curved SVG Transition Divider */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-12 w-full sm:h-16"
      >
        <path
          d="M0,36 C360,76 1080,-8 1440,36 L1440,72 L0,72 Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
}
