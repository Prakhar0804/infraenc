import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { ReportExcerpt } from '@/components/report/ReportExcerpt';
import { AuditProcessDiagram } from '@/components/diagrams/AuditProcessDiagram';
import { ReadOnlyAccessDiagram } from '@/components/diagrams/ReadOnlyAccessDiagram';
import { FaqSection } from '@/components/sections/FaqSection';
import { FlaggedProofSections } from '@/components/sections/FlaggedSections';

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
      {/* 1. Hero — Editorial asymmetric split */}
      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>Cloud Infrastructure Audits · AWS, Azure &amp; Google Cloud</Eyebrow>
            <h1 className="mt-4 font-serif text-[2.2rem] font-medium leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3.1rem]">
              Find what your cloud setup is wasting—and what could break—before it costs you an outage.
            </h1>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-secondary">
              InfraEnc reviews your cloud infrastructure using read-only access and
              delivers a clear, prioritised report across cost, backups, monitoring,
              and reliability in 5 to 10 working days.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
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
          </div>

          <div className="border-t border-hairline pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                  Built for
                </dt>
                <dd className="mt-1 text-ink">
                  SaaS &amp; software teams of 5–100 people with little or no dedicated DevOps.
                </dd>
              </div>
              <div className="border-t border-hairline pt-3">
                <dt className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                  Access model
                </dt>
                <dd className="mt-1 text-ink">
                  Read-only permissions only. Zero changes to production.
                </dd>
              </div>
              <div className="border-t border-hairline pt-3">
                <dt className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                  Pricing
                </dt>
                <dd className="mt-1 font-mono text-xs text-accent">
                  {siteConfig.features.showPrices
                    ? 'Fixed-price packages available'
                    : siteConfig.defaultPriceLabel}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      {/* 2. The 4 audit areas — 2x2 numbered architectural ledger (NOT 3 identical cards) */}
      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>What we inspect</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[2rem]">
              Four practical checks, not vague advice
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Every engagement inspects the same operational fundamentals that quietly
              drain budgets or cause avoidable downtime in growing startups.
            </p>
            <Link
              href="/services"
              className="editorial-link mt-5 inline-block text-sm font-medium text-ink"
            >
              Read full service breakdown →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:col-span-8">
            {siteConfig.auditAreas.map((area, index) => (
              <div key={area.slug} className="flex flex-col justify-between bg-elevated p-6">
                <div>
                  <span className="font-mono text-xs text-accent">
                    0{index + 1} · {area.shortTitle.toUpperCase()}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-ink">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {area.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-hairline pt-3 text-xs leading-relaxed text-ink-secondary">
                    {area.checks.map((check) => (
                      <li key={check} className="flex gap-2">
                        <span className="font-mono text-accent">—</span>
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-2">
                  <Link
                    href={`/services/${area.slug}`}
                    className="editorial-link font-mono text-xs text-ink"
                  >
                    Inspect {area.shortTitle.toLowerCase()} checks →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. How an audit works — numbered timeline + inline SVG diagram */}
      <Section>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Process &amp; Timeline</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[2rem]">
              How an audit runs in 5 to 10 working days
            </h2>
          </div>
          <Link
            href="/how-it-works"
            className="editorial-link font-mono text-xs text-ink"
          >
            See detailed steps &amp; IAM instructions →
          </Link>
        </div>

        <AuditProcessDiagram />

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs text-ink-muted">STEP 01–02 · ACCESS</p>
            <h3 className="mt-1.5 font-serif text-lg font-medium text-ink">
              NDA, fixed quote &amp; read-only role
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              We agree scope in writing, sign a mutual NDA, and send exact instructions
              for a read-only role (AWS, Azure, or GCP).
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-ink-muted">STEP 03–04 · ANALYSIS</p>
            <h3 className="mt-1.5 font-serif text-lg font-medium text-ink">
              Specialist review + founder QA
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Vetted cloud specialists combine baseline inventory scripts with manual
              inspection. Every report is reviewed by the founders before delivery.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-ink-muted">STEP 05–06 · HANDOVER</p>
            <h3 className="mt-1.5 font-serif text-lg font-medium text-ink">
              Report, review call &amp; clean exit
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              You receive the 6-part written deliverable, walk through priorities with
              us on a call, and revoke access within 2 days.
            </p>
          </div>
        </div>
      </Section>

      {/* 4. Sample Report Preview */}
      <Section>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Deliverable Preview</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[2rem]">
              What the written report looks like
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm text-ink-secondary">
              No slide decks filled with generic theory. You get an Executive Summary,
              Detailed Findings, Risk Matrix, Cost Savings Map, Remediation Roadmap,
              and one review meeting.
            </p>
          </div>
          <Link
            href="/sample-report"
            className="rounded-[5px] border border-border-strong bg-elevated px-4 py-2 text-sm font-medium text-ink hover:bg-subtle"
          >
            Read full sample report →
          </Link>
        </div>

        <ReportExcerpt compact />
      </Section>

      {/* 5. Honest Scope ("What we don't do") — editorial table contrast */}
      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Clear Boundaries</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[2rem]">
              What is included—and what we explicitly do not do
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Many agencies blur infrastructure tuning with cybersecurity or compliance
              work. We keep our scope narrow so you know exactly what you are paying for.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-[6px] border border-hairline bg-elevated p-6">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
                Included in every audit
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {siteConfig.deliverables.map((item) => (
                  <li key={item.title} className="flex gap-2.5">
                    <span className="font-mono text-accent">✓</span>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[6px] border border-hairline bg-subtle/50 p-6">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                Not included
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                {siteConfig.notIncluded.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="font-mono text-ink-muted">×</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-hairline pt-3 text-xs text-ink-muted">
                Your engineering team executes the fixes using our prioritised roadmap.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 6. Security & Access (Single allowed dark section) */}
      <Section dark>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Eyebrow dark>Access &amp; Data Handling</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink-on-dark sm:text-[2rem]">
              Read-only access. Revoked in 2 days. Deleted in 30.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-on-dark-muted">
              We never ask for root credentials or write permissions, and we sign a
              mutual NDA and written scope before reviewing a single resource.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink-on-dark">
              <li>• Read-only IAM role / Reader / Viewer permissions only</li>
              <li>• Technical review by vetted independent specialists under NDA</li>
              <li>• Access removed within 2 days of report delivery</li>
              <li>• Client data &amp; notes deleted within 30 days</li>
            </ul>
            <Link
              href="/security"
              className="mt-6 inline-block font-mono text-xs text-[#54C2AA] underline underline-offset-4 hover:text-white"
            >
              Read full security &amp; data handling policy →
            </Link>
          </div>

          <div className="lg:col-span-7">
            <ReadOnlyAccessDiagram />
          </div>
        </div>
      </Section>

      {/* Flagged proof sections (stay hidden while flags are false) */}
      <FlaggedProofSections />

      {/* 7. Founding Client Program + Satisfaction Policy */}
      <Section>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="rounded-[6px] border border-accent-border bg-accent-tint/60 p-6 sm:p-8 md:col-span-7">
            <Eyebrow>Founding Client Program</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
              Discounted audits for our first 3 to 5 clients
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {siteConfig.operatingModel.foundingClientProgram.description}
            </p>
            <Link
              href="/request-audit"
              className="editorial-link mt-5 inline-block text-sm font-medium text-accent"
            >
              Ask about a founding client slot →
            </Link>
          </div>

          <div className="rounded-[6px] border border-hairline bg-elevated p-6 sm:p-8 md:col-span-5">
            <Eyebrow>Satisfaction Policy</Eyebrow>
            <h2 className="mt-2 font-serif text-xl font-medium text-ink">
              One free revision + 50% refund option
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {siteConfig.operatingModel.satisfactionPolicy}
            </p>
            <p className="mt-4 font-mono text-xs text-ink-muted">
              Clear written scope before work begins.
            </p>
          </div>
        </div>
      </Section>

      {/* 8. FAQ */}
      <Section>
        <FaqSection />
      </Section>

      {/* 9. Closing CTA */}
      <Section noBorder>
        <div className="flex flex-col items-start justify-between gap-6 rounded-[6px] border border-border-strong bg-elevated p-7 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-[1.9rem]">
              Ready for a clear, honest look at your cloud infrastructure?
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Tell us which cloud provider you use and what matters most. We reply
              within 24 hours with scope confirmation and a fixed-price quote.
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
              Book a 15-min call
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

