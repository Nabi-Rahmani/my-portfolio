import Image from 'next/image';

import { siteConfig } from '@/core/config/site';
import type { AboutContent } from '@/features/about/domain/about';

/**
 * PRESENTATION — editorial portrait, story, and quick-facts card for `/about`.
 * Echoes the rounded `container-wide` stage directly below `HomeHero`.
 */
export function AboutStoryCard({ content }: { content: AboutContent }) {
  return (
    <section aria-labelledby="story-heading" className="container-wide mt-14 md:mt-16">
      <div className="rounded-[28px] bg-[var(--surface-bg)] p-5 sm:p-7 lg:p-9">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-10">
          <div className="mx-auto shrink-0 overflow-hidden rounded-[20px] bg-[var(--raised-bg)] lg:mx-0">
            <Image
              src={siteConfig.portraitPath}
              alt={content.portraitAlt}
              width={210}
              height={280}
              className="block h-auto w-[210px] object-cover object-center"
              priority
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[12.5px] font-medium tracking-[0.04em] text-[var(--text-muted)] uppercase">
              {content.story.kicker}
            </span>
            <h2
              id="story-heading"
              className="serif-h2 mt-2.5 text-[var(--text-strong)]"
            >
              {content.story.heading}
            </h2>

            <div className="mt-5 max-w-[60ch] space-y-4 text-[16px] leading-[1.7] text-[var(--text-muted)] text-pretty">
              {content.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--line-13)] pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {content.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-[16px] border border-[var(--line-13)] bg-[var(--raised-bg)] px-4 py-3.5"
            >
              <dt className="text-[12px] font-medium tracking-[0.03em] text-[var(--text-faint)] uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1 text-[14.5px] font-medium text-[var(--text-strong)]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
