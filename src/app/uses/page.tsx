import Link from 'next/link';

import Footer from '@/core/presentation/layout/Footer';
import { usesCategories } from '@/features/uses/data/uses';

export default function Uses() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] pt-16 text-[var(--text-strong)]">
      <main>
        <section className="pt-16 md:pt-24">
          <div className="container-narrow text-center">
            <span className="mb-[22px] inline-flex items-center rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-strong)]">
              Uses
            </span>

            <h1 className="serif-h1 text-[var(--text-strong)]">
              <span className="block">The tools behind</span>
              <span className="block">the products.</span>
            </h1>

            <p className="mx-auto mt-[18px] max-w-[36em] text-[18px] leading-[1.6] text-[var(--text-muted)] text-pretty">
              Hardware, software, packages, and services I rely on to design,
              build, observe, and ship production Flutter apps.
            </p>
          </div>
        </section>

        <section
          className="container-narrow pt-14 pb-[88px] md:pt-16 md:pb-[120px]"
          aria-label="Tools and stack"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {usesCategories.map((category, index) => (
              <section
                key={category.label}
                className={`flex flex-col rounded-[22px] bg-[var(--surface-bg)] p-6 ${
                  usesCategories.length % 2 === 1 && index === usesCategories.length - 1
                    ? 'md:col-span-2'
                    : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] font-mono text-[12px] font-semibold tabular-nums text-[var(--text-strong)]"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--text-strong)]">
                    {category.label}
                  </h2>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center rounded-full border border-[var(--line-13)] bg-[var(--raised-bg)] px-3.5 py-1.5 text-[13.5px] font-medium text-[var(--text-strong)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="mt-10 text-center text-[15px] text-[var(--text-muted)]">
            See how these tools are being used{' '}
            <Link
              href="/now"
              className="font-medium text-[var(--text-strong)] underline decoration-[var(--line-30)] underline-offset-4 transition-opacity hover:opacity-80"
            >
              right now →
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
