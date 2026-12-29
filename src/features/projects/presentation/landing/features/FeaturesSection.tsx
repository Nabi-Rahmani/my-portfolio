import type { AppLanding } from '@/features/projects/domain/landing';
import { FeatureGroups } from '@/features/projects/presentation/landing/features/FeatureGroups';

/** PRESENTATION — primary `#features` section on app landing pages. */

export function FeaturesSection({ app }: { app: AppLanding }) {
  return (
    <section
      id="features"
      className="container-wide scroll-mt-24 pt-20 sm:pt-28"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-[42rem] text-center">
        <h2
          id="features-heading"
          className="serif-h2 text-[var(--text-strong)]"
        >
          {app.features.heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-[1.0625rem] leading-[1.6] text-[var(--text-muted)] text-pretty">
          {app.features.intro}
        </p>
      </div>

      <FeatureGroups cards={app.features.cards} app={app} />
    </section>
  );
}
