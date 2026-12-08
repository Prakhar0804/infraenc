import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Cookie Notice (Draft)',
  description: 'Cookie and analytics usage notice for InfraEnc.',
  alternates: { canonical: '/legal/cookies' },
};

export default function CookiesPage() {
  const analyticsOn = siteConfig.features.enableAnalytics;

  return (
    <Section noBorder>
      <article className="mx-auto max-w-[68ch]">
        <div className="mb-6 rounded-[4px] border border-[#E6CF91] bg-[#FEF6DF] px-4 py-2.5 font-mono text-xs text-[#854D0E]">
          Draft document · Have a lawyer review before launch.
        </div>

        <Eyebrow>Legal · Draft</Eyebrow>
        <h1 className="mt-2 font-serif text-3xl font-medium text-ink">
          Cookie Notice
        </h1>

        <div className="prose-editorial mt-8">
          {analyticsOn ? (
            <>
              <h2>Analytics &amp; essential cookies</h2>
              <p>
                Website analytics are currently enabled via a privacy-focused
                provider configured in environment variables. Strictly necessary
                cookies are used only for anti-spam verification (Cloudflare
                Turnstile) on forms and authenticated admin sessions.
              </p>
            </>
          ) : (
            <>
              <h2>No tracking or advertising cookies</h2>
              <p>
                Analytics scripts are currently disabled on this site. We do not
                set advertising or cross-site tracking cookies. Essential storage
                or cookies may be used strictly for form spam protection
                (Cloudflare Turnstile) and authenticated internal admin sessions.
              </p>
            </>
          )}
        </div>
      </article>
    </Section>
  );
}

