import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Book a call',
  description:
    'Book a 15-minute intro call or send a message to InfraEnc regarding a read-only cloud infrastructure audit.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || '';

  return (
    <Section noBorder>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.4rem]">
            Talk with the founders
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Have a question about scope, read-only permissions, or our Founding
            Client Program? Send a short note or schedule a 15-minute call.
          </p>

          <div className="mt-7 space-y-4 border-t border-hairline pt-6 text-sm">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                Direct email
              </p>
              <a
                href={`mailto:${siteConfig.brand.contactEmail}`}
                className="editorial-link mt-1 inline-block font-mono text-sm text-ink"
              >
                {siteConfig.brand.contactEmail}
              </a>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                Ready to start?
              </p>
              <p className="mt-1 text-ink-secondary">
                If you already know you want a quote within 24 hours, use the{' '}
                <Link href="/request-audit" className="editorial-link text-ink">
                  audit request form
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-[6px] border border-hairline bg-elevated p-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              Schedule a 15-minute call
            </p>
            {bookingUrl ? (
              <div className="mt-4 overflow-hidden rounded-[4px] border border-hairline bg-paper">
                <iframe
                  src={bookingUrl}
                  title="Schedule an introductory call with InfraEnc"
                  className="h-[520px] w-full border-0"
                />
              </div>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                Calendar embed appears here once{' '}
                <code className="font-mono text-ink">NEXT_PUBLIC_BOOKING_URL</code>{' '}
                (Cal.com or Calendly) is configured. Meanwhile, include your
                preferred time window in the message form.
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}

