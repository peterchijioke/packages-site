import Link from 'next/link';
import { Download, Globe, Linkedin, Mail, MapPin, Twitter } from 'lucide-react';
import { profile } from '@/data/profile';
import { GithubIcon, NpmIcon } from './icons';

export function profileLinks() {
  const { links } = profile;
  return [
    links.github && { label: 'GitHub', href: links.github, Icon: GithubIcon },
    links.npm && { label: 'npm', href: links.npm, Icon: NpmIcon },
    links.website && { label: 'Website', href: links.website, Icon: Globe },
    links.x && { label: 'X', href: links.x, Icon: Twitter },
    links.linkedin && { label: 'LinkedIn', href: links.linkedin, Icon: Linkedin },
    links.email && { label: 'Email', href: `mailto:${links.email}`, Icon: Mail },
  ].filter(Boolean) as { label: string; href: string; Icon: typeof GithubIcon }[];
}

export function Avatar({ size = 96 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={profile.avatarUrl}
      alt={profile.name}
      width={size}
      height={size}
      className="rounded-full border border-zinc-200 bg-zinc-100 object-cover dark:border-white/10 dark:bg-ink-800"
      style={{ width: size, height: size }}
    />
  );
}

export function ProfileCard({ packageCount }: { packageCount: number }) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-6 shadow-sm dark:border-white/[0.08] dark:from-ink-850 dark:to-ink-900 dark:shadow-none md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <Avatar size={88} />
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Author
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-zinc-950 dark:text-white">{profile.name}</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            @{profile.handle} · {profile.role}
            {profile.location && (
              <span className="ml-2 inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {profile.location}
              </span>
            )}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {profile.shortBio}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {profileLinks().map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </a>
            ))}
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:bg-emerald-400/15"
              >
                <Download className="h-3.5 w-3.5" /> Download CV
              </a>
            )}
            <Link
              href="/about"
              className="inline-flex items-center rounded-lg px-3 py-1.5 text-xs text-emerald-700 hover:text-emerald-600 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              Full profile →
            </Link>
          </div>
        </div>
        <div className="flex gap-6 border-t border-zinc-200 pt-4 dark:border-white/[0.06] md:flex-col md:gap-3 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <Stat value={packageCount} label="Projects" />
          <Stat value="MIT" label="License" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <div>
      <div className="text-xl font-semibold text-zinc-950 dark:text-white">{value}</div>
      <div className="text-xs text-zinc-500">{label}</div>
    </div>
  );
}
