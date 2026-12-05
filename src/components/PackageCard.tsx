import Link from 'next/link';
import type { Language, PackageInfo } from '@/data/packages';

const languageColor: Record<Language, string> = {
  TypeScript: 'bg-sky-500 dark:bg-sky-400',
  Go: 'bg-cyan-500 dark:bg-cyan-300',
};

const categoryStyle: Record<string, string> = {
  Payments:
    'text-emerald-700 bg-emerald-50 ring-emerald-600/20 dark:text-emerald-300 dark:bg-emerald-400/10 dark:ring-emerald-400/20',
  Compliance:
    'text-amber-700 bg-amber-50 ring-amber-600/20 dark:text-amber-300 dark:bg-amber-400/10 dark:ring-amber-400/20',
  Messaging:
    'text-pink-700 bg-pink-50 ring-pink-600/20 dark:text-pink-300 dark:bg-pink-400/10 dark:ring-pink-400/20',
  'Real-time':
    'text-violet-700 bg-violet-50 ring-violet-600/20 dark:text-violet-300 dark:bg-violet-400/10 dark:ring-violet-400/20',
  Platform:
    'text-sky-700 bg-sky-50 ring-sky-600/20 dark:text-sky-300 dark:bg-sky-400/10 dark:ring-sky-400/20',
};

export function formatVersion(version: string) {
  return /^\d/.test(version) ? `v${version}` : version;
}

export function LanguageList({ languages }: { languages: Language[] }) {
  return (
    <span className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
      {languages.map((lang) => (
        <span key={lang} className="inline-flex items-center gap-1.5">
          <span className={`h-2.5 w-2.5 rounded-full ${languageColor[lang]}`} />
          {lang}
        </span>
      ))}
    </span>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${
        categoryStyle[category] ??
        'bg-zinc-100 text-zinc-700 ring-zinc-300 dark:bg-white/5 dark:text-zinc-300 dark:ring-white/10'
      }`}
    >
      {category}
    </span>
  );
}

export function PackageCard({ pkg }: { pkg: PackageInfo }) {
  return (
    <Link
      href={`/packages/${pkg.slug}`}
      className="group flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow dark:border-white/[0.08] dark:bg-ink-850 dark:shadow-none dark:hover:border-white/20 dark:hover:bg-ink-800"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="break-all font-mono text-[15px] font-semibold text-zinc-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
          {pkg.name}
        </h3>
        <span className="shrink-0 rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-white/5 dark:text-zinc-400">
          {formatVersion(pkg.version)}
        </span>
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{pkg.tagline}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {pkg.keywords.slice(0, 4).map((k) => (
          <span
            key={k}
            className="rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] text-zinc-600 dark:bg-white/[0.04] dark:text-zinc-500"
          >
            {k}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-white/[0.06]">
        <LanguageList languages={pkg.languages} />
        <CategoryBadge category={pkg.category} />
      </div>
    </Link>
  );
}
