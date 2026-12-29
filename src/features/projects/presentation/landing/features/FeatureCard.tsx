import Image from 'next/image';

import MacBook from '@/core/presentation/devices/MacBook';
import PhoneMockup from '@/core/presentation/devices/PhoneMockup';
import Wall from '@/core/presentation/devices/Wall';
import type {
  AppLanding,
  LandingFeatureCard,
} from '@/features/projects/domain/landing';
import { InDevelopmentBadge } from '@/features/projects/presentation/landing/InDevelopmentBadge';

/** PRESENTATION — single feature card showing the full uncropped screen inside its wall. */

function FeatureVisual({
  card,
  app,
}: {
  card: LandingFeatureCard;
  app: Pick<AppLanding, 'name' | 'wall' | 'icon' | 'hero' | 'platform'>;
}) {
  const { image } = card;
  const desktopChrome =
    app.hero.desktop ?? (app.platform === 'windows' ? 'windows' : 'mac');

  switch (image.kind) {
    case 'phone':
      return (
        <Wall wall={app.wall} variant="card-phone" className="p-5 sm:p-6">
          <PhoneMockup
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes="(max-width: 639px) 62vw, 280px"
            className="w-[58%] max-w-[240px]"
          />
        </Wall>
      );

    case 'cover':
      return (
        <Wall wall={app.wall} variant="card-cover" className="p-3 sm:p-4">
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes="(max-width: 639px) 92vw, 480px"
            className="block h-full w-full object-contain"
          />
        </Wall>
      );

    case 'desktop':
      return (
        <Wall wall={app.wall} variant="card-desktop" className="p-4 sm:p-6">
          <MacBook
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            desktop={desktopChrome}
            appName={app.name}
            icon={app.icon.svg}
            fullScreen={card.fullScreen}
            sizes="(max-width: 639px) 92vw, 480px"
            className="w-[94%]"
          />
        </Wall>
      );

    case 'panel':
      return (
        <Wall wall={app.wall} variant="card-panel" className="p-5 sm:p-7">
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes="(max-width: 639px) 92vw, 480px"
            className="block h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(20,18,14,0.16)]"
          />
        </Wall>
      );
  }
}

export function FeatureCard({
  card,
  app,
}: {
  card: LandingFeatureCard;
  app: Pick<AppLanding, 'name' | 'wall' | 'icon' | 'hero' | 'platform'>;
}) {
  return (
    <article className="card-lift flex h-full flex-col">
      <FeatureVisual card={card} app={app} />

      <div className="mt-4 sm:mt-5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[1.0625rem] font-semibold tracking-[-0.02em] leading-[1.3] text-[var(--text-strong)]">
            {card.title}
          </h3>
          {card.inDevelopment ? <InDevelopmentBadge /> : null}
        </div>
        <p className="mt-1.5 text-[0.9375rem] leading-[1.58] text-[var(--text-muted)] text-pretty">
          {card.description}
        </p>
      </div>
    </article>
  );
}
