import Image from 'next/image';

import { cn } from '@/core/lib/utils';

/** CORE PRESENTATION — CSS MacBook frame with decorative macOS or Windows desktop chrome. */

export type MacBookDesktop = 'windows' | 'mac';

export interface MacBookProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  desktop: MacBookDesktop;
  appName?: string;
  /** App icon URL rendered inside the decorative dock or taskbar. */
  icon?: string;
  /** Drops the menu bar, dock/taskbar, and window inset so the screenshot fills the lid. */
  fullScreen?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

const DESKTOP_RATIO = 16 / 10;

export default function MacBook({
  src,
  width,
  height,
  alt,
  desktop,
  appName = '',
  icon,
  fullScreen = false,
  sizes = '(max-width: 767px) 92vw, 900px',
  priority = false,
  className,
}: MacBookProps) {
  const isWindows = desktop === 'windows';
  const ratio = width / height;
  const isExact1610 = Math.abs(ratio - DESKTOP_RATIO) <= 0.01;
  const fitClass = ratio > DESKTOP_RATIO ? 'h-auto w-full max-h-full' : 'h-full w-auto max-w-full';

  return (
    <span
      className={cn('mac', fullScreen && 'full', className)}
      data-os={isWindows ? 'win' : 'mac'}
    >
      <span className="lid">
        <span className="mscr">
          {!isWindows ? <span className="notch" aria-hidden="true" /> : null}

          {!fullScreen && isWindows ? (
            <span className="tbar" aria-hidden="true">
              <i className="bg-[linear-gradient(135deg,#3aa0ff,#0063d6)]" />
              <i className="bg-[linear-gradient(135deg,#ffd35a,#f0a200)]" />
              <i className="relative overflow-hidden">
                {icon ? (
                  <Image
                    src={icon}
                    alt=""
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                ) : null}
              </i>
              <i className="bg-[linear-gradient(135deg,#4cc38a,#1f8a5a)]" />
              <span className="clk">
                14:32
                <br />
                27.12.2026
              </span>
            </span>
          ) : null}

          {!fullScreen && !isWindows ? (
            <>
              <span className="mbar" aria-hidden="true">
                <b>{appName}</b>
                <span>File</span>
                <span>Edit</span>
                <span>View</span>
                <span>Window</span>
                <span className="x">
                  <span>Sun 27 Dec 14:32</span>
                </span>
              </span>
              <span className="dock" aria-hidden="true">
                <i className="bg-[linear-gradient(180deg,#6fd0ff,#1b7cf0)]" />
                <i className="bg-[linear-gradient(180deg,#4a4a4f,#1d1d20)]" />
                <i className="relative overflow-hidden">
                  {icon ? (
                    <Image
                      src={icon}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  ) : null}
                </i>
                <i className="bg-[linear-gradient(180deg,#e9e9ec,#b9b9bf)]" />
              </span>
            </>
          ) : null}

          <span className={cn('awin', !fullScreen && !isExact1610 && 'awin-fit')}>
            <Image
              src={src}
              width={width}
              height={height}
              alt={alt}
              sizes={sizes}
              priority={priority}
              className={
                fullScreen
                  ? 'block h-full w-full object-contain'
                  : isExact1610
                    ? 'block h-full w-full object-contain'
                    : cn('awin-img block object-contain', fitClass)
              }
            />
          </span>
        </span>
      </span>
      <span className="base" aria-hidden="true" />
    </span>
  );
}
