'use client';

import Image from 'next/image';
import {
  useCallback,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';

import { cn } from '@/core/lib/utils';
import PhoneMockup from '@/core/presentation/devices/PhoneMockup';
import type { LandingTourTab } from '@/features/projects/domain/landing';

/**
 * PRESENTATION CONTROLLER — segmented tab bar for the app screen tour.
 * Sole client component in the landing template; receives only `tabs`
 * (and `headingId` to label the tablist) and inherits `--wall` via CSS.
 */

export interface ScreenTourProps {
  tabs: readonly LandingTourTab[];
  headingId: string;
}

export function ScreenTour({ tabs, headingId }: ScreenTourProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const panelId = `${baseId}-panel`;
  const hasWideScreen = tabs.some((tab) => tab.image.kind !== 'phone');
  const activeTab = tabs[activeIndex] ?? tabs[0];

  const scrollTabIntoView = useCallback((index: number) => {
    const tab = tabRefs.current[index];
    const list = tabListRef.current;
    if (!tab || !list) return;

    const tabLeft = tab.offsetLeft;
    const tabRight = tabLeft + tab.offsetWidth;
    const viewLeft = list.scrollLeft;
    const viewRight = viewLeft + list.clientWidth;
    const padding = 8;

    if (tabLeft - padding < viewLeft) {
      list.scrollLeft = Math.max(0, tabLeft - padding);
    } else if (tabRight + padding > viewRight) {
      list.scrollLeft = Math.min(
        list.scrollWidth - list.clientWidth,
        tabRight + padding - list.clientWidth,
      );
    }
  }, []);

  const selectTab = useCallback(
    (index: number, focus = false) => {
      setActiveIndex(index);
      if (focus) {
        tabRefs.current[index]?.focus({ preventScroll: true });
      }
      scrollTabIntoView(index);
    },
    [scrollTabIntoView],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const count = tabs.length;
      if (count <= 1) return;

      let nextIndex: number | null = null;
      switch (event.key) {
        case 'ArrowRight':
          nextIndex = (index + 1) % count;
          break;
        case 'ArrowLeft':
          nextIndex = (index - 1 + count) % count;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = count - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      selectTab(nextIndex, true);
    },
    [selectTab, tabs.length],
  );

  if (!activeTab) return null;

  const isPhone = activeTab.image.kind === 'phone';
  const activeTabId = `${baseId}-tab-${activeIndex}`;

  return (
    <div className="mt-8 sm:mt-10">
      <div className="flex justify-center">
        <div
          ref={tabListRef}
          role="tablist"
          aria-labelledby={headingId}
          className="relative inline-flex max-w-full items-center gap-1 overflow-x-auto overscroll-x-contain rounded-full bg-[var(--surface-bg)] p-1 ring-1 ring-[var(--line-13)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((tab, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={tab.label}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  'shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-[0.875rem] leading-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] motion-reduce:transition-none sm:px-4',
                  isSelected
                    ? 'bg-[var(--raised-bg)] font-semibold text-[var(--text-strong)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] ring-1 ring-[var(--line-13)] dark:bg-[var(--surface-hover)] dark:shadow-none dark:ring-[var(--line-24)]'
                    : 'font-medium text-[var(--text-soft)] hover:text-[var(--text-strong)] dark:text-[var(--text-muted)] dark:hover:text-[var(--text-strong)]',
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={activeTabId}
        tabIndex={0}
        className="mt-6 rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:mt-8"
      >
        <figure>
          <div
            className={cn(
              'device-wall relative overflow-hidden rounded-[28px]',
              hasWideScreen
                ? 'h-[300px] sm:h-[440px] md:h-[540px] lg:h-[620px]'
                : 'h-[420px] sm:h-[500px] md:h-[560px]',
            )}
          >
            {isPhone ? (
              <div
                className={cn(
                  'flex h-full w-full items-start justify-center px-6',
                  hasWideScreen
                    ? 'pt-6 sm:pt-8 md:pt-10'
                    : 'pt-8 sm:pt-10 md:pt-12',
                )}
              >
                <PhoneMockup
                  key={activeTab.image.src}
                  src={activeTab.image.src}
                  width={activeTab.image.width}
                  height={activeTab.image.height}
                  alt={activeTab.image.alt}
                  sizes="(max-width: 639px) 78vw, 330px"
                  className={cn(
                    'max-w-[330px]',
                    hasWideScreen ? 'w-[70%]' : 'w-[80%]',
                  )}
                />
              </div>
            ) : (
              <div className="flex h-full w-full min-h-0 min-w-0 items-center justify-center p-4 sm:p-6 lg:px-4 lg:py-6">
                <div className="flex h-full w-full max-w-[960px] min-h-0 min-w-0 items-center justify-center">
                  <Image
                    key={activeTab.image.src}
                    src={activeTab.image.src}
                    width={activeTab.image.width}
                    height={activeTab.image.height}
                    alt={activeTab.image.alt}
                    sizes="(max-width: 639px) 92vw, 960px"
                    className="block h-auto w-auto max-h-full max-w-full rounded-[12px] shadow-[0_24px_60px_-20px_rgba(15,15,18,0.28),0_2px_8px_rgba(15,15,18,0.08)] ring-1 ring-black/10 sm:rounded-[14px]"
                  />
                </div>
              </div>
            )}
          </div>

          <figcaption className="mx-auto mt-5 min-h-[3.25rem] max-w-[38rem] text-center text-[0.9375rem] leading-[1.58] text-[var(--text-muted)] text-pretty">
            {activeTab.caption}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
