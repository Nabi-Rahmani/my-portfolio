import Image from 'next/image';
import Link from 'next/link';

import type { Project } from '@/features/projects/domain/project';

interface SpotlightCardProps {
  heading: string;
  project: Project;
}

/**
 * PRESENTATION — featured full-width product spotlight card.
 * Job: mirror the clean single-column showcase rhythm with a 1200x630
 * preview, icon + domain row, circular arrow, and concise copy.
 */
export default function SpotlightCard({ heading, project }: SpotlightCardProps) {
  const playUrl = project.links.playStore;
  const domainLabel = playUrl ? 'play.google.com' : 'codewithnabi.dev';

  return (
    <section className="site-container mt-16 sm:mt-28">
      <h2 className="display-section text-[var(--text-strong)]">{heading}</h2>

      <article className="link-card group mt-6 sm:mt-9">
        <Link
          href={`/projects/${project.slug}`}
          className="block no-underline"
          aria-label={`Explore ${project.title}`}
        >
          <div className="card-image-frame relative aspect-[1200/630] w-full overflow-hidden rounded-[14px] bg-[var(--page-bg)] ring-1 ring-[var(--line-13)] sm:rounded-2xl">
            <Image
              src={project.coverImage}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              sizes="(max-width: 1024px) 95vw, 976px"
              className="object-cover"
            />
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--page-bg)] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  {project.iconLight ? (
                    <Image
                      src={project.iconLight}
                      alt=""
                      width={26}
                      height={26}
                      className="size-6.5 rounded-md object-contain"
                    />
                  ) : (
                    <span className="text-xs font-bold text-[var(--text-strong)]">
                      {project.title.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </span>
                <span className="truncate text-[0.9375rem] font-medium text-[var(--text-muted)]">
                  {domainLabel}
                </span>
              </div>

              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--page-bg)] text-[var(--text-strong)] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="card-arrow-right size-4"
                  aria-hidden
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>

            <h3 className="mt-5 text-[clamp(1.625rem,3.4vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.045em] text-[var(--text-strong)]">
              {project.title} — {project.subtitle}
            </h3>
            <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
              {project.description}
            </p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2 px-4 pb-4 sm:px-6 sm:pb-6">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex h-10 items-center justify-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--on-accent)] no-underline transition-opacity hover:opacity-90"
          >
            Read case study
          </Link>
          {playUrl ? (
            <a
              href={playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[var(--page-bg)] px-4 text-sm font-medium text-[var(--text-strong)] no-underline transition-colors hover:bg-[var(--line-13)]"
            >
              Google Play
              <span aria-hidden>↗</span>
            </a>
          ) : null}
          {project.features.slice(0, 3).map((feature) => (
            <span
              key={feature}
              className="hidden rounded-full bg-[var(--page-bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] sm:inline-flex"
            >
              {feature}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
}
