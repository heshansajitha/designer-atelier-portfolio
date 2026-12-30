"use client";

import { useState } from "react";
import type { BrandSpecimen } from "@config/types";
import { asset } from "@/lib/asset";
import { Swatches } from "../work/DesignDNA";
import { Lightbox } from "../work/Lightbox";

export function ArchiveGallery({ items }: { items: BrandSpecimen[] }) {
  const [kind, setKind] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const kinds = ["All", ...new Set(items.map((item) => item.kind))];
  const visible = items.filter((item) => kind === "All" || item.kind === kind);
  const plates = visible.map((item) => ({ src: item.image, alt: `${item.title}: ${item.note}`, width: item.width, height: item.height }));
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-1.5" role="group" aria-label="Filter specimens">
        {kinds.map((item) => (
          <button key={item} type="button" className="chip" aria-pressed={kind === item} onClick={() => setKind(item)}>
            {item}
          </button>
        ))}
      </div>
      <ul className="columns-1 gap-8 md:columns-2">
        {visible.map((item, position) => (
          <li key={item.title} className="mb-12 break-inside-avoid">
            <button type="button" className="block w-full cursor-zoom-in overflow-hidden bg-mat" onClick={() => setIndex(position)} aria-label={`Zoom ${item.title}`}>
              <img src={asset(item.image)} alt={item.title} width={item.width} height={item.height} loading="lazy" className="h-auto w-full" />
            </button>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="display text-2xl">{item.title}</h2>
              <span className="mono text-[11px] text-muted">
                {item.kind} · {item.client} · {item.year}
              </span>
            </div>
            <p className="mb-3 mt-1 text-sm text-soft">{item.note}</p>
            <Swatches palette={item.swatches} />
            <p className="mono mt-2 text-[11px] text-muted">{item.swatches.flatMap((s) => (s.pantone ? [`PMS ${s.pantone}`] : [])).join(" / ")}</p>
          </li>
        ))}
      </ul>
      <Lightbox plates={plates} index={index} onChange={setIndex} />
    </>
  );
}
