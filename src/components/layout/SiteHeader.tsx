'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { useEnquiryModal } from '@/components/modals/EnquiryContext';

type MenuKey = 'services' | 'industries' | null;

export function SiteHeader() {
  const pathname = usePathname();
  const { open: modalOpen, openModal } = useEnquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (modalOpen) setOpenMenu(null);
  }, [modalOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 border-b border-hairline bg-white transition-[height,box-shadow] duration-200 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between px-5 transition-[height] duration-200 sm:px-8 lg:px-12 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-[-0.02em] text-ink"
        >
          {siteConfig.brand.name}
        </Link>

        {/* Desktop Nav with Mega Menus */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {/* Services Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'services'}
              onClick={() =>
                setOpenMenu((prev) => (prev === 'services' ? null : 'services'))
              }
              className={`inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                pathname.startsWith('/services')
                  ? 'text-accent-text'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <span>Services</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {openMenu === 'services' && (
              <div className="absolute top-full left-0 w-[460px] pt-2">
                <div className="rounded-[12px] border border-hairline bg-white p-4 shadow-lg">
                  <div className="grid grid-cols-2 gap-2">
                    {siteConfig.auditAreas.map((area) => (
                      <Link
                        key={area.slug}
                        href={`/services/${area.slug}`}
                        className="group rounded-[8px] p-3 transition-colors hover:bg-soft"
                      >
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-accent-text">
                          {area.eyebrow}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-ink group-hover:text-accent-text">
                          {area.shortTitle}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-ink-secondary">
                          {area.summary}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 border-t border-hairline pt-2.5">
                    <Link
                      href="/services"
                      className="font-mono text-xs font-medium text-accent-text hover:underline"
                    >
                      All audit services →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Who We Serve Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('industries')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'industries'}
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === 'industries' ? null : 'industries'
                )
              }
              className={`inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                pathname.startsWith('/industries')
                  ? 'text-accent-text'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <span>Who we serve</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {openMenu === 'industries' && (
              <div className="absolute top-full left-0 w-[340px] pt-2">
                <div className="rounded-[12px] border border-hairline bg-white p-3 shadow-lg">
                  <div className="space-y-1">
                    {siteConfig.industries.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        className="block rounded-[8px] p-3 transition-colors hover:bg-soft"
                      >
                        <p className="text-sm font-semibold text-ink">
                          {ind.name}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          {ind.cardSummary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {siteConfig.navigation.header.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition-colors ${
                  active
                    ? 'text-accent-text'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openModal()}
            className="hidden whitespace-nowrap rounded-[8px] bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            Request an audit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-fullscreen-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-hairline bg-soft text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-fullscreen-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-white px-5 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="space-y-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent-text">
                Services
              </p>
              <div className="mt-2 grid grid-cols-1 gap-1.5">
                {siteConfig.auditAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/services/${area.slug}`}
                    className="rounded-[8px] border border-hairline bg-soft/60 px-3.5 py-2.5 text-sm font-medium text-ink"
                  >
                    {area.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent-text">
                Who we serve
              </p>
              <div className="mt-2 grid grid-cols-1 gap-1.5">
                {siteConfig.industries.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="rounded-[8px] border border-hairline bg-soft/60 px-3.5 py-2.5 text-sm font-medium text-ink"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-1 border-t border-hairline pt-4">
              {siteConfig.navigation.header.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-[8px] px-3 py-2.5 text-base font-medium text-ink hover:bg-soft"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="block rounded-[8px] px-3 py-2.5 text-base font-medium text-ink hover:bg-soft"
              >
                Book a free 15-minute call
              </Link>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openModal();
                }}
                className="w-full rounded-[8px] bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-hover"
              >
                Request an audit
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
