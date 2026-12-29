import type { LandingStepsSection } from '@/features/projects/domain/landing';

/** PRESENTATION — ordered workflow steps band (rendered only when an app defines `steps`). */

export function StepsSection({ steps }: { steps: LandingStepsSection }) {
  return (
    <section
      id="steps"
      className="container-wide pt-20 sm:pt-28"
      aria-labelledby="steps-heading"
    >
      <div className="mx-auto max-w-[42rem] text-center">
        <h2
          id="steps-heading"
          className="serif-h2 text-[var(--text-strong)]"
        >
          {steps.heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-[1.0625rem] leading-[1.6] text-[var(--text-muted)] text-pretty">
          {steps.intro}
        </p>
      </div>

      <ol className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-5">
        {steps.items.map((item, index) => (
          <li
            key={item.title}
            className="flex flex-col rounded-[20px] bg-[var(--surface-bg)] p-5 ring-1 ring-[var(--line-13)]"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-[var(--page-bg)] font-mono text-[0.75rem] font-semibold tabular-nums text-[var(--text-strong)] ring-1 ring-[var(--line-16)]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-4 text-[1rem] font-semibold tracking-[-0.02em] leading-[1.3] text-[var(--text-strong)]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[0.875rem] leading-[1.55] text-[var(--text-muted)] text-pretty">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
