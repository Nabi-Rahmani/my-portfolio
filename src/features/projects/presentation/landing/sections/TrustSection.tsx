import type { LandingTrustSection } from '@/features/projects/domain/landing';

/** PRESENTATION — privacy, offline, and reliability trust band. */

export function TrustSection({ trust }: { trust: LandingTrustSection }) {
  return (
    <section
      id="trust"
      className="container-narrow pt-20 sm:pt-28"
      aria-labelledby="trust-heading"
    >
      <div className="rounded-[28px] bg-[var(--surface-bg)] px-6 py-12 text-center ring-1 ring-[var(--line-13)] sm:px-12 sm:py-16">
        <h2
          id="trust-heading"
          className="serif-h2 text-[var(--text-strong)]"
        >
          {trust.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[38rem] text-[1.0625rem] leading-[1.6] text-[var(--text-muted)] text-pretty">
          {trust.body}
        </p>

        <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {trust.badges.map((badge) => (
            <li
              key={badge}
              className="inline-flex items-center rounded-full bg-[var(--page-bg)] px-4 py-1.5 text-[0.8125rem] font-medium text-[var(--text-strong)] ring-1 ring-[var(--line-16)]"
            >
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
