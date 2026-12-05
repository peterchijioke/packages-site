import Link from 'next/link';
import { profile } from '@/data/profile';
import { Logo } from './Logo';
import { GithubIcon, NpmIcon } from './icons';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Home">
          <Logo className="h-7 w-7 text-white" />
          <span className="font-mono text-sm text-zinc-300">
            <span className="text-white">{profile.handle}</span>
            <span className="text-zinc-600">/</span>packages
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/#packages" className="rounded-md px-3 py-1.5 text-zinc-400 hover:text-white">
            Packages
          </Link>
          <Link href="/about" className="rounded-md px-3 py-1.5 text-zinc-400 hover:text-white">
            About
          </Link>
          <a
            href={profile.links.npm}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="npm profile"
            className="rounded-md p-2 text-zinc-400 hover:text-white"
          >
            <NpmIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-md p-2 text-zinc-400 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-zinc-500 md:flex-row md:px-6">
        <p className="flex items-center gap-2">
          <Logo className="h-4 w-4 text-zinc-400" />
          © {new Date().getFullYear()} {profile.name}. Open-source packages released under their respective
          licenses.
        </p>
        <div className="flex gap-4">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">
            GitHub
          </a>
          <a href={profile.links.npm} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">
            npm
          </a>
        </div>
      </div>
    </footer>
  );
}
