/**
 * Your public profile. Edit this file to update the profile shown across the site.
 * Any link left as `undefined` is hidden automatically.
 */
export const profile = {
  name: 'Peter Chukwu',
  handle: 'peterchijioke',
  role: 'Senior Full-Stack Software Engineer · Open-Source Author',
  location: undefined as string | undefined,
  avatarUrl: 'https://github.com/peterchijioke.png',
  shortBio:
    '7+ years building scalable web, mobile, and distributed backend systems with Go, NestJS, Node.js, Next.js, React, and React Native — focused on fintech infrastructure and real-time systems.',
  bio:
    'Senior Full-Stack Software Engineer with 7+ years of experience architecting and shipping scalable web, mobile, and distributed backend systems using Go, NestJS, Node.js, Next.js, React, and React Native. Proven track record delivering end-to-end production platforms and open-source financial infrastructure across food delivery, transport, fintech, e-commerce, and marketplaces—specializing in event-driven microservices, real-time dispatch and WebSocket systems, multi-rail payout engines, double-entry accounting, and cloud CI/CD deployments.',
  focusAreas: [
    'Event-driven microservices (Go, NestJS, Node.js)',
    'Web & mobile apps (Next.js, React, React Native)',
    'Multi-rail payout engines & double-entry ledgers',
    'Real-time dispatch, WebSockets & WebRTC',
    'Marketplace tax compliance & SMS/OTP delivery',
    'Cloud CI/CD deployments',
  ],
  resumeUrl: '/Chukwu_Chijioke_Peter_Resume.pdf',
  resumeFileName: 'Chukwu_Chijioke_Peter_Resume.pdf',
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
