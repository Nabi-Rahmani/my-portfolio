/** DATA — Label Station landing page catalog entry. */

import type { AppLanding } from '@/features/projects/domain/landing';

export const labelStationLanding: AppLanding = {
  slug: 'label-station',
  name: 'Label Station',
  line: 'Label printing for Zebra printers, for Windows',
  cardStatus: 'Version {version}',
  icon: {
    svg: '/assets/projects/label-station/icon.svg',
  },
  accent: '#D5431F',
  wall: 'radial-gradient(60% 70% at 14% 14%,#FFD6C2 0%,rgba(255,214,194,0) 62%),radial-gradient(55% 60% at 90% 92%,#FFE6A6 0%,rgba(255,230,166,0) 62%),#F0EEE9',
  platform: 'windows',
  action: {
    kind: 'windows-release',
    label: 'Download for Windows',
    shortLabel: 'Download',
    testBuildSlug: 'label-studio',
  },
  hero: {
    eyebrow: 'Version {version} for Windows',
    headline: [
      'Print the right label in seconds.',
      'From the desk or your phone.',
    ],
    lead: 'Label Station is a calm print station for product labels and receipts. Pick a product, check the big preview, choose how many and print.',
    meta: [
      'Windows x64',
      '{size}',
      'Zebra and TSPL printers',
    ],
    desktop: 'windows',
    image: {
      kind: 'desktop',
      src: '/assets/projects/label-station/screens/ls-print.webp',
      width: 2880,
      height: 1800,
      alt: 'Label Station print screen on Windows with the product list, a large label preview and the number of copies',
    },
  },
  features: {
    heading: [
      'Today’s date, already filled in.',
      'Every label, ready to print.',
    ],
    intro: 'The station does the checking for you, so the label that comes out of the printer is the one you meant.',
    cards: [
      {
        title: 'A big preview before you print',
        description: 'See exactly what the printer will produce, with the dates, batch and barcode filled in and four checks run before each print.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/label-station/screens/ls-print.webp',
          width: 2880,
          height: 1800,
          alt: 'Label Station print screen on Windows with the product list, a large label preview and the number of copies',
        },
      },
      {
        title: 'Every print run, on record',
        description: 'History lists each run with its batch and who printed it, with a reprint button on every row.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/label-station/screens/l-history.webp',
          width: 2880,
          height: 1800,
          alt: 'Label Station history listing each print run with its batch, who printed it and a reprint button',
        },
      },
      {
        title: 'Print from across the shop',
        description: 'Pair a phone with the station, pick a product, set the copies and print from wherever you are.',
        image: {
          kind: 'phone',
          src: '/assets/projects/label-station/mockups/ls-phone.webp',
          width: 560,
          height: 1067,
          alt: 'Label Station on a phone, with a product chosen and 200 labels ready to print',
        },
      },
      {
        title: 'Watch the queue from anywhere',
        description: 'See each job as it prints, and pause or stop it without walking back to the PC.',
        image: {
          kind: 'phone',
          src: '/assets/projects/label-station/mockups/ls-jobs.webp',
          width: 560,
          height: 1067,
          alt: 'Label Station jobs screen on a phone, showing 32 of 50 labels printed with Pause and Stop',
        },
      },
      {
        title: 'Your products, in one list',
        description: 'Each product keeps its barcode, weight and template. A photo can fill in the details.',
        image: {
          kind: 'phone',
          src: '/assets/projects/label-station/mockups/ls-products.webp',
          width: 560,
          height: 1067,
          alt: 'Label Station product list on a phone, with weights and favorites',
        },
      },
      {
        title: 'An assistant that knows your labels',
        description: 'Ask for a change, a translation or a check, with your own API key or a local model.',
        image: {
          kind: 'phone',
          src: '/assets/projects/label-station/mockups/ls-assistant.webp',
          width: 560,
          height: 1067,
          alt: 'Label Station assistant on a phone, after making an allergen line bigger and checking that it fits',
        },
      },
    ],
  },
  extra: [
    {
      type: 'features',
      heading: [
        'Labels and receipts,',
        'from the same station.',
      ],
      intro: 'Switch between labels and receipts at the top of the print screen.',
      items: [
        {
          title: 'Receipts, ready to hand over',
          description: 'Pick a sale, check the receipt preview and print it on 80 or 58 mm paper.',
          image: {
            kind: 'desktop',
            src: '/assets/projects/label-station/screens/l-receipt.webp',
            width: 2880,
            height: 1800,
            alt: 'Label Station receipts screen with sales on the left and the receipt preview on the right',
          },
        },
        {
          title: 'Templates for every product',
          description: 'Food labels, jar seals, nutrition panels and carton labels, each ready to use.',
          image: {
            kind: 'desktop',
            src: '/assets/projects/label-station/screens/l-templates.webp',
            width: 2880,
            height: 1800,
            alt: 'Label Station template gallery with food labels, jar seals, nutrition panels and carton labels',
          },
        },
      ],
    },
    {
      type: 'features',
      heading: [
        'Every word in your language.',
      ],
      intro: 'Switch the language and every screen changes with it, labels included.',
      items: [
        {
          title: 'Türkçe',
          description: 'The whole station in Turkish, with Turkish label wording.',
          image: {
            kind: 'desktop',
            src: '/assets/projects/label-station/screens/l-tr.webp',
            width: 2880,
            height: 1800,
            alt: 'Label Station print screen in Turkish',
          },
        },
        {
          title: 'فارسی',
          description: 'Persian, laid out right to left from the sidebar to the label.',
          image: {
            kind: 'desktop',
            src: '/assets/projects/label-station/screens/l-fa.webp',
            width: 2880,
            height: 1800,
            alt: 'Label Station print screen in Persian, laid out right to left',
          },
        },
      ],
    },
  ],
  tour: {
    heading: [
      'A quick tour of the app.',
    ],
    intro: 'The station on the desk, and the same work on a paired phone.',
    tabs: [
      {
        label: 'Station',
        caption: 'The print screen on the Windows station.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/label-station/screens/ls-print.webp',
          width: 2880,
          height: 1800,
          alt: 'Label Station print screen on Windows with the product list, a large label preview and the number of copies',
        },
      },
      {
        label: 'Receipts',
        caption: 'Sales on the left, the receipt preview on the right.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/label-station/screens/l-receipt.webp',
          width: 2880,
          height: 1800,
          alt: 'Label Station receipts screen with sales on the left and the receipt preview on the right',
        },
      },
      {
        label: 'Templates',
        caption: 'Every label style, ready to pick.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/label-station/screens/l-templates.webp',
          width: 2880,
          height: 1800,
          alt: 'Label Station template gallery with food labels, jar seals, nutrition panels and carton labels',
        },
      },
      {
        label: 'History',
        caption: 'Every print run, with a reprint button on each row.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/label-station/screens/l-history.webp',
          width: 2880,
          height: 1800,
          alt: 'Label Station history listing each print run with its batch, who printed it and a reprint button',
        },
      },
      {
        label: 'Phone',
        caption: 'The same print screen on a paired phone.',
        image: {
          kind: 'phone',
          src: '/assets/projects/label-station/mockups/ls-phone.webp',
          width: 560,
          height: 1067,
          alt: 'Label Station on a phone, with a product chosen and 200 labels ready to print',
        },
      },
      {
        label: 'Jobs',
        caption: 'The live queue, with pause and stop.',
        image: {
          kind: 'phone',
          src: '/assets/projects/label-station/mockups/ls-jobs.webp',
          width: 560,
          height: 1067,
          alt: 'Label Station jobs screen on a phone, showing 32 of 50 labels printed with Pause and Stop',
        },
      },
      {
        label: 'Products',
        caption: 'Every product, ready to print.',
        image: {
          kind: 'phone',
          src: '/assets/projects/label-station/mockups/ls-products.webp',
          width: 560,
          height: 1067,
          alt: 'Label Station product list on a phone, with weights and favorites',
        },
      },
      {
        label: 'Assistant',
        caption: 'Changes to a label, described in plain words.',
        image: {
          kind: 'phone',
          src: '/assets/projects/label-station/mockups/ls-assistant.webp',
          width: 560,
          height: 1067,
          alt: 'Label Station assistant on a phone, after making an allergen line bigger and checking that it fits',
        },
      },
    ],
  },
  trust: {
    heading: 'Built for the shop floor.',
    body: 'Label Station keeps working on the shop network without the internet. Licence checks run offline, and products, templates and settings back up in one step.',
    badges: [
      'Works offline',
      'Offline licence',
      'Backups in one step',
    ],
  },
  closing: {
    heading: 'Ready for your next print run?',
    note: 'Version {version} · Windows x64 · Released {date}',
  },
  legal: null,
};
