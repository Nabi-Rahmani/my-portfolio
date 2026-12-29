import type { ReactNode } from 'react';

import { socialLinks } from '@/core/config/navigation';
import { contactMailto } from '@/core/config/site';
import Footer from '@/core/presentation/layout/Footer';
import type { AboutContent } from '@/features/about/domain/about';
import { AboutCapabilitiesSection } from '@/features/about/presentation/AboutCapabilitiesSection';
import { AboutClosingSection } from '@/features/about/presentation/AboutClosingSection';
import { AboutHero } from '@/features/about/presentation/AboutHero';
import { AboutPrinciplesSection } from '@/features/about/presentation/AboutPrinciplesSection';
import { AboutStoryCard } from '@/features/about/presentation/AboutStoryCard';

/**
 * PRESENTATION — server orchestrator for `/about`.
 * Order: hero, portrait & story card, principles, capabilities, optional test builds, closing, footer.
 */
export default function AboutPage({
  content,
  testBuildsSlot,
}: {
  content: AboutContent;
  testBuildsSlot?: ReactNode;
}) {
  const mailHref = contactMailto({ subject: content.mailSubject });
  const githubUrl =
    socialLinks.find((link) => link.label === 'GitHub')?.href ??
    'https://github.com/Nabi-Rahmani';
  const linkedInUrl =
    socialLinks.find((link) => link.label === 'LinkedIn')?.href ?? '#';

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] pt-16 text-[var(--text-strong)]">
      <main>
        <AboutHero content={content} mailHref={mailHref} />
        <AboutStoryCard content={content} />
        <AboutPrinciplesSection content={content.principles} />
        <AboutCapabilitiesSection content={content.capabilities} />
        {testBuildsSlot}
        <AboutClosingSection
          content={content.closing}
          mailHref={mailHref}
          githubUrl={githubUrl}
          linkedInUrl={linkedInUrl}
        />
      </main>

      <Footer />
    </div>
  );
}
