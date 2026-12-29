import {
  formatLandingText,
  type LandingTokens,
  type ResolvedLandingAction,
} from '@/features/projects/application/landing/landing-view';
import type { AppLanding } from '@/features/projects/domain/landing';
import { LandingActionButton } from '@/features/projects/presentation/landing/hero/LandingActionButton';

/** PRESENTATION — closing CTA band with release/platform note. */

export function ClosingSection({
  app,
  tokens,
  action,
}: {
  app: AppLanding;
  tokens?: LandingTokens;
  action: ResolvedLandingAction | null;
}) {
  const note = formatLandingText(app.closing.note, tokens);

  return (
    <section
      id="closing"
      className="container-narrow pt-20 pb-24 text-center sm:pt-28 sm:pb-32"
      aria-labelledby="closing-heading"
    >
      <h2
        id="closing-heading"
        className="serif-h2 text-[var(--text-strong)]"
      >
        {app.closing.heading}
      </h2>

      <div className="mt-8">
        <LandingActionButton action={action} />
      </div>

      <p className="mt-4 text-[0.875rem] font-medium text-[var(--text-faint)]">
        {note}
      </p>
    </section>
  );
}
