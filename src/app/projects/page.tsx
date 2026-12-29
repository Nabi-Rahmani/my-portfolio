import Link from 'next/link';

import Footer from '@/core/presentation/layout/Footer';
import { siteConfig } from '@/core/config/site';
import { getAllProjects } from '@/features/projects/data/projects';
import ProjectShowcase from '@/features/projects/presentation/ProjectShowcase';

const projects = getAllProjects();

export default function Projects() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] pt-16 text-[var(--text-strong)]">
      <main>
        <section className="pt-16 md:pt-24">
          <div className="container-narrow text-center">
            <span className="mb-[22px] inline-flex items-center gap-2 rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-strong)]">
              <span>Projects</span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="text-[var(--text-muted)]">2023 to today</span>
            </span>

            <h1 className="serif-h1 text-[var(--text-strong)]">
              <span className="block">Apps I&apos;ve built and</span>
              <span className="block">taken to market.</span>
            </h1>

            <p className="mx-auto mt-[18px] max-w-[38em] text-[18px] leading-[1.6] text-[var(--text-muted)] text-pretty">
              {projects.length} real Flutter apps, live on Google Play. For each
              one I did the design, the code, the store release, and the updates
              since—on my own.
            </p>

            <ul
              className="mt-[22px] flex flex-wrap items-center justify-center gap-x-[10px] gap-y-1.5 text-[14px] text-[var(--text-muted)]"
              aria-label="At a glance"
            >
              <li>Solo-built</li>
              <li aria-hidden="true" className="opacity-50">
                ·
              </li>
              <li>{siteConfig.experienceLabel} with Flutter</li>
              <li aria-hidden="true" className="opacity-50">
                ·
              </li>
              <li>Actively maintained</li>
            </ul>
          </div>
        </section>

        <section
          className="container-wide mt-12 md:mt-16"
          aria-label="All projects"
        >
          {projects.map((project, index) => (
            <ProjectShowcase
              key={project.slug}
              project={project}
              index={index}
              priority={index === 0}
            />
          ))}
        </section>

        <section className="container-narrow pt-[88px] pb-[88px] text-center md:pt-[120px] md:pb-[120px]">
          <span className="text-[12.5px] font-medium tracking-[0.04em] text-[var(--text-muted)] uppercase">
            Your app next?
          </span>
          <h2 className="serif-h2 mx-auto mt-3 max-w-[18ch] text-[var(--text-strong)]">
            Need a Flutter developer who stays after launch?
          </h2>
          <div className="mt-[30px] flex flex-wrap items-center justify-center gap-[10px]">
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-[16px] font-medium whitespace-nowrap text-[var(--on-accent)] no-underline transition-colors duration-150 hover:bg-[var(--accent-button-hover)]"
            >
              Contact me
            </a>
            <Link
              href="/about"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--surface-hover)] px-6 text-[16px] font-medium whitespace-nowrap text-[var(--text-strong)] no-underline transition-opacity duration-150 hover:opacity-90"
            >
              More about me
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
