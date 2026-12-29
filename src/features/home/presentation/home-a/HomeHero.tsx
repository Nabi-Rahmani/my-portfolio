import Image from 'next/image';

import { siteConfig } from '@/core/config/site';
import type { HomeAppCardView } from '@/features/home/application/home-view';
import type { HomeContent } from '@/features/home/domain/home';
import { AppVisual } from '@/features/home/presentation/home-a/AppVisual';

/**
 * PRESENTATION — Home A centered hero and 21:9 Label Station stage.
 * Job: render the sole prioritized hero image on the page alongside the intro copy and CTAs.
 */
export function HomeHero({
  content,
  heroApp,
}: {
  content: HomeContent;
  heroApp: HomeAppCardView;
}) {
  return (
    <section className="pt-20 md:pt-[116px]">
      <div className="container-narrow text-center">
        <span className="mb-[22px] inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] py-1 pr-3 pl-1.5 text-[13px] font-medium text-[var(--text-strong)]">
          <Image
            src={siteConfig.avatarPath}
            alt=""
            width={20}
            height={20}
            className="size-5 shrink-0 rounded-full object-cover object-top"
          />
          <span className="min-w-0 truncate">{content.eyebrow}</span>
        </span>

        <h1 className="serif-h1 text-[var(--text-strong)]">
          {content.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mx-auto mt-[18px] max-w-[44em] text-[18px] leading-[1.6] text-[var(--text-muted)] text-pretty">
          {content.lead}
        </p>

        <div className="mt-[30px] flex flex-wrap justify-center gap-[10px]">
          <a
            href={siteConfig.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-[16px] font-medium whitespace-nowrap text-[var(--on-accent)] no-underline transition-colors duration-150 hover:bg-[var(--accent-button-hover)]"
          >
            {content.secondary}
          </a>
          <a
            href="#apps"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--surface-hover)] px-6 text-[16px] font-medium whitespace-nowrap text-[var(--text-strong)] no-underline transition-opacity duration-150 hover:opacity-90"
          >
            {content.primary}
          </a>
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

      <div className="container-wide mt-16 md:mt-[72px]">
        <AppVisual
          app={heroApp}
          aspectRatio="21/9"
          roundedClass="rounded-[28px]"
          sizes="(max-width: 767px) 92vw, 640px"
          priority
        />
      </div>
    </section>
  );
}
