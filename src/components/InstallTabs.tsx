'use client';

import { useState } from 'react';
import type { InstallOption } from '@/data/packages';
import { CopyButton } from './CopyButton';

export function InstallTabs({ options }: { options: InstallOption[] }) {
  const [active, setActive] = useState(0);
  const current = options[active];

  return (
    <div>
      <div role="tablist" className="flex gap-1">
        {options.map((opt, i) => (
          <button
            key={opt.label}
            role="tab"
            type="button"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-md px-2.5 py-1 font-mono text-xs transition ${
              i === active
                ? 'bg-zinc-900 text-white dark:bg-white/10 dark:text-white'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="mt-2 flex items-start gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-white/10 dark:bg-ink-950">
        <code className="flex-1 break-all font-mono text-[13px] leading-relaxed text-emerald-700 dark:text-emerald-300">
          <span className="select-none text-zinc-400 dark:text-zinc-600">$ </span>
          {current.command}
        </code>
        <CopyButton text={current.command} />
      </div>
    </div>
  );
}
