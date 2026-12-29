import Image from 'next/image';

import { cn } from '@/core/lib/utils';
import MacBook from '@/core/presentation/devices/MacBook';
import Wall from '@/core/presentation/devices/Wall';
import type { HomeAppCardView } from '@/features/home/application/home-view';

/**
 * PRESENTATION — framed device/photo stage shared by the Home A hero and app cards.
 * Job: mirror the approved reference crops (21:9 MacBook inset for hero and Cascade,
 * 16:10 MacBook or full-bleed photo with optional multiply blend for standard cards).
 */
export function AppVisual({
  app,
  aspectRatio,
  roundedClass = 'rounded-[14px]',
  sizes,
  priority = false,
}: {
  app: HomeAppCardView;
  aspectRatio: '21/9' | '16/10';
  roundedClass?: string;
  sizes: string;
  priority?: boolean;
}) {
  const isWide = aspectRatio === '21/9';
  const isDesktop = app.visual.kind === 'desktop';

  return (
    <Wall wall={app.wall} aspectRatio={aspectRatio} className={cn('w-full', roundedClass)}>
      {isDesktop ? (
        <div
          className={cn(
            'absolute left-1/2 -translate-x-1/2',
            isWide ? 'bottom-[-14%] w-[62%]' : 'bottom-[-10%] w-[104%]',
          )}
        >
          <MacBook
            src={app.visual.src}
            width={app.visual.width}
            height={app.visual.height}
            alt={app.visual.alt}
            desktop={app.desktop ?? 'mac'}
            appName={app.name}
            icon={app.iconSrc}
            sizes={sizes}
            priority={priority}
          />
        </div>
      ) : (
        <Image
          src={app.visual.src}
          width={app.visual.width}
          height={app.visual.height}
          alt={app.visual.alt}
          sizes={sizes}
          priority={priority}
          className={cn(
            'absolute inset-0 block h-full w-full object-cover',
            app.blend === 'multiply' && 'mix-blend-multiply',
          )}
        />
      )}
    </Wall>
  );
}
