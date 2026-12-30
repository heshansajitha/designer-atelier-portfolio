import type { ReactNode } from "react";
import type { EmblemName } from "@config/types";

const ink = "var(--ink)";
const signal = "var(--signal)";
const link = "var(--link)";

const glyphs: Record<EmblemName, ReactNode> = {
  nodes: (
    <>
      <path d="M12 4H8a4 4 0 0 0 0 8h4zM12 12H8a4 4 0 1 0 4 4z" fill={signal} />
      <path d="M12 4h4a4 4 0 0 1 0 8h-4z" fill={link} />
      <circle cx="16" cy="16" r="4" fill={ink} />
    </>
  ),
  bezier: (
    <>
      <path d="M4 20C4 8 20 16 20 4" stroke={ink} strokeWidth="1.6" fill="none" />
      <path d="M4 20V9M20 4v11" stroke={link} strokeWidth="1" />
      <rect x="2" y="18" width="4" height="4" fill={ink} />
      <rect x="18" y="2" width="4" height="4" fill={ink} />
      <circle cx="4" cy="9" r="2" fill={signal} />
      <circle cx="20" cy="15" r="2" fill={signal} />
    </>
  ),
  calipers: (
    <>
      <path d="M2 6h20v4H2z" fill={signal} />
      <path d="M5 6v2M8 6v2M11 6v2M14 6v2M17 6v2" stroke="var(--signal-ink)" />
      <path d="M5 10v11l4-4v-7M14 10v7l4 4V10" stroke={ink} strokeWidth="1.6" fill="none" />
    </>
  ),
  tokens: (
    <>
      <rect x="3" y="3" width="8" height="8" fill={ink} />
      <rect x="13" y="3" width="8" height="8" fill={signal} />
      <rect x="3" y="13" width="8" height="8" fill={link} />
      <circle cx="17" cy="17" r="3.4" fill="none" stroke={ink} strokeWidth="1.4" />
    </>
  ),
  flow: (
    <>
      <path d="M6 6h8a4 4 0 0 1 0 8h-4a3 3 0 0 0 0 6h8" stroke={ink} strokeWidth="1.6" fill="none" />
      <rect x="2" y="3" width="6" height="6" fill={signal} />
      <circle cx="19" cy="20" r="3" fill={link} />
    </>
  ),
  type: (
    <>
      <path d="M2 20h20M2 7h20" stroke={link} strokeDasharray="2 2" />
      <path d="M5 20 11 4h2l6 16M8 14h8" stroke={ink} strokeWidth="1.8" fill="none" />
      <circle cx="12" cy="4" r="2" fill={signal} />
    </>
  ),
  cursor: (
    <>
      <circle cx="9" cy="9" r="7" fill={signal} />
      <path d="m9 9 12 5-5 2-2 5z" fill={ink} />
      <circle cx="9" cy="9" r="2" fill={link} />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 10 5-10 5L2 8z" fill={signal} />
      <path d="m2 12 10 5 10-5" stroke={ink} strokeWidth="1.6" fill="none" />
      <path d="m2 16 10 5 10-5" stroke={link} strokeWidth="1.6" fill="none" />
    </>
  ),
};

export function Emblem({ name }: { name: EmblemName }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="shrink-0">
      {glyphs[name]}
    </svg>
  );
}
