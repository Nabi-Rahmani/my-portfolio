/** APPLICATION — resolve live Windows release details from test builds. */

import type { ResolvedWindowsRelease } from '@/features/projects/domain/landing';
import {
  getLatestRelease,
  getTestBuildAppBySlug,
} from '@/features/test-builds/data/test-builds';
import type {
  TestBuildApp,
  WindowsArtifact,
} from '@/features/test-builds/domain/test-build';

const DECIMAL_MEGABYTE = 1_000_000;
const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isUsableArtifactUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed.startsWith('#')) return false;
  if (trimmed.startsWith('/test-builds/') && trimmed.length > '/test-builds/'.length) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/** Format byte count in decimal megabytes with one decimal place (e.g. "19.5 MB"). */
export function formatReleaseSizeMb(sizeBytes: number): string {
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0) {
    throw new Error(
      `Invalid Windows artifact sizeBytes (${String(sizeBytes)}): expected a positive byte count.`,
    );
  }
  return `${(sizeBytes / DECIMAL_MEGABYTE).toFixed(1)} MB`;
}

/**
 * Format an ISO release date in fixed `en-US` UTC (e.g. "Dec 20, 2026") so
 * server output never shifts across timezones or locales.
 */
export function formatReleaseDateUtc(isoDate: string): string {
  const normalized = DATE_ONLY_PATTERN.test(isoDate)
    ? `${isoDate}T00:00:00Z`
    : isoDate;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(
      `Invalid releasedAt date "${isoDate}" for Windows release.`,
    );
  }
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Resolve URL, version, decimal MB size, and UTC en-US date from the latest
 * release's Windows artifact in the test-builds catalog. Throws with a clear
 * message when no usable Windows artifact exists so the build fails loudly.
 */
export function resolveWindowsRelease(
  testBuildSlug: string,
  apps?: TestBuildApp[],
): ResolvedWindowsRelease {
  const app = getTestBuildAppBySlug(testBuildSlug, apps);
  if (!app) {
    throw new Error(
      `Cannot resolve Windows release: test-build app "${testBuildSlug}" was not found.`,
    );
  }

  const latest = getLatestRelease(app);
  if (!latest) {
    throw new Error(
      `Cannot resolve Windows release: test-build app "${testBuildSlug}" has no releases.`,
    );
  }

  const windowsArtifact = latest.artifacts.find(
    (artifact): artifact is WindowsArtifact => artifact.platform === 'windows',
  );
  if (!windowsArtifact) {
    throw new Error(
      `Cannot resolve Windows release: "${testBuildSlug}" version "${latest.version}" has no Windows artifact.`,
    );
  }

  if (typeof windowsArtifact.url !== 'string' || !isUsableArtifactUrl(windowsArtifact.url)) {
    throw new Error(
      `Cannot resolve Windows release: "${testBuildSlug}" version "${latest.version}" has an unusable Windows artifact URL ("${String(windowsArtifact.url)}").`,
    );
  }

  if (
    typeof windowsArtifact.sizeBytes !== 'number' ||
    !Number.isFinite(windowsArtifact.sizeBytes) ||
    windowsArtifact.sizeBytes <= 0
  ) {
    throw new Error(
      `Cannot resolve Windows release: "${testBuildSlug}" version "${latest.version}" is missing a valid positive sizeBytes value.`,
    );
  }

  return {
    url: windowsArtifact.url.trim(),
    version: latest.version,
    size: formatReleaseSizeMb(windowsArtifact.sizeBytes),
    date: formatReleaseDateUtc(latest.releasedAt),
  };
}
