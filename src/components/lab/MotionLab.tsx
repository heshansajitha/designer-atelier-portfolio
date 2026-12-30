"use client";

import { useState } from "react";

const curves = [
  { label: "Standard", value: "cubic-bezier(0.2, 0, 0, 1)" },
  { label: "Enter", value: "cubic-bezier(0, 0, 0, 1)" },
  { label: "Exit", value: "cubic-bezier(0.3, 0, 1, 1)" },
  { label: "Linear", value: "linear" },
];

const levels = [
  { label: "Level 0 · flat", offset: 0 },
  { label: "Level 1 · hairline", offset: 4 },
  { label: "Level 2 · offset plate", offset: 8 },
];

export function MotionLab() {
  const [curve, setCurve] = useState(curves[0].value);
  const [duration, setDuration] = useState(320);
  const [on, setOn] = useState(false);
  const [level, setLevel] = useState(1);
  const transition = `transform ${duration}ms ${curve}`;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="min-w-0">
        <h3 className="rail-label mb-3">Motion timing</h3>
        <div className="flex flex-wrap gap-1.5">
          {curves.map((item) => (
            <button key={item.label} type="button" className="chip" aria-pressed={curve === item.value} onClick={() => setCurve(item.value)}>
              {item.label}
            </button>
          ))}
        </div>
        <label className="mt-4 flex items-center gap-3">
          <span className="mono w-16 text-xs">{duration}ms</span>
          <input type="range" min={80} max={900} step={20} value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="flex-1 accent-[var(--link)]" />
        </label>
        <div className="mt-4 overflow-hidden bg-mat p-3">
          <div style={{ transition, transform: `translateX(${on ? 100 : 0}%)` }}>
            <div className="h-10 bg-signal" style={{ width: 40, transition, transform: `translateX(${on ? -40 : 0}px)` }} />
          </div>
        </div>
        <p className="mono mt-2 break-all text-xs text-muted">{curve}</p>
        <button type="button" className="btn mt-3" onClick={() => setOn(!on)}>
          Play
        </button>
      </div>
      <div className="min-w-0">
        <h3 className="rail-label mb-3">Elevation without blur</h3>
        <div className="flex flex-wrap gap-1.5">
          {levels.map((item, index) => (
            <button key={item.label} type="button" className="chip" aria-pressed={level === index} onClick={() => setLevel(index)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="relative mt-6 h-40">
          <div className="absolute inset-x-6 inset-y-4 bg-line" />
          <div className="absolute inset-x-6 inset-y-4 flex items-center justify-center border border-line bg-raised" style={{ transition, transform: `translate(${-levels[level].offset}px, ${-levels[level].offset}px)` }}>
            <span className="mono text-xs">{levels[level].label}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
