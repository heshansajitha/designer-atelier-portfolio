"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { asset } from "@/lib/asset";

export function BeforeAfterSlider({ before, after, title }: { before: string; after: string; title: string }) {
  const [position, setPosition] = useState(50);
  const stage = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const clamp = (value: number) => Math.min(100, Math.max(0, value));

  const move = (clientX: number) => {
    const box = stage.current?.getBoundingClientRect();
    if (box) setPosition(clamp(((clientX - box.left) / box.width) * 100));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    move(event.clientX);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.shiftKey ? 10 : 2;
    const next: Record<string, number> = { ArrowLeft: position - step, ArrowRight: position + step, Home: 0, End: 100 };
    if (event.key in next) {
      event.preventDefault();
      setPosition(clamp(next[event.key]));
    }
  };

  return (
    <div
      ref={stage}
      className="relative aspect-[16/10] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden bg-mat"
      onPointerDown={onPointerDown}
      onPointerMove={(event) => dragging.current && move(event.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <img src={asset(after)} alt={`${title}, redesigned`} width={1280} height={800} loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform" style={{ transform: `translateX(${position - 100}%)` }}>
        <img
          src={asset(before)}
          alt={`${title}, before redesign`}
          width={1280}
          height={800}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover will-change-transform"
          style={{ transform: `translateX(${100 - position}%)` }}
        />
      </div>
      <span className="pill-mono absolute bottom-2 left-2 bg-ink text-canvas">Before</span>
      <span className="pill-mono absolute bottom-2 right-2 bg-signal text-signal-ink">After</span>
      <div className="pointer-events-none absolute inset-0" style={{ transform: `translateX(${position}%)` }}>
        <div className="h-full w-0.5 -translate-x-1/2 bg-signal" />
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={`Compare before and after for ${title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={onKeyDown}
        className="mono absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-signal text-sm font-bold text-signal-ink"
        style={{ left: `clamp(22px, ${position}%, calc(100% - 22px))` }}
      >
        &lt;&gt;
      </div>
    </div>
  );
}
