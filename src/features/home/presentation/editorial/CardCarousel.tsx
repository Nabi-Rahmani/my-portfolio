'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface ShowcaseCardItem {
  id: string;
  href: string;
  external?: boolean;
  image: string;
  imageAlt: string;
  icon?: string;
  iconLabel?: string;
  meta: string;
  title: string;
  description: string;
}

interface CardCarouselProps {
  id: string;
  title: string;
  items: ShowcaseCardItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden
    >
      {direction === 'left' ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  );
}

/**
 * PRESENTATION — horizontal snap card carousel.
 * Job: showcase projects or articles with scroll-snapped rounded cards,
 * arrow controls, and pill pagination dots.
 */
export default function CardCarousel({
  id,
  title,
  items,
  ctaLabel,
  ctaHref,
}: CardCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);

  const updateControls = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 12);
    setCanNext(scrollLeft < scrollWidth - clientWidth - 12);

    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 16;
    if (step <= 0) return;
    const next = Math.min(items.length - 1, Math.max(0, Math.round(scrollLeft / step)));
    setActiveIndex(next);
  }, [items.length]);

  useEffect(() => {
    updateControls();
    window.addEventListener('resize', updateControls, { passive: true });
    return () => window.removeEventListener('resize', updateControls);
  }, [updateControls]);

  const scrollToIndex = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const target = el.children[index] as HTMLElement | undefined;
    if (!target) return;

    const cardWidth = target.offsetWidth + 16;
    el.scrollTo({
      left: Math.max(0, index * cardWidth),
      behavior: 'smooth',
    });
  }, []);

  const handleStep = useCallback(
    (delta: number) => {
      const next = Math.min(items.length - 1, Math.max(0, activeIndex + delta));
      scrollToIndex(next);
    },
    [activeIndex, items.length, scrollToIndex],
  );

  return (
    <section
      aria-labelledby={id}
      className="relative mt-14 overflow-x-clip sm:mt-24"
    >
      <div className="site-container flex flex-wrap items-end justify-between gap-4">
        <h2 id={id} className="display-section scroll-mt-28 text-[var(--text-strong)]">
          {title}
        </h2>
        {ctaLabel && ctaHref ? (
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-bg)] px-4 py-2 text-sm font-medium text-[var(--text-strong)] no-underline transition-colors hover:bg-[var(--surface-hover)]"
          >
            {ctaLabel}
            <span aria-hidden>→</span>
          </Link>
        ) : null}
      </div>

      <div
        ref={scrollerRef}
        onScroll={updateControls}
        className="scrollbar-hide mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-2 sm:mt-9 sm:gap-4 sm:scroll-px-6 sm:px-6 lg:scroll-ps-[calc(50vw_-_32rem_+_1.5rem)] lg:ps-[calc(50vw_-_32rem_+_1.5rem)] lg:pe-[calc(50vw_-_32rem_+_1.5rem)]"
      >
        {items.map((item, index) => {
          const cardContent = (
            <>
              <div className="card-image-frame relative aspect-[1200/630] w-full shrink-0 overflow-hidden rounded-[14px] bg-[var(--page-bg)] ring-1 ring-[var(--line-13)] sm:rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 640px) 82vw, 370px"
                  className="object-cover"
                />
              </div>

              <div className="relative flex min-h-0 flex-1 flex-col px-4 pt-4 pb-5 sm:px-5 sm:pt-5 sm:pb-6">
                <div className="mb-4 flex min-w-0 items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[var(--page-bg)] text-xs font-bold text-[var(--text-strong)] shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:size-10 sm:rounded-xl">
                      {item.icon ? (
                        <Image
                          src={item.icon}
                          alt=""
                          width={24}
                          height={24}
                          className="size-6 rounded-md object-contain"
                        />
                      ) : (
                        <span>{item.iconLabel ?? item.title.slice(0, 2).toUpperCase()}</span>
                      )}
                    </span>
                    <span className="truncate text-[0.9375rem] font-medium text-[var(--text-muted)]">
                      {item.meta}
                    </span>
                  </div>

                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--page-bg)] text-[var(--text-strong)] shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:size-10">
                    <ArrowUpRight className="card-arrow size-4" />
                  </span>
                </div>

                <h3 className="text-[1.5rem] font-bold leading-[1.08] tracking-[-0.04em] text-[var(--text-strong)] sm:text-[1.75rem]">
                  {item.title}
                </h3>
                <p className="mt-3 line-clamp-4 text-[0.9375rem] leading-[1.45] text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            </>
          );

          const cardClassName =
            'link-card group flex h-full w-full flex-col no-underline';

          return (
            <div
              key={item.id}
              className="flex w-[82vw] max-w-[380px] shrink-0 snap-start sm:w-[370px]"
            >
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClassName}
                >
                  {cardContent}
                </a>
              ) : (
                <Link href={item.href} className={cardClassName}>
                  {cardContent}
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {items.length > 1 ? (
        <div className="site-container mt-5 flex items-center justify-between gap-4 sm:mt-6">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            disabled={!canPrev}
            aria-label={`Previous ${title}`}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-bg)] text-[var(--text-strong)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-40 sm:size-10"
          >
            <ChevronIcon direction="left" />
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label={`${title} slides`}>
            {items.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show ${item.title}`}
                  onClick={() => scrollToIndex(idx)}
                  className={
                    isCurrent
                      ? 'h-1.5 w-6 cursor-pointer rounded-full bg-[var(--text-strong)] transition-all duration-200'
                      : 'size-1.5 cursor-pointer rounded-full bg-[var(--line-24)] transition-all duration-200 hover:bg-[var(--text-muted)]'
                  }
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleStep(1)}
            disabled={!canNext}
            aria-label={`Next ${title}`}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-bg)] text-[var(--text-strong)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-40 sm:size-10"
          >
            <ChevronIcon direction="right" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
