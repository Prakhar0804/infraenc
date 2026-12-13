import { siteConfig } from '@content/site.config';
import { HeroStage } from '@/components/home/HeroStage';
import { JourneyBridge } from '@/components/home/JourneyBridge';
import { TrustMarquee } from '@/components/home/TrustMarquee';
import { BentoPillarsGrid } from '@/components/home/BentoPillarsGrid';
import { StickyAuditStory } from '@/components/home/StickyAuditStory';
import { IndustriesVerticalTabs } from '@/components/home/IndustriesVerticalTabs';
import { MetricsBand } from '@/components/home/MetricsBand';
import { ReportShowcaseSection } from '@/components/home/ReportShowcaseSection';
import { FoundingAccentBand } from '@/components/home/FoundingAccentBand';
import { InsightsCoverGrid } from '@/components/home/InsightsCoverGrid';
import { FaqSplitSection } from '@/components/home/FaqSplitSection';
import { ClosingDarkBand } from '@/components/home/ClosingDarkBand';

export default function HomePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteConfig.faqs.slice(0, 6).map((item) => ({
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
      {/* 3. Dark 90vh Hero w/ Overlapping Cards & Curved SVG Divider */}
      <HeroStage />

      {/* 4. Overlapping Audit Journey Strip (-48px bridge card) */}
      <JourneyBridge />

      {/* 5. Tinted "What you can count on" Marquee (+ gated ClientLogoMarquee) */}
      <TrustMarquee />

      {/* 6. Asymmetric Light Bento Grid (7+5 / 5+7) w/ Custom SVGs */}
      <BentoPillarsGrid />

      {/* 7. Dark Sticky Scroll Story (6-step review sequence) */}
      <StickyAuditStory />

      {/* 8. Tinted Vertical Tabs (SaaS / Fintech / E-commerce) */}
      <IndustriesVerticalTabs />

      {/* 9. Dark Full-Bleed Count-Up Numbers Band */}
      <MetricsBand />

      {/* 10. Light Tilted Sample Report Showcase */}
      <ReportShowcaseSection />

      {/* 11. Electric Cyan Accent Band: Founding Client (+ gated Testimonials & Case Studies) */}
      <FoundingAccentBand />

      {/* 12. Light Insights Typographic Cover Cards */}
      <InsightsCoverGrid />

      {/* 13. Tinted Split Sticky FAQ Accordion */}
      <FaqSplitSection />

      {/* 14. Dark Full-Bleed Final CTA w/ Cloud-Network Line Art */}
      <ClosingDarkBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}

