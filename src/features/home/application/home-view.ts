/**
 * APPLICATION — pure view-model builder for Home A.
 * Job: order app landings from homeContent, interpolate release tokens for
 * status pills (e.g. Label Station version from test-builds), pick Focus Flow's
 * lightweight WebP icon, and pair writing cards with blog catalog summaries.
 */

import type { BlogPostSummary } from '@/features/blog/domain/blog';
import type { HomeContent } from '@/features/home/domain/home';
import {
  formatLandingText,
  resolveLandingViewData,
} from '@/features/projects/application/landing/landing-view';
import type {
  AppLanding,
  LandingDesktopChrome,
  LandingHeroBlend,
  LandingImage,
} from '@/features/projects/domain/landing';

export interface HomeAppCardView {
  slug: string;
  name: string;
  line: string;
  statusLabel: string;
  iconSrc: string;
  wall: string;
  desktop?: LandingDesktopChrome;
  blend?: LandingHeroBlend;
  isWide: boolean;
  visual: LandingImage;
}

export interface HomeWritingCardView {
  slug: string;
  topic: string;
  title: string;
  shortLine: string;
  readingTime: number;
}

export interface HomeAViewData {
  heroApp: HomeAppCardView;
  appCards: HomeAppCardView[];
  writingCards: HomeWritingCardView[];
}

/** Use Focus Flow's small WebP icon (its SVG embeds 150 KB of bitmaps); SVG for all others. */
function resolveHomeIconSrc(app: AppLanding): string {
  if (app.slug === 'focus-flow') {
    return app.icon.webpSmall ?? app.icon.webp ?? app.icon.svg;
  }
  return app.icon.svg;
}

function toAppCardView(
  app: AppLanding,
  isWide: boolean,
  visual: LandingImage,
): HomeAppCardView {
  const { tokens } = resolveLandingViewData(app);
  const desktop =
    visual.kind === 'desktop'
      ? (app.hero.desktop ?? (app.platform === 'windows' ? 'windows' : 'mac'))
      : undefined;

  return {
    slug: app.slug,
    name: app.name,
    line: app.line,
    statusLabel: formatLandingText(app.cardStatus, tokens),
    iconSrc: resolveHomeIconSrc(app),
    wall: app.wall,
    desktop,
    blend: app.hero.blend,
    isWide,
    visual,
  };
}

/**
 * Assemble all data needed to render Home A from the home copy catalog,
 * landing catalog, and blog summary catalog. Throws loudly if a referenced
 * hero app or writing slug is missing so broken references fail at build time.
 */
export function buildHomeAViewData(
  content: HomeContent,
  landings: readonly AppLanding[],
  posts: readonly BlogPostSummary[],
): HomeAViewData {
  const landingsBySlug = new Map(landings.map((app) => [app.slug, app]));
  const heroSource = landingsBySlug.get(content.heroApp);
  if (!heroSource) {
    throw new Error(
      `Home hero app "${content.heroApp}" was not found in app landings.`,
    );
  }

  const heroApp = toAppCardView(heroSource, true, heroSource.hero.image);

  const appCards = content.apps.order.map((slug) => {
    const app = landingsBySlug.get(slug);
    if (!app) {
      throw new Error(
        `Home app card "${slug}" was not found in app landings.`,
      );
    }
    const visual = app.homeCardImage ?? app.hero.image;
    return toAppCardView(app, slug === content.apps.wide, visual);
  });

  const postsBySlug = new Map(posts.map((post) => [post.slug, post]));
  const writingCards = content.writing.posts.map((ref) => {
    const post = postsBySlug.get(ref.slug);
    if (!post) {
      throw new Error(
        `Home writing post "${ref.slug}" was not found in the blog catalog.`,
      );
    }
    return {
      slug: post.slug,
      topic: post.topic ?? ref.topic,
      title: post.title,
      shortLine: post.shortLine ?? ref.shortLine,
      readingTime: post.readingTime,
    };
  });

  return { heroApp, appCards, writingCards };
}
