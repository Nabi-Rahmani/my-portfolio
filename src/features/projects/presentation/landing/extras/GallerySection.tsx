import PhoneMockup from '@/core/presentation/devices/PhoneMockup';
import Wall from '@/core/presentation/devices/Wall';
import { cn } from '@/core/lib/utils';
import type { LandingGallerySection } from '@/features/projects/domain/landing';
import { InDevelopmentBadge } from '@/features/projects/presentation/landing/InDevelopmentBadge';

/**
 * PRESENTATION — phone gallery section.
 * Grid: 3 columns (6 when `small`), and 2 columns (3 when `small`) on phones.
 */
export function GallerySection({
  section,
  wall,
}: {
  section: LandingGallerySection;
  wall: string;
}) {
  const isSmall = section.size === 'small';

  return (
    <section className="container-wide pt-20 sm:pt-28">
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

      <div
        data-gallery-size={isSmall ? 'small' : 'default'}
        className={cn(
          'mt-12 grid sm:mt-14',
          isSmall
            ? 'grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-8 md:grid-cols-6'
            : 'grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3',
        )}
      >
        {section.items.map((item) => (
          <article key={item.title} className="card-lift flex h-full flex-col">
            <Wall
              wall={wall}
              variant="card-phone"
              className={cn(
                isSmall ? 'rounded-[18px] p-2.5 sm:p-3' : 'p-4 sm:p-6',
              )}
            >
              <PhoneMockup
                src={item.image.src}
                width={item.image.width}
                height={item.image.height}
                alt={item.image.alt}
                sizes={
                  isSmall
                    ? '(max-width: 767px) 28vw, 140px'
                    : '(max-width: 767px) 40vw, 220px'
                }
                className={isSmall ? 'w-[72%]' : 'w-[62%] max-w-[200px]'}
              />
            </Wall>

            <div className={cn(isSmall ? 'mt-2.5 text-center' : 'mt-3.5')}>
              <div
                className={cn(
                  'flex flex-wrap items-center gap-1.5',
                  isSmall && 'justify-center',
                )}
              >
                <h3
                  className={cn(
                    'font-semibold tracking-[-0.015em] text-[var(--text-strong)]',
                    isSmall ? 'text-[0.8125rem] leading-[1.3]' : 'text-[0.9375rem] leading-[1.3]',
                  )}
                >
                  {item.title}
                </h3>
                {item.inDevelopment ? <InDevelopmentBadge /> : null}
              </div>
              {item.description ? (
                <p className="mt-1 text-[0.875rem] leading-[1.5] text-[var(--text-muted)] text-pretty">
                  {item.description}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
