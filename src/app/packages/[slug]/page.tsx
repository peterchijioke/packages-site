import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Radio, Scale, Tag } from 'lucide-react';
import { getPackage, getRelated, packages } from '@/data/packages';
import { profile } from '@/data/profile';
import { extractToc, getReadme } from '@/lib/readme';
import { Markdown } from '@/components/Markdown';
import { InstallTabs } from '@/components/InstallTabs';
import { CategoryBadge, formatVersion, LanguageList, PackageCard } from '@/components/PackageCard';
import { Avatar } from '@/components/Profile';
import { GithubIcon, GoIcon, NpmIcon } from '@/components/icons';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return {};
  return {
    title: pkg.name,
    description: pkg.description,
    keywords: pkg.keywords,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: { title: pkg.name, description: pkg.tagline },
  };
}

export default async function PackagePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const readme = await getReadme(pkg.slug);
  const toc = readme ? extractToc(readme) : [];
  const related = getRelated(pkg);

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6">
      {/* Header */}
      <div className="border-b border-zinc-200 pb-8 pt-10 dark:border-white/[0.06]">
        <Link
          href="/#packages"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All packages
        </Link>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <h1 className="break-all font-mono text-2xl font-semibold text-zinc-950 dark:text-white md:text-3xl">
            {pkg.name}
          </h1>
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-xs text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
            {formatVersion(pkg.version)}
          </span>
          <CategoryBadge category={pkg.category} />
          {pkg.family && (
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-600 dark:bg-white/5 dark:text-zinc-400">
              {pkg.family} family
            </span>
          )}
          {pkg.family === 'CallKit' && (
            <Link
              href="/demo/callkit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1 text-xs font-medium text-white shadow-sm transition hover:bg-emerald-500"
            >
              <Radio className="h-3.5 w-3.5" /> Try Live Demo
            </Link>
          )}
        </div>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          {pkg.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-500">
          <LanguageList languages={pkg.languages} />
          <span className="inline-flex items-center gap-1.5">
            <Scale className="h-3.5 w-3.5" /> {pkg.license}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Avatar size={16} /> {profile.name}
          </span>
        </div>
      </div>

      <div className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[200px_minmax(0,1fr)_300px]">
        {/* Table of contents */}
        <aside className="hidden xl:block">
          {toc.length > 0 && (
            <nav className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 text-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">On this page</p>
              <ul className="space-y-1.5 border-l border-zinc-200 dark:border-white/[0.06]">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`-ml-px block border-l border-transparent py-0.5 text-zinc-500 transition hover:border-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200 ${
                        item.depth === 3 ? 'pl-6 text-[13px]' : 'pl-3'
                      }`}
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>

        {/* README */}
        <article className="min-w-0">
          <div className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
            <BookOpen className="h-4 w-4" /> Readme
          </div>
          {readme ? (
            <Markdown content={readme} repository={pkg.repository} />
          ) : (
            <p className="rounded-xl border border-dashed border-zinc-200 p-8 text-sm text-zinc-500 dark:border-white/10">
              No README yet. Run{' '}
              <code className="font-mono text-zinc-800 dark:text-zinc-300">npm run sync</code> to import it.
            </p>
          )}
        </article>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-20 lg:h-fit">
          <SidebarSection title="Install">
            <InstallTabs options={pkg.install} />
          </SidebarSection>

          <SidebarSection title="Details">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <Detail label="Version" value={formatVersion(pkg.version)} />
              <Detail label="License" value={pkg.license} />
              <Detail label="Languages" value={pkg.languages.join(', ')} />
              <Detail label="Category" value={pkg.category} />
            </dl>
            {pkg.npm && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`https://img.shields.io/npm/dm/${pkg.name}?style=flat-square&color=10b981&label=downloads`}
                alt="Monthly downloads"
                className="mt-4 h-5"
                loading="lazy"
              />
            )}
          </SidebarSection>

          <SidebarSection title="Links">
            <div className="space-y-1">
              <SidebarLink href={pkg.repository} label="Repository" Icon={GithubIcon} />
              {pkg.npm && <SidebarLink href={pkg.npm} label="npm" Icon={NpmIcon} />}
              {pkg.goModule && (
                <SidebarLink href={`https://pkg.go.dev/${pkg.goModule}`} label="pkg.go.dev" Icon={GoIcon} />
              )}
              <SidebarLink href={`${pkg.repository}/issues`} label="Issues" Icon={GithubIcon} />
            </div>
          </SidebarSection>

          <SidebarSection title="Keywords">
            <div className="flex flex-wrap gap-1.5">
              {pkg.keywords.map((k) => (
                <span
                  key={k}
                  className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-600 dark:bg-white/[0.04] dark:text-zinc-400"
                >
                  <Tag className="h-3 w-3 text-zinc-400 dark:text-zinc-600" /> {k}
                </span>
              ))}
            </div>
          </SidebarSection>

          <SidebarSection title="Author">
            <Link
              href="/about"
              className="flex items-center gap-3 rounded-lg p-1 transition hover:bg-zinc-100 dark:hover:bg-white/[0.03]"
            >
              <Avatar size={40} />
              <div>
                <div className="text-sm font-medium text-zinc-950 dark:text-white">{profile.name}</div>
                <div className="text-xs text-zinc-500">@{profile.handle}</div>
              </div>
            </Link>
          </SidebarSection>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-zinc-200 pt-10 dark:border-white/[0.06]">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            {pkg.family ? `More from the ${pkg.family} family` : 'Related packages'}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/[0.08] dark:bg-ink-900">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">{title}</h2>
      {children}
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-zinc-500">{label}</dt>
      <dd className="mt-0.5 text-zinc-800 dark:text-zinc-200">{value}</dd>
    </div>
  );
}

function SidebarLink({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.04] dark:hover:text-white"
    >
      <Icon className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
      <span className="truncate">{label}</span>
    </a>
  );
}
