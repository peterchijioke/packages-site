import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Radio } from 'lucide-react';
import { CallKitDemo } from '@/components/CallKitDemo';

export const metadata: Metadata = {
  title: 'CallKit Live Demo',
  description:
    'Interactive WebRTC audio & video call playground powered by @peterchijioke/callkit-core, @peterchijioke/callkit-react, and @peterchijioke/callkit-server.',
};

export default async function CallKitDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;
  const initialRoomId = room?.trim() || 'callkit-demo';

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <Link
        href="/packages/callkit-react"
        className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to CallKit docs
      </Link>

      <div className="mt-5 border-b border-zinc-200 pb-6 dark:border-white/[0.06]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
            <Radio className="h-3 w-3" /> Live WebRTC Playground
          </span>
          <span className="font-mono text-xs text-zinc-500">v0.2.0</span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white md:text-3xl">
          CallKit Interactive Demo
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Test real-time WebRTC audio, video, mute controls, and hot-swappable media devices powered by{' '}
          <Link href="/packages/callkit-core" className="font-mono text-emerald-700 underline dark:text-emerald-300">
            @peterchijioke/callkit-core
          </Link>
          ,{' '}
          <Link href="/packages/callkit-react" className="font-mono text-emerald-700 underline dark:text-emerald-300">
            @peterchijioke/callkit-react
          </Link>
          , and{' '}
          <Link href="/packages/callkit-server" className="font-mono text-emerald-700 underline dark:text-emerald-300">
            @peterchijioke/callkit-server
          </Link>
          .
        </p>
      </div>

      <div className="mt-8">
        <CallKitDemo initialRoomId={initialRoomId} />
      </div>
    </div>
  );
}
