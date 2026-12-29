import { getHomeWritingPostSummaries } from '@/features/blog/data/blog';
import { homeContent } from '@/features/home/data/home';
import HomeAPage from '@/features/home/presentation/home-a/HomeAPage';
import { getAllAppLandings } from '@/features/projects/data/landing';

/**
 * ROUTE — home.
 * Job: load app landings, home writing summaries, and copy via helpers and pass them to Home A.
 */
export default function Home() {
  return (
    <HomeAPage
      content={homeContent}
      landings={getAllAppLandings()}
      posts={getHomeWritingPostSummaries()}
    />
  );
}
