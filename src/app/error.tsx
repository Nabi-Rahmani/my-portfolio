'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-screen place-items-center bg-[var(--page-bg)] px-6 pt-16 text-[var(--text-strong)]">
      <div className="w-full max-w-[640px] py-20 text-center">
        <span className="inline-flex items-center rounded-full border border-[var(--line-16)] bg-[var(--raised-bg)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-muted)]">
          Unexpected error
        </span>
        <h1 className="serif-h1 mt-6 text-[var(--text-strong)]">
          Something failed to render.
        </h1>
        <p className="mx-auto mt-5 max-w-[34em] text-[17px] leading-[1.6] text-[var(--text-muted)] text-pretty">
          Try the request again. Your saved theme and course progress will not
          be affected.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-9 inline-flex h-12 cursor-pointer items-center justify-center rounded-full border-0 bg-[var(--accent)] px-6 text-[16px] font-medium whitespace-nowrap text-[var(--on-accent)] transition-colors duration-150 hover:bg-[var(--accent-button-hover)]"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
