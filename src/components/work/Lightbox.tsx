"use client";

import { useState, type KeyboardEvent } from "react";
import { faChevronLeft, faChevronRight, faMagnifyingGlassMinus, faMagnifyingGlassPlus, faXmark } from "@fortawesome/free-solid-svg-icons";
import { asset } from "@/lib/asset";
import { Dialog } from "../ui/Dialog";
import { Icon } from "../ui/Icon";

export type Plate = { src: string; alt: string; width: number; height: number };

export function Lightbox({
  plates,
  index,
  onChange,
}: {
  plates: Plate[];
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const plate = index === null ? null : plates[index];
  const step = (delta: number) => {
    setZoomed(false);
    if (index !== null) onChange((index + delta + plates.length) % plates.length);
  };
  const close = () => {
    setZoomed(false);
    onChange(null);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };
  return (
    <Dialog open={index !== null} onClose={close} label="Image inspection" className="full" onKeyDown={onKeyDown}>
      {plate && index !== null ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2">
            <p className="mono min-w-0 text-xs text-muted">
              {index + 1}/{plates.length} · {plate.width}×{plate.height}
            </p>
            <div className="flex shrink-0">
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous image">
                <Icon icon={faChevronLeft} />
              </button>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next image">
                <Icon icon={faChevronRight} />
              </button>
              <button type="button" className="icon-btn" onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? "Zoom out" : "Zoom in"} aria-pressed={zoomed}>
                <Icon icon={zoomed ? faMagnifyingGlassMinus : faMagnifyingGlassPlus} />
              </button>
              <button type="button" className="icon-btn" onClick={close} aria-label="Close">
                <Icon icon={faXmark} />
              </button>
            </div>
          </div>
          <div className={`min-h-0 flex-1 overflow-auto ${zoomed ? "" : "flex items-center justify-center p-3"}`}>
            <img
              src={asset(plate.src)}
              alt={plate.alt}
              width={plate.width}
              height={plate.height}
              onClick={() => setZoomed(!zoomed)}
              className={zoomed ? "max-w-none cursor-zoom-out" : "h-auto max-h-full w-auto max-w-full cursor-zoom-in object-contain"}
              style={zoomed ? { width: Math.max(plate.width, 1400) } : undefined}
            />
          </div>
          <p className="border-t border-line px-3 py-2 text-sm">{plate.alt}</p>
        </div>
      ) : null}
    </Dialog>
  );
}

export function PlateGallery({ plates }: { plates: Plate[] }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2">
        {plates.map((plate, position) => (
          <li key={plate.src} className="mb-4 break-inside-avoid">
            <button type="button" className="group block w-full cursor-zoom-in overflow-hidden bg-mat text-left" onClick={() => setIndex(position)} aria-label={`Inspect ${plate.alt}`}>
              <img src={asset(plate.src)} alt={plate.alt} width={plate.width} height={plate.height} loading="lazy" className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]" />
            </button>
            <p className="mono mt-1.5 text-[11px] text-muted">{plate.alt}</p>
          </li>
        ))}
      </ul>
      <Lightbox plates={plates} index={index} onChange={setIndex} />
    </>
  );
}
