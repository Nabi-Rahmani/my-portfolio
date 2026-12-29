import { aboutContent } from '@/features/about/data/about';
import AboutPage from '@/features/about/presentation/AboutPage';
import { assertValidTestBuilds } from '@/features/test-builds/application/validate-test-builds';
import { testBuildApps } from '@/features/test-builds/data/test-builds';
import TestBuildsSection from '@/features/test-builds/presentation';

/**
 * ROUTE — `/about`.
 * Job: validate test builds on the server and pass copy plus the optional test-builds slot to AboutPage.
 */
export default function About() {
  // Fails `npm run build` and the dev render when an entry is invalid or
  // still points at a local-only file (server-only validator, never ships
  // to the client bundle).
  assertValidTestBuilds(testBuildApps);

  return (
    <AboutPage
      content={aboutContent}
      testBuildsSlot={<TestBuildsSection />}
    />
  );
}
