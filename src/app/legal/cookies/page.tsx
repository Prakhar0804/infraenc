import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Band';

export const metadata: Metadata = {
  title: 'Cookie Notice',
  description: 'Cookie and analytics notice for InfraEnc.',
  alternates: { canonical: '/legal/cookies' },
};

export default function CookiesPage() {
  const analyticsOn = siteConfig.features.enableAnalytics;

  return (
    <Section tone="white" noBorder>
      <article className="mx-auto max-w-[65ch]">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-2 text-3xl font-bold text-ink">Cookie Notice</h1>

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
