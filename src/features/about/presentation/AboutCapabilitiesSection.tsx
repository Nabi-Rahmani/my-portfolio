import type { AboutContent } from '@/features/about/domain/about';

/** PRESENTATION — daily tools and capabilities grouped into clean pill cards. */
export function AboutCapabilitiesSection({
  content,
}: {
  content: AboutContent['capabilities'];
}) {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="container-narrow pt-[88px] md:pt-[112px]"
    >
      <div className="mb-12 text-center">
        <h2 id="capabilities-heading" className="serif-h2 text-[var(--text-strong)]">
          {content.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[38em] text-[16.5px] leading-[1.6] text-[var(--text-muted)] text-pretty">
          {content.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {content.groups.map((group) => (
          <div
            key={group.label}
            className="flex flex-col rounded-[22px] bg-[var(--surface-bg)] p-6"
          >
            <h3 className="text-[12.5px] font-medium tracking-[0.04em] text-[var(--text-muted)] uppercase">
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center rounded-full border border-[var(--line-13)] bg-[var(--raised-bg)] px-3 py-1.5 text-[13.5px] font-medium text-[var(--text-strong)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
