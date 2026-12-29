'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

import { atelierEase, selectTransition } from '@/core/lib/animations';
import type { BlogPostSummary } from '@/features/blog/domain/blog';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--atelier-accent)]';

/**
 * PRESENTATION — related writing cards.
 * Job: render summaries already selected by data helpers.
 */
export function RelatedPosts({
  posts,
  reduceMotion,
}: {
  posts: BlogPostSummary[];
  reduceMotion?: boolean | null;
}) {
  const prefersReduced = useReducedMotion();
  const reduced = reduceMotion ?? prefersReduced;

  if (posts.length === 0) return null;

  return (
    <motion.section
      className="mt-16 border-t border-[var(--line)] pt-16"
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={selectTransition(reduced, {
        duration: 0.55,
        ease: atelierEase,
      })}
      aria-label="Related articles"
    >
      <h2 className="serif-h2 mb-2 text-[var(--text-strong)]">
        Keep reading.
      </h2>
      <p className="mb-8 text-[16px] text-[var(--text-muted)]">More articles you might enjoy</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={selectTransition(reduced, {
              duration: 0.45,
              delay: Math.min(i * 0.08, 0.2),
              ease: atelierEase,
            })}
          >
            <Link
              href={`/blog/${post.slug}`}
              className={`group block h-full rounded-2xl no-underline ${focusRing}`}
            >
              <article className="card-lift flex h-full flex-col overflow-hidden rounded-[22px] bg-[var(--surface-bg)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--raised-bg)]">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 767px) 92vw, (max-width: 1023px) 45vw, 260px"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="truncate text-[11.5px] font-medium tracking-[0.04em] text-[var(--text-muted)] uppercase">
                      {post.topic ?? post.category}
                    </span>
                    <span className="shrink-0 text-[12px] text-[var(--text-faint)]">
                      {post.readingTime} min
                    </span>
                  </div>
                  <h3 className="mb-2 line-clamp-2 text-[16.5px] leading-snug font-medium tracking-[-0.01em] text-[var(--text-strong)]">
                    {post.title}
                  </h3>
                  <p className="line-clamp-2 text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                    {post.shortLine ?? post.excerpt}
                  </p>
                </div>
              </article>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
