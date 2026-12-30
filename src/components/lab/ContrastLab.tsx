"use client";

import { useState } from "react";
import { faRightLeft } from "@fortawesome/free-solid-svg-icons";
import { contrastRatio, parseHex, wcagRating } from "@/lib/contrast";
import { Icon } from "../ui/Icon";

const full = (hex: string) => {
  const rgb = parseHex(hex);
  return rgb ? `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}` : "#000000";
};

export function ContrastLab() {
  const [foreground, setForeground] = useState("#141413");
  const [background, setBackground] = useState("#F7F5F0");
  const valid = Boolean(parseHex(foreground) && parseHex(background));
  const ratio = contrastRatio(foreground, background);
  const fields = [
    { label: "Foreground", value: foreground, set: setForeground },
    { label: "Background", value: background, set: setBackground },
  ];
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="min-w-0 space-y-4">
        {fields.map((field) => (
          <div key={field.label} className="flex items-end gap-3">
            <input type="color" value={full(field.value)} onChange={(e) => field.set(e.target.value)} aria-label={`${field.label} picker`} className="h-11 w-11 shrink-0 cursor-pointer bg-transparent" />
            <label className="min-w-0 flex-1">
              <span className="rail-label">{field.label}</span>
              <input className="field mono" value={field.value} onChange={(e) => field.set(e.target.value)} spellCheck={false} />
            </label>
          </div>
        ))}
        <button
          type="button"
          className="btn"
          onClick={() => {
            setForeground(background);
            setBackground(foreground);
          }}
        >
          <Icon icon={faRightLeft} /> Swap
        </button>
        <div aria-live="polite">
          {valid ? (
            <>
              <p className="mono text-5xl font-semibold">{ratio.toFixed(2)}:1</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {[
                  ["AA body", 4.5],
                  ["AAA body", 7],
                  ["AA large", 3],
                  ["UI parts", 3],
                ].map(([label, minimum]) => (
                  <li key={label} className={ratio >= Number(minimum) ? "hl text-sm" : "tag line-through"}>
                    {label} {ratio >= Number(minimum) ? "pass" : "fail"}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-muted">Enter two valid hex values.</p>
          )}
        </div>
      </div>
      <div className="min-w-0 border border-line p-6" style={valid ? { color: full(foreground), background: full(background) } : undefined}>
        <p className="display text-4xl">Readable at every size</p>
        <p className="mt-3">Body copy at sixteen pixels carries most of an interface.</p>
        <p className="mt-3 text-xs">Caption and helper text at twelve pixels.</p>
        <p className="mono mt-4 text-sm">{wcagRating(ratio)}</p>
      </div>
    </div>
  );
}
