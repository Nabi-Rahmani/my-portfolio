'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { RefObject } from 'react';

import {
  appLandingNav,
  primaryNav,
  type NavItem,
  type ShellAppItem,
} from '@/core/config/navigation';
import { siteConfig } from '@/core/config/site';
import { revealEase, selectTransition } from '@/core/lib/animations';
import AppIcon from '@/core/presentation/devices/AppIcon';
import { IconClose } from '@/core/presentation/layout/NavIcons';
import { ThemeToggle } from '@/core/presentation/layout/ThemeToggle';

interface MobileNavDrawerProps {
  activeApp?: ShellAppItem;
  isDark: boolean;
  reduceMotion: boolean | null;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  drawerRef: RefObject<HTMLDivElement | null>;
  isActive: (item: NavItem) => boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

/**
 * PRESENTATION — mobile navigation drawer.
 * Job: slide-over sheet matching the blurred header; shows in-page section
 * links and app action on landing pages, plus site routes and theme toggle.
 */
export function MobileNavDrawer({
  activeApp,
  isDark,
  reduceMotion,
  closeButtonRef,
  drawerRef,
  isActive,
  onClose,
  onToggleTheme,
}: MobileNavDrawerProps) {
  return (
    <>
      <motion.button
        type="button"
        aria-label="Close menu"
        className="fixed inset-0 z-[60] cursor-default border-0 bg-black/35 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={selectTransition(reduceMotion, { duration: 0.2 })}
        onClick={onClose}
      />
      <motion.div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-y-0 right-0 z-[70] flex w-[min(88vw,340px)] flex-col overflow-y-auto overscroll-contain border-l border-[var(--line-16)] bg-[var(--page-bg)] p-5 shadow-2xl"
        initial={reduceMotion ? { opacity: 0 } : { x: '100%' }}
        animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
        transition={selectTransition(reduceMotion, {
          duration: 0.28,
          ease: revealEase,
        })}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line-13)] pb-4">
          {activeApp ? (
            <div className="flex min-w-0 items-center gap-2.5">
              <AppIcon src={activeApp.icon} size={28} alt="" />
              <span className="truncate text-sm font-semibold text-[var(--text-strong)]">
                {activeApp.name}
              </span>
            </div>
          ) : (
            <div className="flex min-w-0 items-center gap-2.5">
              <Image
                src={siteConfig.avatarPath}
                alt=""
                width={28}
                height={28}
                className="size-7 shrink-0 rounded-full object-cover object-top"
              />
              <span className="truncate text-sm font-semibold text-[var(--text-strong)]">
                {siteConfig.shortName}
              </span>
            </div>
          )}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-bg)] text-[var(--text-strong)] ring-1 ring-[var(--line-16)] transition-colors hover:bg-[var(--surface-hover)] motion-reduce:transition-none"
          >
            <IconClose size={17} />
          </button>
        </div>

        {activeApp ? (
          <div className="mt-5 border-b border-[var(--line-13)] pb-5">
            <p className="px-3 text-xs font-medium text-[var(--text-muted)]">
              On this page
            </p>
            <div className="mt-2 flex flex-col gap-1">
              {appLandingNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="flex min-h-11 items-center justify-between rounded-xl px-3 text-[0.9375rem] font-medium text-[var(--text-strong)] no-underline transition-colors hover:bg-[var(--surface-bg)]"
                >
                  {item.label}
                  <span className="text-[var(--text-faint)]" aria-hidden>
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-5 flex flex-col gap-1">
          {activeApp ? (
            <p className="mb-1 px-3 text-xs font-medium text-[var(--text-muted)]">
              Site
            </p>
          ) : null}
          {primaryNav.map((item, index) => (
            <motion.div
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={selectTransition(reduceMotion, {
                delay: index * 0.035,
                duration: 0.2,
              })}
            >
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={isActive(item) ? 'page' : undefined}
                className={
                  isActive(item)
                    ? 'flex min-h-12 items-center justify-between rounded-xl bg-[var(--accent)] px-3 text-[0.9375rem] font-semibold text-[var(--on-accent)] no-underline'
                    : 'flex min-h-12 items-center justify-between rounded-xl px-3 text-[0.9375rem] font-medium text-[var(--text-strong)] no-underline transition-colors hover:bg-[var(--surface-bg)]'
                }
              >
                {item.label}
                <span
                  className={isActive(item) ? 'opacity-70' : 'text-[var(--text-faint)]'}
                  aria-hidden
                >
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-auto space-y-2.5 pt-8">
          {activeApp ? (
            <a
              href={activeApp.action.href}
              {...(activeApp.action.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              {...(activeApp.action.kind === 'windows-release'
                ? { download: '' }
                : {})}
              onClick={onClose}
              className="flex h-11 w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--on-accent)] no-underline transition-colors hover:bg-[var(--accent-button-hover)] motion-reduce:transition-none"
            >
              {activeApp.action.shortLabel}
            </a>
          ) : (
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex h-11 w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--on-accent)] no-underline transition-colors hover:bg-[var(--accent-button-hover)] motion-reduce:transition-none"
            >
              Work with me
            </a>
          )}
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} variant="row" />
        </div>
      </motion.div>
    </>
  );
}
