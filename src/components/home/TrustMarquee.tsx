import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Band';

const MARQUEE_CHIPS = [
  'Read-only access',
  'NDA before work',
  'Written scope',
  'One free revision',
  'Report in 5 to 10 days',
];

export function TrustMarquee() {
  return (
    <section
      aria-label="What you can count on"
      className="bg-tinted py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <Eyebrow>What You Can Count On</Eyebrow>
        <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-[-0.02em] text-dark sm:text-3xl">
          Clear terms before work starts
        </h2>
      </div>

      {/* Infinite Seamless Horizontal Marquee */}
      <div className="marquee-wrap mt-7 overflow-hidden">
        <div className="marquee-track gap-3 px-4">
          {MARQUEE_CHIPS.map((chip) => (
            <div
              key={chip}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-light-border bg-white px-5 py-2.5 text-sm font-semibold text-dark"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-ink" />
              <span>{chip}</span>
            </div>
          ))}
          {MARQUEE_CHIPS.map((chip) => (
            <div
              key={`clone-${chip}`}
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-light-border bg-white px-5 py-2.5 text-sm font-semibold text-dark"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-ink" />
              <span>{chip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Gated Client Logos Marquee (hidden until showClientLogos: true) */}
      {siteConfig.features.showClientLogos &&
        siteConfig.clientLogos.length > 0 && (
          <div className="mx-auto mt-10 max-w-[1240px] border-t border-light-border px-5 pt-8 sm:px-8 lg:px-12">
            <Eyebrow>Teams Audited</Eyebrow>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {siteConfig.clientLogos.map((logo) => (
                <span
                  key={logo.name}
                  className="rounded-[12px] border border-light-border bg-white px-4 py-2 font-heading text-sm font-semibold text-dark"
                >
                  {logo.name}
                </span>
              ))}
            </div>
          </div>
        )}
    </section>
  );
}
