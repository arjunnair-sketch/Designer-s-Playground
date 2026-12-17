"use client";

import { useEffect, useRef, useState } from "react";
import type { Frame } from "@/lib/types";

// The device a prototype was designed for, at real size when it fits and
// scaled down when it doesn't, with the page's links right under it. The
// prototype runs inside, so its own layout sees that device's screen size.
const DEVICES = {
  phone: { w: 390, h: 844, bezel: 10, outer: 52, inner: 42 },
  tablet: { w: 1180, h: 820, bezel: 16, outer: 36, inner: 20 },
  desktop: { w: 1440, h: 900, bezel: 0, outer: 12, inner: 12 },
} as const;
const FOOTER_SPACE = 96; // room kept under the device for its links

export function DeviceViewer({ src, title, frame, footer }: { src: string; title: string; frame: Frame; footer?: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setBox({ w: entry.contentRect.width, h: entry.contentRect.height }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (frame === "full") {
    return (
      <div className="flex min-h-0 w-full flex-1 flex-col items-center gap-4">
        <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-large border border-border-primary">
          <iframe src={src} title={title} className="absolute inset-0 size-full border-0 bg-[var(--paper)]" />
        </div>
        {footer}
      </div>
    );
  }

  const d = DEVICES[frame];
  const outerW = d.w + d.bezel * 2;
  const outerH = d.h + d.bezel * 2;
  const scale = box ? Math.max(0.1, Math.min(1, box.w / outerW, (box.h - FOOTER_SPACE) / outerH)) : 0;

  return (
    <div ref={stage} className="relative min-h-0 w-full flex-1">
      {box && (
        <div className="absolute inset-x-0 top-0 flex flex-col items-center gap-4">
          <div style={{ width: outerW * scale, height: outerH * scale }}>
            <div className="origin-top-left" style={{ width: outerW, height: outerH, transform: `scale(${scale})` }}>
              <div className={`size-full ${d.bezel ? "bg-[var(--device)]" : "border border-border-primary"}`} style={{ borderRadius: d.outer, padding: d.bezel }}>
                <div className="size-full overflow-hidden bg-[var(--paper)]" style={{ borderRadius: d.inner }}>
                  <iframe src={src} title={title} className="block border-0" style={{ width: d.w, height: d.h }} />
                </div>
              </div>
            </div>
          </div>
          {footer}
        </div>
      )}
    </div>
  );
}
