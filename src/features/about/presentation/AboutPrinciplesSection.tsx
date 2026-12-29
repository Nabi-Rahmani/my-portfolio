import type { AboutContent } from '@/features/about/domain/about';

/** PRESENTATION — three engineering principles in calm surface cards. */
export function AboutPrinciplesSection({
  content,
}: {
  content: AboutContent['principles'];
}) {
  return (
    <section
      aria-labelledby="principles-heading"
      className="container-narrow pt-[88px] md:pt-[112px]"
    >
      <div className="mb-12 text-center">
        <h2 id="principles-heading" className="serif-h2 text-[var(--text-strong)]">
          {content.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[32em] text-[16.5px] leading-[1.6] text-[var(--text-muted)]">
          {content.intro}
        </p>
      </div>

      <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {content.items.map((principle, index) => (
          <li
            key={principle.title}
            className="flex flex-col rounded-[22px] bg-[var(--surface-bg)] p-6"
          >
            <span
              className="inline-flex size-8 items-center justify-center rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] font-mono text-[12px] font-semibold tabular-nums text-[var(--text-strong)]"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-5 text-[18px] leading-[1.3] font-semibold tracking-[-0.015em] text-[var(--text-strong)]">
              {principle.title}
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--text-muted)] text-pretty">
              {principle.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
