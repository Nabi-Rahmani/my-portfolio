'use client';

import { IconMoon, IconSun } from '@/core/presentation/layout/NavIcons';
import { cn } from '@/core/lib/utils';

/**
 * PRESENTATION — theme switch control.
 * Job: toggle light/dark; persistence stays in Navigation.
 */
export function ThemeToggle({
  isDark,
  onToggle,
  variant = 'icon',
}: {
  isDark: boolean;
  onToggle: () => void;
  variant?: 'icon' | 'row';
}) {
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  if (variant === 'row') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={label}
        className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--surface-bg)] px-5 text-sm font-medium text-[var(--text-strong)] ring-1 ring-[var(--line-16)] transition-colors hover:bg-[var(--surface-hover)] motion-reduce:transition-none"
      >
        {isDark ? <IconSun size={17} /> : <IconMoon size={17} />}
        {isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className={cn(
        'group flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-bg)] text-[var(--text-strong)] ring-1 ring-[var(--line-16)]',
        'transition-colors duration-150 hover:bg-[var(--surface-hover)] motion-reduce:transition-none',
      )}
    >
      <span className="transition-transform duration-200 group-hover:rotate-12 motion-reduce:transition-none motion-reduce:group-hover:rotate-0">
        {isDark ? <IconSun size={16} /> : <IconMoon size={16} />}
      </span>
    </button>
  );
}
