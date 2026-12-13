'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { siteConfig } from '@content/site.config';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (!siteConfig.announcementBar.enabled || dismissed) {
    return null;
  }

  return (
    <div className="no-print border-b border-border-dark bg-navy px-4 py-2 text-xs text-ink-on-dark">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 sm:px-4 lg:px-8">
        <p className="flex-1 text-center leading-snug">
          <span className="text-ink-on-dark-muted">
            {siteConfig.announcementBar.text}
          </span>{' '}
          <Link
            href={siteConfig.announcementBar.href}
            className="font-medium text-[#38BDF8] underline underline-offset-4 hover:text-white"
          >
            {siteConfig.announcementBar.ctaLabel}
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] text-ink-on-dark-muted hover:bg-navy-surface hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

