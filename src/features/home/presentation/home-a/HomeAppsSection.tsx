import Link from 'next/link';

import { cn } from '@/core/lib/utils';
import AppIcon from '@/core/presentation/devices/AppIcon';
import type { HomeAppCardView } from '@/features/home/application/home-view';
import type { HomeAppsSection as HomeAppsContent } from '@/features/home/domain/home';
import { AppVisual } from '@/features/home/presentation/home-a/AppVisual';

/**
 * PRESENTATION — Home A apps grid (`#apps`).
 * Job: render five app cards as whole-card Links (named by app name) with
 * status pills, 16:10 visuals, and Cascade spanning both columns at 21:9.
 */
export function HomeAppsSection({
  content,
  cards,
}: {
  content: HomeAppsContent;
  cards: readonly HomeAppCardView[];
}) {
  return (
    <section
      id="apps"
      aria-labelledby="apps-heading"
      className="container-narrow scroll-mt-6 pt-[88px] md:pt-[120px]"
    >
      <div className="mb-14 text-center">
        <h2 id="apps-heading" className="serif-h2 text-[var(--text-strong)]">
          {content.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[30em] text-[16.5px] leading-[1.6] text-[var(--text-muted)]">
          {content.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.slug}
            href={`/projects/${card.slug}`}
            aria-label={card.name}
            className={cn(
              'card-lift flex min-w-0 flex-col rounded-[22px] bg-[var(--surface-bg)] p-4 text-left no-underline sm:p-[22px]',
              card.isWide && 'md:col-span-2',
            )}
          >
            <AppVisual
              app={card}
              aspectRatio={card.isWide ? '21/9' : '16/10'}
              roundedClass="rounded-[14px]"
              sizes={
                card.isWide
                  ? '(max-width: 767px) 90vw, 540px'
                  : '(max-width: 767px) 90vw, 400px'
              }
            />

            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-2">
              <AppIcon src={card.iconSrc} size={34} alt="" />
              <h3 className="min-w-0 text-[18px] leading-[1.3] font-semibold tracking-[-0.01em] text-[var(--text-strong)]">
                {card.name}
              </h3>
              <span className="ml-auto shrink-0 rounded-full bg-[var(--raised-bg)] px-2.5 py-[3px] text-[13px] font-normal whitespace-nowrap text-[var(--text-muted)]">
                {card.statusLabel}
              </span>
            </div>

            <p className="mt-2 text-[15.5px] leading-[1.6] text-[var(--text-muted)]">
              {card.line}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
