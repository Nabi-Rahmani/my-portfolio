import Image from 'next/image';
import Link from 'next/link';

import { footerNav, socialLinks } from '@/core/config/navigation';
import { contactMailto, siteConfig } from '@/core/config/site';
import { cn } from '@/core/lib/utils';

interface FooterProps {
  showSocials?: boolean;
  links?: { label: string; href: string }[];
  className?: string;
}

/** Compact monochrome marks — fill, 24×24 viewBox. */
const ICONS = {
  mail: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  rss: 'M5 3a1 1 0 0 0 0 2c7.18 0 13 5.82 13 13a1 1 0 1 0 2 0C20 9.716 13.284 3 5 3ZM5 8a1 1 0 0 0 0 2 8 8 0 0 1 8 8 1 1 0 1 0 2 0A10 10 0 0 0 5 8Zm1 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
} as const;

function SocialCircle({
  label,
  href,
  path,
  internal = false,
}: {
  label: string;
  href: string;
  path: string;
  internal?: boolean;
}) {
  const className = cn(
    'inline-flex size-10 shrink-0 items-center justify-center rounded-full',
    'bg-[var(--surface-bg)] text-[var(--text-strong)]',
    'transition-[background-color,color,transform] duration-150',
    'hover:scale-105 hover:bg-[var(--accent)] hover:text-[var(--on-accent)]',
    'motion-reduce:transition-none',
  );

  const icon = (
    <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden>
      <path d={path} />
    </svg>
  );

  if (internal) {
    return (
      <Link href={href} aria-label={label} title={label} className={className}>
        {icon}
      </Link>
    );
  }

  const isMailto = href.startsWith('mailto:');

  return (
    <a
      href={href}
      {...(!isMailto ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={label}
      title={label}
      className={className}
    >
      {icon}
    </a>
  );
}

export default function Footer({
  showSocials = true,
  links,
  className,
}: FooterProps) {
  const navigation = links ?? footerNav;
  const year = new Date().getFullYear();

  return (
    <footer className={cn('bg-[var(--footer-bg)] pt-16 pb-12 sm:pt-24 sm:pb-16', className)}>
      <div className="site-container">
        <div className="border-t border-[var(--line-13)] pt-12 sm:pt-14">
          <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col items-start gap-4">
              <Image
                src={siteConfig.avatarPath}
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-full object-cover object-top"
              />
              <div className="max-w-sm">
                <p className="text-base font-semibold tracking-[-0.02em] text-[var(--text-strong)]">
                  {siteConfig.shortName}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {siteConfig.tagline}
                </p>
              </div>
              {showSocials ? (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {socialLinks.map((item) => (
                    <SocialCircle
                      key={item.label}
                      label={item.label}
                      href={item.href}
                      path={item.icon}
                    />
                  ))}
                  <SocialCircle
                    label={`Email ${siteConfig.name}`}
                    href={contactMailto({ subject: 'Flutter role inquiry' })}
                    path={ICONS.mail}
                  />
                  <SocialCircle
                    label="RSS feed"
                    href="/feed.xml"
                    path={ICONS.rss}
                    internal
                  />
                </div>
              ) : null}
            </div>

            <nav aria-label="Footer" className="sm:text-right">
              <ul className="flex flex-wrap gap-x-6 gap-y-2.5 sm:max-w-xs sm:justify-end">
                {navigation.map((item) => (
                  <li key={`${item.label}-${item.href}`}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--text-strong)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-xs text-[var(--text-faint)]">
                © {year} {siteConfig.shortName}. All rights reserved.
              </p>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
