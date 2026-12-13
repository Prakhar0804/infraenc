import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { FoundersSection } from '@/components/sections/FoundersSection';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

export const metadata: Metadata = {
  title: 'About',
  description:
    'InfraEnc is a small cloud infrastructure audit agency serving 5–100 person software teams in India, the UK, and the US.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const hasFounders = siteConfig.founders.some(
    (f) => f.name.trim() && f.role.trim() && f.bio.trim()
  );

  return (
    <>
      <Section tone="soft" className="bg-cloud-grid">
        <Eyebrow>About InfraEnc</Eyebrow>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          An honest second opinion on your cloud stack
        </h1>
        <p className="mt-3 max-w-[60ch] text-base text-ink-secondary">
          Built for 5–100 person software teams that need clear cost and
          reliability answers without hiring full-time DevOps or buying retainers.
        </p>
      </Section>

      <Section tone="white">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-1.5 text-2xl font-bold text-ink">
              Lean founders + vetted specialists
            </h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-ink-secondary lg:col-span-7">
            <p>{siteConfig.operatingModel.summary}</p>
            <p>
              We keep our team deliberately small and accountable.{' '}
              {siteConfig.operatingModel.satisfactionPolicy}
            </p>
          </div>
        </div>
      </Section>

      {hasFounders && (
        <Section tone="soft">
          <FoundersSection />
        </Section>
      )}

      {siteConfig.operatingModel.foundingClientProgram.enabled && (
        <Section tone={hasFounders ? 'white' : 'soft'}>
          <div className="rounded-[12px] border border-accent-border bg-accent-tint p-6">
            <Eyebrow>Founding Client Program</Eyebrow>
            <p className="mt-2 max-w-[65ch] text-sm text-ink">
              {siteConfig.operatingModel.foundingClientProgram.summary}
            </p>
          </div>
        </Section>
      )}

      <Section tone={hasFounders ? 'soft' : 'white'} noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-hairline bg-soft p-6">
          <p className="text-xl font-bold text-ink">
            Want to review scope with the founders?
          </p>
          <div className="flex flex-wrap gap-3">
            <OpenAuditButton>Request an audit</OpenAuditButton>
            <Link
              href="/contact"
              className="rounded-[8px] border border-border-strong bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink"
            >
              Book a free 15-minute call
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
