import Link from 'next/link';

import { siteConfig } from '@/core/config/site';
import type { AboutContent } from '@/features/about/domain/about';

/**
 * PRESENTATION — centered editorial hero for `/about`.
 * Mirrors `HomeHero` typography, availability pill, pill CTAs, and meta strip.
 */
export function AboutHero({
  content,
}: {
  content: AboutContent;
}) {
  return (
    <section className="pt-16 md:pt-24">
      <div className="container-narrow text-center">
        <span className="mb-[22px] inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] py-1.5 pr-3.5 pl-2.5 text-[13px] font-medium text-[var(--text-strong)]">
          <span
            className="size-2 shrink-0 rounded-full bg-[var(--status-ok)]"
            aria-hidden="true"
          />
          <span className="min-w-0 truncate sm:hidden">Available for remote roles</span>
          <span className="hidden min-w-0 truncate sm:inline">{siteConfig.availability}</span>
        </span>

        <h1 className="serif-h1 text-[var(--text-strong)]">
          {content.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mx-auto mt-[18px] max-w-[36em] text-[18px] leading-[1.6] text-[var(--text-muted)] text-pretty">
          {content.lead}
        </p>

        <div className="mt-[30px] flex flex-wrap justify-center gap-[10px]">
          <a
            href={siteConfig.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-[16px] font-medium whitespace-nowrap text-[var(--on-accent)] no-underline transition-colors duration-150 hover:bg-[var(--accent-button-hover)]"
          >
            {content.primaryCta}
          </a>
          <Link
            href={content.secondaryHref}
            className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--surface-hover)] px-6 text-[16px] font-medium whitespace-nowrap text-[var(--text-strong)] no-underline transition-opacity duration-150 hover:opacity-90"
          >
            {content.secondaryCta}
          </Link>
        </div>

        <ul className="mt-[22px] flex flex-wrap items-center justify-center gap-x-[10px] gap-y-1.5 text-[14px] text-[var(--text-muted)]">
          {content.meta.map((item, index) => (
            <li key={item} className="inline-flex items-center gap-[10px]">
              {index > 0 ? (
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
              ) : null}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
