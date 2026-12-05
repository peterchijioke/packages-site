/**
 * Your public profile. Edit this file to update the profile shown across the site.
 * Any link left as `undefined` is hidden automatically.
 */
export const profile = {
  name: 'Peter Chukwu',
  handle: 'peterchijioke',
  role: 'Software Engineer · Open-Source Author',
  location: undefined as string | undefined,
  avatarUrl: 'https://github.com/peterchijioke.png',
  bio:
    'I build open-source infrastructure for payments, fintech compliance, messaging, and real-time communication — with a focus on reliability, zero-dependency design, and African markets.',
  focusAreas: [
    'Payments & payouts',
    'Double-entry ledgers',
    'Tax & compliance',
    'SMS / OTP delivery',
    'WebRTC audio & video',
  ],
  links: {
    github: 'https://github.com/peterchijioke',
    npm: 'https://www.npmjs.com/~peterchijioke',
    website: undefined as string | undefined,
    x: undefined as string | undefined,
    linkedin: undefined as string | undefined,
    email: undefined as string | undefined,
  },
};

export type Profile = typeof profile;
