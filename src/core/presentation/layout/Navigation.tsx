'use client';

import { AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';

import {
  appLandingNav,
  primaryNav,
  type NavItem,
  type ShellAppItem,
} from '@/core/config/navigation';
import { siteConfig } from '@/core/config/site';
import { cn } from '@/core/lib/utils';
import AppIcon from '@/core/presentation/devices/AppIcon';
import { MobileNavDrawer } from '@/core/presentation/layout/MobileNavDrawer';
import { IconMenu } from '@/core/presentation/layout/NavIcons';
import { ThemeToggle } from '@/core/presentation/layout/ThemeToggle';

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

/** Match only exact `/projects/<slug>` paths for apps in the landing catalog. */
function matchAppLanding(
  pathname: string,
  apps: readonly ShellAppItem[],
): ShellAppItem | undefined {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const match = /^\/projects\/([^/]+)$/.exec(normalized);
  if (!match) return undefined;
  return apps.find((app) => app.slug === match[1]);
}

/**
 * PRESENTATION CONTROLLER — persistent 64px blurred top header.
 * Job: switch between site chrome and app-landing chrome on exact
 * `/projects/<slug>` routes, manage theme persistence, and host the
 * keyboard-accessible mobile drawer.
 */
export default function Navigation({ apps }: { apps: readonly ShellAppItem[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const pendingHomeScroll = useRef(false);
  const inMemoryThemeChoice = useRef(false);
  const [isDark, setIsDark] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const activeApp = matchAppLanding(pathname, apps);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      previouslyFocused?.focus({ preventScroll: true });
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
      inMemoryThemeChoice.current = true;
    }
  }, []);

  const handleHomeBrandClick = useCallback(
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

  const handleAppBrandClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setDrawerOpen(false);
      document.body.style.overflow = '';
      if (window.location.hash) {
        window.history.replaceState(null, '', pathname);
      }
      scrollDocumentTop(reduceMotion ? 'auto' : 'smooth');
    },
    [pathname, reduceMotion],
  );

  const isActive = (item: NavItem) => {
    if (item.id === 'apps') return pathname.startsWith('/projects');
    if (item.id === 'articles') return pathname.startsWith('/blog');
    if (item.id === 'learn') return pathname.startsWith('/courses');
    return pathname.startsWith('/about');
  };

  const navLinkClass = (active: boolean) =>
    cn(
      'inline-flex h-9 items-center rounded-full px-3.5 text-[0.875rem] no-underline transition-colors duration-150',
      active
        ? 'font-semibold text-[var(--text-strong)] bg-[var(--surface-bg)]'
        : 'font-medium text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-strong)]',
    );

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 h-16 border-b backdrop-blur-md transition-colors duration-200',
          isScrolled
            ? 'border-[var(--line-13)] bg-[var(--header-bg)]'
            : 'border-transparent bg-[var(--page-bg)]/85',
        )}
      >
        <nav
          aria-label="Primary"
          className="relative mx-auto flex h-full w-full max-w-[1040px] items-center justify-between gap-3 px-4 sm:px-6"
        >
          {activeApp ? (
            <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
              <Link
                href="/"
                scroll
                onClick={handleHomeBrandClick}
                aria-label="Back to home"
                title="Back to home"
                className="inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-full bg-[var(--surface-bg)] px-2 text-[0.8125rem] font-medium text-[var(--text-muted)] no-underline transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--text-strong)] lg:px-3"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
                <span className="hidden lg:inline">Home</span>
              </Link>
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-[var(--line-16)] sm:block"
              />
              <Link
                href={`/projects/${activeApp.slug}`}
                onClick={handleAppBrandClick}
                aria-label={`${activeApp.name} top`}
                className="inline-flex min-w-0 items-center gap-2 rounded-full py-1 pr-1 no-underline transition-opacity hover:opacity-80 sm:gap-2.5"
              >
                <AppIcon src={activeApp.icon} size={28} alt="" priority />
                <span className="truncate text-[0.9375rem] font-semibold tracking-[-0.02em] text-[var(--text-strong)]">
                  {activeApp.name}
                </span>
              </Link>
            </div>
          ) : (
            <Link
              href="/"
              scroll
              onClick={handleHomeBrandClick}
              aria-label={`${siteConfig.name} home`}
              className="inline-flex shrink-0 items-center rounded-full p-0.5 no-underline transition-opacity hover:opacity-85"
            >
              <Image
                src={siteConfig.avatarPath}
                alt=""
                width={32}
                height={32}
                priority
                className="size-8 shrink-0 rounded-full object-cover object-top"
              />
            </Link>
          )}

          <div className="hidden items-center gap-1 md:absolute md:left-1/2 md:flex md:-translate-x-1/2">
            {activeApp ? (
              <>
                {appLandingNav.map((item) => (
                  <a key={item.href} href={item.href} className={navLinkClass(false)}>
                    {item.label}
                  </a>
                ))}
                <Link href="/#apps" className={navLinkClass(false)}>
                  More apps
                </Link>
              </>
            ) : (
              primaryNav.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive(item) ? 'page' : undefined}
                  className={navLinkClass(isActive(item))}
                >
                  {item.label}
                </Link>
              ))
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            {activeApp ? (
              <a
                href={activeApp.action.href}
                {...(activeApp.action.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                {...(activeApp.action.kind === 'windows-release'
                  ? { download: '' }
                  : {})}
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] px-3.5 text-[0.8125rem] font-medium whitespace-nowrap text-[var(--on-accent)] no-underline transition-colors duration-150 hover:bg-[var(--accent-button-hover)] motion-reduce:transition-none sm:px-4 sm:text-[0.875rem]"
              >
                {activeApp.action.shortLabel}
              </a>
            ) : (
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] px-3.5 text-[0.8125rem] font-medium whitespace-nowrap text-[var(--on-accent)] no-underline transition-colors duration-150 hover:bg-[var(--accent-button-hover)] motion-reduce:transition-none sm:px-4 sm:text-[0.875rem]"
              >
                Work with me
              </a>
            )}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-bg)] text-[var(--text-strong)] ring-1 ring-[var(--line-16)] transition-colors duration-150 hover:bg-[var(--surface-hover)] motion-reduce:transition-none md:hidden"
            >
              <IconMenu size={17} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <MobileNavDrawer
            activeApp={activeApp}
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
