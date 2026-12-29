/**
 * APPLICATION — pure view-model helpers for app landing pages.
 * Job: group consecutive feature cards, interpolate release tokens,
 * validate CTA links through the existing link policy, and resolve cover URLs.
 */

import { absoluteUrl } from '@/core/config/site';
import { resolveWindowsRelease } from '@/features/projects/application/landing-release';
import { getValidStoreUrl } from '@/features/projects/application/links';
import type {
  AppLanding,
  LandingAction,
  LandingFeatureCard,
  ResolvedWindowsRelease,
} from '@/features/projects/domain/landing';

export type LandingCardGroupKind = 'phone' | 'desktop' | 'panel';

export interface LandingCardGroup {
  kind: LandingCardGroupKind;
  cards: LandingFeatureCard[];
}

export interface LandingTokens {
  version: string;
  size: string;
  date: string;
}

export interface ResolvedLandingAction {
  kind: LandingAction['kind'];
  label: string;
  shortLabel: string;
  href: string;
  external: boolean;
  download: boolean;
}

export interface LandingViewData {
  release?: ResolvedWindowsRelease;
  tokens?: LandingTokens;
  action: ResolvedLandingAction | null;
}

/** Normalize a feature card's image kind for grid grouping (`cover` counts as `phone`). */
export function normalizeFeatureCardKind(
  card: LandingFeatureCard,
): LandingCardGroupKind {
  return card.image.kind === 'cover' ? 'phone' : card.image.kind;
}

/**
 * Group consecutive feature cards that share the same normalized kind.
 * `cover` counts as `phone`. Does not mutate the input array.
 */
export function groupFeatureCards(
  cards: readonly LandingFeatureCard[],
): LandingCardGroup[] {
  const groups: LandingCardGroup[] = [];

  for (const card of cards) {
    const kind = normalizeFeatureCardKind(card);
    const current = groups[groups.length - 1];
    if (current && current.kind === kind) {
      current.cards.push(card);
    } else {
      groups.push({ kind, cards: [card] });
    }
  }

  return groups;
}

/** Replace `{version}`, `{size}`, and `{date}` tokens when release tokens exist. */
export function formatLandingText(
  template: string,
  tokens?: LandingTokens,
): string {
  if (!tokens) return template;
  return template
    .replaceAll('{version}', tokens.version)
    .replaceAll('{size}', tokens.size)
    .replaceAll('{date}', tokens.date);
}

/** Canonical 1200×630 social cover image path for an app landing. */
export function getLandingCoverImage(app: Pick<AppLanding, 'slug'>): string {
  return `/assets/projects/${app.slug}/cover.webp`;
}

function isValidMailtoHref(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed.toLowerCase().startsWith('mailto:')) return false;
  const address = trimmed.slice('mailto:'.length).split('?', 1)[0];
  return address.includes('@') && address.length > 3;
}

/**
 * Resolve release tokens and validate the primary action URL using
 * `application/links.ts`. Returns `action: null` if a store or download URL
 * fails validation so dead targets never render.
 */
export function resolveLandingViewData(app: AppLanding): LandingViewData {
  switch (app.action.kind) {
    case 'play-store': {
      const validUrl = getValidStoreUrl(app.action.href);
      return {
        action: validUrl
          ? {
              kind: 'play-store',
              label: app.action.label,
              shortLabel: app.action.shortLabel,
              href: validUrl,
              external: true,
              download: false,
            }
          : null,
      };
    }

    case 'windows-release': {
      const release = resolveWindowsRelease(app.action.testBuildSlug);
      const validAbsolute = getValidStoreUrl(absoluteUrl(release.url));
      return {
        release,
        tokens: {
          version: release.version,
          size: release.size,
          date: release.date,
        },
        action: validAbsolute
          ? {
              kind: 'windows-release',
              label: app.action.label,
              shortLabel: app.action.shortLabel,
              href: release.url,
              external: false,
              download: true,
            }
          : null,
      };
    }

    case 'email': {
      const trimmed = app.action.href.trim();
      return {
        action: isValidMailtoHref(trimmed)
          ? {
              kind: 'email',
              label: app.action.label,
              shortLabel: app.action.shortLabel,
              href: trimmed,
              external: false,
              download: false,
            }
          : null,
      };
    }
  }
}
