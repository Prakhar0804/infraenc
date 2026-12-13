'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, MessageCircle } from 'lucide-react';
import { useEnquiryModal } from '@/components/modals/EnquiryContext';

export function FloatingActions() {
  const pathname = usePathname();
  const { openModal } = useEnquiryModal();
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || '';
  const whatsappRaw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
  const whatsappDigits = whatsappRaw.replace(/[^0-9]/g, '');

  if (pathname.startsWith('/admin') || pathname === '/thank-you') {
    return null;
  }

  const callHref = bookingUrl || '/contact';
  const isExternalCall = Boolean(bookingUrl);

  return (
    <>
      {/* Desktop bottom-right floating actions */}
      <div className="no-print fixed right-5 bottom-5 z-30 hidden flex-col items-end gap-2.5 sm:flex">
        {whatsappDigits ? (
          <a
            href={`https://wa.me/${whatsappDigits}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[8px] border border-hairline bg-white px-3.5 py-2 text-xs font-medium text-ink shadow-md transition-transform hover:-translate-y-0.5 hover:border-border-strong"
          >
            <MessageCircle className="h-4 w-4 text-accent-text" />
            <span>WhatsApp</span>
          </a>
        ) : null}

        {isExternalCall ? (
          <a
            href={callHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[8px] bg-navy px-4 py-2.5 text-xs font-medium text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-navy-surface"
          >
            <Calendar className="h-4 w-4 text-[#38BDF8]" />
            <span>Book a call</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[8px] bg-navy px-4 py-2.5 text-xs font-medium text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-navy-surface"
          >
            <Calendar className="h-4 w-4 text-[#38BDF8]" />
            <span>Book a call</span>
          </Link>
        )}
      </div>

      {/* Mobile compact bottom action bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-white px-3 py-2.5 sm:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openModal()}
            className="flex-1 rounded-[8px] bg-accent px-3 py-2.5 text-xs font-medium text-white hover:bg-accent-hover"
          >
            Request an audit
          </button>

          {isExternalCall ? (
            <a
              href={callHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[8px] border border-border-strong bg-soft px-3 py-2.5 text-xs font-medium text-ink"
            >
              Book a call
            </a>
          ) : (
            <Link
              href="/contact"
              className="rounded-[8px] border border-border-strong bg-soft px-3 py-2.5 text-xs font-medium text-ink"
            >
              Book a call
            </Link>
          )}

          {whatsappDigits ? (
            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-border-strong bg-soft text-accent-text"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
}

