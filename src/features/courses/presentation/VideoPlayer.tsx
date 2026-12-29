'use client';

import { useState } from 'react';

/**
 * PRESENTATION — Course lesson video player with strict HTTPS embed URL validation.
 *
 * Only emits canonical iframe URLs for:
 * - https://www.youtube.com/embed/<11-char-id>
 * - https://www.youtube-nocookie.com/embed/<11-char-id>
 * - https://player.vimeo.com/video/<numeric-id>
 * Renders an accessible unavailable state for any invalid or unsupported URL.
 */

type VideoProvider = 'youtube' | 'vimeo';

interface VideoPlayerProps {
  videoUrl: string;
  provider?: VideoProvider;
  title?: string;
}

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_EMBED_PATH_PATTERN = /^\/embed\/([A-Za-z0-9_-]{11})$/;
const YOUTUBE_V_PATH_PATTERN = /^\/v\/([A-Za-z0-9_-]{11})$/;
const YOUTUBE_SHORT_PATH_PATTERN = /^\/([A-Za-z0-9_-]{11})$/;
const VIMEO_PLAYER_PATH_PATTERN = /^\/video\/(\d+)$/;
const VIMEO_PAGE_PATH_PATTERN = /^\/(?:(?:video|videos)\/)?(\d+)$/;

const YOUTUBE_HOSTS = new Set(['www.youtube.com', 'youtube.com', 'm.youtube.com']);
const VIMEO_HOSTS = new Set(['vimeo.com', 'www.vimeo.com']);

export function resolveVideoEmbedUrl(
  videoUrl: string,
  provider: VideoProvider = 'youtube',
): string | null {
  let parsed: URL;
  try {
    parsed = new URL(videoUrl.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.port) {
    return null;
  }

  const hostname = parsed.hostname.toLowerCase();

  if (provider === 'youtube') {
    if (hostname === 'www.youtube-nocookie.com') {
      const match = parsed.pathname.match(YOUTUBE_EMBED_PATH_PATTERN);
      return match
        ? `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0&modestbranding=1`
        : null;
    }

    if (YOUTUBE_HOSTS.has(hostname)) {
      const embedMatch = parsed.pathname.match(YOUTUBE_EMBED_PATH_PATTERN);
      if (embedMatch) {
        return `https://www.youtube.com/embed/${embedMatch[1]}?rel=0&modestbranding=1`;
      }

      const vMatch = parsed.pathname.match(YOUTUBE_V_PATH_PATTERN);
      if (vMatch) {
        return `https://www.youtube.com/embed/${vMatch[1]}?rel=0&modestbranding=1`;
      }

      if (parsed.pathname === '/watch') {
        const videoId = parsed.searchParams.get('v');
        if (videoId && YOUTUBE_ID_PATTERN.test(videoId)) {
          return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
        }
      }

      return null;
    }

    if (hostname === 'youtu.be') {
      const shortMatch = parsed.pathname.match(YOUTUBE_SHORT_PATH_PATTERN);
      return shortMatch
        ? `https://www.youtube.com/embed/${shortMatch[1]}?rel=0&modestbranding=1`
        : null;
    }

    return null;
  }

  if (provider === 'vimeo') {
    if (hostname === 'player.vimeo.com') {
      const match = parsed.pathname.match(VIMEO_PLAYER_PATH_PATTERN);
      return match ? `https://player.vimeo.com/video/${match[1]}` : null;
    }

    if (VIMEO_HOSTS.has(hostname)) {
      const match = parsed.pathname.match(VIMEO_PAGE_PATH_PATTERN);
      return match ? `https://player.vimeo.com/video/${match[1]}` : null;
    }

    return null;
  }

  return null;
}

export function VideoPlayer({ videoUrl, provider = 'youtube', title }: VideoPlayerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const embedUrl = resolveVideoEmbedUrl(videoUrl, provider);

  if (!embedUrl) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="relative w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--cream-2)] pt-[56.25%]"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="text-[var(--muted)]"
            aria-hidden="true"
          >
            <rect x="2" y="5" width="15" height="14" rx="2" />
            <path d="M17 9l5-3v12l-5-3" />
            <path d="M2 2l20 20" />
          </svg>
          <p className="text-[0.9375rem] font-medium text-[var(--ink)]">Video unavailable</p>
          <p className="max-w-[40ch] text-[0.8125rem] text-[var(--muted)]">
            {title
              ? `“${title}” could not be loaded because its embed URL is invalid or unsupported.`
              : 'This video could not be loaded because its embed URL is invalid or unsupported.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-[var(--line)] bg-black pt-[56.25%]">
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[var(--cream-2)]">
          <div
            className="h-10 w-10 animate-spin rounded-full border-[3px] border-[var(--line)] border-t-[var(--atelier-accent)] motion-reduce:animate-none"
            aria-hidden
          />
          <span className="sr-only">Loading video</span>
        </div>
      )}
      <iframe
        src={embedUrl}
        title={title || 'Video lesson'}
        className="absolute inset-0 h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setIsLoading(false)}
      />
    </div>
  );
}
