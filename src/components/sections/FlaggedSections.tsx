import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

/**
 * Proof components intentionally gated by flags in `content/site.config.ts`.
 * When flags are `false`, nothing renders—ensuring zero fabricated social proof.
 */

export function CertificationsRow() {
  if (!siteConfig.features.showCertifications || siteConfig.certifications.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 border-t border-hairline pt-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
        Verified credentials
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        {siteConfig.certifications.map((cert) => (
          <span
            key={cert.name}
            className="rounded-full border border-hairline bg-soft px-3 py-1 font-mono text-xs text-ink"
          >
            {cert.name} · {cert.issuer}
          </span>
        ))}
      </div>
    </div>
  );
}

export function FlaggedProofSections() {
  const { showClientLogos } = siteConfig.features;
  if (!showClientLogos || siteConfig.clientLogos.length === 0) {
    return null;
  }

  return (
    <Section>
      <Eyebrow>Clients</Eyebrow>
      <div className="mt-4 flex flex-wrap gap-6">
        {siteConfig.clientLogos.map((logo) => (
          <span key={logo.name} className="text-sm font-semibold text-ink-secondary">
            {logo.name}
          </span>
        ))}
      </div>
    </Section>
  );
}
