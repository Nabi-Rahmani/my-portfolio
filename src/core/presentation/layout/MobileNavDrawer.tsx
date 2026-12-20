'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { RefObject } from 'react';

import { IconClose } from '@/core/presentation/layout/NavIcons';
import { ThemeToggle } from '@/core/presentation/layout/ThemeToggle';
import { primaryNav, type NavItem } from '@/core/config/navigation';
import { contactMailto } from '@/core/config/site';
import { revealEase, selectTransition } from '@/core/lib/animations';

interface MobileNavDrawerProps {
  isDark: boolean;
  reduceMotion: boolean | null;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  drawerRef: RefObject<HTMLDivElement | null>;
  isActive: (item: NavItem) => boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

/**
 * PRESENTATION — mobile site menu.
 * Job: drawer chrome, primary links, contact, and theme row.
 */
export function MobileNavDrawer({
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
        className="fixed inset-y-3 right-3 z-[70] flex w-[min(90vw,360px)] flex-col overflow-y-auto overscroll-contain rounded-3xl bg-[var(--page-bg)] p-5 shadow-2xl ring-1 ring-[var(--line-16)]"
        initial={reduceMotion ? { opacity: 0 } : { x: '110%' }}
        animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { x: '110%' }}
        transition={selectTransition(reduceMotion, {
          duration: 0.3,
          ease: revealEase,
        })}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--text-strong)]">Menu</span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-bg)] text-[var(--text-strong)] transition-colors hover:bg-[var(--surface-hover)] motion-reduce:transition-none"
          >
            <IconClose size={18} />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-1.5">
          {primaryNav.map((item, index) => (
            <motion.div
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={selectTransition(reduceMotion, {
                delay: index * 0.04,
                duration: 0.22,
              })}
            >
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={isActive(item) ? 'page' : undefined}
                className={
                  isActive(item)
                    ? 'flex min-h-13 items-center justify-between rounded-2xl bg-[var(--accent)] px-4 text-[0.95rem] font-semibold text-[var(--on-accent)] no-underline'
                    : 'flex min-h-13 items-center justify-between rounded-2xl px-4 text-[0.95rem] font-medium text-[var(--text-strong)] no-underline transition-colors hover:bg-[var(--surface-bg)]'
                }
              >
                {item.label}
                <span className={isActive(item) ? 'opacity-70' : 'text-[var(--text-faint)]'} aria-hidden>
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-auto space-y-2.5 pt-8">
          <a
            href={contactMailto({ subject: 'Flutter role inquiry' })}
            className="flex h-12 w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--on-accent)] no-underline transition-opacity hover:opacity-90 motion-reduce:transition-none"
          >
            Get in touch
          </a>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} variant="row" />
        </div>
      </motion.div>
    </>
  );
}
