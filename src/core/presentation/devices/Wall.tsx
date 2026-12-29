import type { CSSProperties, ReactNode } from 'react';

import { cn } from '@/core/lib/utils';

/** CORE PRESENTATION — gradient wall container for device heroes, home cards, and feature cards. */

export type WallVariant =
  | 'stage'
  | 'card-phone'
  | 'card-desktop'
  | 'card-panel'
  | 'card-cover';

export interface WallProps {
  /** CSS gradient/color string backing the device frame. */
  wall: string;
  /** Optional CSS aspect-ratio override (e.g. '21/9', '16/10', '4/3'). */
  aspectRatio?: string;
  /** Layout preset matching the approved stage and feature-card walls. */
  variant?: WallVariant;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<WallVariant, string> = {
  stage: 'rounded-[28px] aspect-[16/9]',
  'card-phone': 'flex items-center justify-center rounded-[24px] aspect-[3/4]',
  'card-cover': 'flex items-center justify-center rounded-[24px] aspect-[3/4]',
  'card-desktop': 'flex items-center justify-center rounded-[24px] aspect-[3/2]',
  'card-panel': 'flex items-center justify-center rounded-[24px] aspect-[5/4]',
};

export default function Wall({
  wall,
  aspectRatio,
  variant = 'stage',
  className,
  children,
}: WallProps) {
  const style = {
    '--wall': wall,
    ...(aspectRatio ? { aspectRatio } : {}),
  } as CSSProperties;

  return (
    <div
      className={cn(
        'device-wall relative overflow-hidden',
        VARIANT_CLASSES[variant],
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
