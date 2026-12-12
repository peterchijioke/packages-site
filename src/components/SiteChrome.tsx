import Link from 'next/link';
import { profile } from '@/data/profile';
import { Logo } from './Logo';
import { GithubIcon, NpmIcon } from './icons';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-white/[0.06] dark:bg-ink-950/80">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Home">
          <Logo className="h-7 w-7 text-zinc-950 dark:text-white" />
          <span className="font-mono text-sm text-zinc-600 dark:text-zinc-300">
            <span className="font-medium text-zinc-950 dark:text-white">{profile.handle}</span>
            <span className="text-zinc-400 dark:text-zinc-600">/</span>packages
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/#packages"
            className="rounded-md px-3 py-1.5 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            Packages
          </Link>
          <Link
            href="/demo/callkit"
            className="rounded-md px-3 py-1.5 font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            Live Demo
          </Link>
          <Link
            href="/about"
            className="rounded-md px-3 py-1.5 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            About
          </Link>
          <a
            href={profile.links.npm}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="npm profile"
            className="rounded-md p-2 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <NpmIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-md p-2 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <div className="ml-1 border-l border-zinc-200 pl-1 dark:border-white/10">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-zinc-200 dark:border-white/[0.06]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-zinc-500 md:flex-row md:px-6">
        <p className="flex items-center gap-2">
          <Logo className="h-4 w-4 text-zinc-700 dark:text-zinc-400" />
          © {new Date().getFullYear()} {profile.name}. Open-source packages released under their respective
          licenses.
        </p>
        <div className="flex gap-4">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-300"
          >
            GitHub
          </a>
          <a
            href={profile.links.npm}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-300"
          >
            npm
          </a>
        </div>
      </div>
    </footer>
  );
}
