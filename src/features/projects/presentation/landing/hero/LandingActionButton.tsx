import type { ResolvedLandingAction } from '@/features/projects/application/landing/landing-view';

/** PRESENTATION — validated primary CTA button for app landing hero and closing bands. */

function ActionIcon({ kind }: { kind: ResolvedLandingAction['kind'] }) {
  switch (kind) {
    case 'play-store':
      return (
        <svg
          viewBox="0 0 24 24"
          className="size-4 shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3.61 1.814L13.793 12 3.61 22.186a1.4 1.4 0 0 1-.41-.995V2.81c0-.378.148-.73.41-.995zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
      );
    case 'windows-release':
      return (
        <svg
          viewBox="0 0 24 24"
          className="size-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 20h14" />
        </svg>
      );
    case 'email':
      return (
        <svg
          viewBox="0 0 24 24"
          className="size-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
  }
}

export function LandingActionButton({
  action,
}: {
  action: ResolvedLandingAction | null;
}) {
  if (!action) return null;

  return (
    <a
      href={action.href}
      {...(action.external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
      {...(action.download ? { download: '' } : {})}
      className="button-primary min-h-12 px-6 text-[0.9375rem]"
    >
      <ActionIcon kind={action.kind} />
      <span>{action.label}</span>
    </a>
  );
}
