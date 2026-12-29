/** PRESENTATION — shared subtle status badge for in-development features and tiles. */

export function InDevelopmentBadge() {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full bg-[var(--surface-bg)] px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-[0.01em] text-[var(--text-muted)] ring-1 ring-[var(--line-16)]">
      In development
    </span>
  );
}
