import { getTestBuildSectionApps } from '@/features/test-builds/data/test-builds';

import { TestBuildAppCard } from './TestBuildAppCard';
import { IosNotice, TestBuildDeviceProvider } from './TestBuildDevice';

/**
 * Public, server-rendered Client test builds section for `/about`.
 * Absent (renders null) when no visible app has a release, leaving About
 * otherwise unchanged.
 */
export function TestBuildsSection() {
  const apps = getTestBuildSectionApps();
  if (apps.length === 0) return null;

  return (
    <section
      id="test-builds"
      aria-labelledby="test-builds-heading"
      className="container-wide scroll-mt-24 pt-[88px] md:pt-[112px]"
    >
      <TestBuildDeviceProvider>
        <div className="mb-12 text-center">
          <span className="text-[12.5px] font-medium tracking-[0.04em] text-[var(--text-muted)] uppercase">
            Client test builds
          </span>
          <h2
            id="test-builds-heading"
            className="serif-h2 mt-2.5 scroll-mt-24 text-[var(--text-strong)]"
          >
            Test builds for app owners.
          </h2>
          <p className="mx-auto mt-4 max-w-[40em] text-[16.5px] leading-[1.6] text-[var(--text-muted)] text-pretty">
            If Nabi is building an app for you, you&apos;ll find its latest test
            build here for Android, Windows, macOS, and Linux — with install
            steps for each file type. iOS builds aren&apos;t distributed here.
          </p>
          <div className="mx-auto max-w-[36rem] text-left">
            <IosNotice />
          </div>
        </div>

        <div className="min-w-0">
          {apps.length > 1 ? (
            <nav aria-label="Client test builds" className="mb-6">
              <ul className="flex flex-wrap justify-center gap-2">
                {apps.map((app) => (
                  <li key={app.slug}>
                    <a
                      href={`#build-${app.slug}`}
                      className="inline-flex min-h-11 items-center rounded-full bg-[var(--surface-bg)] px-4 py-2 text-sm font-medium text-[var(--text-strong)] no-underline transition-colors hover:bg-[var(--surface-hover)] motion-reduce:transition-none"
                    >
                      {app.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          <div className="grid gap-6">
            {apps.map((app) => (
              <TestBuildAppCard key={app.slug} app={app} />
            ))}
          </div>
        </div>
      </TestBuildDeviceProvider>
    </section>
  );
}
