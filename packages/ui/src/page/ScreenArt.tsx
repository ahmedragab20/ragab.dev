import type { ReactNode } from "react";

/** The pictures on the keyboard's screen: each project's own mark. */
const ART = {
  /** The letter Sad, never with a dot above it. */
  sawt: (
    <g fill="none" stroke="var(--on-night)" strokeWidth="13" strokeLinejoin="round">
      <path d="M 62 45 A 15 15 0 0 1 77 30 H 95 A 15 15 0 0 1 110 45 A 15 15 0 0 1 95 60 H 62 Z" />
      <path d="M 62 60 V 66 A 36 36 0 0 1 26 102 A 17 17 0 0 1 9 85 V 68" strokeLinecap="round" />
    </g>
  ),
  roto: (
    <g transform="scale(1.2)">
      <rect x="3" y="3" width="58" height="30" rx="9" fill="var(--roto-1)" />
      <rect x="67" y="3" width="30" height="58" rx="9" fill="var(--roto-2)" />
      <rect x="39" y="67" width="58" height="30" rx="9" fill="var(--roto-3)" />
      <rect x="3" y="39" width="30" height="58" rx="9" fill="var(--roto-4)" />
      <circle cx="50" cy="50" r="9.8" fill="var(--roto-dot)" />
    </g>
  ),
  diffing: (
    <>
      <rect x="6" y="6" width="68" height="92" rx="12" fill="var(--diffing-add)" />
      <rect x="46" y="22" width="68" height="92" rx="12" fill="var(--diffing-cut)" />
      <path
        d="M46 34 a12 12 0 0 1 12 -12 h16 v64 a12 12 0 0 1 -12 12 h-16 z"
        fill="var(--diffing-both)"
      />
      <path d="M27 36 v32 M11 52 h32 M82 72 h24" stroke="var(--night)" strokeWidth="8" />
    </>
  ),
  /** The same dialog twice, the second one mirrored for right to left. */
  gx: (
    <>
      <rect x="4" y="6" width="84" height="50" rx="9" fill="var(--on-night)" />
      <rect x="13" y="16" width="44" height="6" rx="3" fill="var(--night)" />
      <rect x="13" y="26" width="62" height="4" rx="2" fill="var(--gx-soft)" />
      <rect x="47" y="37" width="32" height="12" rx="4" fill="var(--gx-deep)" />
      <rect x="20" y="37" width="23" height="12" rx="4" fill="var(--gx-pale)" />
      <rect x="32" y="64" width="84" height="50" rx="9" fill="var(--gx-violet)" />
      <rect x="63" y="74" width="44" height="6" rx="3" fill="var(--night)" />
      <rect x="45" y="84" width="62" height="4" rx="2" fill="var(--gx-deep)" />
      <rect x="41" y="95" width="32" height="12" rx="4" fill="var(--night)" />
      <rect x="77" y="95" width="23" height="12" rx="4" fill="var(--gx-soft)" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ScreenArtName = keyof typeof ART;

export function ScreenArt({ name }: { name: ScreenArtName }) {
  return (
    <svg className="ragab-panel__art" viewBox="0 0 120 120" aria-hidden="true">
      {ART[name]}
    </svg>
  );
}
