import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import Footer from '@/core/presentation/layout/Footer';
import { formatDateShort } from '@/core/lib/utils';
import {
  blogCategories,
  getAllTags,
  getBlogPostSummaries,
} from '@/features/blog/data/blog';
import BlogArchive from '@/features/blog/presentation/BlogArchive';

/**
 * ROUTE — `/blog`.
 * Job: render the editorial writing header, featured article stage, and searchable 2-column archive.
 */
export default function BlogPage() {
  const posts = getBlogPostSummaries();
  const featuredPost = posts.find((post) => post.featured) ?? posts[0];
  const archivePosts = posts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] pt-16 text-[var(--text-strong)]">
      <main>
        <section className="pt-16 md:pt-24">
          <div className="container-narrow text-center">
            <span className="mb-[22px] inline-flex items-center gap-2 rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-strong)]">
              <span>Writing</span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="text-[var(--text-muted)]">{posts.length} articles</span>
            </span>

            <h1 className="serif-h1 text-[var(--text-strong)]">
              <span className="block">Notes from building</span>
              <span className="block">Flutter apps.</span>
            </h1>

            <p className="mx-auto mt-[18px] max-w-[36em] text-[18px] leading-[1.6] text-[var(--text-muted)] text-pretty">
              Practical guides on state, offline data, releases, and the real
              problems that show up after the tutorial ends.
            </p>

            <div className="mt-[26px] flex justify-center">
              <Link
                href="/feed.xml"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--surface-hover)] px-5 text-[14.5px] font-medium text-[var(--text-strong)] no-underline transition-opacity duration-150 hover:opacity-90"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 11a9 9 0 0 1 9 9" />
                  <path d="M4 4a16 16 0 0 1 16 16" />
                  <circle cx="5" cy="19" r="1" fill="currentColor" />
                </svg>
                <span>Follow with RSS</span>
              </Link>
            </div>
          </div>
        </section>

        {featuredPost ? (
          <section
            className="container-wide mt-14 md:mt-16"
            aria-label="Featured article"
          >
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group card-lift grid items-center gap-6 rounded-[28px] bg-[var(--surface-bg)] p-4 text-[var(--text-strong)] no-underline sm:p-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-[18px] bg-[var(--raised-bg)]">
                <Image
                  src={featuredPost.coverImage}
                  alt=""
                  fill
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  sizes="(max-width: 1023px) 92vw, 520px"
                  priority
                />
              </div>

              <div className="flex min-w-0 flex-col px-1 pb-2 lg:px-2 lg:pb-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[var(--raised-bg)] px-3 py-1 text-[12px] font-medium text-[var(--text-strong)]">
                    Featured
                  </span>
                  <span className="text-[12.5px] font-medium tracking-[0.04em] text-[var(--text-muted)] uppercase">
                    {featuredPost.topic ?? featuredPost.category}
                  </span>
                </div>

                <h2 className="mt-4 font-[family-name:var(--font-newsreader)] text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.12] font-normal tracking-[-0.018em] text-[var(--text-strong)] text-balance">
                  {featuredPost.title}
                </h2>

                <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[var(--text-muted)] text-pretty">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line-13)] pt-5 text-[14px]">
                  <p className="text-[var(--text-muted)]">
                    <time dateTime={featuredPost.publishedAt}>
                      {formatDateShort(featuredPost.publishedAt)}
                    </time>
                    <span aria-hidden="true" className="mx-2 opacity-50">
                      ·
                    </span>
                    <span>{featuredPost.readingTime} min read</span>
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-strong)]">
                    <span>Read article</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          </section>
        ) : null}

        <Suspense
          fallback={
            <div className="container-wide py-24 text-center text-sm text-[var(--text-muted)]">
              Loading writing…
            </div>
          }
        >
          <BlogArchive
            posts={archivePosts}
            categories={blogCategories.filter((category) => category.count > 0)}
            popularTags={getAllTags().slice(0, 8)}
            totalCount={posts.length}
          />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
