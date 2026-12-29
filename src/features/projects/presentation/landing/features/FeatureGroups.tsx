import { cn } from '@/core/lib/utils';
import { groupFeatureCards } from '@/features/projects/application/landing/landing-view';
import type {
  AppLanding,
  LandingFeatureCard,
} from '@/features/projects/domain/landing';
import { FeatureCard } from '@/features/projects/presentation/landing/features/FeatureCard';

/**
 * PRESENTATION — renders grouped feature card grids from `groupFeatureCards`.
 * Consecutive cards of the same normalized kind share one grid; a group of
 * exactly three uses three columns on tablet/desktop.
 */
export function FeatureGroups({
  cards,
  app,
}: {
  cards: readonly LandingFeatureCard[];
  app: Pick<AppLanding, 'name' | 'wall' | 'icon' | 'hero' | 'platform'>;
}) {
  const groups = groupFeatureCards(cards);

  return (
    <div className="mt-12 space-y-12 sm:mt-14 sm:space-y-14">
      {groups.map((group, groupIndex) => {
        const isThree = group.cards.length === 3;
        return (
          <div
            key={`${group.kind}-${groupIndex}`}
            data-card-group={group.kind}
            data-card-count={group.cards.length}
            className={cn(
              'grid grid-cols-1 gap-x-5 gap-y-10 sm:gap-x-6 sm:gap-y-12',
              isThree ? 'sm:grid-cols-3' : 'sm:grid-cols-2',
            )}
          >
            {group.cards.map((card) => (
              <FeatureCard key={card.title} card={card} app={app} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
