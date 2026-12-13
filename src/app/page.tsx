import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';
import { HeroScorecard, AuditJourneyStrip } from '@/components/home/HeroScorecard';
import { TrustStrip } from '@/components/home/TrustStrip';
import { ServicesBento } from '@/components/home/ServicesBento';
import { TestimonialsOrFoundingSection } from '@/components/home/TestimonialsCarousel';
import { WhoWeServeSection } from '@/components/home/WhoWeServeSection';
import { AuditNumbersBand } from '@/components/home/AuditNumbersBand';
import { SampleFindingsSection } from '@/components/home/SampleFindingsSection';
import { InsightsPreviewSection } from '@/components/home/InsightsPreviewSection';
import { ReadOnlyAccessDiagram } from '@/components/diagrams/ReadOnlyAccessDiagram';
import { CertificationsRow } from '@/components/sections/FlaggedSections';
import { FaqSection } from '@/components/sections/FaqSection';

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
      {/* 3. Hero + 4-step Audit Journey Strip */}
      <Section tone="soft" className="bg-cloud-grid">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow>AWS · Azure · Google Cloud</Eyebrow>
            <h1 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[2.75rem]">
              Cut cloud waste and prevent avoidable downtime.
            </h1>
            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              Read-only cloud infrastructure audit and fix plan in 5 to 10 working days.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <OpenAuditButton>Request an audit</OpenAuditButton>
              <Link
                href="/contact"
                className="rounded-[8px] border border-border-strong bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                Book a free 15-minute call
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroScorecard />
          </div>
        </div>

        <AuditJourneyStrip />
      </Section>

      {/* 4. Trust strip */}
      <Section tone="white">
        <ScrollReveal>
          <TrustStrip />
        </ScrollReveal>
      </Section>

      {/* 5. Audit areas bento grid */}
      <Section tone="soft">
        <ScrollReveal>
          <ServicesBento />
        </ScrollReveal>
      </Section>

      {/* 6. How we work */}
      <Section tone="white" className="cv-auto">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Eyebrow>How We Work</Eyebrow>
              <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Read-only review, supervised by founders
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {siteConfig.operatingModel.summary} Zero production changes; access removed in 2 days.
              </p>
              <div className="mt-5">
                <Link
                  href="/how-it-works"
                  className="font-mono text-xs font-medium text-accent-text hover:underline"
                >
                  See how it works →
                </Link>
              </div>
              <CertificationsRow />
            </div>

            <div className="lg:col-span-7">
              <ReadOnlyAccessDiagram light />
            </div>
          </div>
        </ScrollReveal>
      </Section>

      {/* 7. Customer stories carousel (hidden) / Founding Client Program */}
      <Section tone="soft" className="cv-auto">
        <ScrollReveal>
          <TestimonialsOrFoundingSection />
        </ScrollReveal>
      </Section>

      {/* 8. Who we serve */}
      <Section tone="white">
        <ScrollReveal>
          <WhoWeServeSection />
        </ScrollReveal>
      </Section>

      {/* 9. The audit in numbers (single dark navy band) */}
      <Section tone="navy" className="cv-auto">
        <ScrollReveal>
          <AuditNumbersBand />
        </ScrollReveal>
      </Section>

      {/* 10. Sample findings (or case studies behind flag) */}
      <Section tone="white" className="cv-auto">
        <ScrollReveal>
          <SampleFindingsSection />
        </ScrollReveal>
      </Section>

      {/* 11. Insights */}
      <Section tone="soft" className="cv-auto">
        <ScrollReveal>
          <InsightsPreviewSection />
        </ScrollReveal>
      </Section>

      {/* 12. FAQ accordion */}
      <Section tone="white" className="cv-auto">
        <ScrollReveal>
          <FaqSection />
        </ScrollReveal>
      </Section>

      {/* 13. Closing CTA */}
      <Section tone="soft" noBorder className="cv-auto">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[12px] border border-hairline bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.85rem]">
              Ready to audit your cloud setup?
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Read-only access. Fixed quote in 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <OpenAuditButton>Request an audit</OpenAuditButton>
            <Link
              href="/contact"
              className="rounded-[8px] border border-border-strong bg-soft px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-white"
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
