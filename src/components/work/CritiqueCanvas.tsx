"use client";

import { useState } from "react";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import type { Hotspot } from "@/lib/content";
import { asset } from "@/lib/asset";
import { Icon } from "../ui/Icon";

export function CritiqueCanvas({ image, title, hotspots }: { image: string; title: string; hotspots: Hotspot[] }) {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : hotspots[active];
  return (
    <div className="relative" onKeyDown={(event) => event.key === "Escape" && setActive(null)}>
      <div className="relative aspect-[16/10] bg-mat">
        <img src={asset(image)} alt={`${title} annotated screen`} width={1280} height={800} loading="lazy" className="h-full w-full object-cover" />
        {hotspots.map((spot, index) => (
          <button
            key={spot.label}
            type="button"
            className={`mono absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold ${active === index ? "border-signal-ink bg-signal text-signal-ink" : "border-signal bg-ink text-canvas"}`}
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            aria-expanded={active === index}
            aria-label={`Critique ${index + 1}: ${spot.label}`}
            onClick={() => setActive(active === index ? null : index)}
          >
            {index + 1}
          </button>
        ))}
      </div>
      {current && active !== null ? (
        <div
          role="status"
          className="z-10 mt-2 border border-ink bg-raised p-4 md:absolute md:mt-0 md:w-72"
          style={
            {
              left: current.x > 55 ? undefined : `calc(${current.x}% + 20px)`,
              right: current.x > 55 ? `calc(${100 - current.x}% + 20px)` : undefined,
              top: current.y > 55 ? undefined : `calc(${current.y}% + 22px)`,
              bottom: current.y > 55 ? `${100 - current.y}%` : undefined,
            }
          }
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-bold">
              <span className="mono mr-2 text-link">{String(active + 1).padStart(2, "0")}</span>
              {current.label}
            </p>
            <button type="button" className="icon-btn !h-6 !w-6" onClick={() => setActive(null)} aria-label="Close note">
              <Icon icon={faXmark} />
            </button>
          </div>
          <p className="mt-2 text-sm text-soft">{current.rationale}</p>
          <p className="mt-3">
            <span className="hl text-sm">{current.impact}</span>
          </p>
        </div>
      ) : (
        <p className="mono mt-2 text-xs text-muted">Select a numbered pin to read the decision behind it.</p>
      )}
    </div>
  );
}
