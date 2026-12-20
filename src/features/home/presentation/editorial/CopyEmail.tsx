'use client';

import { useState } from 'react';

/**
 * PRESENTATION — contact email control.
 * Job: copy the address, with the mail client as the fallback.
 */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--on-accent)] transition-all hover:opacity-90 active:scale-[0.98]"
      >
        {copied ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden
          >
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
        )}
        <span>{copied ? 'Copied email' : email}</span>
      </button>

      <a
        href={`mailto:${email}`}
        className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--page-bg)] px-5 text-sm font-semibold text-[var(--text-strong)] no-underline transition-colors hover:bg-[var(--line-13)]"
      >
        Open mail
        <span aria-hidden>↗</span>
      </a>

      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </div>
  );
}
