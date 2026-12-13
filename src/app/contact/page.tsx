import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { ContactForm } from '@/components/forms/ContactForm';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

export const metadata: Metadata = {
  title: 'Book a free 15-minute call',
  description:
    'Book a free 15-minute intro call or send a message to InfraEnc.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || '';

  return (
    <Section tone="soft" noBorder className="bg-cloud-grid">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.3rem]">
            Book a free 15-minute call
          </h1>
          <p className="mt-3 text-sm text-ink-secondary">
            Ask about scope, access, or our Founding Client Program.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <OpenAuditButton className="rounded-[8px] bg-accent px-4 py-2.5 text-xs font-medium text-white hover:bg-accent-hover">
              Request an audit
            </OpenAuditButton>
            {siteConfig.brand.contactEmail ? (
              <a
                href={`mailto:${siteConfig.brand.contactEmail}`}
                className="rounded-[8px] border border-border-strong bg-white px-4 py-2.5 font-mono text-xs text-ink hover:border-ink"
              >
                {siteConfig.brand.contactEmail}
              </a>
            ) : null}
          </div>

          {bookingUrl ? (
            <div className="mt-6 overflow-hidden rounded-[12px] border border-hairline bg-white">
              <iframe
                src={bookingUrl}
                title="Book a free 15-minute call with InfraEnc"
                className="h-[480px] w-full border-0"
              />
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
