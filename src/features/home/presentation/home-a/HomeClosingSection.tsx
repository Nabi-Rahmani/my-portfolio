import { siteConfig } from '@/core/config/site';
import type { HomeClosingSection as HomeClosingContent } from '@/features/home/domain/home';

/** PRESENTATION — Home A closing call to action with direct email button. */
export function HomeClosingSection({
  content,
  mailHref,
}: {
  content: HomeClosingContent;
  mailHref: string;
}) {
  return (
    <section
      aria-labelledby="home-closing-heading"
      className="container-narrow pt-[100px] pb-[88px] text-center md:pt-[140px] md:pb-[120px]"
    >
      <h2 id="home-closing-heading" className="serif-h2 text-[var(--text-strong)]">
        {content.heading}
      </h2>

      <div className="mt-[30px] flex justify-center">
        <a
          href={mailHref}
          className="inline-flex h-12 max-w-full items-center justify-center gap-2.5 rounded-full bg-[var(--accent)] px-5 text-[15px] font-medium whitespace-nowrap text-[var(--on-accent)] no-underline transition-colors duration-150 hover:bg-[var(--accent-button-hover)] sm:px-6 sm:text-[16px]"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM4 7l8 6 8-6" />
          </svg>
          <span className="min-w-0 truncate">{siteConfig.contactEmail}</span>
        </a>
      </div>

      <p className="mt-[18px] text-[14px] text-[var(--text-muted)]">
        {content.note}
      </p>
    </section>
  );
}
