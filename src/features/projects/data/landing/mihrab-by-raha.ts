/** DATA — Raha landing page catalog entry. */

import type { AppLanding } from '@/features/projects/domain/landing';

export const mihrabByRahaLanding: AppLanding = {
  slug: 'mihrab-by-raha',
  name: 'Raha',
  line: 'Prayer times, Quran and Qibla for Android',
  cardStatus: 'Live on Google Play',
  icon: {
    svg: '/assets/projects/mihrab-by-raha/icon.svg',
    webp: '/assets/projects/mihrab-by-raha/icon.webp',
    webpSmall: '/assets/projects/mihrab-by-raha/icon-sm.webp',
  },
  accent: '#B08A3E',
  wall: 'radial-gradient(60% 70% at 14% 14%,#F6E1B6 0%,rgba(246,225,182,0) 62%),radial-gradient(55% 60% at 90% 92%,#EAD6AE 0%,rgba(234,214,174,0) 62%),#F4F0E8',
  platform: 'android',
  action: {
    kind: 'play-store',
    label: 'Get it on Google Play',
    shortLabel: 'Get the app',
    href: 'https://play.google.com/store/apps/details?id=com.nabirahmani.raha',
  },
  hero: {
    eyebrow: 'Live on Google Play',
    headline: [
      'Prayer, Quran and Qibla.',
      'One calm app for every day.',
    ],
    lead: 'Raha shows the next prayer at a glance, lets you read or listen to the Quran verse by verse, and points you to the Qibla wherever you are.',
    meta: [
      'Android',
      '22 languages',
      'Works offline',
    ],
    image: {
      kind: 'photo',
      src: '/assets/projects/mihrab-by-raha/media/raha-hero.webp',
      width: 2200,
      height: 1238,
      alt: 'Two iPhones side by side showing the Raha home screen in Persian and in Turkish',
    },
  },
  homeCardImage: {
    kind: 'photo',
    src: '/assets/projects/mihrab-by-raha/media/raha-tr.webp',
    width: 2000,
    height: 1125,
    alt: 'Raha home screen in Turkish on an iPhone',
  },
  features: {
    heading: [
      'Everything a day of worship needs.',
      'Nothing it doesn’t.',
    ],
    intro: 'Prayer, the Quran and the Qibla live together in Raha, and the app stays quiet the rest of the day.',
    cards: [
      {
        title: 'The next prayer comes first',
        description: 'Open the app and see which prayer is next and how long is left, with today’s times below.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-home.webp',
          width: 560,
          height: 1067,
          alt: 'Raha home screen in light mode, showing Maghrib with a countdown to Isha, the Mark Maghrib button and the day’s prayer tracker',
        },
      },
      {
        title: 'Read and listen, verse by verse',
        description: 'Large Arabic with word-by-word meaning and translation, and recitation you can follow.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-quran-listen.webp',
          width: 560,
          height: 1067,
          alt: 'Raha Quran screen in Listen mode, showing Al-Fatihah verse by verse with word-by-word meaning and translation',
        },
      },
      {
        title: 'A tracker without pressure',
        description: 'Mark each prayer as prayed or made up, and see the week fill in.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-tracker.webp',
          width: 560,
          height: 1067,
          alt: 'Raha prayer tracker, showing the week at the top and each of today’s prayers marked prayed, made up or missed',
        },
      },
      {
        title: 'A steady Qibla compass',
        description: 'Find the direction of the Kaaba from where you stand, with the distance to Makkah.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-qibla-rug.webp',
          width: 560,
          height: 1067,
          alt: 'Raha Qibla screen with a green prayer rug pointing to the Kaaba at 164 degrees and the distance to Makkah',
        },
      },
      {
        title: 'In your language, right to left too',
        description: 'Raha speaks 22 languages, with Persian and Arabic laid out right to left from the first screen.',
        image: {
          kind: 'cover',
          src: '/assets/projects/mihrab-by-raha/media/raha-fa.webp',
          width: 2000,
          height: 1125,
          alt: 'Raha home screen in Persian, laid out right to left, on an iPhone',
        },
      },
      {
        title: 'Raha Assistant',
        description: 'Ask about a verse, a hadith or how a prayer is done, and get a careful answer drawn from the Quran, Hadith and Raha’s library.',
        inDevelopment: true,
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-assistant.webp',
          width: 560,
          height: 1067,
          alt: 'Raha Assistant start screen with suggested questions about verses, hadith and prayer',
        },
      },
    ],
  },
  extra: [
    {
      type: 'features',
      heading: [
        'The next prayer,',
        'right on your home screen.',
      ],
      intro: 'Home screen widgets for iPhone and Android, in light and dark.',
      items: [
        {
          title: 'Next prayer',
          description: 'The coming prayer, a live countdown and today’s times, in three sizes.',
          inDevelopment: true,
          image: {
            kind: 'panel',
            src: '/assets/projects/mihrab-by-raha/media/rw-next-light.webp',
            width: 1400,
            height: 660,
            alt: 'Raha next prayer widgets in three sizes, in light mode, showing Isha with a countdown and today’s times',
          },
        },
        {
          title: 'This week',
          description: 'How many prayers you kept this week, your streak and your dhikr count.',
          inDevelopment: true,
          image: {
            kind: 'panel',
            src: '/assets/projects/mihrab-by-raha/media/rw-week-dark.webp',
            width: 1400,
            height: 660,
            alt: 'Raha weekly widgets in three sizes, in dark mode, showing 29 of 35 prayers and a six-day streak',
          },
        },
      ],
    },
    {
      type: 'gallery',
      heading: [
        'More than the five prayers.',
      ],
      intro: 'The tools you reach for between prayers, in the same calm look.',
      items: [
        {
          title: 'Dhikr counter',
          description: 'Tap anywhere on the ring to count, with haptics and a target.',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/r-dhikr.webp',
            width: 560,
            height: 1067,
            alt: 'Raha dhikr counter showing Astaghfirullah at 64 of 100 inside a progress ring',
          },
        },
        {
          title: 'Islamic calendar',
          description: 'Hijri and Gregorian dates, with fasting days and observances marked.',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/raha-calendar.webp',
            width: 560,
            height: 1067,
            alt: 'Raha Islamic calendar for Rajab 1448 with fasting days and observances marked',
          },
        },
        {
          title: 'Themes and colors',
          description: 'Choose a theme and an accent color. Some are part of Raha Pro.',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/raha-appearance.webp',
            width: 560,
            height: 1067,
            alt: 'Raha appearance settings with a grid of themes and accent colors',
          },
        },
        {
          title: 'Quran radio',
          description: 'Live recitation, tafsir and teaching stations.',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/r-radio.webp',
            width: 560,
            height: 1067,
            alt: 'Raha Quran radio playing a live recitation, with recitation, tafsir and teaching stations below',
          },
        },
        {
          title: 'Nearby mosques',
          description: 'The closest mosques around you, with the distance to each.',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/r-mosques.webp',
            width: 560,
            height: 1067,
            alt: 'Raha nearby mosques screen with a map, the closest mosque and a list of others with distances',
          },
        },
        {
          title: 'Ramadan',
          description: 'Days left until Ramadan, its key dates and the last ten nights.',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/raha-ramadan.webp',
            width: 560,
            height: 1067,
            alt: 'Raha Ramadan screen showing 41 days left, the key dates and the last ten nights',
          },
        },
      ],
    },
    {
      type: 'gallery',
      size: 'small',
      heading: [
        'A theme for every hour.',
      ],
      intro: 'Raha Pro adds premium themes, each with its own sky behind the prayer times.',
      items: [
        {
          title: 'Midnight',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/th-midnight.webp',
            width: 560,
            height: 1067,
            alt: 'Raha home screen in the black and silver Midnight theme',
          },
        },
        {
          title: 'Ramadan',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/th-ramadan.webp',
            width: 560,
            height: 1067,
            alt: 'Raha home screen in the deep blue and gold Ramadan theme',
          },
        },
        {
          title: 'Sahur',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/th-sahur.webp',
            width: 560,
            height: 1067,
            alt: 'Raha home screen in the plum and peach Sahur theme',
          },
        },
        {
          title: 'Forest',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/th-forest.webp',
            width: 560,
            height: 1067,
            alt: 'Raha home screen in the dark green Forest theme',
          },
        },
        {
          title: 'Haramain',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/th-haramain.webp',
            width: 560,
            height: 1067,
            alt: 'Raha home screen in the white and gold Haramain theme',
          },
        },
        {
          title: 'Reading Mode',
          image: {
            kind: 'phone',
            src: '/assets/projects/mihrab-by-raha/mockups/th-reading.webp',
            width: 560,
            height: 1067,
            alt: 'Raha home screen in the warm paper Reading Mode theme',
          },
        },
      ],
    },
    {
      type: 'list',
      heading: [
        'The small things, done with care.',
      ],
      items: [
        {
          title: 'Adhan you choose',
          description: 'Pick a gentle sound or one of three adhans, downloaded once and played offline.',
        },
        {
          title: 'Reminders on your phone',
          description: 'Prayer and habit reminders are scheduled on the device itself.',
        },
        {
          title: 'Ramadan countdown',
          description: 'See how many days are left until Ramadan, right on Home.',
        },
        {
          title: 'Verse wallpapers',
          description: 'Turn a verse or a name of Allah into a wallpaper. The editor is part of Raha Pro.',
        },
        {
          title: '22 languages',
          description: 'Every screen is translated, with Persian and Arabic laid out right to left.',
        },
        {
          title: 'Light and dark',
          description: 'A warm light theme for the day and a soft dark one for Fajr and Isha.',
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
        caption: 'The next prayer, a live countdown and the day’s times under a real sky.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-home.webp',
          width: 560,
          height: 1067,
          alt: 'Raha home screen in light mode, showing Maghrib with a countdown to Isha, the Mark Maghrib button and the day’s prayer tracker',
        },
      },
      {
        label: 'Quran',
        caption: 'Read, listen or memorise, with the translation under every verse.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-quran-listen.webp',
          width: 560,
          height: 1067,
          alt: 'Raha Quran screen in Listen mode, showing Al-Fatihah verse by verse with word-by-word meaning and translation',
        },
      },
      {
        label: 'Qibla',
        caption: 'The compass and the prayer rug view, side by side.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-qibla-rug.webp',
          width: 560,
          height: 1067,
          alt: 'Raha Qibla screen with a green prayer rug pointing to the Kaaba at 164 degrees and the distance to Makkah',
        },
      },
      {
        label: 'Tracker',
        caption: 'Each prayer of the day, with a gentle way to make up the ones you missed.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-tracker.webp',
          width: 560,
          height: 1067,
          alt: 'Raha prayer tracker, showing the week at the top and each of today’s prayers marked prayed, made up or missed',
        },
      },
      {
        label: 'Night',
        caption: 'A dark theme for Fajr and Isha that is easy on the eyes.',
        image: {
          kind: 'phone',
          src: '/assets/projects/mihrab-by-raha/mockups/raha-home-dark.webp',
          width: 560,
          height: 1067,
          alt: 'Raha home screen in dark mode, showing Maghrib with a countdown to Isha and the prayer tracker',
        },
      },
    ],
  },
  trust: {
    heading: 'Your worship stays on your phone.',
    body: 'Prayer logs, dhikr counts and reading positions are stored on your device. Analytics are anonymous, and you can switch them off in Settings.',
    badges: [
      'No account needed',
      'Works offline',
      'Analytics you can switch off',
    ],
  },
  closing: {
    heading: 'Make room for prayer in a busy day.',
    note: 'Free on Google Play · Android · Optional Raha Pro',
  },
  legal: {
    privacy: '/projects/mihrab-by-raha/privacy',
    terms: '/projects/mihrab-by-raha/terms',
  },
};
