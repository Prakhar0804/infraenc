import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { FoundersSection } from '@/components/sections/FoundersSection';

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
      <Section className="bg-blueprint-grid">
        <Eyebrow>About InfraEnc</Eyebrow>
        <h1 className="mt-2 max-w-2xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          An honest second opinion on your cloud stack
        </h1>
        <p className="mt-3 max-w-[60ch] text-base text-ink-secondary">
          Built for 5–100 person software teams that need clear cost and
          reliability answers without hiring full-time DevOps or buying retainers.
        </p>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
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
        <Section>
          <FoundersSection />
        </Section>
      )}

      {siteConfig.operatingModel.foundingClientProgram.enabled && (
        <Section>
          <div className="rounded-[6px] border border-accent-border bg-accent-tint/60 p-6">
            <Eyebrow>Founding Client Program</Eyebrow>
            <p className="mt-2 max-w-[65ch] text-sm text-ink">
              {siteConfig.operatingModel.foundingClientProgram.description}
            </p>
          </div>
        </Section>
      )}

      <Section noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-border-strong bg-elevated p-6">
          <p className="font-serif text-xl font-medium text-ink">
            Want to review scope with the founders?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/request-audit"
              className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Request an audit
            </Link>
            <Link
              href="/contact"
              className="rounded-[5px] border border-border-strong bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
            >
              Book a free 15-minute call
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
