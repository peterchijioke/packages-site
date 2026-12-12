'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CallProvider,
  useCall,
  useCallStats,
  useLocalMedia,
  useMediaDevices,
  useParticipants,
  VideoView,
  AudioView,
} from '@peterchijioke/callkit-react';
import type { Participant, PeerStats } from '@peterchijioke/callkit-core';
import {
  Activity,
  Check,
  Copy,
  Link2,
  Mic,
  MicOff,
  PhoneOff,
  Radio,
  RefreshCw,
  Server,
  Settings2,
  Users,
  Video,
  VideoOff,
} from 'lucide-react';

const DEFAULT_SIGNALING_URL =
  process.env.NEXT_PUBLIC_CALLKIT_SIGNALING_URL || 'wss://callkit-backend.onrender.com/ws';

type JoinMode = 'video' | 'audio' | 'listen';

function randomToken(len = 6): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}

function toHealthUrl(wsUrl: string): string | null {
  try {
    const parsed = new URL(wsUrl);
    const httpProto = parsed.protocol === 'wss:' ? 'https:' : 'http:';
    return `${httpProto}//${parsed.host}/health`;
  } catch {
    return null;
  }
}

interface HealthStatus {
  state: 'idle' | 'checking' | 'online' | 'offline';
  activeRooms?: number;
  uptimeSeconds?: number;
  turnStatus?: 'ok' | 'degraded' | 'stun-only';
  message?: string;
}

function StatePill({ state }: { state: string }) {
  const styles: Record<string, string> = {
    idle: 'bg-zinc-100 text-zinc-700 ring-zinc-300/60 dark:bg-white/5 dark:text-zinc-300 dark:ring-white/10',
    connecting:
      'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20',
    connected:
      'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20',
    reconnecting:
      'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20',
    disconnected:
      'bg-zinc-100 text-zinc-600 ring-zinc-300/60 dark:bg-white/5 dark:text-zinc-400 dark:ring-white/10',
    failed:
      'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs font-medium ring-1 ring-inset ${
        styles[state] ?? styles.idle
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          state === 'connected'
            ? 'bg-emerald-500'
            : state === 'connecting' || state === 'reconnecting'
              ? 'animate-pulse bg-amber-500'
              : state === 'failed'
                ? 'bg-rose-500'
                : 'bg-zinc-400'
        }`}
      />
      {state}
    </span>
  );
}

function ParticipantTile({
  participant,
  stats,
}: {
  participant: Participant;
  stats?: PeerStats | null;
}) {
  const hasVideo = Boolean(participant.videoTrack && participant.videoEnabled);
  const initials = (participant.displayName || participant.id)
    .split(/\s+/)
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const qualityStyles: Record<string, string> = {
    excellent: 'bg-emerald-950/75 text-emerald-200 ring-emerald-400/30',
    good: 'bg-amber-950/75 text-amber-200 ring-amber-400/30',
    poor: 'bg-rose-950/75 text-rose-200 ring-rose-400/40',
    frozen: 'bg-rose-950/85 text-rose-100 ring-rose-400/50',
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-sm dark:border-white/[0.08]">
      {hasVideo ? (
        <VideoView
          participant={participant}
          muted
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-zinc-900 to-zinc-950 text-zinc-200">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 font-mono text-lg font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
            {initials || 'P'}
          </div>
          <span className="text-xs text-zinc-400">
            {participant.videoTrack ? 'Camera off' : 'Audio / Listen only'}
          </span>
        </div>
      )}

      {/* Peer connection status overlay when ICE hasn't connected yet */}
      {!participant.isLocal && participant.connectionState !== 'connected' && (
        <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-center">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur ${
              participant.connectionState === 'failed'
                ? 'bg-rose-950/80 text-rose-200 ring-1 ring-rose-500/40'
                : 'bg-black/70 text-amber-200 ring-1 ring-amber-400/30'
            }`}
          >
            {participant.connectionState === 'failed'
              ? 'Media blocked by NAT/firewall — configure a TURN server on backend'
              : `Connecting media (${participant.connectionState})…`}
          </span>
        </div>
      )}

      {/* Live quality & relay telemetry pill for connected remote peers */}
      {!participant.isLocal && participant.connectionState === 'connected' && stats && (
        <div className="pointer-events-none absolute right-3 top-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ring-1 ring-inset backdrop-blur ${
              qualityStyles[stats.quality] ?? qualityStyles.excellent
            }`}
          >
            {stats.videoFrozen ? (
              'Frozen · recovering…'
            ) : (
              <>
                {stats.pathType === 'relay' ? 'TURN' : stats.pathType === 'direct' ? 'Direct' : 'ICE'}
                {stats.rttMs !== null && ` · ${stats.rttMs}ms`}
                {stats.packetLossPct !== null && stats.packetLossPct > 0 && ` · ${stats.packetLossPct}% loss`}
              </>
            )}
          </span>
        </div>
      )}

      {/* Remote audio playback */}
      {!participant.isLocal && <AudioView participant={participant} />}

      {/* Overlay badge */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 rounded-lg bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
          <span className="max-w-[160px] truncate">
            {participant.displayName || participant.id}
          </span>
          {participant.isLocal && (
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
              You
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 rounded-lg bg-black/65 px-2 py-1 text-white backdrop-blur">
          {participant.audioEnabled ? (
            <Mic className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <MicOff className="h-3.5 w-3.5 text-rose-400" />
          )}
          {participant.videoEnabled ? (
            <Video className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <VideoOff className="h-3.5 w-3.5 text-zinc-400" />
          )}
          {!participant.isLocal && (
            <span
              title={`Peer connection: ${participant.connectionState}`}
              className={`ml-0.5 h-2 w-2 rounded-full ${
                participant.connectionState === 'connected'
                  ? 'bg-emerald-400'
                  : participant.connectionState === 'failed'
                    ? 'bg-rose-400'
                    : 'bg-amber-400'
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
}

interface InnerRoomProps {
  signalingUrl: string;
  onChangeSignalingUrl: (next: string) => void;
  initialRoomId: string;
}

function CallKitInnerRoom({
  signalingUrl,
  onChangeSignalingUrl,
  initialRoomId,
}: InnerRoomProps) {
  const { state, roomId, error, join, leave } = useCall();
  const { getPeerStats } = useCallStats();
  const { audioEnabled, videoEnabled, toggleAudio, toggleVideo } = useLocalMedia();
  const {
    audioInputs,
    videoInputs,
    audioOutputs,
    selectedDevices,
    switchAudioInput,
    switchVideoInput,
    setAudioOutput,
  } = useMediaDevices();
  const { participants, remoteParticipants } = useParticipants();

  const [roomInput, setRoomInput] = useState(initialRoomId);
  const [displayName, setDisplayName] = useState('Guest');
  const [token, setToken] = useState('');
  const [joinMode, setJoinMode] = useState<JoinMode>('video');
  const [urlDraft, setUrlDraft] = useState(signalingUrl);
  const [showSettings, setShowSettings] = useState(false);
  const [showDevices, setShowDevices] = useState(false);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);
  const [health, setHealth] = useState<HealthStatus>({ state: 'idle' });

  useEffect(() => {
    setDisplayName(`Guest-${randomToken(4).toUpperCase()}`);
  }, []);

  useEffect(() => {
    setUrlDraft(signalingUrl);
  }, [signalingUrl]);

  const checkServerHealth = useCallback(async (targetWsUrl: string) => {
    const healthUrl = toHealthUrl(targetWsUrl);
    if (!healthUrl) {
      setHealth({ state: 'offline', message: 'Invalid WebSocket URL' });
      return;
    }
    setHealth({ state: 'checking', message: 'Checking server (Render free tier may take ~20s to wake)...' });
    try {
      const res = await fetch(healthUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as {
        activeRooms?: number;
        uptimeSeconds?: number;
        turn?: { status?: 'ok' | 'degraded' | 'stun-only' };
      };
      setHealth({
        state: 'online',
        activeRooms: data.activeRooms ?? 0,
        uptimeSeconds: data.uptimeSeconds ?? 0,
        turnStatus: data.turn?.status,
      });
    } catch (err) {
      setHealth({
        state: 'offline',
        message: err instanceof Error ? err.message : 'Unable to reach signaling server',
      });
    }
  }, []);

  useEffect(() => {
    void checkServerHealth(signalingUrl);
  }, [signalingUrl, checkServerHealth]);

  const isInCall = state === 'connected' || state === 'connecting' || state === 'reconnecting';

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRoom = roomInput.trim().replace(/\s+/g, '-');
    if (!cleanRoom) return;
    setJoinError(null);

    const media =
      joinMode === 'video'
        ? { audio: true, video: true }
        : joinMode === 'audio'
          ? { audio: true, video: false }
          : false;

    try {
      await join({
        roomId: cleanRoom,
        peerId: `peer-${randomToken(8)}`,
        displayName: displayName.trim() || 'Guest',
        token: token.trim() || undefined,
        media,
      });
    } catch (err) {
      setJoinError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleCopyInvite = async () => {
    const targetRoom = roomId || roomInput.trim();
    if (!targetRoom || typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('room', targetRoom);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleApplyUrl = () => {
    const trimmed = urlDraft.trim();
    if (trimmed) {
      onChangeSignalingUrl(trimmed);
    }
  };

  const gridClass = useMemo(() => {
    if (participants.length <= 1) return 'grid-cols-1 max-w-2xl mx-auto';
    if (participants.length === 2) return 'grid-cols-1 md:grid-cols-2';
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
  }, [participants.length]);

  const activeError = joinError || error?.message || null;

  return (
    <div className="space-y-6">
      {/* Status & Server Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-zinc-50/80 px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.02]">
        <div className="flex flex-wrap items-center gap-3">
          <StatePill state={state} />
          <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <Server className="h-3.5 w-3.5" />
            <code className="font-mono text-zinc-900 dark:text-zinc-200">{signalingUrl}</code>
          </div>
          {health.state === 'online' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[11px] text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              <Activity className="h-3 w-3" /> online · {health.activeRooms} active room
              {health.activeRooms === 1 ? '' : 's'}
              {health.turnStatus === 'ok' && ' · TURN'}
              {health.turnStatus === 'degraded' && ' · TURN degraded'}
              {health.turnStatus === 'stun-only' && ' · STUN only'}
            </span>
          )}
          {health.state === 'checking' && (
            <span className="inline-flex items-center gap-1 text-xs text-amber-600 dark:text-amber-300">
              <RefreshCw className="h-3 w-3 animate-spin" /> Checking server…
            </span>
          )}
          {health.state === 'offline' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">
              Server unreachable
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void checkServerHealth(signalingUrl)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${health.state === 'checking' ? 'animate-spin' : ''}`} />
            Ping
          </button>
          <button
            type="button"
            disabled={isInCall}
            onClick={() => setShowSettings((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
          >
            <Settings2 className="h-3.5 w-3.5" />
            Server URL
          </button>
        </div>
      </div>

      {/* Collapsible Server URL Editor */}
      {showSettings && !isInCall && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
          <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Signaling WebSocket URL (local or Render deployment)
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={urlDraft}
              onChange={(e) => setUrlDraft(e.target.value)}
              placeholder="wss://callkit-backend.onrender.com/ws"
              className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-900 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-ink-950 dark:text-white"
            />
            <button
              type="button"
              onClick={handleApplyUrl}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-emerald-500"
            >
              Apply URL
            </button>
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            Default comes from <code className="font-mono">NEXT_PUBLIC_CALLKIT_SIGNALING_URL</code>{' '}
            (defaults to <code className="font-mono">wss://callkit-backend.onrender.com/ws</code>).
          </p>
        </div>
      )}

      {/* Error Banner */}
      {activeError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
          <strong className="font-semibold">Call error:</strong> {activeError}
        </div>
      )}

      {/* Lobby Form OR Active Room */}
      {!isInCall ? (
        <form
          onSubmit={(e) => void handleJoin(e)}
          className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/[0.08] dark:bg-white/[0.02]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">Join a Test Room</h2>
              <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                Open this page in two tabs (or share the invite link) with the same Room ID to test live WebRTC media.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyInvite()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/[0.06]"
            >
              {copiedInvite ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Link2 className="h-3.5 w-3.5" />}
              {copiedInvite ? 'Invite link copied!' : 'Copy invite link'}
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">Room ID</label>
              <div className="mt-1.5 flex gap-2">
                <input
                  type="text"
                  required
                  value={roomInput}
                  onChange={(e) => setRoomInput(e.target.value)}
                  placeholder="demo-room"
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-sm text-zinc-950 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-ink-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setRoomInput(`room-${randomToken(5)}`)}
                  className="shrink-0 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.06]"
                >
                  Random
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Alice"
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-ink-950 dark:text-white"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">Media Mode</label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'video', label: 'Video + Mic' },
                    { id: 'audio', label: 'Audio Only' },
                    { id: 'listen', label: 'Watch Only' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setJoinMode(m.id)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                      joinMode === m.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                        : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/[0.04]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Room Token <span className="text-zinc-400">(optional)</span>
              </label>
              <input
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Leave blank if server is in open demo mode"
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-ink-950 dark:text-white"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-zinc-500">
              Tip: Use <strong className="font-medium text-zinc-700 dark:text-zinc-300">Watch Only</strong> in a
              second tab if your webcam can only be opened by one tab at a time.
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-500"
            >
              <Radio className="h-4 w-4" />
              Join Call
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          {/* Active Room Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-semibold text-zinc-950 dark:text-white">
                #{roomId}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-white/5 dark:text-zinc-300">
                <Users className="h-3.5 w-3.5" /> {participants.length} participant
                {participants.length === 1 ? '' : 's'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyInvite()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/[0.06]"
            >
              {copiedInvite ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedInvite ? 'Copied invite link' : 'Copy invite link'}
            </button>
          </div>

          {/* Video Grid */}
          <div className={`grid gap-4 ${gridClass}`}>
            {participants.map((p) => (
              <ParticipantTile key={p.id} participant={p} stats={p.isLocal ? null : getPeerStats(p.id)} />
            ))}
          </div>

          {remoteParticipants.length === 0 && (
            <p className="text-center text-xs text-zinc-500">
              Waiting for others to join <code className="font-mono">#{roomId}</code> — open the invite link in
              another browser tab or device to test peer-to-peer WebRTC!
            </p>
          )}

          {/* Call Control Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-zinc-200 bg-white p-3 dark:border-white/[0.08] dark:bg-white/[0.02]">
            <button
              type="button"
              onClick={toggleAudio}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                audioEnabled
                  ? 'border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]'
                  : 'bg-rose-600 text-white hover:bg-rose-500'
              }`}
            >
              {audioEnabled ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              {audioEnabled ? 'Mute' : 'Unmute'}
            </button>

            <button
              type="button"
              onClick={toggleVideo}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                videoEnabled
                  ? 'border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]'
                  : 'bg-zinc-800 text-white hover:bg-zinc-700 dark:bg-zinc-700'
              }`}
            >
              {videoEnabled ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              {videoEnabled ? 'Stop Cam' : 'Start Cam'}
            </button>

            <button
              type="button"
              onClick={() => setShowDevices((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]"
            >
              <Settings2 className="h-4 w-4" />
              Devices
            </button>

            <button
              type="button"
              onClick={() => void leave()}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-rose-500"
            >
              <PhoneOff className="h-4 w-4" />
              Leave
            </button>
          </div>

          {/* Device Switcher */}
          {showDevices && (
            <div className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:grid-cols-3 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">Microphone</label>
                <select
                  value={selectedDevices.audioInputId ?? ''}
                  onChange={(e) => void switchAudioInput(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs text-zinc-900 dark:border-white/10 dark:bg-ink-950 dark:text-white"
                >
                  {audioInputs.length === 0 && <option value="">No microphones detected</option>}
                  {audioInputs.map((d) => (
                    <option key={d.deviceId} value={d.deviceId}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">Camera</label>
                <select
                  value={selectedDevices.videoInputId ?? ''}
                  onChange={(e) => void switchVideoInput(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs text-zinc-900 dark:border-white/10 dark:bg-ink-950 dark:text-white"
                >
                  {videoInputs.length === 0 && <option value="">No cameras detected</option>}
                  {videoInputs.map((d) => (
                    <option key={d.deviceId} value={d.deviceId}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">Speaker</label>
                <select
                  value={selectedDevices.audioOutputId ?? ''}
                  onChange={(e) => setAudioOutput(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs text-zinc-900 dark:border-white/10 dark:bg-ink-950 dark:text-white"
                >
                  {audioOutputs.length === 0 && <option value="">Default speaker</option>}
                  {audioOutputs.map((d) => (
                    <option key={d.deviceId} value={d.deviceId}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CallKitDemo({ initialRoomId = 'callkit-demo' }: { initialRoomId?: string }) {
  const [signalingUrl, setSignalingUrl] = useState(DEFAULT_SIGNALING_URL);

  return (
    <CallProvider signalingUrl={signalingUrl}>
      <CallKitInnerRoom
        signalingUrl={signalingUrl}
        onChangeSignalingUrl={setSignalingUrl}
        initialRoomId={initialRoomId}
      />
    </CallProvider>
  );
}
