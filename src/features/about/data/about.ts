/** DATA — `/about` copy catalog aligned with Home A's calm editorial voice. */

import { siteConfig } from '@/core/config/site';
import type { AboutContent } from '@/features/about/domain/about';

export const aboutContent: AboutContent = {
  headline: [
    'I build apps that keep',
    'working after launch.',
  ],
  lead: `I'm a Flutter product engineer from Mazar-i-Sharif, based in Ankara. For ${siteConfig.experienceLabel}, I've designed, built and shipped apps for Android, Windows and macOS.`,
  primaryCta: 'Contact me',
  secondaryCta: 'See the apps',
  secondaryHref: '/#apps',
  mailSubject: 'Flutter role inquiry',
  meta: [
    siteConfig.location,
    `${siteConfig.experienceLabel} with Flutter`,
    'English, Persian, Turkish',
  ],
  portraitAlt: 'Nabi Rahmani, Flutter product engineer',
  story: {
    kicker: 'My story',
    heading: 'Practical work, built for real life.',
    paragraphs: [
      'Growing up in Mazar-i-Sharif and building from Ankara shaped how I approach software: be resourceful, make the important path reliable, and avoid complexity that does not serve the person using the product.',
      'Flutter became the right tool because it lets me own the complete experience without treating architecture or platform delivery as somebody else\'s problem. My apps cover state, local persistence, subscriptions, observability, and the release process around the interface.',
      'I work best with teams that care about the product after the first launch—where quality means maintainable decisions, clear communication, and a willingness to finish the unglamorous parts.',
    ],
  },
  facts: [
    { label: 'Based', value: `${siteConfig.location} (${siteConfig.timezone})` },
    { label: 'Experience', value: `${siteConfig.experienceLabel} with Flutter` },
    { label: 'Shipped', value: '5 apps · 3 on Play Store' },
    { label: 'Languages', value: 'English, Persian, Turkish' },
  ],
  principles: {
    heading: 'Three rules I build by.',
    intro: 'Simple habits that keep software calm to use and safe to change.',
    items: [
      {
        title: 'Ship, then refine',
        description:
          'A reliable product in real hands teaches more than a prototype polished in isolation.',
      },
      {
        title: 'Offline is a feature',
        description:
          'People lose signal. Core workflows should remain useful and understandable anyway.',
      },
      {
        title: 'Architecture should age well',
        description:
          'Clear boundaries and predictable state let the next release stay safer than the last.',
      },
    ],
  },
  capabilities: {
    heading: 'Tools I use every day.',
    intro: 'A focused stack for cross-platform apps, local data, and dependable releases.',
    groups: [
      {
        label: 'Mobile & desktop',
        items: ['Flutter', 'Dart', 'Riverpod', 'Drift', 'SQLite', 'Firebase'],
      },
      {
        label: 'Product systems',
        items: ['Offline-first', 'Subscriptions', 'Store delivery', 'Analytics', 'Crash reporting'],
      },
      {
        label: 'Backend & delivery',
        items: ['Supabase', 'PostgreSQL', 'REST APIs', 'CI/CD', 'Play Console'],
      },
    ],
  },
  closing: {
    heading: [
      'Open to remote Flutter roles',
      'and thoughtful product teams.',
    ],
    note: 'Share the role, product, or problem you\'re hiring for. I usually reply within one working day.',
  },
};
