import { siteConfig } from '@/core/config/site';
import type { AboutContent } from '@/features/about/domain/about';

/** PRESENTATION — closing contact band matching `HomeClosingSection`. */
export function AboutClosingSection({
  content,
  mailHref,
  githubUrl,
  linkedInUrl,
}: {
  content: AboutContent['closing'];
  mailHref: string;
  githubUrl: string;
  linkedInUrl: string;
}) {
  return (
    <section
      aria-labelledby="about-closing-heading"
      className="container-narrow pt-[100px] pb-[88px] text-center md:pt-[140px] md:pb-[120px]"
    >
      <h2 id="about-closing-heading" className="serif-h2 text-[var(--text-strong)]">
        {content.heading.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>

      <div className="mt-[30px] flex flex-wrap items-center justify-center gap-[10px]">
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

        <a
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-[var(--surface-hover)] px-6 text-[15px] font-medium whitespace-nowrap text-[var(--text-strong)] no-underline transition-opacity duration-150 hover:opacity-90"
        >
          LinkedIn <span aria-hidden="true">↗</span>
        </a>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-[var(--surface-hover)] px-6 text-[15px] font-medium whitespace-nowrap text-[var(--text-strong)] no-underline transition-opacity duration-150 hover:opacity-90"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>

      <p className="mx-auto mt-[18px] max-w-[36em] text-[14px] text-[var(--text-muted)] text-pretty">
        {content.note}
      </p>
    </section>
  );
}
