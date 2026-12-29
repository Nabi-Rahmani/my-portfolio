/** DATA — Cascade landing page catalog entry. */

import type { AppLanding } from '@/features/projects/domain/landing';

export const cascadeLanding: AppLanding = {
  slug: 'cascade',
  name: 'Cascade',
  line: 'A studio for coding agents, for macOS and Windows',
  cardStatus: 'In development',
  icon: {
    svg: '/assets/projects/cascade/icon.svg',
  },
  accent: '#6F98F5',
  wall: 'radial-gradient(60% 70% at 14% 14%,#CFE0FF 0%,rgba(207,224,255,0) 62%),radial-gradient(55% 60% at 90% 92%,#CDEEDD 0%,rgba(205,238,221,0) 62%),#EEF1F4',
  platform: 'desktop',
  action: {
    kind: 'email',
    label: 'Ask for early access',
    shortLabel: 'Early access',
    href: 'mailto:codewithnabi@gmail.com?subject=Cascade%20early%20access',
  },
  hero: {
    eyebrow: 'In development for macOS and Windows',
    headline: [
      'Run your agents like a pipeline.',
      'Come back to tested commits.',
    ],
    lead: 'Cascade is a native desktop studio for the agents you already use. Work with them live, or hand Autopilot a queue of specs.',
    meta: [
      'Runs on your machine',
      'Bring your own engine',
      'codewithnabi@gmail.com',
    ],
    desktop: 'mac',
    image: {
      kind: 'desktop',
      src: '/assets/projects/cascade/screens/cs-home.webp',
      width: 2400,
      height: 1500,
      alt: 'Cascade home board with columns for what needs you, what is working, what is next and what passed',
    },
  },
  features: {
    heading: [
      'Hand over the queue.',
      'Keep the control.',
    ],
    intro: 'Cascade runs one spec at a time and stops the moment something needs you.',
    cards: [
      {
        title: 'Self-heal when a model runs out',
        description: 'When an engine hits its limit, Autopilot moves to the next model in your list, keeps the worktree and switches back later.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/cascade/screens/cs-autopilot.webp',
          width: 2400,
          height: 1500,
          alt: 'Cascade Autopilot fixing an item after switching to a backup model, with live output below',
        },
      },
      {
        title: 'One board for the whole run',
        description: 'See what needs you, what is working, what is next and what passed, with held items explained.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/cascade/screens/cs-home.webp',
          width: 2400,
          height: 1500,
          alt: 'Cascade home board with columns for what needs you, what is working, what is next and what passed',
        },
      },
      {
        title: 'Review every item before it lands',
        description: 'Each acceptance check sits next to the diff, with its proof, so you approve with confidence.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/cascade/screens/cs-review.webp',
          width: 2400,
          height: 1559,
          alt: 'Cascade review screen with a code diff next to the acceptance checks and their proof',
        },
      },
      {
        title: 'Right there in the menu bar',
        description: 'Pause the run, switch models and check every account’s limits without opening a window.',
        fullScreen: true,
        image: {
          kind: 'desktop',
          src: '/assets/projects/cascade/screens/cs-menubar.webp',
          width: 1440,
          height: 900,
          alt: 'Cascade panel open from the macOS menu bar, showing the current run and each account’s limits',
        },
      },
    ],
  },
  extra: [
    {
      type: 'features',
      heading: [
        'Every account’s limits,',
        'one click away.',
      ],
      intro: 'The menu bar panel shows what each engine has left and switches for you when one runs out.',
      items: [
        {
          title: 'Pick the backup order',
          description: 'Choose which model takes over next, or stay on the current one for this run.',
          image: {
            kind: 'panel',
            src: '/assets/projects/cascade/screens/cs-pop-run.webp',
            width: 1400,
            height: 1260,
            alt: 'Cascade menu bar panel during a run, with the backup models listed in order',
          },
        },
        {
          title: 'Waiting, explained',
          description: 'When every account is full, Cascade says which one comes back first and carries on by itself.',
          image: {
            kind: 'panel',
            src: '/assets/projects/cascade/screens/cs-pop-wait.webp',
            width: 1400,
            height: 1260,
            alt: 'Cascade menu bar panel waiting for a model, saying which account comes back first',
          },
        },
        {
          title: 'Light or dark',
          description: 'The panel follows your system look, with the same calm layout in both.',
          image: {
            kind: 'panel',
            src: '/assets/projects/cascade/screens/cs-pop-light.webp',
            width: 1400,
            height: 1260,
            alt: 'Cascade menu bar panel in light mode with each account’s usage',
          },
        },
        {
          title: 'The same panel on Windows',
          description: 'On Windows it opens from the system tray, with the same accounts and controls.',
          image: {
            kind: 'panel',
            src: '/assets/projects/cascade/screens/cs-pop-win.webp',
            width: 1400,
            height: 1260,
            alt: 'Cascade panel opened from the Windows system tray during a run',
          },
        },
      ],
    },
    {
      type: 'list',
      heading: [
        'Made for real projects.',
      ],
      items: [
        {
          title: 'Studio and Autopilot',
          description: 'Work with an agent live in a real terminal, or hand Autopilot a queue to run on its own.',
        },
        {
          title: 'Bring your own engine',
          description: 'Claude Code, Codex, Aider and OpenCode, with the accounts you already pay for.',
        },
        {
          title: 'Quality gates',
          description: 'Lint, types and tests run after each spec, with retries and a stop when one keeps failing.',
        },
        {
          title: 'Git safety',
          description: 'Every green spec becomes its own commit, with one-click rollback.',
        },
        {
          title: 'A session map',
          description: 'Files changed, commands run, test results and commit hashes for every spec.',
        },
        {
          title: 'Native and fast',
          description: 'Built in Rust with GPUI for macOS and Windows, with keyboard shortcuts throughout.',
        },
      ],
    },
  ],
  steps: {
    heading: [
      'How Autopilot works.',
    ],
    intro: 'Five steps, run in order, for every item in the queue.',
    items: [
      {
        title: 'Decompose',
        description: 'Paste a PRD and get ordered specs.',
      },
      {
        title: 'Queue',
        description: 'Put the specs in the order you want.',
      },
      {
        title: 'Build',
        description: 'Your engine works on one spec at a time.',
      },
      {
        title: 'Check',
        description: 'Lint, types and tests, with retries.',
      },
      {
        title: 'Commit',
        description: 'Green work is committed, with rollback.',
      },
    ],
  },
  tour: {
    heading: [
      'A quick tour of the app.',
    ],
    intro: 'Your real Cascade screens, from the board to the menu bar.',
    tabs: [
      {
        label: 'Home',
        caption: 'The board for the run: what needs you, what is working and what is next.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/cascade/screens/cs-home.webp',
          width: 2400,
          height: 1500,
          alt: 'Cascade home board with columns for what needs you, what is working, what is next and what passed',
        },
      },
      {
        label: 'Autopilot',
        caption: 'Fixing an item, with the model switch explained and the live output below.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/cascade/screens/cs-autopilot.webp',
          width: 2400,
          height: 1500,
          alt: 'Cascade Autopilot fixing an item after switching to a backup model, with live output below',
        },
      },
      {
        label: 'Review',
        caption: 'Every acceptance check with its proof, next to the diff.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/cascade/screens/cs-review.webp',
          width: 2400,
          height: 1559,
          alt: 'Cascade review screen with a code diff next to the acceptance checks and their proof',
        },
      },
      {
        label: 'Menu bar',
        caption: 'The run, the active model and every limit, from the menu bar.',
        image: {
          kind: 'desktop',
          src: '/assets/projects/cascade/screens/cs-menubar.webp',
          width: 1440,
          height: 900,
          alt: 'Cascade panel open from the macOS menu bar, showing the current run and each account’s limits',
        },
      },
      {
        label: 'States',
        caption: 'How the menu bar panel looks in every state of a run.',
        image: {
          kind: 'panel',
          src: '/assets/projects/cascade/screens/cs-states2.webp',
          width: 1440,
          height: 760,
          alt: 'Four Cascade menu bar panels side by side: running, paused, every model out and needs you',
        },
      },
    ],
  },
  trust: {
    heading: 'Your code never leaves your machine.',
    body: 'Cascade runs locally and talks to the agents you already have installed. Nothing is sent anywhere by Cascade itself.',
    badges: [
      'Runs locally',
      'Bring your own engine',
      'Rollback for every spec',
    ],
  },
  closing: {
    heading: 'Want to try Cascade first?',
    note: 'Send a note and I’ll add you to the first test builds.',
  },
  legal: null,
};
