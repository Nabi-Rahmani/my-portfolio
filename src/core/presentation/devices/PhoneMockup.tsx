import Image from 'next/image';

import { cn } from '@/core/lib/utils';

/** CORE PRESENTATION — ready-made transparent phone mockup with layered drop shadow. */

export interface PhoneMockupProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export default function PhoneMockup({
  src,
  width,
  height,
  alt,
  sizes = '(max-width: 767px) 62vw, 320px',
  priority = false,
  className,
}: PhoneMockupProps) {
  return (
    <span className={cn('block', className)}>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        sizes={sizes}
        priority={priority}
        className="phone-mockup-img block h-auto w-full"
      />
    </span>
  );
}
