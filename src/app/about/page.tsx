import type { Metadata } from 'next';
import { Download } from 'lucide-react';
import { categories, packages } from '@/data/packages';
import { profile } from '@/data/profile';
import { Avatar, profileLinks } from '@/components/Profile';
import { PackageCard } from '@/components/PackageCard';

export const metadata: Metadata = {
  title: `About ${profile.name}`,
  description: profile.bio,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 md:px-6">
      <section className="flex flex-col items-start gap-8 pb-12 pt-16 md:flex-row md:items-center">
        <Avatar size={128} />
        <div>
          <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">@{profile.handle}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
            {profile.name}
          </h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">{profile.role}</p>
          {profile.location && <p className="mt-1 text-sm text-zinc-500">{profile.location}</p>}
          <div className="mt-5 flex flex-wrap gap-2">
            {profileLinks().map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
              >
                <Icon className="h-4 w-4" /> {label}
              </a>
            ))}
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-ink-950 dark:hover:bg-zinc-200"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6 dark:border-white/[0.08] dark:bg-ink-900 md:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">About</h2>
          <p className="mt-3 leading-relaxed text-zinc-700 dark:text-zinc-300">{profile.bio}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6 dark:border-white/[0.08] dark:bg-ink-900">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Focus areas</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            {profile.focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" /> {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pt-14">
        <h2 className="text-2xl font-semibold text-zinc-950 dark:text-white">Published work</h2>
        <p className="mt-1 text-sm text-zinc-500">
          {packages.length} projects across {categories.length} areas.
        </p>
        {categories.map((cat) => {
          const items = packages.filter((p) => p.category === cat);
          if (items.length === 0) return null;
          return (
            <div key={cat} className="mt-8">
              <h3 className="mb-3 text-sm font-semibold text-zinc-600 dark:text-zinc-400">{cat}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((p) => (
                  <PackageCard key={p.slug} pkg={p} />
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
