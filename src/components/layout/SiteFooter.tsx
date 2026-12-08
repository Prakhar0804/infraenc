import Link from 'next/link';
import { siteConfig } from '@content/site.config';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-serif text-[1.4rem] font-medium tracking-[-0.02em] text-ink"
            >
              {siteConfig.brand.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-4 font-mono text-xs text-ink-muted">
              {siteConfig.brand.location}
            </p>
            <p className="mt-2 text-sm">
              <a
                href={`mailto:${siteConfig.brand.contactEmail}`}
                className="editorial-link font-mono text-xs text-ink"
              >
                {siteConfig.brand.contactEmail}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Audit
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.navigation.footerAudit.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-secondary transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Agency
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.navigation.footerCompany.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-secondary transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Legal &amp; Governance
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.navigation.footerLegal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-secondary transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/insights/rss.xml"
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    RSS feed
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.brand.name}. Read-only cloud infrastructure audits.
          </p>
          <p>
            No penetration testing, compliance certification, or production modifications.
          </p>
        </div>
      </div>
    </footer>
  );
}

