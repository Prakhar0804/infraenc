import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

/**
 * Proof sections intentionally gated by feature flags in `content/site.config.ts`.
 * When flags are `false`, nothing is rendered—ensuring zero fabricated social proof.
 */

export function FlaggedProofSections() {
  const { showTestimonials, showClientLogos, showCaseStudies } = siteConfig.features;

  if (!showTestimonials && !showClientLogos && !showCaseStudies) {
    return null;
  }

  return (
    <>
      {showClientLogos && (
        <Section>
          <Eyebrow>Clients</Eyebrow>
          <p className="mt-3 text-sm text-ink-secondary">
            Client logos populate here once published with client permission.
          </p>
        </Section>
      )}
      {showTestimonials && (
        <Section>
          <Eyebrow>Client feedback</Eyebrow>
          <p className="mt-3 text-sm text-ink-secondary">
            Verified client testimonials populate here once collected.
          </p>
        </Section>
      )}
      {showCaseStudies && (
        <Section>
          <Eyebrow>Case studies</Eyebrow>
          <p className="mt-3 text-sm text-ink-secondary">
            Published case studies populate here once approved by founding clients.
          </p>
        </Section>
      )}
    </>
  );
}

