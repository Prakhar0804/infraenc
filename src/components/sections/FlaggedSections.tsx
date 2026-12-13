import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

/**
 * Proof sections intentionally gated by feature flags in `content/site.config.ts`.
 * When flags are `false`, nothing is rendered—ensuring zero fabricated social proof.
 */

export function FlaggedProofSections() {
  const {
    showTestimonials,
    showClientLogos,
    showCaseStudies,
    showCertifications,
  } = siteConfig.features;

  if (
    !showTestimonials &&
    !showClientLogos &&
    !showCaseStudies &&
    !showCertifications
  ) {
    return null;
  }

  return (
    <>
      {showClientLogos && (
        <Section>
          <Eyebrow>Clients</Eyebrow>
          <p className="mt-2 text-sm text-ink-secondary">
            Client logos populate here once published with permission.
          </p>
        </Section>
      )}
      {showTestimonials && (
        <Section>
          <Eyebrow>Testimonials</Eyebrow>
          <p className="mt-2 text-sm text-ink-secondary">
            Verified client feedback populates here once collected.
          </p>
        </Section>
      )}
      {showCaseStudies && (
        <Section>
          <Eyebrow>Case studies</Eyebrow>
          <p className="mt-2 text-sm text-ink-secondary">
            Case studies populate here once approved by founding clients.
          </p>
        </Section>
      )}
      {showCertifications && (
        <Section>
          <Eyebrow>Certifications</Eyebrow>
          <p className="mt-2 text-sm text-ink-secondary">
            Verified certifications populate here if obtained.
          </p>
        </Section>
      )}
    </>
  );
}
