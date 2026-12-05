'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Category, Language, PackageInfo } from '@/data/packages';
import { PackageCard } from './PackageCard';

export function PackageExplorer({
  packages,
  categories,
}: {
  packages: PackageInfo[];
  categories: Category[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const [language, setLanguage] = useState<Language | 'All'>('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (language !== 'All' && !p.languages.includes(language)) return false;
      if (!q) return true;
      return [p.name, p.tagline, p.description, ...p.keywords].join(' ').toLowerCase().includes(q);
    });
  }, [packages, query, category, language]);

  const chip = (active: boolean) =>
    `rounded-full px-3 py-1 text-xs font-medium transition ${
      active
        ? 'bg-zinc-950 text-white dark:bg-white dark:text-ink-950'
        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-950 dark:bg-white/5 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white'
    }`;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="relative block w-full md:max-w-sm">
          <span className="sr-only">Search packages</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search packages, keywords…"
            className="h-10 w-full rounded-lg border border-zinc-200 bg-white pl-9 pr-9 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-white/10 dark:bg-ink-850 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-emerald-400/50 dark:focus:ring-emerald-400/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
        <div className="flex flex-wrap gap-2">
          {(['All', 'TypeScript', 'Go'] as const).map((l) => (
            <button key={l} type="button" onClick={() => setLanguage(l)} className={chip(language === l)}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(['All', ...categories] as const).map((c) => (
          <button key={c} type="button" onClick={() => setCategory(c)} className={chip(category === c)}>
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 text-xs text-zinc-500">
        {results.length} {results.length === 1 ? 'package' : 'packages'}
      </p>

      {results.length > 0 ? (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <PackageCard key={p.slug} pkg={p} />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-zinc-200 p-10 text-center text-sm text-zinc-500 dark:border-white/10">
          No packages match your filters.
        </div>
      )}
    </div>
  );
}
