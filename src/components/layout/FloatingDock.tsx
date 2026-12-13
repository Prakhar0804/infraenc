'use client';

import Link from 'next/link';
import { Calendar, MessageCircle } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { useAuditModal } from '@/components/modals/AuditModalContext';

export function FloatingDock() {
  const { openModal } = useAuditModal();
  const bookingUrl = siteConfig.brand.bookingUrl.trim();
  const whatsappRaw = siteConfig.brand.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappHref = whatsappRaw ? `https://wa.me/${whatsappRaw}` : '';

  return (
    <>
      {/* Desktop Bottom-Right Round Action Buttons */}
      <div className="no-print fixed right-5 bottom-5 z-30 hidden flex-col items-end gap-2.5 sm:flex">
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-light-border bg-white px-4 text-xs font-semibold text-dark shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4 text-[#0A7C91]" />
            <span>WhatsApp</span>
          </a>
        )}
        {bookingUrl ? (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-dark-border bg-dark px-5 text-xs font-semibold text-white shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-dark-card"
          >
            <Calendar className="h-4 w-4 text-cyan" />
            <span>Book a call</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-dark-border bg-dark px-5 text-xs font-semibold text-white shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-dark-card"
          >
            <Calendar className="h-4 w-4 text-cyan" />
            <span>Book a call</span>
          </Link>
        )}
      </div>

      {/* Mobile Compact Bottom Dock */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-dark-border bg-dark/95 px-3 py-2.5 backdrop-blur-md sm:hidden">
        <button
          type="button"
          onClick={() => openModal('Not sure')}
          className="flex-1 rounded-[10px] bg-cyan px-3 py-2.5 text-xs font-semibold text-dark"
        >
          Request an audit
        </button>
        {bookingUrl ? (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-dark-border bg-dark-card px-3.5 py-2.5 text-xs font-medium text-white"
          >
            <Calendar className="h-3.5 w-3.5 text-cyan" />
            <span>Book a call</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-dark-border bg-dark-card px-3.5 py-2.5 text-xs font-medium text-white"
          >
            <Calendar className="h-3.5 w-3.5 text-cyan" />
            <span>Book a call</span>
          </Link>
        )}
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-dark-border bg-dark-card text-cyan"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        )}
      </div>
    </>
  );
}

