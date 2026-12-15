"use client";

import { useEffect, useRef, useState } from "react";
import type { Frame } from "@/lib/types";
import { Icon } from "./Icon";

const FRAMES: Record<Frame, { label: string; icon: string; w?: number; h?: number }> = {
  phone: { label: "Phone", icon: "smartphone", w: 390, h: 844 },
  tablet: { label: "Tablet", icon: "tablet", w: 1180, h: 820 },
  desktop: { label: "Desktop", icon: "desktop_windows", w: 1440, h: 900 },
  full: { label: "Full", icon: "fullscreen" },
};
const ORDER: Frame[] = ["phone", "tablet", "desktop", "full"];
const GUTTER = 32;

/**
 * Shows a prototype inside a real-size screen (phone, tablet, desktop), scaled
 * down to fit, or across the whole window. The prototype runs in a frame, so
 * its own layout sees the screen size it would have on that device.
 */
export function FrameViewer({ src, title, defaultFrame, extra }: { src: string; title: string; defaultFrame: Frame; extra?: React.ReactNode }) {
  const [frame, setFrame] = useState<Frame>(defaultFrame);
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setBox({ w: entry.contentRect.width, h: entry.contentRect.height }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const f = FRAMES[frame];
  const scale = box && f.w && f.h ? Math.max(0.1, Math.min(1, (box.w - GUTTER * 2) / f.w, (box.h - GUTTER * 2) / f.h)) : 1;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border-primary bg-surface-primary px-4 py-2">
        <div className="pt-segment" role="group" aria-label="Screen size">
          {ORDER.map((k) => (
            <button key={k} type="button" aria-pressed={frame === k} onClick={() => setFrame(k)} title={FRAMES[k].label}>
              <Icon name={FRAMES[k].icon} size={18} />
              <span className="hidden md:inline">{FRAMES[k].label}</span>
            </button>
          ))}
        </div>
        {f.w && box && (
          <span className="text-label-m text-text-secondary">
            {f.w} × {f.h} · {Math.round(scale * 100)}%
          </span>
        )}
        {extra}
      </div>
      <div ref={stage} className="relative min-h-0 flex-1 overflow-hidden bg-surface-secondary">
        {frame === "full" ? (
          <iframe key="full" src={src} title={title} className="absolute inset-0 size-full border-0 bg-surface-primary" />
        ) : box && f.w && f.h ? (
          <div className="absolute left-1/2 top-1/2" style={{ width: f.w * scale, height: f.h * scale, transform: "translate(-50%, -50%)" }}>
            <iframe
              key="framed"
              src={src}
              title={title}
              className="origin-top-left rounded-large border border-border-primary bg-surface-primary"
              style={{ width: f.w, height: f.h, transform: `scale(${scale})` }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
