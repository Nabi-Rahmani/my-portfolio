import Image from 'next/image';

import MacBook from '@/core/presentation/devices/MacBook';
import Wall from '@/core/presentation/devices/Wall';
import { cn } from '@/core/lib/utils';
import type { AppLanding } from '@/features/projects/domain/landing';

/**
 * PRESENTATION — framed hero visual stage (sole prioritized image on the landing page).
 * Job: render either a full-stage photo (with optional multiply blend) or a MacBook frame.
 */
export function LandingDeviceHero({ app }: { app: AppLanding }) {
  const { hero } = app;
  const isDesktop = hero.image.kind === 'desktop';
  const desktopChrome =
    hero.desktop ?? (app.platform === 'windows' ? 'windows' : 'mac');

  return (
    <section className="container-wide" aria-label={`${app.name} preview`}>
      <Wall
        wall={app.wall}
        variant="stage"
        className={cn(
          isDesktop && 'flex items-center justify-center px-[5%] py-[5%]',
        )}
      >
        {isDesktop ? (
          <MacBook
            src={hero.image.src}
            width={hero.image.width}
            height={hero.image.height}
            alt={hero.image.alt}
            desktop={desktopChrome}
            appName={app.name}
            icon={app.icon.svg}
            sizes="(max-width: 767px) 92vw, 900px"
            priority
            className="w-[90%] max-w-[820px]"
          />
        ) : (
          <Image
            src={hero.image.src}
            width={hero.image.width}
            height={hero.image.height}
            alt={hero.image.alt}
            sizes="(max-width: 767px) 92vw, 992px"
            priority
            className={cn(
              'block h-full w-full object-contain',
              hero.blend === 'multiply' && 'mix-blend-multiply',
            )}
          />
        )}
      </Wall>
    </section>
  );
}
