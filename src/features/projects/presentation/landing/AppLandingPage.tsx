import Footer from '@/core/presentation/layout/Footer';
import { resolveLandingViewData } from '@/features/projects/application/landing/landing-view';
import type { AppLanding } from '@/features/projects/domain/landing';
import { ExtraSections } from '@/features/projects/presentation/landing/extras/ExtraSections';
import { FeaturesSection } from '@/features/projects/presentation/landing/features/FeaturesSection';
import { LandingDeviceHero } from '@/features/projects/presentation/landing/hero/LandingDeviceHero';
import { LandingHero } from '@/features/projects/presentation/landing/hero/LandingHero';
import { ClosingSection } from '@/features/projects/presentation/landing/sections/ClosingSection';
import { StepsSection } from '@/features/projects/presentation/landing/sections/StepsSection';
import { TrustSection } from '@/features/projects/presentation/landing/sections/TrustSection';
import { TourSection } from '@/features/projects/presentation/landing/tour/TourSection';

/**
 * PRESENTATION — server orchestrator for `/projects/[slug]` app landing pages.
 * Order: hero, device hero, features, extra sections, steps, tour, trust, closing.
 */
export default function AppLandingPage({ app }: { app: AppLanding }) {
  const { tokens, action } = resolveLandingViewData(app);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] pt-16 text-[var(--text-strong)]">
      <main>
        <LandingHero app={app} tokens={tokens} action={action} />
        <LandingDeviceHero app={app} />
        <FeaturesSection app={app} />
        <ExtraSections app={app} />
        {app.steps ? <StepsSection steps={app.steps} /> : null}
        <TourSection tour={app.tour} wall={app.wall} />
        <TrustSection trust={app.trust} />
        <ClosingSection app={app} tokens={tokens} action={action} />
      </main>

      <Footer
        appName={app.name}
        legal={app.legal}
        excludeAppSlug={app.slug}
      />
    </div>
  );
}
