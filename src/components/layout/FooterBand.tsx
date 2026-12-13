import Link from 'next/link';
import { siteConfig } from '@content/site.config';

export function FooterBand() {
  const year = new Date().getFullYear();
  const socialLinks = [
    { label: 'LinkedIn', href: siteConfig.social.linkedin },
    { label: 'GitHub', href: siteConfig.social.github },
    { label: 'X', href: siteConfig.social.x },
  ].filter((s) => s.href.trim().length > 0);

  return (
    <footer className="cv-auto bg-deep pb-20 text-ink-on-dark sm:pb-0">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 pb-12 sm:px-8 lg:px-12 lg:pt-20">
        {/* Top Row: Oversized Brand Wordmark + Contact */}
        <div className="flex flex-col justify-between gap-6 border-b border-dark-border pb-12 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="block font-heading text-4xl font-bold tracking-[-0.04em] text-white sm:text-6xl"
            >
              Infra<span className="text-cyan">Enc</span>
            </Link>
            <p className="mt-3 max-w-md text-sm text-ink-on-dark-muted">
              {siteConfig.brand.tagline}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
              Direct Contact
            </p>
            {siteConfig.brand.contactEmail ? (
              <a
                href={`mailto:${siteConfig.brand.contactEmail}`}
                className="mt-1 inline-block font-heading text-lg font-semibold text-white hover:text-cyan"
              >
                {siteConfig.brand.contactEmail}
              </a>
            ) : (
              <Link
                href="/contact"
                className="mt-1 inline-block font-heading text-lg font-semibold text-white hover:text-cyan"
              >
                Book a free 15-minute call →
              </Link>
            )}
            <p className="mt-1 font-mono text-xs text-ink-on-dark-muted">
              {siteConfig.brand.location}
            </p>
          </div>
        </div>

        {/* 4 Navigation Columns */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cyan">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-on-dark-muted">
              {siteConfig.auditAreas.map((area) => (
                <li key={area.slug}>
                  <Link href={`/services/${area.slug}`} className="hover:text-white">
                    {area.shortTitle} audit
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/packages" className="hover:text-white">
                  Packages
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cyan">
              Who we serve
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-on-dark-muted">
              {siteConfig.industries.map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/industries/${ind.slug}`} className="hover:text-white">
                    {ind.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/sample-report" className="hover:text-white">
                  Sample report
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cyan">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-on-dark-muted">
              <li>
                <Link href="/how-it-works" className="hover:text-white">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-white">
                  Read-only security
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cyan">
              Legal &amp; Feeds
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-on-dark-muted">
              <li>
                <Link href="/legal/privacy" className="hover:text-white">
                  Privacy Notice
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal/cookies" className="hover:text-white">
                  Cookie Notice
                </Link>
              </li>
              <li>
                <a href="/rss.xml" className="hover:text-white">
                  RSS feed
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Conditional Social Icons */}
        <div className="flex flex-col justify-between gap-4 border-t border-dark-border pt-7 text-xs text-ink-on-dark-muted sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.brand.name}. Read-only audits for AWS, Azure, and Google Cloud.
          </p>
          {socialLinks.length > 0 && (
            <div className="flex items-center gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-ink-on-dark-muted hover:text-cyan"
                >
                  {social.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

