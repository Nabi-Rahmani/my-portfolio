import type { CSSProperties } from 'react';

import type { LandingTourSection } from '@/features/projects/domain/landing';
import { ScreenTour } from '@/features/projects/presentation/landing/tour/ScreenTour';

/**
 * PRESENTATION — server wrapper for the "A quick tour of the app." section.
 * Sets `--wall` via CSS custom property so the client `ScreenTour` receives
 * only `tabs` and `headingId`.
 */
export function TourSection({
  tour,
  wall,
}: {
  tour: LandingTourSection;
  wall: string;
}) {
  if (tour.tabs.length === 0) return null;

  return (
    <section
      id="tour"
      style={{ '--wall': wall } as CSSProperties}
      aria-labelledby="tour-heading"
      className="container-wide scroll-mt-24 pt-20 sm:pt-28"
    >
      <div className="mx-auto max-w-[42rem] text-center">
        <h2
          id="tour-heading"
          className="serif-h2 text-[var(--text-strong)]"
        >
          {tour.heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-[1.0625rem] leading-[1.6] text-[var(--text-muted)] text-pretty">
          {tour.intro}
        </p>
      </div>

      <ScreenTour tabs={tour.tabs} headingId="tour-heading" />
    </section>
  );
}
