import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { profile } from '@/data/profile';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Open-Source Packages`,
    template: `%s · ${profile.handle}/packages`,
  },
  description: `Documentation for open-source packages by ${profile.name}: payments, ledgers, compliance, messaging, and WebRTC.`,
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: {
    type: 'website',
    siteName: `${profile.handle}/packages`,
    images: [profile.avatarUrl],
  },
  twitter: { card: 'summary' },
};

export const viewport: Viewport = {
  themeColor: '#09090b',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
