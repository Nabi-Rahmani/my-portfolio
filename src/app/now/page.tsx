import Link from 'next/link';

import Footer from '@/core/presentation/layout/Footer';
import { nowData } from '@/features/now/data/now';

export default function Now() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] pt-16 text-[var(--text-strong)]">
      <main>
        <section className="pt-16 md:pt-24">
          <div className="container-narrow text-center">
            <span className="mb-[22px] inline-flex items-center gap-2 rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-strong)]">
              <span>Now</span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="text-[var(--text-muted)]">Updated {nowData.lastUpdated}</span>
            </span>

            <h1 className="serif-h1 text-[var(--text-strong)]">
              <span className="block">What I&apos;m focused</span>
              <span className="block">on right now.</span>
            </h1>

            <p className="mx-auto mt-[18px] max-w-[34em] text-[18px] leading-[1.6] text-[var(--text-muted)] text-pretty">
              A small, honest snapshot of the products, skills, and ideas
              getting my attention this season.
            </p>
          </div>
        </section>

        <section
          className="container-narrow pt-14 pb-[88px] md:pt-16 md:pb-[120px]"
          aria-label="Current focus"
        >
          <div className="grid grid-cols-1 gap-4">
            {nowData.sections.map((section, index) => (
              <section
                key={section.label}
                className="rounded-[22px] bg-[var(--surface-bg)] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] font-mono text-[12px] font-semibold tabular-nums text-[var(--text-strong)]"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[var(--text-strong)]">
                    {section.label}
                  </h2>
                </div>

                <ul className="mt-5 space-y-3 text-[15.5px] leading-[1.65] text-[var(--text-muted)]">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-[14px] bg-[var(--raised-bg)] px-4 py-3 text-[var(--text-body)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="mt-10 text-center text-[15px] text-[var(--text-muted)]">
            Curious about the tools behind the work?{' '}
            <Link
              href="/uses"
              className="font-medium text-[var(--text-strong)] underline decoration-[var(--line-30)] underline-offset-4 transition-opacity hover:opacity-80"
            >
              Browse my setup →
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
