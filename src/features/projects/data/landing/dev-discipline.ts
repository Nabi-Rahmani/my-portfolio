/** DATA — Dev Discipline landing page catalog entry. */

import type { AppLanding } from '@/features/projects/domain/landing';

export const devDisciplineLanding: AppLanding = {
  slug: 'dev-discipline',
  name: 'Dev Discipline',
  line: 'A 60-day plan for developers, for Android',
  cardStatus: 'Live on Google Play',
  icon: {
    svg: '/assets/projects/dev-discipline/icon.svg',
    webp: '/assets/projects/dev-discipline/icon.webp',
    webpSmall: '/assets/projects/dev-discipline/icon-sm.webp',
  },
  accent: '#8B6CF0',
  wall: 'radial-gradient(60% 70% at 14% 14%,#DDD3FF 0%,rgba(221,211,255,0) 62%),radial-gradient(55% 60% at 90% 92%,#FFE2B5 0%,rgba(255,226,181,0) 62%),#F2F1F6',
  platform: 'android',
  action: {
    kind: 'play-store',
    label: 'Get it on Google Play',
    shortLabel: 'Get the app',
    href: 'https://play.google.com/store/apps/details?id=com.nabirahmani.dev_discipline',
  },
  hero: {
    eyebrow: 'Live on Google Play',
    headline: [
      'Sixty days. One task a day.',
      'A real app at the end.',
    ],
    lead: 'Dev Discipline is a guided plan for developers who keep starting and stopping. Open it, finish today’s task, keep the streak.',
    meta: [
      'Android',
      'Plans stay on your phone',
    ],
    image: {
      kind: 'photo',
      src: '/assets/projects/dev-discipline/media/dd-mock.webp',
      width: 2000,
      height: 1125,
      alt: 'Dev Discipline day 1 screen on a phone',
    },
    blend: 'multiply',
  },
  features: {
    heading: [
      'Small steps you can finish today.',
      'Progress you can see.',
    ],
    intro: 'The plan decides what comes next, so you can spend your energy on the work itself.',
    cards: [
      {
        title: 'Today, and only today',
        description: 'Each day has one theme and a short list of tasks, each broken into steps you can tick.',
        image: {
          kind: 'phone',
          src: '/assets/projects/dev-discipline/mockups/dd-today.webp',
          width: 560,
          height: 1067,
          alt: 'Dev Discipline today screen for day 12, with its theme and three tasks',
        },
      },
      {
        title: 'The whole journey on one screen',
        description: 'Sixty days, grouped into weekly themes, with every finished day filled in.',
        image: {
          kind: 'phone',
          src: '/assets/projects/dev-discipline/mockups/dd-plan.webp',
          width: 560,
          height: 1067,
          alt: 'Dev Discipline 60-day plan with the first eleven days filled in and day 12 outlined',
        },
      },
      {
        title: 'Insights that keep you honest',
        description: 'Your completion rate, focused minutes and best day, week by week.',
        image: {
          kind: 'phone',
          src: '/assets/projects/dev-discipline/mockups/dd-insights.webp',
          width: 560,
          height: 1067,
          alt: 'Dev Discipline insights showing an 86 percent completion rate and focused minutes for each day',
        },
      },
    ],
  },
  extra: [
    {
      type: 'list',
      heading: [
        'Everything the sixty days need.',
      ],
      items: [
        {
          title: 'Streaks you can see',
          description: 'Every finished day keeps the chain going, and the journey screen shows it.',
        },
        {
          title: 'A journal for each day',
          description: 'Write a few lines about what you built and what got in the way.',
        },
        {
          title: 'Focus sprints',
          description: 'Start a timed sprint on today’s task and stay with one thing.',
        },
        {
          title: 'Weekly themes',
          description: 'Each week of the plan has its own theme, so the days build on each other.',
        },
        {
          title: 'Works offline',
          description: 'Plans, streaks, journal entries and history live in a local database.',
        },
        {
          title: 'Monthly or yearly Pro',
          description: 'Optional plans unlock premium features, billed through Google Play.',
        },
      ],
    },
  ],
  tour: {
    heading: [
      'A quick tour of the app.',
    ],
    intro: 'The screens you will use every day.',
    tabs: [
      {
        label: 'Today',
        caption: 'Your day, its theme and the tasks left to finish.',
        image: {
          kind: 'phone',
          src: '/assets/projects/dev-discipline/mockups/dd-today.webp',
          width: 560,
          height: 1067,
          alt: 'Dev Discipline today screen for day 12, with its theme and three tasks',
        },
      },
      {
        label: 'Plan',
        caption: 'Every day of the sixty, grouped into weeks.',
        image: {
          kind: 'phone',
          src: '/assets/projects/dev-discipline/mockups/dd-plan.webp',
          width: 560,
          height: 1067,
          alt: 'Dev Discipline 60-day plan with the first eleven days filled in and day 12 outlined',
        },
      },
      {
        label: 'Insights',
        caption: 'How the week went, without the guilt.',
        image: {
          kind: 'phone',
          src: '/assets/projects/dev-discipline/mockups/dd-insights.webp',
          width: 560,
          height: 1067,
          alt: 'Dev Discipline insights showing an 86 percent completion rate and focused minutes for each day',
        },
      },
    ],
  },
  trust: {
    heading: 'Your plan stays on your phone.',
    body: 'Plans, streaks and history are stored on your device, so the app works offline. Subscriptions are handled by Google Play.',
    badges: [
      'No account needed',
      'Works offline',
      'Billing through Google Play',
    ],
  },
  closing: {
    heading: 'Day one takes ten minutes.',
    note: 'Free on Google Play · Android · Optional Pro subscription',
  },
  legal: {
    privacy: '/projects/dev-discipline/privacy',
    terms: '/projects/dev-discipline/terms',
  },
};
