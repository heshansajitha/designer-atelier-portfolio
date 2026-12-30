"use client";

import { useState } from "react";
import type { Swatch, TypographyPairing } from "@config/types";
import { contrastRatio, wcagRating } from "@/lib/contrast";

const stacks = { serif: "var(--font-display)", sans: "var(--font-sans)", mono: "var(--font-mono)" };

export function Swatches({ palette, detailed = false }: { palette: Swatch[]; detailed?: boolean }) {
  const [copied, setCopied] = useState("");
  const copy = async (swatch: Swatch) => {
    try {
      await navigator.clipboard.writeText(swatch.hex);
      setCopied(swatch.name);
      window.setTimeout(() => setCopied(""), 1600);
    } catch {
      window.prompt("Copy", swatch.hex);
    }
  };
  return (
    <ul className={detailed ? "grid grid-cols-2 gap-3 sm:grid-cols-4" : "flex flex-wrap gap-x-4 gap-y-2"}>
      {palette.map((swatch) => {
        const ratio = contrastRatio(swatch.on, swatch.hex);
        return (
          <li key={swatch.name} className="min-w-0">
            <button type="button" onClick={() => copy(swatch)} className={`text-left ${detailed ? "w-full" : "flex items-center gap-2"}`} aria-label={`Copy ${swatch.name} ${swatch.hex}`}>
              <span
                className={`flex shrink-0 items-end border border-line ${detailed ? "h-24 w-full p-2 text-lg font-bold" : "h-7 w-7 justify-center text-[11px] font-bold"}`}
                style={{ background: swatch.hex, color: swatch.on }}
              >
                Aa
              </span>
              <span className="block min-w-0">
                <span className={`block text-xs font-semibold ${detailed ? "mt-1.5" : ""}`}>{swatch.name}</span>
                <span className="mono block text-[11px] text-muted" aria-live="polite">
                  {copied === swatch.name ? <span className="hl">Copied</span> : `${swatch.hex} · ${wcagRating(ratio)} ${ratio.toFixed(1)}`}
                </span>
                {detailed && swatch.pantone ? <span className="mono block text-[11px] text-muted">PMS {swatch.pantone}</span> : null}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function DesignDNA({
  palette,
  typography,
  spacing,
}: {
  palette: Swatch[];
  typography?: TypographyPairing;
  spacing: { token: string; value: number }[];
}) {
  return (
    <div className="space-y-10">
      {palette.length ? (
        <div>
          <h3 className="rail-label mb-3">Colour and contrast</h3>
          <Swatches palette={palette} detailed />
        </div>
      ) : null}
      {typography ? (
        <div className="border-t border-line pt-5">
          <h3 className="rail-label mb-3">Type specimen</h3>
          <p className="text-[clamp(2rem,6vw,3.5rem)] leading-tight" style={{ fontFamily: stacks[typography.headingStack ?? "serif"] }}>
            Ag Hh Rr 0123
          </p>
          <p className="mt-2 max-w-xl text-soft" style={{ fontFamily: stacks[typography.bodyStack ?? "sans"] }}>
            The quick brown fox jumps over the lazy dog. Totals, dates and states stay legible.
          </p>
          <p className="mono mt-2 text-xs text-muted">
            Heading: {typography.heading} / Body: {typography.body}
          </p>
        </div>
      ) : null}
      {spacing.length ? (
        <div className="border-t border-line pt-5">
          <h3 className="rail-label mb-3">Spacing tokens</h3>
          <ul className="space-y-2">
            {spacing.map((item) => (
              <li key={item.token} className="flex items-center gap-3">
                <span className="mono w-28 shrink-0 text-xs">{item.token}</span>
                <span className="h-3 bg-signal" style={{ width: item.value }} />
                <span className="mono text-xs text-muted">{item.value}px</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
