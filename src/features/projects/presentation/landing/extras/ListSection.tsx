import type { LandingListSection } from '@/features/projects/domain/landing';
import { InDevelopmentBadge } from '@/features/projects/presentation/landing/InDevelopmentBadge';

/** PRESENTATION — structured detail list section for app landing pages. */

export function ListSection({ section }: { section: LandingListSection }) {
  return (
    <section className="container-wide pt-20 sm:pt-28">
      <div className="mx-auto max-w-[42rem] text-center">
        <h2 className="serif-h2 text-[var(--text-strong)]">
          {section.heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        {section.intro ? (
          <p className="mt-4 text-[1.0625rem] leading-[1.6] text-[var(--text-muted)] text-pretty">
            {section.intro}
          </p>
        ) : null}
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
        {section.items.map((item) => (
          <li
            key={item.title}
            className="border-t border-[var(--line-13)] pt-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[1rem] font-semibold tracking-[-0.02em] leading-[1.3] text-[var(--text-strong)]">
                {item.title}
              </h3>
              {item.inDevelopment ? <InDevelopmentBadge /> : null}
            </div>
            <p className="mt-2 text-[0.9375rem] leading-[1.58] text-[var(--text-muted)] text-pretty">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
