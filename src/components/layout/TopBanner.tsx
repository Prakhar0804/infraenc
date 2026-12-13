'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { siteConfig } from '@content/site.config';

export function TopBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (!siteConfig.announcementBar.enabled || dismissed) {
    return null;
  }

  return (
    <div className="bg-cyan text-dark">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-2 text-xs font-medium sm:px-8 lg:px-12">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-center">
          <span>{siteConfig.announcementBar.text}</span>
          <Link
            href={siteConfig.announcementBar.href}
            className="font-mono font-semibold underline decoration-dark/40 underline-offset-4 hover:decoration-dark"
          >
            {siteConfig.announcementBar.ctaLabel}
          </Link>
        </div>
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={() => setDismissed(true)}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] text-dark/80 transition-colors hover:bg-dark/10 hover:text-dark"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

