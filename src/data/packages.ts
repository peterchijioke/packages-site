export type Language = 'TypeScript' | 'Go';

export type Category =
  | 'Payments'
  | 'Compliance'
  | 'Messaging'
  | 'Real-time'
  | 'Platform';

export interface InstallOption {
  label: string;
  command: string;
}

export interface PackageInfo {
  /** URL segment: /packages/<slug> */
  slug: string;
  /** Published package name (npm name, Go module path, or project name). */
  name: string;
  version: string;
  tagline: string;
  description: string;
  category: Category;
  languages: Language[];
  keywords: string[];
  install: InstallOption[];
  /** Folder name next to this site, used by `npm run sync` to copy the README. */
  sourceDir: string;
  repository: string;
  npm?: string;
  goModule?: string;
  family?: string;
  license: string;
}

const GH = 'https://github.com/peterchijioke';
const NPM = 'https://www.npmjs.com/package';

export const packages: PackageInfo[] = [
  {
    slug: 'omni-payout',
    name: '@peterchijioke/omni-payout',
    version: '1.8.0',
    tagline: 'Unified multi-rail payout engine with failover and health routing.',
    description:
      'Unified multi-rail marketplace payout and transfer engine bridging Stripe Connect (US/Europe) and Flutterwave / NIP bank transfers & Mobile Money (Africa), with float-aware failover, circuit breaking, idempotent retries, and normalized webhooks.',
    category: 'Payments',
    languages: ['TypeScript', 'Go'],
    keywords: ['payout', 'stripe-connect', 'flutterwave', 'mobile-money', 'nip-transfer', 'fintech'],
    install: [
      { label: 'npm', command: 'npm install @peterchijioke/omni-payout' },
      { label: 'pnpm', command: 'pnpm add @peterchijioke/omni-payout' },
      { label: 'yarn', command: 'yarn add @peterchijioke/omni-payout' },
      { label: 'go', command: 'go get github.com/peterchijioke/omni-payout' },
    ],
    sourceDir: 'omni-payout',
    repository: `${GH}/omni-payout`,
    npm: `${NPM}/@peterchijioke/omni-payout`,
    goModule: 'github.com/peterchijioke/omni-payout',
    license: 'MIT',
  },
  {
    slug: 'marketplace-ledger-engine',
    name: '@peterchijioke/marketplace-ledger-engine',
    version: '1.0.2',
    tagline: 'Double-entry accounting and multi-split fund distribution.',
    description:
      'Fault-tolerant double-entry accounting and multi-split fund distribution engine for marketplaces, platforms, and fintechs — commissions, escrow, reversals, and balanced journals.',
    category: 'Payments',
    languages: ['TypeScript', 'Go'],
    keywords: ['ledger', 'double-entry', 'accounting', 'marketplace', 'payment-splits', 'escrow'],
    install: [
      { label: 'npm', command: 'npm install @peterchijioke/marketplace-ledger-engine' },
      { label: 'pnpm', command: 'pnpm add @peterchijioke/marketplace-ledger-engine' },
      { label: 'yarn', command: 'yarn add @peterchijioke/marketplace-ledger-engine' },
      { label: 'go', command: 'go get github.com/peterchijioke/marketplace-ledger-engine' },
    ],
    sourceDir: 'marketplace-ledger-engine',
    repository: `${GH}/marketplace-ledger-engine`,
    npm: `${NPM}/@peterchijioke/marketplace-ledger-engine`,
    goModule: 'github.com/peterchijioke/marketplace-ledger-engine',
    license: 'MIT',
  },
  {
    slug: 'marketplace-w9-compliance',
    name: '@peterchijioke/marketplace-w9-compliance',
    version: '1.0.6',
    tagline: 'IRS Form W-9 collection, TIN encryption, and payout guards.',
    description:
      'Turnkey IRS Form W-9 collection and validation, AES-256-GCM TIN encryption, Avalara Track1099 webhook verification, substitute W-9 generation, and payout compliance guards for marketplaces.',
    category: 'Compliance',
    languages: ['TypeScript', 'Go'],
    keywords: ['w9', '1099', 'track1099', 'tax-compliance', 'tin-encryption', 'stripe-connect'],
    install: [
      { label: 'npm', command: 'npm install @peterchijioke/marketplace-w9-compliance' },
      { label: 'pnpm', command: 'pnpm add @peterchijioke/marketplace-w9-compliance' },
      { label: 'yarn', command: 'yarn add @peterchijioke/marketplace-w9-compliance' },
      { label: 'go', command: 'go get github.com/peterchijioke/marketplace-w9-compliance' },
    ],
    sourceDir: 'marketplace-w9-compliance',
    repository: `${GH}/marketplace-w9-compliance`,
    npm: `${NPM}/@peterchijioke/marketplace-w9-compliance`,
    goModule: 'github.com/peterchijioke/marketplace-w9-compliance',
    license: 'MIT',
  },
  {
    slug: 'afro-relay',
    name: 'afro-relay',
    version: '0.2.2',
    tagline: 'SMS & OTP failover router with telco-aware circuit breaking.',
    description:
      "Zero-dependency multi-provider SMS & OTP failover router with telco-aware circuit breaking for African messaging APIs (Termii, Sendchamp, Africa's Talking, Twilio, Meta WhatsApp).",
    category: 'Messaging',
    languages: ['TypeScript'],
    keywords: ['sms', 'otp', 'termii', 'africas-talking', 'whatsapp', 'failover'],
    install: [
      { label: 'npm', command: 'npm install afro-relay' },
      { label: 'pnpm', command: 'pnpm add afro-relay' },
      { label: 'yarn', command: 'yarn add afro-relay' },
    ],
    sourceDir: 'afro-relay',
    repository: `${GH}/afro-relay`,
    npm: `${NPM}/afro-relay`,
    license: 'MIT',
  },
  {
    slug: 'callkit-core',
    name: '@peterchijioke/callkit-core',
    version: '0.1.0',
    tagline: 'Framework-agnostic, SFU-ready WebRTC call engine.',
    description:
      'Framework-agnostic, SFU-ready WebRTC audio and video call engine with transport-agnostic signaling, pluggable media transports, and full audio/video device controls.',
    category: 'Real-time',
    languages: ['TypeScript'],
    keywords: ['webrtc', 'video-call', 'audio-call', 'sfu', 'signaling'],
    install: [
      { label: 'npm', command: 'npm install @peterchijioke/callkit-core' },
      { label: 'pnpm', command: 'pnpm add @peterchijioke/callkit-core' },
      { label: 'yarn', command: 'yarn add @peterchijioke/callkit-core' },
    ],
    sourceDir: 'callkit-core',
    repository: `${GH}/callkit-core`,
    npm: `${NPM}/@peterchijioke/callkit-core`,
    family: 'CallKit',
    license: 'MIT',
  },
  {
    slug: 'callkit-server',
    name: '@peterchijioke/callkit-server',
    version: '0.1.0',
    tagline: 'WebRTC signaling & room server with SFU hooks.',
    description:
      'Standalone Node.js WebRTC signaling and room management backend with WebSocket support, auth hooks, dynamic ICE/TURN provisioning, rate limiting, and SFU orchestration hooks.',
    category: 'Real-time',
    languages: ['TypeScript'],
    keywords: ['webrtc', 'signaling-server', 'websocket', 'sfu', 'node'],
    install: [
      { label: 'npm', command: 'npm install @peterchijioke/callkit-server' },
      { label: 'pnpm', command: 'pnpm add @peterchijioke/callkit-server' },
      { label: 'yarn', command: 'yarn add @peterchijioke/callkit-server' },
    ],
    sourceDir: 'callkit-server',
    repository: `${GH}/callkit-server`,
    npm: `${NPM}/@peterchijioke/callkit-server`,
    family: 'CallKit',
    license: 'MIT',
  },
  {
    slug: 'callkit-react',
    name: '@peterchijioke/callkit-react',
    version: '0.1.0',
    tagline: 'React & Next.js hooks and components for CallKit.',
    description:
      'SSR-safe React and Next.js App Router hooks (useCall, useLocalMedia, useMediaDevices, useParticipants) and headless <VideoView> / <AudioView> components for CallKit.',
    category: 'Real-time',
    languages: ['TypeScript'],
    keywords: ['webrtc', 'react', 'nextjs', 'hooks', 'video-call'],
    install: [
      { label: 'npm', command: 'npm install @peterchijioke/callkit-core @peterchijioke/callkit-react' },
      { label: 'pnpm', command: 'pnpm add @peterchijioke/callkit-core @peterchijioke/callkit-react' },
      { label: 'yarn', command: 'yarn add @peterchijioke/callkit-core @peterchijioke/callkit-react' },
    ],
    sourceDir: 'callkit-react',
    repository: `${GH}/callkit-react`,
    npm: `${NPM}/@peterchijioke/callkit-react`,
    family: 'CallKit',
    license: 'MIT',
  },
  {
    slug: 'callkit-react-native',
    name: '@peterchijioke/callkit-react-native',
    version: '0.1.0',
    tagline: 'React Native adapter, hooks, and video view for CallKit.',
    description:
      'React Native adapter for react-native-webrtc with hooks, front/back camera flipping, speakerphone routing, and a <NativeVideoView> wrapper for CallKit.',
    category: 'Real-time',
    languages: ['TypeScript'],
    keywords: ['webrtc', 'react-native', 'react-native-webrtc', 'video-call', 'mobile'],
    install: [
      {
        label: 'npm',
        command:
          'npm install @peterchijioke/callkit-core @peterchijioke/callkit-react-native react-native-webrtc',
      },
      {
        label: 'yarn',
        command:
          'yarn add @peterchijioke/callkit-core @peterchijioke/callkit-react-native react-native-webrtc',
      },
    ],
    sourceDir: 'callkit-react-native',
    repository: `${GH}/callkit-react-native`,
    npm: `${NPM}/@peterchijioke/callkit-react-native`,
    family: 'CallKit',
    license: 'MIT',
  },
  {
    slug: 'tallyrail',
    name: 'tallyrail',
    version: 'MVP',
    tagline: 'Financial infrastructure platform for African MFBs and fintechs.',
    description:
      'Multi-currency double-entry core ledger, safe payment orchestration (auto-TSQ & circuit-breaking failover), and automated 3-way settlement reconciliation for microfinance banks, SACCOs, and fintechs.',
    category: 'Platform',
    languages: ['Go', 'TypeScript'],
    keywords: ['ledger', 'reconciliation', 'payments', 'microfinance', 'postgres'],
    install: [
      { label: 'git', command: 'git clone https://github.com/peterchijioke/tallyrail.git' },
      { label: 'docker', command: 'docker compose up --build' },
    ],
    sourceDir: 'tallyrail',
    repository: `${GH}/tallyrail`,
    goModule: 'github.com/peterchijioke/tallyrail',
    license: 'See repository',
  },
];

export const categories: Category[] = ['Payments', 'Compliance', 'Messaging', 'Real-time', 'Platform'];

export function getPackage(slug: string): PackageInfo | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getRelated(pkg: PackageInfo): PackageInfo[] {
  const sameFamily = pkg.family
    ? packages.filter((p) => p.family === pkg.family && p.slug !== pkg.slug)
    : [];
  if (sameFamily.length > 0) return sameFamily;
  return packages.filter((p) => p.category === pkg.category && p.slug !== pkg.slug).slice(0, 3);
}
