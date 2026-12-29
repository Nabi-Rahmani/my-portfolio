import AppIcon from '@/core/presentation/devices/AppIcon';
import {
  formatLandingText,
  type LandingTokens,
  type ResolvedLandingAction,
} from '@/features/projects/application/landing/landing-view';
import type { AppLanding } from '@/features/projects/domain/landing';
import { LandingActionButton } from '@/features/projects/presentation/landing/hero/LandingActionButton';

/** PRESENTATION — centered app landing hero copy, icon, primary CTA, and metadata row. */

export function LandingHero({
  app,
  tokens,
  action,
}: {
  app: AppLanding;
  tokens?: LandingTokens;
  action: ResolvedLandingAction | null;
}) {
  const eyebrow = formatLandingText(app.hero.eyebrow, tokens);
  const metaItems = app.hero.meta.map((item) => formatLandingText(item, tokens));

  return (
    <section className="container-narrow pt-14 pb-12 text-center sm:pt-20 sm:pb-16">
      <div className="flex flex-col items-center">
        <AppIcon src={app.icon.svg} size={64} shadow="xl" alt="" />

        <p className="mt-6 text-[0.8125rem] font-semibold tracking-[-0.01em] text-[var(--text-muted)]">
          {eyebrow}
        </p>

        <h1 className="serif-h1 mt-4 text-[var(--text-strong)]">
          {app.hero.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-[1.6] text-[var(--text-muted)] text-pretty sm:text-[1.125rem]">
          {app.hero.lead}
        </p>

        <div className="mt-8">
          <LandingActionButton action={action} />
        </div>

        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.8125rem] font-medium text-[var(--text-faint)]">
          {metaItems.map((item, index) => (
            <li key={item} className="inline-flex items-center gap-3">
              {index > 0 ? (
                <span aria-hidden="true" className="text-[var(--line-30)]">
                  ·
                </span>
              ) : null}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
