'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { useAuditModal } from '@/components/modals/AuditModalContext';

const loadMegaMenu = () =>
  import('./ServicesMegaMenu').then((m) => m.ServicesMegaMenu);
const DynamicServicesMegaMenu = dynamic(loadMegaMenu, { ssr: false });

type MenuKey = 'services' | 'industries' | null;

function isDarkHeroPath(pathname: string): boolean {
  if (pathname === '/') return true;
  if (pathname.startsWith('/services/')) return true;
  if (pathname === '/how-it-works') return true;
  if (pathname === '/security') return true;
  if (pathname.startsWith('/industries/')) return true;
  return false;
}

export function Navbar() {
  const pathname = usePathname() || '/';
  const { open: modalOpen, openModal } = useAuditModal();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  const darkHero = isDarkHeroPath(pathname);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (modalOpen) {
      setOpenMenu(null);
      setMobileOpen(false);
    }
  }, [modalOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const preload = () => {
      void loadMegaMenu();
    };
    window.addEventListener('pointerdown', preload, { once: true, passive: true });
    const timer = window.setTimeout(preload, 1600);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', preload);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
    };
  }, []);

  const surfaceClass =
    darkHero && !scrolled && !openMenu
      ? 'bg-transparent border-b border-transparent'
      : 'bg-dark/95 backdrop-blur-md border-b border-dark-border shadow-lg';

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 h-[72px] transition-all duration-200 ${
        darkHero ? '-mb-[72px]' : ''
      } ${surfaceClass}`}
    >
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-[-0.03em] text-white"
        >
          Infra<span className="text-cyan">Enc</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <button
            type="button"
            aria-expanded={openMenu === 'services'}
            onMouseEnter={() => {
              void loadMegaMenu();
            }}
            onTouchStart={() => {
              void loadMegaMenu();
            }}
            onFocus={() => {
              void loadMegaMenu();
            }}
            onClick={() =>
              setOpenMenu((prev) => (prev === 'services' ? null : 'services'))
            }
            className={`inline-flex items-center gap-1 rounded-[10px] px-3.5 py-2 text-sm font-medium transition-colors ${
              openMenu === 'services' || pathname.startsWith('/services')
                ? 'bg-dark-card text-cyan'
                : 'text-ink-on-dark-muted hover:text-white'
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                openMenu === 'services' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            aria-expanded={openMenu === 'industries'}
            onClick={() =>
              setOpenMenu((prev) => (prev === 'industries' ? null : 'industries'))
            }
            className={`inline-flex items-center gap-1 rounded-[10px] px-3.5 py-2 text-sm font-medium transition-colors ${
              openMenu === 'industries' || pathname.startsWith('/industries')
                ? 'bg-dark-card text-cyan'
                : 'text-ink-on-dark-muted hover:text-white'
            }`}
          >
            <span>Who we serve</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                openMenu === 'industries' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {[
            { href: '/how-it-works', label: 'How it works' },
            { href: '/packages', label: 'Packages' },
            { href: '/insights', label: 'Insights' },
            { href: '/about', label: 'About' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-[10px] px-3.5 py-2 text-sm font-medium transition-colors ${
                pathname === item.href || pathname.startsWith(item.href + '/')
                  ? 'text-cyan'
                  : 'text-ink-on-dark-muted hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => openModal('Not sure')}
            className="rounded-[12px] bg-cyan px-4.5 py-2.5 text-sm font-semibold text-dark transition-colors hover:bg-cyan-hover"
          >
            Request an audit
          </button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-dark-border bg-dark-card text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {openMenu === 'services' && <DynamicServicesMegaMenu />}

      {openMenu === 'industries' && (
        <div className="hidden border-t border-dark-border bg-dark shadow-2xl lg:block">
          <div className="mx-auto max-w-[1240px] px-8 py-6 lg:px-12">
            <div className="grid grid-cols-3 gap-4">
              {siteConfig.industries.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="group rounded-[16px] border border-dark-border bg-dark-card p-5 transition-colors hover:border-cyan"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
                    {ind.eyebrow}
                  </p>
                  <p className="mt-1.5 flex items-center justify-between font-heading text-base font-semibold text-white group-hover:text-cyan">
                    <span>{ind.name}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-on-dark-muted">
                    {ind.cardSummary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 top-[72px] z-50 overflow-y-auto bg-dark px-5 py-7 text-white lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-6 pb-24">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
                Audit Areas
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {siteConfig.auditAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/services/${area.slug}`}
                    className="rounded-[14px] border border-dark-border bg-dark-card p-3.5"
                  >
                    <p className="font-heading text-sm font-semibold text-white">
                      {area.shortTitle} Audit
                    </p>
                    <p className="mt-0.5 text-xs text-ink-on-dark-muted">
                      {area.bentoSummary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
                Who we serve
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {siteConfig.industries.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="rounded-full border border-dark-border bg-dark-card px-4 py-2 text-xs font-medium text-white"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 border-t border-dark-border pt-5 text-sm font-medium">
              <Link href="/services" className="rounded-[10px] py-2 text-ink-on-dark-muted hover:text-white">
                All services
              </Link>
              <Link href="/how-it-works" className="rounded-[10px] py-2 text-ink-on-dark-muted hover:text-white">
                How it works
              </Link>
              <Link href="/packages" className="rounded-[10px] py-2 text-ink-on-dark-muted hover:text-white">
                Packages
              </Link>
              <Link href="/sample-report" className="rounded-[10px] py-2 text-ink-on-dark-muted hover:text-white">
                Sample report
              </Link>
              <Link href="/security" className="rounded-[10px] py-2 text-ink-on-dark-muted hover:text-white">
                Security & access
              </Link>
              <Link href="/insights" className="rounded-[10px] py-2 text-ink-on-dark-muted hover:text-white">
                Insights
              </Link>
              <Link href="/about" className="rounded-[10px] py-2 text-ink-on-dark-muted hover:text-white">
                About
              </Link>
              <Link href="/contact" className="rounded-[10px] py-2 text-ink-on-dark-muted hover:text-white">
                Book a free call
              </Link>
            </div>

            <button
              type="button"
              onClick={() => openModal('Not sure')}
              className="w-full rounded-[12px] bg-cyan py-3.5 text-sm font-semibold text-dark"
            >
              Request an audit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
