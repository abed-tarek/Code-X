const paths = {
  sun: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  forward: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  clock: 'M12 7v5l3.5 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  left: 'M9 20V10a5 5 0 0 1 5-5h4M5 14l4-4 4 4',
  right: 'M15 20V10a5 5 0 0 0-5-5H6M11 14l4-4 4 4',
  folder: 'M3 6.500h6l2 2.500h10v10H3Z',
  file: 'M6 3h8l4 4v14H6ZM14 3v4h4',
  sound: 'M4 9.500v5h4l5 4v-13l-5 4ZM16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11',
  external: 'M14 5h5v5M19 5l-8 8M17 14v5H5V7h5',
} as const;

export type IconName = keyof typeof paths;

// These point along the reading direction, so they flip in Arabic. The robot's
// "left" and "right" are real turns and must not.
const flips: IconName[] = ['forward', 'back', 'external'];

export const Icon = ({ name, size = 20 }: { name: IconName; size?: number }) => (
  <svg
    className={flips.includes(name) ? 'icon flip' : 'icon'}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={paths[name]} />
  </svg>
);
