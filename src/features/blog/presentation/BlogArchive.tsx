'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { formatDateShort } from '@/core/lib/utils';
import type { BlogCategory, BlogPostSummary } from '@/features/blog/domain/blog';

interface BlogArchiveProps {
  posts: BlogPostSummary[];
  categories: BlogCategory[];
  popularTags: string[];
  totalCount: number;
}

/**
 * PRESENTATION — searchable, filterable 2-column writing archive.
 * Card anatomy mirrors `HomeWritingSection` for visual continuity with `/`.
 */
export default function BlogArchive({
  posts,
  categories,
  popularTags,
  totalCount,
}: BlogArchiveProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') ?? '';
  const activeCategory = searchParams.get('category') ?? '';
  const activeTag = searchParams.get('tag') ?? '';
  const [searchValue, setSearchValue] = useState(searchQuery);

  useEffect(() => setSearchValue(searchQuery), [searchQuery]);

  const updateParam = (key: 'search' | 'category' | 'tag', value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.replace(`${pathname}${params.size ? `?${params.toString()}` : ''}`, {
      scroll: false,
    });
  };

  const activeSearch = searchValue.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const categorySlug = post.category.toLowerCase().replace(/\s+/g, '-');
      return (
        (!activeCategory || categorySlug === activeCategory) &&
        (!activeTag ||
          post.tags.some((tag) => tag.toLowerCase() === activeTag.toLowerCase())) &&
        (!activeSearch ||
          post.title.toLowerCase().includes(activeSearch) ||
          post.excerpt.toLowerCase().includes(activeSearch) ||
          post.tags.some((tag) => tag.toLowerCase().includes(activeSearch)))
      );
    });
  }, [activeCategory, activeSearch, activeTag, posts]);

  const hasFilters = Boolean(searchQuery || activeSearch || activeCategory || activeTag);
  const clearFilters = () => {
    setSearchValue('');
    router.replace(pathname, { scroll: false });
  };

  return (
    <>
      <section
        className="container-wide pt-[64px] md:pt-[80px]"
        aria-label="Find an article"
      >
        <div className="rounded-[22px] bg-[var(--surface-bg)] p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                updateParam('search', searchValue.trim());
              }}
              className="relative flex w-full max-w-[440px] items-center"
              role="search"
            >
              <label htmlFor="writing-search" className="sr-only">
                Search writing
              </label>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="pointer-events-none absolute left-4 text-[var(--text-faint)]"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="writing-search"
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search articles, e.g. Riverpod"
                className="h-11 w-full rounded-full border border-[var(--line-13)] bg-[var(--raised-bg)] pr-4 pl-11 text-[14.5px] text-[var(--text-strong)] transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--line-30)] focus:outline-none"
              />
            </form>

            <div className="scrollbar-hide -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              <button
                type="button"
                onClick={() => updateParam('category', '')}
                aria-pressed={!activeCategory}
                className={`h-10 shrink-0 cursor-pointer rounded-full px-4 text-[13.5px] font-medium transition-colors ${
                  !activeCategory
                    ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                    : 'bg-[var(--raised-bg)] text-[var(--text-muted)] hover:text-[var(--text-strong)]'
                }`}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => updateParam('category', category.slug)}
                  aria-pressed={activeCategory === category.slug}
                  className={`h-10 shrink-0 cursor-pointer rounded-full px-4 text-[13.5px] font-medium transition-colors ${
                    activeCategory === category.slug
                      ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'bg-[var(--raised-bg)] text-[var(--text-muted)] hover:text-[var(--text-strong)]'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="scrollbar-hide -mx-1 mt-4 flex items-center gap-2 overflow-x-auto border-t border-[var(--line-13)] px-1 pt-4 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <span className="mr-1 shrink-0 text-[12.5px] font-medium tracking-[0.04em] text-[var(--text-faint)] uppercase">
              Topics
            </span>
            {popularTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => updateParam('tag', activeTag === tag ? '' : tag)}
                aria-pressed={activeTag === tag}
                className={`h-8 shrink-0 cursor-pointer rounded-full px-3 text-[13px] font-medium transition-colors ${
                  activeTag === tag
                    ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                    : 'border border-[var(--line-13)] bg-[var(--raised-bg)] text-[var(--text-muted)] hover:text-[var(--text-strong)]'
                }`}
              >
                {tag}
              </button>
            ))}
            {hasFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto h-8 shrink-0 cursor-pointer px-2 text-[13px] font-medium text-[var(--text-strong)] underline decoration-[var(--line-30)] underline-offset-4 transition-opacity hover:opacity-80"
              >
                Clear filters
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="container-wide pt-12 pb-[88px] md:pt-14 md:pb-[120px]">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="serif-h2 text-[var(--text-strong)]">
            {hasFilters ? `${filteredPosts.length} matching articles` : 'All articles'}
          </h2>
          <p className="text-[14px] text-[var(--text-muted)]" aria-live="polite">
            {hasFilters ? `out of ${totalCount}` : `${totalCount} articles`}
          </p>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="mt-8 rounded-[22px] bg-[var(--surface-bg)] px-6 py-16 text-center">
            <h3 className="font-[family-name:var(--font-newsreader)] text-[26px] font-normal tracking-[-0.015em] text-[var(--text-strong)]">
              No articles match that filter.
            </h3>
            <p className="mt-2 text-[15px] text-[var(--text-muted)]">
              Try a different keyword or pick another topic.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-5 text-[14.5px] font-medium text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-button-hover)]"
            >
              Show all articles
            </button>
          </div>
        ) : (
          <ul className="mt-9 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <li key={post.slug} className="min-w-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group card-lift flex h-full min-w-0 flex-col gap-2.5 rounded-[22px] bg-[var(--surface-bg)] px-[26px] pt-[24px] pb-[22px] no-underline"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-[12.5px] font-medium tracking-[0.04em] text-[var(--text-muted)] uppercase">
                      {post.topic ?? post.category}
                    </span>
                    <time
                      dateTime={post.publishedAt}
                      className="shrink-0 text-[13px] text-[var(--text-faint)]"
                    >
                      {formatDateShort(post.publishedAt)}
                    </time>
                  </div>

                  <h3 className="text-[19px] leading-[1.32] font-medium tracking-[-0.01em] text-[var(--text-strong)]">
                    {post.title}
                  </h3>

                  <p className="line-clamp-2 text-[15px] leading-[1.58] text-[var(--text-muted)]">
                    {post.shortLine ?? post.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-3 text-[14px] text-[var(--text-muted)]">
                    <span>{post.readingTime} min read</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--text-strong)]"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
