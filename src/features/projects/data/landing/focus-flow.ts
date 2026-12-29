/** DATA — Focus Flow landing page catalog entry. */

import type { AppLanding } from '@/features/projects/domain/landing';

export const focusFlowLanding: AppLanding = {
  slug: 'focus-flow',
  name: 'Focus Flow',
  line: 'A calm focus timer for Android',
  cardStatus: 'Live on Google Play',
  icon: {
    svg: '/assets/projects/focus-flow/icon.svg',
    webp: '/assets/projects/focus-flow/icon.webp',
    webpSmall: '/assets/projects/focus-flow/icon-sm.webp',
  },
  accent: '#C9A25A',
  wall: 'radial-gradient(60% 70% at 14% 14%,#F2D9AE 0%,rgba(242,217,174,0) 62%),radial-gradient(55% 60% at 90% 92%,#E6DCCB 0%,rgba(230,220,203,0) 62%),#F2EEE8',
  platform: 'android',
  action: {
    kind: 'play-store',
    label: 'Get it on Google Play',
    shortLabel: 'Get the app',
    href: 'https://play.google.com/store/apps/details?id=com.nabirahmani.focus_flow',
  },
  hero: {
    eyebrow: 'Live on Google Play',
    headline: [
      'Deep work, without the noise.',
      'One ring. One button.',
    ],
    lead: 'Focus Flow is a quiet timer with a soundscape you mix yourself. Stay with one task, then see how your week went.',
    meta: [
      'Android',
      'iOS planned',
      'Sessions stay on your phone',
    ],
    image: {
      kind: 'photo',
      src: '/assets/projects/focus-flow/media/ff-mock.webp',
      width: 2000,
      height: 1125,
      alt: 'Focus Flow home screen on a phone lying at an angle, with the timer set to 25:00',
    },
  },
  features: {
    heading: [
      'Start a session in one tap.',
      'Then forget the app is there.',
    ],
    intro: 'Everything you need for focus sits on one screen, and the rest waits until the session ends.',
    cards: [
      {
        title: 'One ring, one button',
        description: 'Pick a length, press Start and let the ring fill. Nothing else asks for your attention.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-home-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow home screen with a 25-minute ring, a task, a sound and the Start focus button',
        },
      },
      {
        title: 'Mix your own soundscape',
        description: 'Layer forest birds, rain, fire and wind, each at its own volume.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-sounds-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow soundscape mixer with forest birds and soft rain playing together',
        },
      },
      {
        title: 'A purpose for every session',
        description: 'Attach a task before you start, so each session works toward something.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-task-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow task sheet asking what you are working on, with recent tasks listed',
        },
      },
      {
        title: 'See your week, not a scoreboard',
        description: 'Insight shows how much you focused and your best hours, in a calm way.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-insight-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow insight screen showing 1 hour 15 minutes today and a bar chart of the week',
        },
      },
      {
        title: 'A moment to reflect',
        description: 'When a session ends, note how it felt before the break starts by itself.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-complete-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow session complete screen asking how the session felt, with the break about to start',
        },
      },
      {
        title: 'A quiet screen while you work',
        description: 'During a session the screen shows the ring and the time left, and little else.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-focus-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow during a session, showing a ring with 14:52 left and the current task',
        },
      },
    ],
  },
  extra: [
    {
      type: 'list',
      heading: [
        'Built for the long run.',
      ],
      intro: 'The quiet details that help you come back tomorrow.',
      items: [
        {
          title: 'Home screen widgets',
          description: 'See the timer and today’s progress on your home screen, and start from there.',
        },
        {
          title: 'Live Activities',
          description: 'On iPhone, a running session shows on the Lock Screen and in the Dynamic Island.',
        },
        {
          title: 'Streaks and categories',
          description: 'Days in a row and time per category, counted for you on the device.',
        },
        {
          title: 'A daily reminder',
          description: 'One gentle nudge at the time you choose, in your own time zone.',
        },
        {
          title: 'Haptics that help',
          description: 'A soft tap when a session starts and ends, which you can switch off.',
        },
        {
          title: 'Your look',
          description: 'Light or dark, with the warm black and champagne gold you know.',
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
        label: 'Home',
        caption: 'Choose a task and a sound, then start.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-home-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow home screen with a 25-minute ring, a task, a sound and the Start focus button',
        },
      },
      {
        label: 'Focus',
        caption: 'A slow ring and a quiet screen while you work.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-focus-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow during a session, showing a ring with 14:52 left and the current task',
        },
      },
      {
        label: 'Sounds',
        caption: 'Every sound in your mix, with its own level.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-sounds-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow soundscape mixer with forest birds and soft rain playing together',
        },
      },
      {
        label: 'Insight',
        caption: 'Today, this week and this year, at a glance.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-insight-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow insight screen showing 1 hour 15 minutes today and a bar chart of the week',
        },
      },
      {
        label: 'Complete',
        caption: 'How it went, and a break that starts on its own.',
        image: {
          kind: 'phone',
          src: '/assets/projects/focus-flow/mockups/ff-complete-d.webp',
          width: 560,
          height: 1067,
          alt: 'Focus Flow session complete screen asking how the session felt, with the break about to start',
        },
      },
    ],
  },
  trust: {
    heading: 'Your sessions stay on your phone.',
    body: 'Sessions, tasks and progress are stored on your device first, so focus works on a plane or in a basement. Analytics are anonymous, and you can switch them off.',
    badges: [
      'No account needed',
      'Stored on your phone',
      'Sound packs on demand',
    ],
  },
  closing: {
    heading: 'Your next hour of focus starts here.',
    note: 'Free on Google Play · Android · Optional Pro subscription',
  },
  legal: {
    privacy: '/projects/focus-flow/privacy',
    terms: '/projects/focus-flow/terms',
  },
};
