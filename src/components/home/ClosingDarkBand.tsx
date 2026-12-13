import Link from 'next/link';
import { Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { CloudNetworkBackdrop } from '@/components/illustrations/CloudIllustrations';

export function ClosingDarkBand() {
  return (
    <section className="relative overflow-hidden bg-dark py-20 text-white sm:py-24">
      <CloudNetworkBackdrop className="pointer-events-none absolute inset-0 h-full w-full opacity-45" />
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <Eyebrow on="dark">Get Started</Eyebrow>
          <h2 className="mt-3 font-heading text-[2.25rem] leading-[1.08] font-bold tracking-[-0.025em] text-white sm:text-[3.25rem]">
            Audit your cloud cost and uptime.
          </h2>
          <p className="mt-4 max-w-xl text-base text-ink-on-dark-muted">
            Read-only IAM. Mutual NDA. 24h fixed quote.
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
        </div>
      </div>
    </section>
  );
}
