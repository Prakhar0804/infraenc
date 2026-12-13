import { ShieldCheck, FileSignature, FileText, RefreshCw } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';

const ICONS = {
  'read-only': ShieldCheck,
  nda: FileSignature,
  scope: FileText,
  revision: RefreshCw,
} as const;

export function TrustStrip() {
  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Commitments</Eyebrow>
          <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
            What you can count on
          </h2>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.commitments.map((item) => {
          const Icon = ICONS[item.id];
          return (
            <div
              key={item.id}
              className="rounded-[12px] border border-hairline bg-soft/60 p-4"
            >
              <div className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0 text-accent-text" strokeWidth={1.75} />
                <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Logo marquee gated behind siteConfig.features.showClientLogos */}
      {siteConfig.features.showClientLogos && siteConfig.clientLogos.length > 0 && (
        <div className="mt-8 border-t border-hairline pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            Teams audited
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-8">
            {siteConfig.clientLogos.map((logo) => (
              <span key={logo.name} className="text-sm font-semibold text-ink-secondary">
                {logo.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

