'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MobileStickyCta() {
  const pathname = usePathname();

  if (
    pathname.startsWith('/request-audit') ||
    pathname.startsWith('/admin') ||
    pathname === '/thank-you'
  ) {
    return null;
  }

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-paper px-4 py-3 sm:hidden">
      <Link
        href="/request-audit"
        className="flex w-full items-center justify-center rounded-[5px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
      >
        Request an audit
      </Link>
    </div>
  );
}
