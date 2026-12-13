import type { Metadata } from 'next';
import Image from 'next/image';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { ClosingDarkBand } from '@/components/home/ClosingDarkBand';

export const metadata: Metadata = {
  title: 'About InfraEnc',
  description:
    'Focused cloud infrastructure audits for software startups, with NDA specialists and direct founder review.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const showTeamPhotos = siteConfig.features.showTeamPhotos;

  return (
    <>
      {/* Light Asymmetric Hero */}
      <Band tone="light">
        <div className="max-w-3xl">
          <Eyebrow>About InfraEnc</Eyebrow>
          <h1 className="mt-3 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-dark sm:text-5xl">
            Independent cloud audits without agency bloat
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {siteConfig.brand.tagline} We work with software teams across{' '}
            {siteConfig.brand.markets.join(', ')}.
          </p>
        </div>
      </Band>

      {/* Tinted Operating Model Panel */}
      <Band tone="tinted">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-[22px] border border-light-border bg-white p-7 lg:col-span-6">
            <Eyebrow>How Reviews Are Staffed</Eyebrow>
            <h2 className="mt-2 font-heading text-2xl font-bold text-dark">
              Honest operating model
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {siteConfig.operatingModel.summary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {siteConfig.postAuditNote}
            </p>
          </div>

          <div className="rounded-[22px] border border-cyan-border bg-cyan-tint/70 p-7 lg:col-span-6">
            <Eyebrow>{siteConfig.operatingModel.foundingClientProgram.title}</Eyebrow>
            <h2 className="mt-2 font-heading text-2xl font-bold text-dark">
              First 3 to 5 client engagements
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-dark/85">
              {siteConfig.operatingModel.foundingClientProgram.summary}
            </p>
            <div className="mt-5">
              <TriggerAuditButton>Apply for a founding-client audit</TriggerAuditButton>
            </div>
          </div>
        </div>
      </Band>

      {/* Light Founders Grid (never invented; hidden/minimal when empty) */}
      <Band tone="light">
        <Eyebrow>Leadership</Eyebrow>
        <h2 className="mt-2 font-heading text-2xl font-bold text-dark sm:text-3xl">
          Founders
        </h2>

        {siteConfig.founders.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.founders.map((founder) => (
              <div
                key={founder.name}
                className="rounded-[20px] border border-light-border bg-white p-6"
              >
                {showTeamPhotos && founder.photoUrl && (
                  <Image
                    src={founder.photoUrl}
                    alt={founder.name}
                    width={64}
                    height={64}
                    className="mb-4 h-16 w-16 rounded-full object-cover"
                  />
                )}
                <h3 className="font-heading text-lg font-bold text-dark">
                  {founder.name}
                </h3>
                <p className="font-mono text-xs text-cyan-ink">{founder.role}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {founder.bio}
                </p>
                {founder.linkedinUrl && (
                  <a
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block font-mono text-xs text-cyan-ink hover:underline"
                  >
                    LinkedIn ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 max-w-xl text-sm text-ink-secondary">
            Every engagement includes a scoping call and final walkthrough directly with the founders before handover.
          </p>
        )}
      </Band>

      <ClosingDarkBand />
    </>
  );
}

