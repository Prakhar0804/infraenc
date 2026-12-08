import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'About',
  description:
    'About InfraEnc: a small cloud infrastructure audit agency built for 5–100 person software companies in India, the UK, and the US.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const validFounders = siteConfig.founders.filter(
    (f) => f.name.trim().length > 0
  );

  return (
    <>
      <Section>
        <Eyebrow>About InfraEnc</Eyebrow>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          A small engineering audit agency—built to give growing software teams an honest second opinion
        </h1>
        <div className="mt-5 max-w-[65ch] space-y-4 text-base leading-relaxed text-ink-secondary">
          <p>
            Most SaaS companies between 5 and 100 people run production workloads
            built by product engineers under shipping pressure. Hiring a full-time
            staff DevOps engineer is often premature, while large consultancies push
            multi-month retainers and unnecessary re-architectures.
          </p>
          <p>
            InfraEnc exists for the gap in between: a short, fixed-price, read-only
            audit that tells you plainly what is costing too much, where backups
            or alerts are missing, and which single points of failure deserve
            attention first.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>How We Operate</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
              Transparent about our size and specialist model
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-ink-secondary lg:col-span-7">
            <p>{siteConfig.operatingModel.summary}</p>
            <p>
              We do not pretend to have dozens of full-time employees on standby.
              By keeping our core team lean and pairing founder-led quality review
              with vetted specialists per cloud stack, you speak directly with the
              people accountable for your report.
            </p>
          </div>
        </div>
      </Section>

      {validFounders.length > 0 && (
        <Section>
          <Eyebrow>Founders</Eyebrow>
          <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
            Who you work with
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {validFounders.map((founder) => (
              <div
                key={founder.name}
                className="flex gap-5 rounded-[6px] border border-hairline bg-elevated p-6"
              >
                {siteConfig.features.showTeamPhotos && founder.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={founder.photoUrl}
                    alt={founder.name}
                    className="h-16 w-16 shrink-0 rounded-[4px] border border-hairline object-cover"
                  />
                ) : null}
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink">
                    {founder.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-accent">
                    {founder.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {founder.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section noBorder>
        <div className="rounded-[6px] border border-border-strong bg-elevated p-7 sm:p-9">
          <Eyebrow>Trust &amp; Risk Reduction</Eyebrow>
          <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
            We are a new agency—here is how we lower your risk
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
                01 · Written scope first
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                Every engagement starts with a mutual NDA, an explicit checklist
                of what is in scope, and a fixed fee agreed before work starts.
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
                02 · Read-only boundary
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                We cannot alter production resources or access customer records,
                and access is removed within 2 days of delivery.
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
                03 · Revision-first policy
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                {siteConfig.operatingModel.satisfactionPolicy}
              </p>
            </div>
          </div>
          <div className="mt-7 border-t border-hairline pt-6">
            <Link
              href="/request-audit"
              className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Request an audit
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

