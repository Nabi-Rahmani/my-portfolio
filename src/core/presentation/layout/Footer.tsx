import Image from 'next/image';
import Link from 'next/link';

import { footerApps, footerNav, socialLinks } from '@/core/config/navigation';
import { contactMailto, siteConfig } from '@/core/config/site';
import { cn } from '@/core/lib/utils';
import type { LandingLegalLinks } from '@/features/projects/domain/landing';

interface FooterProps {
  /** Optional app name shown in the brand block and used for the support email subject. */
  appName?: string;
  /** Optional Privacy & Terms links for apps that publish them. */
  legal?: LandingLegalLinks | null;
  /** Optional app slug to omit from the "More by Nabi" list. */
  excludeAppSlug?: string;
  /** Preserved for existing callers passing custom contextual links. */
  links?: { label: string; href: string }[];
  showSocials?: boolean;
  className?: string;
}

const linkClass =
  'text-sm text-[var(--text-muted)] no-underline transition-colors duration-150 hover:text-[var(--text-strong)]';

/**
 * PRESENTATION — shared site and app-landing footer.
 * Job: render brand context, "More by Nabi" (5 apps by default, 4 when one is
 * excluded), site routes including /projects, connect links (Support, GitHub,
 * LinkedIn, RSS), and optional app-scoped Privacy & Terms links.
 */
export default function Footer({
  appName,
  legal,
  excludeAppSlug,
  links,
  showSocials = true,
  className,
}: FooterProps) {
  const year = new Date().getFullYear();
  const moreApps = excludeAppSlug
    ? footerApps.filter((app) => app.slug !== excludeAppSlug)
    : footerApps;

  const legalLinks: { label: string; href: string }[] = legal
    ? [
        { label: 'Privacy', href: legal.privacy },
        { label: 'Terms', href: legal.terms },
      ]
    : [];

  const legalHrefs = new Set(legalLinks.map((item) => item.href));
  const extraLinks = (links ?? []).filter((item) => !legalHrefs.has(item.href));
  const bottomLinks = [...legalLinks, ...extraLinks];

  const supportHref = contactMailto({
    subject: appName ? `${appName} support` : 'Hello Nabi',
  });

  return (
    <footer
      className={cn(
        'border-t border-[var(--line-13)] bg-[var(--footer-bg)] pt-14 pb-12 sm:pt-20 sm:pb-14',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] lg:gap-8">
          <div className="flex flex-col items-start gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 no-underline transition-opacity hover:opacity-80"
            >
              <Image
                src={siteConfig.avatarPath}
                alt=""
                width={32}
                height={32}
                className="size-8 shrink-0 rounded-full object-cover object-top"
              />
              <span className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-[var(--text-strong)]">
                {appName ?? siteConfig.shortName}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
              {appName ? `Made by ${siteConfig.shortName}.` : siteConfig.tagline}
            </p>
          </div>

          <nav aria-label="More by Nabi">
            <h2 className="text-xs font-semibold text-[var(--text-strong)]">
              More by Nabi
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {moreApps.map((app) => (
                <li key={app.slug}>
                  <Link href={app.href} className={linkClass}>
                    {app.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site">
            <h2 className="text-xs font-semibold text-[var(--text-strong)]">
              Site
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Connect">
            <h2 className="text-xs font-semibold text-[var(--text-strong)]">
              Connect
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              <li>
                <a href={supportHref} className={linkClass}>
                  Support
                </a>
              </li>
              {showSocials
                ? socialLinks.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))
                : null}
              <li>
                <a href="/feed.xml" className={linkClass}>
                  RSS
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--line-13)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--text-faint)]">
            © {year} {siteConfig.shortName}. All rights reserved.
          </p>

          {bottomLinks.length > 0 ? (
            <nav aria-label="Legal and page links">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {bottomLinks.map((item) => (
                  <li key={`${item.label}-${item.href}`}>
                    <Link
                      href={item.href}
                      className="text-xs text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--text-strong)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
