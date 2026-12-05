import type { SVGProps } from 'react';

/** Brand mark, traced from the original logo. Uses currentColor so it adapts to any theme. */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="14 19 172 172" fill="currentColor" role="img" aria-label="Logo" {...props}>
      <circle cx="57" cy="75" r="25" />
      <circle cx="32.5" cy="52.5" r="12.5" />
      <circle cx="141" cy="76" r="25" />
      <circle cx="112.5" cy="93.5" r="12.5" />
      <circle cx="59" cy="133" r="25" />
      <circle cx="86.5" cy="114.5" r="12.5" />
      <circle cx="143" cy="134" r="25" />
      <circle cx="167.5" cy="156.5" r="12.5" />
    </svg>
  );
}
