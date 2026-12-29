/** DATA — home page copy catalog matching content.json. */

import type { HomeContent } from '@/features/home/domain/home';

export const homeContent: HomeContent = {
  eyebrow: 'Nabi Rahmani · Flutter engineer',
  headline: [
    'Calm apps for prayer,',
    'focus and everyday work.',
  ],
  lead: 'I design, build and ship each one myself, for Android, Windows and macOS.',
  primary: 'See the apps',
  secondary: 'Work with me',
  mailSubject: 'Flutter project',
  meta: [
    'Android',
    'Windows',
    'macOS',
  ],
  heroApp: 'label-station',
  apps: {
    heading: 'Five apps, one maker.',
    intro: 'Each app has its own page with the full story and screens.',
    order: [
      'mihrab-by-raha',
      'focus-flow',
      'dev-discipline',
      'label-station',
      'cascade',
    ],
    wide: 'cascade',
  },
  writing: {
    heading: 'Writing on software engineering.',
    intro: 'Architecture, state and release engineering, learned while shipping apps for Android, Windows and macOS.',
    all: 'All writing',
    posts: [
      {
        slug: 'flutter-clean-architecture-feature-first',
        topic: 'Architecture',
        shortLine: 'Organizing an app by feature, with clean layers between them.',
      },
      {
        slug: 'advanced-riverpod-patterns-flutter',
        topic: 'State management',
        shortLine: 'Riverpod patterns for apps that keep growing.',
      },
      {
        slug: 'flutter-force-update-strategy',
        topic: 'Release engineering',
        shortLine: 'Why apps in the store need a way to ask for an update.',
      },
      {
        slug: 'riverpod-flutter-state-management-guide',
        topic: 'State management',
        shortLine: 'A guide to managing state in Flutter with Riverpod.',
      },
    ],
  },
  closing: {
    heading: 'Have an app in mind?',
    note: 'Open to remote Flutter roles and product contracts.',
  },
};
