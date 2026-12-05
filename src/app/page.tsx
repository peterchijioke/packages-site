import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories, packages } from '@/data/packages';
import { profile } from '@/data/profile';
import { PackageExplorer } from '@/components/PackageExplorer';
import { ProfileCard } from '@/components/Profile';
import { PackageCard } from '@/components/PackageCard';
import { Logo } from '@/components/Logo';

export default function HomePage() {
  const callkit = packages.filter((p) => p.family === 'CallKit');
  const npmCount = packages.filter((p) => p.npm).length;
  const goCount = packages.filter((p) => p.languages.includes('Go')).length;

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6">
      {/* Hero */}
      <section className="relative pb-12 pt-16 md:pt-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.10),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.12),transparent_60%)]" />
        <Logo className="pointer-events-none absolute right-0 top-16 -z-10 hidden h-72 w-72 text-zinc-950/[0.04] dark:text-white/[0.04] lg:block" />
        <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">@{profile.handle}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white md:text-5xl">
          Open-source building blocks for payments, compliance, messaging &amp; real-time apps.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Documentation, install guides, and API references for every package by {profile.name} — published
          on npm and Go modules, open source, and fully documented.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#packages"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-ink-950 dark:hover:bg-zinc-200"
          >
            Browse packages <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            href="/about"
            className="inline-flex items-center rounded-lg border border-zinc-200 px-4 py-2 text-sm text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
          >
            About the author
          </Link>
        </div>
        <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6">
          {[
            [packages.length, 'Projects'],
            [npmCount, 'npm packages'],
            [goCount, 'Go modules'],
          ].map(([value, label]) => (
            <div key={label as string}>
              <dt className="text-xs text-zinc-500">{label}</dt>
              <dd className="mt-1 text-2xl font-semibold text-zinc-950 dark:text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ProfileCard packageCount={packages.length} />

      {/* All packages */}
      <section id="packages" className="pt-16">
        <h2 className="text-2xl font-semibold text-zinc-950 dark:text-white">All packages</h2>
        <p className="mt-1 text-sm text-zinc-500">Search and filter by category or language.</p>
        <div className="mt-6">
          <PackageExplorer packages={packages} categories={categories} />
        </div>
      </section>

      {/* CallKit family */}
      {callkit.length > 0 && (
        <section className="pt-16">
          <div className="rounded-2xl border border-violet-200 bg-violet-50/50 p-6 dark:border-violet-400/15 dark:bg-violet-400/[0.03] md:p-8">
            <p className="text-xs font-medium uppercase tracking-wider text-violet-700 dark:text-violet-300">
              Package family
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-zinc-950 dark:text-white">
              CallKit — WebRTC audio &amp; video
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              One shared call engine with a signaling server, React / Next.js bindings, and a React Native
              adapter. Mesh P2P out of the box, SFU-ready when you scale.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {callkit.map((p) => (
                <PackageCard key={p.slug} pkg={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
