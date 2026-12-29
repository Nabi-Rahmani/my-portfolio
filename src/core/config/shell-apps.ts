import 'server-only';

import type { ShellAppAction, ShellAppItem } from '@/core/config/navigation';
import { resolveWindowsRelease } from '@/features/projects/application/landing-release';
import { getAllAppLandings } from '@/features/projects/data/landing';
import type { LandingAction } from '@/features/projects/domain/landing';

/**
 * CORE CONFIG (server-only composition root) — builds the compact app list
 * consumed by the persistent header so full landing and test-build catalogs
 * never enter the client bundle.
 */

function resolveShellAction(action: LandingAction): ShellAppAction {
  switch (action.kind) {
    case 'play-store':
      return {
        kind: action.kind,
        label: action.label,
        shortLabel: action.shortLabel,
        href: action.href,
        external: true,
      };
    case 'windows-release': {
      const release = resolveWindowsRelease(action.testBuildSlug);
      return {
        kind: action.kind,
        label: action.label,
        shortLabel: action.shortLabel,
        href: release.url,
        external: false,
      };
    }
    case 'email':
      return {
        kind: action.kind,
        label: action.label,
        shortLabel: action.shortLabel,
        href: action.href,
        external: false,
      };
  }
}

/** Compact metadata for all landing-catalog apps in canonical order. */
export function getShellApps(): ShellAppItem[] {
  return getAllAppLandings().map((app) => ({
    slug: app.slug,
    name: app.name,
    icon: app.icon.svg,
    action: resolveShellAction(app.action),
  }));
}
