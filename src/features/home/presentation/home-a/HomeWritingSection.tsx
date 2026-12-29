import Link from 'next/link';

import type { HomeWritingCardView } from '@/features/home/application/home-view';
import type { HomeWritingSection as HomeWritingContent } from '@/features/home/domain/home';

/**
 * PRESENTATION — Home A writing section (ported from `essays()`).
 * Job: display four catalog-sourced articles with topic, title, short line,
 * and reading time in a 2-column grid (1 column on phones).
 */
export function HomeWritingSection({
  content,
  posts,
}: {
  content: HomeWritingContent;
  posts: readonly HomeWritingCardView[];
}) {
  return (
    <section
      aria-labelledby="writing-heading"
      className="container-wide pt-[88px] md:pt-[112px]"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          <h2 id="writing-heading" className="serif-h2 text-[var(--text-strong)]">
            {content.heading}
          </h2>
          <p className="mt-3 max-w-[34em] text-[17px] leading-[1.55] text-[var(--text-muted)]">
            {content.intro}
          </p>
        </div>

        <Link
          href="/blog"
          className="inline-flex shrink-0 items-center rounded-full bg-[var(--surface-hover)] px-[18px] py-[10px] text-[15px] font-medium whitespace-nowrap text-[var(--text-strong)] no-underline transition-opacity duration-150 hover:opacity-90"
        >
          {content.all}
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card-lift flex min-w-0 flex-col gap-2.5 rounded-[22px] bg-[var(--surface-bg)] px-[26px] pt-[26px] pb-[22px] no-underline"
          >
            <span className="text-[12.5px] font-medium tracking-[0.04em] text-[var(--text-muted)] uppercase">
              {post.topic}
            </span>
            <h3 className="text-[19px] leading-[1.3] font-medium tracking-[-0.01em] text-[var(--text-strong)]">
              {post.title}
            </h3>
            <p className="text-[15px] leading-[1.55] text-[var(--text-muted)]">
              {post.shortLine}
            </p>
            <span className="mt-auto pt-2 text-[14px] text-[var(--text-muted)]">
              {post.readingTime} min read
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
