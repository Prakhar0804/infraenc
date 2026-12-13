import Link from 'next/link';
import { siteConfig } from '@content/site.config';

export function SiteFooter() {
  const year = new Date().getFullYear();
  const socialLinks = [
    { label: 'LinkedIn', href: siteConfig.social.linkedin },
    { label: 'GitHub', href: siteConfig.social.github },
    { label: 'X', href: siteConfig.social.x },
  ].filter((s) => s.href.trim().length > 0);

  return (
    <footer className="cv-auto border-t border-border-dark bg-navy pb-16 text-ink-on-dark sm:pb-0">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-heading text-xl font-bold tracking-[-0.02em] text-white"
            >
              {siteConfig.brand.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-on-dark-muted">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-3 font-mono text-xs text-ink-on-dark-muted">
              {siteConfig.brand.location}
            </p>
            {siteConfig.brand.contactEmail ? (
              <p className="mt-2">
                <a
                  href={`mailto:${siteConfig.brand.contactEmail}`}
                  className="font-mono text-xs text-[#38BDF8] underline underline-offset-4 hover:text-white"
                >
                  {siteConfig.brand.contactEmail}
                </a>
              </p>
            ) : null}
            {socialLinks.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-ink-on-dark-muted hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#38BDF8]">
                Services
              </h2>
              <ul className="mt-3 space-y-2 text-xs">
                {siteConfig.navigation.footerServices.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-on-dark-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#38BDF8]">
                Who we serve
              </h2>
              <ul className="mt-3 space-y-2 text-xs">
                {siteConfig.navigation.footerIndustries.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-on-dark-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#38BDF8]">
                Insights
              </h2>
              <ul className="mt-3 space-y-2 text-xs">
                {siteConfig.navigation.footerInsights.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-on-dark-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#38BDF8]">
                Company
              </h2>
              <ul className="mt-3 space-y-2 text-xs">
                {siteConfig.navigation.footerCompany.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-on-dark-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#38BDF8]">
                Legal
              </h2>
              <ul className="mt-3 space-y-2 text-xs">
                {siteConfig.navigation.footerLegal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-on-dark-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border-dark pt-5 text-xs text-ink-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.brand.name}. Read-only cloud infrastructure audits.
          </p>
          <p>{siteConfig.postAuditNote}</p>
        </div>
      </div>
    </footer>
  );
}
