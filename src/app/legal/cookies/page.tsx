import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Cookie Notice (Draft)',
  description: 'Cookie and analytics notice for InfraEnc.',
  alternates: { canonical: '/legal/cookies' },
};

export default function CookiesPage() {
  const analyticsOn = siteConfig.features.enableAnalytics;

  return (
    <Section noBorder>
      <article className="mx-auto max-w-[65ch]">
        <div className="mb-5 rounded-[4px] border border-[#E6CF91] bg-[#FEF6DF] px-4 py-2 font-mono text-xs text-[#854D0E]">
          Draft document · Have a lawyer review before launch.
        </div>

        <Eyebrow>Legal · Draft</Eyebrow>
        <h1 className="mt-2 font-serif text-3xl font-medium text-ink">
          Cookie Notice
        </h1>

        <div className="prose-editorial mt-6">
          {analyticsOn ? (
            <p>
              Privacy-focused analytics are enabled. Essential storage is used
              only for Cloudflare Turnstile spam checks and admin sessions.
            </p>
          ) : (
            <p>
              Analytics and tracking cookies are disabled. Essential storage is
              used strictly for form spam protection and admin login sessions.
            </p>
          )}
        </div>
      </article>
    </Section>
  );
}
