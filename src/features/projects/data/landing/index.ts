/** DATA — ordered app landing catalog and lookup helpers. */

import type { AppLanding } from '@/features/projects/domain/landing';

import { cascadeLanding } from '@/features/projects/data/landing/cascade';
import { devDisciplineLanding } from '@/features/projects/data/landing/dev-discipline';
import { focusFlowLanding } from '@/features/projects/data/landing/focus-flow';
import { labelStationLanding } from '@/features/projects/data/landing/label-station';
import { mihrabByRahaLanding } from '@/features/projects/data/landing/mihrab-by-raha';

export const appLandings: readonly AppLanding[] = [
  mihrabByRahaLanding,
  focusFlowLanding,
  devDisciplineLanding,
  labelStationLanding,
  cascadeLanding,
];

/** All five app landings in the canonical order from content.json. */
export function getAllAppLandings(): readonly AppLanding[] {
  return appLandings;
}

/** Look up one app landing by slug, or undefined when unknown. */
export function getAppLandingBySlug(slug: string): AppLanding | undefined {
  return appLandings.find((app) => app.slug === slug);
}
