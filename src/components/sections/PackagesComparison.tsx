import Link from 'next/link';
import { siteConfig } from '@content/site.config';

interface PackagesComparisonProps {
  compact?: boolean;
}

export function PackagesComparison({ compact = false }: PackagesComparisonProps) {
  const { showPrices, showPopularPackageLabel } = siteConfig.features;

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {siteConfig.packages.map((pkg, idx) => {
          const isMiddle = idx === 1;
          const showBadge = isMiddle && showPopularPackageLabel;
          const priceStr =
            showPrices && (pkg.priceFromInr || pkg.priceFromUsd)
              ? `From ${[pkg.priceFromInr, pkg.priceFromUsd].filter(Boolean).join(' / ')}`
              : siteConfig.defaultPriceLabel;

          return (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between rounded-[6px] border bg-elevated p-6 ${
                isMiddle ? 'border-t-2 border-hairline border-t-accent' : 'border-hairline'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted">
                    {pkg.timeline}
                  </span>
                  {showBadge && (
                    <span className="rounded-[4px] border border-accent-border bg-accent-tint px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
                      Most chosen for growing teams
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                  {pkg.name}
                </h3>
                <p className="mt-1.5 text-sm text-ink-secondary">{pkg.summary}</p>

                <div className="mt-4 rounded-[4px] border border-hairline bg-paper px-3 py-2 font-mono text-xs text-accent">
                  {priceStr}
                </div>

                {!compact && (
                  <p className="mt-3 font-mono text-[11px] text-ink-muted">
                    Fit: {pkg.idealFor}
                  </p>
                )}

                <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4 text-sm text-ink-secondary">
                  {(compact ? pkg.scope.slice(0, 2) : pkg.scope).map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="font-mono text-accent">—</span>
                      <span>{line}</span>
                    </li>
                  ))}
                  {!compact &&
                    pkg.deliverables.map((line) => (
                      <li key={line} className="flex gap-2 text-ink">
                        <span className="font-mono text-accent">✓</span>
                        <span>{line}</span>
                      </li>
                    ))}
                </ul>
              </div>

              <div className="mt-6 pt-3">
                <Link
                  href="/request-audit"
                  className={`block w-full rounded-[5px] px-4 py-2.5 text-center text-sm font-medium transition-colors ${
                    isMiddle
                      ? 'bg-accent text-white hover:bg-accent-hover'
                      : 'border border-border-strong bg-paper text-ink hover:bg-subtle'
                  }`}
                >
                  Request an audit
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 font-mono text-xs text-ink-muted">
        {siteConfig.pricingFooterNote}
      </p>
    </div>
  );
}
