"use client";

import { useState } from "react";

const ratios = [
  { label: "1.200 Minor Third", value: 1.2 },
  { label: "1.250 Major Third", value: 1.25 },
  { label: "1.333 Perfect Fourth", value: 1.333 },
  { label: "1.500 Perfect Fifth", value: 1.5 },
];

export function ScaleLab() {
  const [ratio, setRatio] = useState(1.25);
  const [base, setBase] = useState(16);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5">
        {ratios.map((item) => (
          <button key={item.value} type="button" className="chip" aria-pressed={ratio === item.value} onClick={() => setRatio(item.value)}>
            {item.label}
          </button>
        ))}
      </div>
      <label className="mt-4 flex max-w-sm items-center gap-3">
        <span className="mono text-xs">Base {base}px</span>
        <input type="range" min={14} max={20} value={base} onChange={(e) => setBase(Number(e.target.value))} className="flex-1 accent-[var(--link)]" />
      </label>
      <ul className="mt-6">
        {[4, 3, 2, 1, 0, -1].map((step) => {
          const size = base * ratio ** step;
          return (
            <li key={step} className="flex items-baseline gap-4 overflow-hidden border-t border-line py-2">
              <span className="mono w-24 shrink-0 text-xs text-muted">
                {step} · {size.toFixed(1)}
              </span>
              <span className="min-w-0 truncate leading-tight" style={{ fontSize: size, fontFamily: step > 1 ? "var(--font-display)" : "var(--font-sans)" }}>
                Hierarchy first
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
