import type { Prototype } from "@/lib/types";

// A prototype's card shows the prototype itself, running and scaled down,
// unless its folder has a cover.png. Phones sit in a small device frame and
// are cropped at the bottom, like a screenshot.
const SPEC = {
  phone: { w: 390, h: 844, scale: 0.3 },
  tablet: { w: 1180, h: 820, scale: 0.25 },
  desktop: { w: 1440, h: 900, scale: 0.21 },
  full: { w: 1440, h: 900, scale: 0.21 },
} as const;

export function LiveThumb({ p }: { p: Prototype }) {
  if (p.cover) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.cover} alt="" className="size-full object-cover object-top" loading="lazy" />;
  }
  const hosted = p.kind === "embed" && p.url.startsWith("/static/");
  if (p.kind !== "code" && !hosted) {
    return (
      <div className="flex size-full items-center justify-center text-body-m text-text-tertiary">
        {p.kind === "embed" ? "Shown from its own site" : "Opens on its own site"}
      </div>
    );
  }
  const s = SPEC[p.frame];
  const frame = (
    <iframe
      src={hosted ? p.url : `/prototypes/${p.slug}/view`}
      title={`${p.title}, preview`}
      loading="lazy"
      tabIndex={-1}
      aria-hidden="true"
      data-thumbnail=""
      className="pointer-events-none block origin-top-left border-0 bg-[var(--paper)]"
      style={{ width: s.w, height: s.h, transform: `scale(${s.scale})` }}
    />
  );
  if (p.frame === "phone") {
    return (
      <div className="absolute left-1/2 top-6 -translate-x-1/2 rounded-[20px] bg-[var(--device)] p-1">
        <div className="overflow-hidden rounded-[16px]" style={{ width: s.w * s.scale, height: s.h * s.scale }}>
          {frame}
        </div>
      </div>
    );
  }
  return (
    <div className="absolute left-1/2 top-4 -translate-x-1/2 overflow-hidden rounded-small border border-border-primary" style={{ width: s.w * s.scale, height: s.h * s.scale }}>
      {frame}
    </div>
  );
}
