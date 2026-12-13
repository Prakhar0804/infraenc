import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { HeroTopologyCard } from '@/components/cloud/HeroTopologyCard';
import { ReportExcerpt } from '@/components/report/ReportExcerpt';
import { AuditProcessDiagram } from '@/components/diagrams/AuditProcessDiagram';
import { PackagesComparison } from '@/components/sections/PackagesComparison';
import { FoundersSection } from '@/components/sections/FoundersSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { FlaggedProofSections } from '@/components/sections/FlaggedSections';

const HOME_STEPS = [
  { num: '01', title: 'Scope & NDA', desc: 'Fixed quote and NDA signed first.' },
  { num: '02', title: 'Read-only access', desc: 'IAM ReadOnly, Reader, or Viewer role.' },
  { num: '03', title: 'Technical audit', desc: 'Cost, backups, alerts, and SPOFs checked.' },
  { num: '04', title: 'Report & call', desc: 'Roadmap delivered in 5–10 working days.' },
];

export default function HomePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteConfig.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {/* 1. Hero — Editorial Blueprint Split */}
      <Section className="bg-blueprint-grid">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow>AWS · Azure · Google Cloud</Eyebrow>
            <h1 className="mt-3 font-serif text-[2.15rem] font-medium leading-[1.12] tracking-[-0.025em] text-ink sm:text-[2.95rem]">
              Find the cloud waste and downtime risks your team hasn&apos;t had time to look for.
            </h1>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              A read-only infrastructure audit and prioritised remediation plan,
              delivered in 5 to 10 working days.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/request-audit"
                className="rounded-[5px] bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Request an audit
              </Link>
              <Link
                href="/sample-report"
                className="rounded-[5px] border border-border-strong bg-elevated px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-subtle"
              >
                See a sample report
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-hairline pt-5 font-mono text-xs text-ink-secondary">
              <span>Read-only access</span>
              <span>·</span>
              <span>NDA before work</span>
              <span>·</span>
              <span>Written scope</span>
              <span>·</span>
              <span>One free revision</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroTopologyCard />
          </div>
        </div>
      </Section>

      {/* 2. Problems we find — 4-row numbered ledger */}
      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Problems we find</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.95rem]">
              Four quiet gaps in SaaS stacks
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Built for 5–100 person teams without DevOps.
            </p>
          </div>

          <div className="divide-y divide-hairline border-t border-b border-hairline lg:col-span-8">
            {siteConfig.auditAreas.map((area, index) => (
              <Link
                key={area.slug}
                href={`/services/${area.slug}`}
                className="group grid grid-cols-1 gap-2 px-2 py-4 transition-colors hover:bg-elevated sm:grid-cols-12 sm:items-center"
              >
                <span className="font-mono text-xs text-accent sm:col-span-3">
                  0{index + 1} · {area.shortTitle}
                </span>
                <span className="text-sm text-ink-secondary sm:col-span-7">
                  {area.homeProblem}
                </span>
                <span className="font-mono text-xs text-ink group-hover:text-accent sm:col-span-2 sm:text-right">
                  Details →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. What's included — 5 deliverables + report preview */}
      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Eyebrow>What&apos;s included</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.95rem]">
              One clear report your developers can act on
            </h2>
            <ul className="mt-5 divide-y divide-hairline border-t border-b border-hairline">
              {siteConfig.reportDeliverables.map((item) => (
                <li key={item.code} className="flex items-baseline gap-3 py-3">
                  <span className="font-mono text-xs text-accent">{item.code}</span>
                  <div>
                    <p className="text-sm font-medium text-ink">{item.title}</p>
                    <p className="text-xs text-ink-secondary">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/sample-report"
              className="editorial-link mt-5 inline-block font-mono text-xs text-ink"
            >
              See full sample report →
            </Link>
          </div>

          <div className="lg:col-span-7">
            <ReportExcerpt compact />
          </div>
        </div>
      </Section>

      {/* 4. How it works — 4 steps + SVG diagram */}
      <Section>
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.95rem]">
              Four steps, zero disruption
            </h2>
          </div>
          <Link
            href="/security"
            className="editorial-link font-mono text-xs text-ink-muted"
          >
            Read data &amp; access policy →
          </Link>
        </div>

        <AuditProcessDiagram />

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-[6px] border border-hairline bg-elevated p-4"
            >
              <span className="font-mono text-xs text-accent">{step.num}</span>
              <h3 className="mt-1 font-serif text-lg font-medium text-ink">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Pricing + Founding Client compact banner */}
      <Section>
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.95rem]">
              Three scopes, fixed pricing
            </h2>
          </div>
          <Link
            href="/packages"
            className="editorial-link font-mono text-xs text-ink"
          >
            Full scope &amp; exclusions →
          </Link>
        </div>

        <PackagesComparison compact />

        {siteConfig.operatingModel.foundingClientProgram.enabled && (
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-[6px] border border-accent-border bg-accent-tint/60 p-5 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
                Founding Client Program
              </span>
              <p className="mt-1 text-sm text-ink">
                {siteConfig.operatingModel.foundingClientProgram.description}
              </p>
            </div>
            <Link
              href="/request-audit"
              className="shrink-0 font-mono text-xs font-medium text-accent underline underline-offset-4"
            >
              Request an audit →
            </Link>
          </div>
        )}
      </Section>

      {/* 6. Founders (renders only if real founder profiles exist in site.config.ts) */}
      {siteConfig.founders.some((f) => f.name.trim() && f.role.trim() && f.bio.trim()) && (
        <Section>
          <FoundersSection />
        </Section>
      )}

      {/* Hidden proof components gated by feature flags */}
      <FlaggedProofSections />

      {/* 7. FAQ — 6 concise questions */}
      <Section>
        <FaqSection />
      </Section>

      {/* 8. Final CTA */}
      <Section noBorder>
        <div className="flex flex-col items-start justify-between gap-6 rounded-[6px] border border-border-strong bg-elevated p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-[1.85rem]">
              Ready to audit your cloud setup?
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Read-only access. Fixed quote in 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/request-audit"
              className="rounded-[5px] bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Request an audit
            </Link>
            <Link
              href="/contact"
              className="rounded-[5px] border border-border-strong bg-paper px-5 py-3 text-sm font-medium text-ink hover:bg-subtle"
            >
              Book a free 15-minute call
            </Link>
          </div>
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
