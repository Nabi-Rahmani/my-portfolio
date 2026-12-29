import { contactMailto } from '@/core/config/site';
import Footer from '@/core/presentation/layout/Footer';
import type { BlogPostSummary } from '@/features/blog/domain/blog';
import { buildHomeAViewData } from '@/features/home/application/home-view';
import type { HomeContent } from '@/features/home/domain/home';
import { HomeAppsSection } from '@/features/home/presentation/home-a/HomeAppsSection';
import { HomeClosingSection } from '@/features/home/presentation/home-a/HomeClosingSection';
import { HomeHero } from '@/features/home/presentation/home-a/HomeHero';
import { HomeWritingSection } from '@/features/home/presentation/home-a/HomeWritingSection';
import type { AppLanding } from '@/features/projects/domain/landing';

/**
 * PRESENTATION — server orchestrator for Home A (`/`).
 * Order: hero, apps, writing, closing call to action, footer.
 */
export default function HomeAPage({
  content,
  landings,
  posts,
}: {
  content: HomeContent;
  landings: readonly AppLanding[];
  posts: readonly BlogPostSummary[];
}) {
  const { heroApp, appCards, writingCards } = buildHomeAViewData(
    content,
    landings,
    posts,
  );
  const mailHref = contactMailto({ subject: content.mailSubject });

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] pt-16 text-[var(--text-strong)]">
      <main>
        <HomeHero content={content} heroApp={heroApp} mailHref={mailHref} />
        <HomeAppsSection content={content.apps} cards={appCards} />
        <HomeWritingSection content={content.writing} posts={writingCards} />
        <HomeClosingSection content={content.closing} mailHref={mailHref} />
      </main>

      <Footer />
    </div>
  );
}
