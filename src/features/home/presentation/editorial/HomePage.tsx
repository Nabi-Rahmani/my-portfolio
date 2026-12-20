import Image from 'next/image';
import Link from 'next/link';

import Footer from '@/core/presentation/layout/Footer';
import CardCarousel, {
  type ShowcaseCardItem,
} from '@/features/home/presentation/editorial/CardCarousel';
import CopyEmail from '@/features/home/presentation/editorial/CopyEmail';
import SpotlightCard from '@/features/home/presentation/editorial/SpotlightCard';
import { socialLinks } from '@/core/config/navigation';
import { contactMailto, siteConfig } from '@/core/config/site';
import type { BlogPostSummary } from '@/features/blog/domain/blog';
import type { Project } from '@/features/projects/domain/project';

interface HomePageProps {
  projects: Project[];
  notes: BlogPostSummary[];
  articleCount: number;
}

const MAIL_ICON =
  'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z';
const RSS_ICON =
  'M5 3a1 1 0 0 0 0 2c7.18 0 13 5.82 13 13a1 1 0 1 0 2 0C20 9.716 13.284 3 5 3ZM5 8a1 1 0 0 0 0 2 8 8 0 0 1 8 8 1 1 0 1 0 2 0A10 10 0 0 0 5 8Zm1 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z';

const spotlightTitles: Record<string, string> = {
  'mihrab-by-raha': 'Your daily worship companion',
  'focus-flow': 'Built for deep work',
  'dev-discipline': 'Your 60-day execution system',
};

const quickPages = [
  {
    title: 'About',
    description: 'How I design, architect, ship, and maintain Flutter products.',
    href: '/about',
    label: 'Story & stack',
  },
  {
    title: 'Now',
    description: 'What I am currently building, learning, and prioritizing.',
    href: '/now',
    label: 'Current focus',
  },
  {
    title: 'Uses',
    description: 'Hardware, editors, packages, and services I keep open every day.',
    href: '/uses',
    label: 'Setup & tools',
  },
] as const;

function HeroIconCircle({
  href,
  label,
  path,
  internal = false,
}: {
  href: string;
  label: string;
  path: string;
  internal?: boolean;
}) {
  const className =
    'inline-flex size-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] transition-transform duration-150 hover:scale-105 active:scale-95 sm:size-12';

  const svg = (
    <svg viewBox="0 0 24 24" className="size-[19px] sm:size-5" fill="currentColor" aria-hidden>
      <path d={path} />
    </svg>
  );

  if (internal) {
    return (
      <Link href={href} aria-label={label} title={label} className={className}>
        {svg}
      </Link>
    );
  }

  const isMailto = href.startsWith('mailto:');
  return (
    <a
      href={href}
      {...(!isMailto ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={label}
      title={label}
      className={className}
    >
      {svg}
    </a>
  );
}

/**
 * PRESENTATION — home creator showcase page.
 * Job: clean hero band, horizontal snap carousels, featured product spotlights,
 * quick links, and contact card in a calm rounded aesthetic.
 */
export default function HomePage({ projects, notes, articleCount }: HomePageProps) {
  const builtItems: ShowcaseCardItem[] = [
    ...projects.map((project) => ({
      id: project.slug,
      href: `/projects/${project.slug}`,
      image: project.coverImage,
      imageAlt: `${project.title} — ${project.subtitle}`,
      icon: project.iconLight,
      meta: project.links.playStore ? 'play.google.com' : 'codewithnabi.dev',
      title: `${project.title} — ${project.subtitle}`,
      description: project.description,
    })),
    {
      id: 'blog-guides',
      href: '/blog',
      image: notes[0]?.coverImage ?? '/assets/blog/cover-images/tutorial_01.png',
      imageAlt: 'Flutter engineering guides and tutorials',
      iconLabel: 'BG',
      meta: `${articleCount} articles`,
      title: 'Flutter Guides — Notes from shipping real apps',
      description:
        'Practical deep dives on Riverpod, Drift, offline-first architecture, RevenueCat, CI/CD, and store releases.',
    },
    {
      id: 'about-page',
      href: '/about',
      image: siteConfig.portraitPath,
      imageAlt: 'Nabi Rahmani portrait',
      icon: siteConfig.avatarPath,
      meta: siteConfig.location,
      title: 'About Nabi — Product engineer & solo maker',
      description:
        '3+ years shipping dependable, offline-first Flutter products end to end from architecture to Play Store updates.',
    },
  ];

  const noteItems: ShowcaseCardItem[] = notes.map((note) => ({
    id: note.slug,
    href: `/blog/${note.slug}`,
    image: note.coverImage,
    imageAlt: note.title,
    iconLabel: `${note.readingTime}m`,
    meta: note.category,
    title: note.title,
    description: note.excerpt,
  }));

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] text-[var(--text-strong)]">
      <main>
        {/* Full-bleed soft surface hero band */}
        <section className="w-full bg-[var(--surface-bg)] pt-16 pb-16 sm:pt-24 sm:pb-24">
          <div className="site-container flex flex-col items-start">
            <Image
              src={siteConfig.avatarPath}
              alt={siteConfig.name}
              width={176}
              height={176}
              priority
              className="size-28 rounded-full object-cover object-top shadow-[0_2px_12px_rgba(0,0,0,0.08)] sm:size-40"
            />

            <h1 className="display-hero mt-6 text-[var(--text-strong)] sm:mt-8">
              {siteConfig.shortName}
            </h1>

            <p className="mt-4 max-w-2xl text-xl font-normal leading-snug text-[var(--text-muted)] sm:mt-5 sm:text-2xl">
              Flutter product engineer, building calm offline-first apps
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 sm:mt-8 sm:gap-2.5">
              {socialLinks.map((link) => (
                <HeroIconCircle
                  key={link.label}
                  href={link.href}
                  label={link.label}
                  path={link.icon}
                />
              ))}
              <HeroIconCircle
                href={contactMailto({ subject: 'Flutter role inquiry' })}
                label={`Email ${siteConfig.shortName}`}
                path={MAIL_ICON}
              />
              <HeroIconCircle
                href="/feed.xml"
                label="RSS feed"
                path={RSS_ICON}
                internal
              />
              <Link
                href="/projects"
                className="ml-1 inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--page-bg)] px-5 text-sm font-semibold text-[var(--text-strong)] no-underline shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[var(--surface-hover)] sm:h-12"
              >
                Explore work
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Horizontal snap showcase carousel */}
        <CardCarousel
          id="things-built"
          title="Things I’ve built"
          items={builtItems}
          ctaLabel="All projects"
          ctaHref="/projects"
        />

        {/* Full-width featured product spotlights */}
        {projects.map((project) => (
          <SpotlightCard
            key={project.slug}
            heading={spotlightTitles[project.slug] ?? project.title}
            project={project}
          />
        ))}

        {/* Horizontal snap writing carousel */}
        <CardCarousel
          id="notes"
          title="Notes & guides"
          items={noteItems}
          ctaLabel={`All ${articleCount} articles`}
          ctaHref="/blog"
        />

        {/* Explore more */}
        <section className="site-container mt-16 sm:mt-28" aria-labelledby="explore-more">
          <h2 id="explore-more" className="display-section text-[var(--text-strong)]">
            More about me
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-9 sm:grid-cols-3 sm:gap-4">
            {quickPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="link-card group flex flex-col justify-between p-5 no-underline sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[var(--text-muted)]">
                      {page.label}
                    </span>
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--page-bg)] text-[var(--text-strong)]">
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
                  <h3 className="mt-5 text-xl font-bold tracking-[-0.025em] text-[var(--text-strong)]">
                    {page.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {page.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact card */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="site-container mt-16 scroll-mt-28 sm:mt-28"
        >
          <div className="rounded-3xl bg-[var(--surface-bg)] p-7 sm:p-12">
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--page-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-strong)]">
              <span className="size-2 rounded-full bg-[var(--status-ok)]" aria-hidden />
              {siteConfig.availability}
            </p>
            <h2
              id="contact-heading"
              className="mt-5 max-w-xl text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--text-strong)]"
            >
              Let&apos;s build something dependable together.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
              Open to remote Flutter roles and product contracts. I reply to serious email
              within one working day. Based in {siteConfig.location}.
            </p>
            <CopyEmail email={siteConfig.contactEmail} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
