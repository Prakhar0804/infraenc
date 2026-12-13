import Link from 'next/link';
import { FileDown } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';

export function ReportShowcaseSection() {
  return (
    <Band tone="light" className="cv-auto">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="group relative rounded-[24px] bg-tinted p-6 sm:p-10">
            <div className="rounded-[20px] border border-light-border bg-white p-6 shadow-2xl transition-transform duration-300 lg:rotate-[-1.5deg] lg:group-hover:rotate-0 lg:group-hover:scale-[1.02]">
              <div className="flex items-center justify-between gap-2 border-b border-light-border pb-3.5">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-ink">
                    Illustrative sample, fictional data
                  </p>
                  <p className="mt-0.5 font-heading text-base font-bold text-dark">
                    Sample Report
                  </p>
                </div>
                <span className="rounded-full bg-dark px-3 py-1 font-mono text-[10px] font-semibold text-white">
                  5-Part PDF
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-[12px] border border-light-border bg-tinted p-3">
                  <p className="font-mono text-[10px] text-ink-secondary">Waste</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-dark">
                    $1,103/mo
                  </p>
                </div>
                <div className="rounded-[12px] border border-light-border bg-tinted p-3">
                  <p className="font-mono text-[10px] text-ink-secondary">Restores</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-amber-ink">
                    0 tested
                  </p>
                </div>
                <div className="rounded-[12px] border border-light-border bg-tinted p-3">
                  <p className="font-mono text-[10px] text-ink-secondary">Effort</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-cyan-ink">
                    &lt; 2 hrs
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {siteConfig.sampleFindingsCards.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-light-border px-3 py-2 text-xs"
                  >
                    <span className="truncate font-medium text-dark">
                      {item.id} · {item.title}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        item.id === 'EX-02'
                          ? 'bg-[#FEF2F2] text-[#991B1B]'
                          : 'bg-[#FFFBEB] text-[#92400E]'
                      }`}
                    >
                      {item.pillar}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Eyebrow>Deliverables</Eyebrow>
          <h2 className="mt-2 font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-dark sm:text-[2.75rem]">
            Five sections engineers act on immediately
          </h2>

          <ol className="mt-6 space-y-2.5">
            {siteConfig.reportDeliverables.map((d) => (
              <li
                key={d.code}
                className="flex items-center justify-between gap-3 rounded-[14px] border border-light-border bg-tinted/50 px-4 py-3 text-sm"
              >
                <span className="font-semibold text-dark">{d.title}</span>
                <span className="font-mono text-xs font-bold text-cyan-ink">
                  {d.code}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-7">
            <Link
              href="/sample-report"
              className="inline-flex items-center gap-2 rounded-[12px] bg-dark px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-dark-card"
            >
              <FileDown className="h-4 w-4 text-cyan" />
              <span>Download full sample (PDF)</span>
            </Link>
          </div>
        </div>
      </div>
    </Band>
  );
}
