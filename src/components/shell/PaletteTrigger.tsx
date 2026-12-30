"use client";

export function PaletteTrigger() {
  return (
    <button type="button" className="utility" aria-label="Command palette" title="Command palette" onClick={() => window.dispatchEvent(new Event("atelier:palette"))}>
      <span className="mono text-[11px] leading-4">⌘K</span>
    </button>
  );
}
