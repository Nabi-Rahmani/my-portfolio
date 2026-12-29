import { absoluteUrl } from '@/core/config/site';
import { serializeJsonLd } from '@/core/lib/jsonLd';
import {
  getLandingCoverImage,
  resolveLandingViewData,
} from '@/features/projects/application/landing/landing-view';
import type { AppLanding } from '@/features/projects/domain/landing';

/**
 * PRESENTATION (SEO) — Schema.org SoftwareApplication JSON-LD for app landings.
 * Offers apply only to free Play Store apps; Cascade emits no downloadUrl.
 */

const platformToOS: Record<AppLanding['platform'], string> = {
  android: 'Android',
  windows: 'Windows',
  desktop: 'macOS, Windows',
};

export default function ProjectStructuredData({ app }: { app: AppLanding }) {
  const { action, release } = resolveLandingViewData(app);
  const coverImage = getLandingCoverImage(app);

  const isPlayStore = app.action.kind === 'play-store';
  const downloadUrl =
    app.action.kind === 'play-store' && action
      ? action.href
      : app.action.kind === 'windows-release' && release && action
        ? absoluteUrl(release.url)
        : undefined;

  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: app.hero.lead,
    operatingSystem: platformToOS[app.platform],
    applicationCategory: 'ProductivityApplication',
    url: absoluteUrl(`/projects/${app.slug}`),
    image: absoluteUrl(coverImage),
    ...(release ? { softwareVersion: release.version } : {}),
    ...(isPlayStore
      ? {
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        }
      : {}),
    ...(downloadUrl ? { downloadUrl } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data, 2) }}
    />
  );
}
