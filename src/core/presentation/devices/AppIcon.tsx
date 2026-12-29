import Image from 'next/image';

import { cn } from '@/core/lib/utils';

/** CORE PRESENTATION — 23% squircle app icon with soft shadow and subtle rim sheen. */

export interface AppIconProps {
  src: string;
  /** Rendered square dimension in CSS pixels. Defaults to 34. */
  size?: number;
  /** Larger shadow treatment for oversized showcase icons (e.g. 96px). */
  shadow?: 'default' | 'xl';
  /** Decorative by default when rendered beside the app's name. */
  alt?: string;
  priority?: boolean;
  className?: string;
}

export default function AppIcon({
  src,
  size = 34,
  shadow = 'default',
  alt = '',
  priority = false,
  className,
}: AppIconProps) {
  return (
    <span
      className={cn(
        'app-icon',
        shadow === 'xl' && 'app-icon-xl',
        className
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        width={size}
        height={size}
        alt={alt}
        priority={priority}
        className="block h-full w-full rounded-[inherit]"
      />
    </span>
  );
}
