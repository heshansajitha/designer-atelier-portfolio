"use client";

import { useState } from "react";
import { faDesktop, faMobileScreen, faRulerCombined } from "@fortawesome/free-solid-svg-icons";
import { asset } from "@/lib/asset";
import { Icon } from "../ui/Icon";

export function ViewportStage({ desktop, mobile, title }: { desktop: string; mobile?: string; title: string }) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  const [grid, setGrid] = useState(false);
  return (
    <div className="min-w-0">
      <div className="mb-2 flex flex-wrap items-center gap-1" role="group" aria-label={`Viewport for ${title}`}>
        <button type="button" className="chip" aria-pressed={view === "desktop"} onClick={() => setView("desktop")}>
          <Icon icon={faDesktop} /> Desktop
        </button>
        {mobile ? (
          <button type="button" className="chip" aria-pressed={view === "mobile"} onClick={() => setView("mobile")}>
            <Icon icon={faMobileScreen} /> Mobile
          </button>
        ) : null}
        <button type="button" className="chip" aria-pressed={grid} onClick={() => setGrid(!grid)}>
          <Icon icon={faRulerCombined} /> Grid Spec
        </button>
      </div>
      <div className="relative aspect-square w-full overflow-hidden bg-mat sm:aspect-[16/11]">
        {view === "desktop" || !mobile ? (
          <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5">
            <div className="w-full max-w-[100%] border border-line bg-raised">
              <div className="flex items-center gap-1.5 border-b border-line px-3 py-1.5">
                <span className="h-2 w-2 bg-line" />
                <span className="h-2 w-2 bg-line" />
                <span className="h-2 w-2 bg-signal" />
                <span className="mono ml-2 truncate text-[10px] text-muted">16:10 browser plate</span>
              </div>
              <div className="relative aspect-[16/10]">
                <img src={asset(desktop)} alt={`${title} desktop interface`} width={1280} height={800} loading="lazy" className="h-full w-full object-contain" />
                <GridSpec visible={grid} />
              </div>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center py-4">
            <div className="h-full rounded-[18px] border border-line bg-ink p-1.5">
              <div className="relative h-full overflow-hidden rounded-[13px]" style={{ aspectRatio: "390 / 844" }}>
                <img src={asset(mobile)} alt={`${title} mobile interface`} width={390} height={844} loading="lazy" className="h-full w-full object-cover" />
                <GridSpec visible={grid} compact />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function GridSpec({ visible, compact = false }: { visible: boolean; compact?: boolean }) {
  const columns = compact ? 4 : 12;
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 transition-opacity ${visible ? "opacity-100" : "opacity-0"}`}>
      <div className="absolute inset-y-0 left-[4%] right-[4%] grid gap-[1.2%]" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {Array.from({ length: columns }, (_, i) => (
          <span key={i} className="border-x border-[#1D4ED8]/70 bg-[#1D4ED8]/15" />
        ))}
      </div>
      <span className="absolute inset-x-0 top-[6%] border-t border-dashed border-[#e11d48]" />
      <span className="absolute inset-x-0 bottom-[6%] border-t border-dashed border-[#e11d48]" />
      <span className="pill-mono absolute right-1 top-1 bg-signal text-signal-ink">{columns} col</span>
    </div>
  );
}
