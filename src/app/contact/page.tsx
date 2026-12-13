import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, ShieldCheck, Mail } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Book a free 15-minute intro call or send an inquiry regarding a read-only cloud infrastructure audit.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const bookingUrl = siteConfig.brand.bookingUrl.trim();

  return (
    <>
      <Band tone="light">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Dark Info & Booking Rail */}
          <div className="flex flex-col justify-between rounded-[24px] bg-dark p-7 text-white sm:p-9 lg:col-span-5">
            <div>
              <Eyebrow on="dark">Talk To Founders</Eyebrow>
              <h1 className="mt-3 font-heading text-3xl leading-[1.1] font-bold text-white sm:text-4xl">
                Book a free 15-minute call
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-ink-on-dark-muted">
                Walk through your cloud footprint and confirm fixed pricing before sharing any access.
              </p>

              {bookingUrl && (
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-[12px] bg-cyan px-5 py-3 text-sm font-semibold text-dark hover:bg-cyan-hover"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Open booking calendar ↗</span>
                </a>
              )}
            </div>

            <div className="mt-8 space-y-3 border-t border-dark-border pt-6 text-xs text-ink-on-dark-muted">
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-cyan" />
                <span>Read-only IAM access · NDA before work</span>
              </p>
              {siteConfig.brand.contactEmail && (
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-cyan" />
                  <a
                    href={`mailto:${siteConfig.brand.contactEmail}`}
                    className="hover:text-white"
                  >
                    {siteConfig.brand.contactEmail}
                  </a>
                </p>
              )}
              <Link
                href="/request-audit"
                className="inline-block font-mono text-cyan hover:underline"
              >
                Or submit detailed audit scope →
              </Link>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Band>
    </>
  );
}

