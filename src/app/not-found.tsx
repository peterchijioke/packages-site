import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
      <p className="font-mono text-sm text-emerald-400">404</p>
      <h1 className="mt-2 text-3xl font-semibold text-white">Package not found</h1>
      <p className="mt-3 text-zinc-400">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link
        href="/#packages"
        className="mt-8 rounded-lg bg-white px-4 py-2 text-sm font-medium text-ink-950 hover:bg-zinc-200"
      >
        Browse all packages
      </Link>
    </div>
  );
}
