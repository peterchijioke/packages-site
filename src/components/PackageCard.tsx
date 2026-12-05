import Link from 'next/link';
import type { Language, PackageInfo } from '@/data/packages';

const languageColor: Record<Language, string> = {
  TypeScript: 'bg-sky-400',
  Go: 'bg-cyan-300',
};

const categoryStyle: Record<string, string> = {
  Payments: 'text-emerald-300 bg-emerald-400/10 ring-emerald-400/20',
  Compliance: 'text-amber-300 bg-amber-400/10 ring-amber-400/20',
  Messaging: 'text-pink-300 bg-pink-400/10 ring-pink-400/20',
  'Real-time': 'text-violet-300 bg-violet-400/10 ring-violet-400/20',
  Platform: 'text-sky-300 bg-sky-400/10 ring-sky-400/20',
};

export function formatVersion(version: string) {
  return /^\d/.test(version) ? `v${version}` : version;
}

export function LanguageList({ languages }: { languages: Language[] }) {
  return (
    <span className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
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
        categoryStyle[category] ?? 'text-zinc-300 bg-white/5 ring-white/10'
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
      className="group flex h-full flex-col rounded-xl border border-white/[0.08] bg-ink-850 p-5 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-ink-800"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="break-all font-mono text-[15px] font-semibold text-white group-hover:text-emerald-300">
          {pkg.name}
        </h3>
        <span className="shrink-0 rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-zinc-400">
          {formatVersion(pkg.version)}
        </span>
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{pkg.tagline}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {pkg.keywords.slice(0, 4).map((k) => (
          <span key={k} className="rounded bg-white/[0.04] px-1.5 py-0.5 text-[11px] text-zinc-500">
            {k}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
        <LanguageList languages={pkg.languages} />
        <CategoryBadge category={pkg.category} />
      </div>
    </Link>
  );
}
