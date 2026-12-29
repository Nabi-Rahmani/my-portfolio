import type { AppLanding } from '@/features/projects/domain/landing';
import { GallerySection } from '@/features/projects/presentation/landing/extras/GallerySection';
import { ListSection } from '@/features/projects/presentation/landing/extras/ListSection';
import { FeatureGroups } from '@/features/projects/presentation/landing/features/FeatureGroups';

/** PRESENTATION — renders discriminated `app.extra` sections in catalog order. */

export function ExtraSections({ app }: { app: AppLanding }) {
  return (
    <>
      {app.extra.map((section, index) => {
        const key = `${section.type}-${section.heading.join(' ')}-${index}`;

        switch (section.type) {
          case 'features':
            return (
              <section key={key} className="container-wide pt-20 sm:pt-28">
                <div className="mx-auto max-w-[42rem] text-center">
                  <h2 className="serif-h2 text-[var(--text-strong)]">
                    {section.heading.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h2>
                  {section.intro ? (
                    <p className="mt-4 text-[1.0625rem] leading-[1.6] text-[var(--text-muted)] text-pretty">
                      {section.intro}
                    </p>
                  ) : null}
                </div>

                <FeatureGroups cards={section.items} app={app} />
              </section>
            );

          case 'gallery':
            return (
              <GallerySection key={key} section={section} wall={app.wall} />
            );

          case 'list':
            return <ListSection key={key} section={section} />;
        }
      })}
    </>
  );
}
