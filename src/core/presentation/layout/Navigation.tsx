'use client';

import { AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';

import { MobileNavDrawer } from '@/core/presentation/layout/MobileNavDrawer';
import { IconMenu } from '@/core/presentation/layout/NavIcons';
import { ThemeToggle } from '@/core/presentation/layout/ThemeToggle';
import { primaryNav, socialLinks, type NavItem } from '@/core/config/navigation';
import { contactMailto, siteConfig } from '@/core/config/site';
import { cn } from '@/core/lib/utils';

const MAIL_ICON =
  'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z';

function scrollDocumentTop(behavior: ScrollBehavior) {
  window.scrollTo({ top: 0, left: 0, behavior });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function getSavedTheme(): 'light' | 'dark' | null {
  try {
    const value = localStorage.getItem('theme');
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

/**
 * PRESENTATION CONTROLLER — site chrome.
 * Job: clean hero header that morphs into a floating pill nav on scroll,
 * theme persistence, desktop links, social circles, and mobile drawer trigger.
 */
export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const pendingHomeScroll = useRef(false);
  const inMemoryThemeChoice = useRef(false);
  const [isDark, setIsDark] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === '/';
  const showPill = !isHome || scrolled;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const syncWithSystemIfUnset = (matches: boolean) => {
      if (inMemoryThemeChoice.current || getSavedTheme() !== null) return;
      document.documentElement.classList.toggle('dark', matches);
      setIsDark(matches);
    };

    if (!inMemoryThemeChoice.current && getSavedTheme() === null) {
      syncWithSystemIfUnset(mediaQuery.matches);
    } else {
      setIsDark(document.documentElement.classList.contains('dark'));
    }

    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      syncWithSystemIfUnset(event.matches);
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 220);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [pathname]);

  useEffect(() => {
    setDrawerOpen(false);
    document.body.style.overflow = '';
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/' || !pendingHomeScroll.current) return;
    pendingHomeScroll.current = false;
    scrollDocumentTop('auto');
    const id = window.requestAnimationFrame(() => scrollDocumentTop('auto'));
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleDrawerKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleDrawerKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleDrawerKeyDown);
      previouslyFocused?.focus();
    };
  }, [drawerOpen]);

  const toggleTheme = useCallback(() => {
    const nextDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextDark);
    setIsDark(nextDark);

    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
      inMemoryThemeChoice.current = false;
    } catch {
      // Theme persistence is optional in restricted browsing modes.
      inMemoryThemeChoice.current = true;
    }
  }, []);

  const handleBrandClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setDrawerOpen(false);
      document.body.style.overflow = '';

      const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth';

      if (pathname === '/') {
        if (window.location.hash) {
          window.history.replaceState(null, '', '/');
        }
        scrollDocumentTop(behavior);
        return;
      }

      pendingHomeScroll.current = true;
      router.push('/');
    },
    [pathname, reduceMotion, router],
  );

  const isActive = (item: NavItem) => {
    if (item.id === 'projects') return pathname.startsWith('/projects');
    if (item.id === 'articles') return pathname.startsWith('/blog');
    if (item.id === 'learn') return pathname.startsWith('/courses');
    return pathname.startsWith('/about');
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={cn(
            'mx-auto flex w-full max-w-5xl items-center transition-all duration-300 motion-reduce:transition-none',
            showPill ? 'justify-between' : 'justify-end',
          )}
        >
          <nav
            aria-label="Primary"
            className={cn(
              'pointer-events-auto flex items-center gap-1.5 transition-all duration-300 motion-reduce:transition-none',
              showPill
                ? 'floating-pill w-full justify-between rounded-full p-1.5 pl-1.5 pr-1.5 sm:w-auto sm:gap-2'
                : 'rounded-full py-1',
            )}
          >
            {showPill ? (
              <Link
                href="/"
                scroll
                onClick={handleBrandClick}
                aria-label={`${siteConfig.name} home`}
                className="inline-flex min-h-9 shrink-0 items-center gap-2.5 rounded-full pr-2 no-underline transition-opacity hover:opacity-80"
              >
                <Image
                  src={siteConfig.avatarPath}
                  alt=""
                  width={36}
                  height={36}
                  priority
                  className="size-9 rounded-full object-cover object-top"
                />
                <span className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-[var(--text-strong)]">
                  {siteConfig.shortName}
                </span>
              </Link>
            ) : null}

            <div className="hidden items-center gap-0.5 md:flex">
              {primaryNav.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive(item) ? 'page' : undefined}
                  className={cn(
                    'inline-flex h-9 items-center rounded-full px-3.5 text-[0.875rem] font-medium no-underline transition-colors duration-150',
                    isActive(item)
                      ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-strong)]',
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {showPill ? (
              <div className="hidden items-center gap-1.5 pl-1 sm:flex">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] transition-transform duration-150 hover:scale-105"
                  >
                    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                      <path d={link.icon} />
                    </svg>
                  </a>
                ))}
                <a
                  href={contactMailto({ subject: 'Hello Nabi' })}
                  aria-label="Email Nabi"
                  title="Email Nabi"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] transition-transform duration-150 hover:scale-105"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                    <path d={MAIL_ICON} />
                  </svg>
                </a>
              </div>
            ) : null}

            <div className="flex items-center gap-1.5">
              <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                aria-expanded={drawerOpen}
                className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-bg)] text-[var(--text-strong)] ring-1 ring-[var(--line-16)] transition-colors duration-150 hover:bg-[var(--surface-hover)] motion-reduce:transition-none md:hidden"
              >
                <IconMenu size={17} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <MobileNavDrawer
            isDark={isDark}
            reduceMotion={reduceMotion}
            closeButtonRef={closeButtonRef}
            drawerRef={drawerRef}
            isActive={isActive}
            onClose={() => setDrawerOpen(false)}
            onToggleTheme={toggleTheme}
          />
        )}
      </AnimatePresence>
    </>
  );
}
