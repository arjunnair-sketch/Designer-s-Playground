"use client";

import { useEffect, useRef } from "react";

// Each banner gets its own painting: brush strokes that follow a flowing field
// with two or three whirlpools, in the brand blue's navy, royal and pale shades.
// The same name always paints the same picture.

// Mostly navy, with some royal and a little brand blue, so the title stays the brightest thing.
const STROKES = ["#0b2a63", "#0b2a63", "#0f3a85", "#0f3a85", "#0f3a85", "#125abe", "#1770ee"];
const PALE = ["#d7e6ff", "#e8f1fd"]; // Surface/Accent-Navy Blue, Surface/Brand

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function gradientNoise(rand: () => number) {
  const order = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const p = new Uint8Array(512);
  for (let i = 0; i < 512; i++) p[i] = order[i & 255];
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const mix = (a: number, b: number, t: number) => a + t * (b - a);
  const grad = (h: number, x: number, y: number) => {
    const angle = (h & 15) * (Math.PI / 8);
    return Math.cos(angle) * x + Math.sin(angle) * y;
  };
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const X = xi & 255;
    const Y = yi & 255;
    const xf = x - xi;
    const yf = y - yi;
    const u = fade(xf);
    const v = fade(yf);
    const aa = p[p[X] + Y];
    const ab = p[p[X] + Y + 1];
    const ba = p[p[X + 1] + Y];
    const bb = p[p[X + 1] + Y + 1];
    return mix(mix(grad(aa, xf, yf), grad(ba, xf - 1, yf), u), mix(grad(ab, xf, yf - 1), grad(bb, xf - 1, yf - 1), u), v);
  };
}

function paint(canvas: HTMLCanvasElement, name: string) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const rand = seeded(hashString(name));
  const noise = gradientNoise(rand);
  // Whirlpools sit to the left and right, so the title in the middle stays clear.
  const whirls = Array.from({ length: 2 + Math.floor(rand() * 2) }, (_, i) => ({
    x: (i % 2 === 0 ? 0.06 + rand() * 0.24 : 0.7 + rand() * 0.24) * w,
    y: (0.2 + rand() * 0.6) * h,
    r: (0.28 + rand() * 0.2) * h,
    spin: rand() < 0.5 ? 1 : -1,
  }));
  const scale = 0.0035 + rand() * 0.003;
  const direction = (x: number, y: number) => {
    const a = noise(x * scale, y * scale) * Math.PI * 2;
    let dx = Math.cos(a);
    let dy = Math.sin(a);
    for (const c of whirls) {
      const ox = x - c.x;
      const oy = y - c.y;
      const d2 = ox * ox + oy * oy;
      const pull = Math.exp(-d2 / (c.r * c.r)) * 3;
      const d = Math.sqrt(d2) + 0.001;
      dx += (-oy / d) * pull * c.spin;
      dy += (ox / d) * pull * c.spin;
    }
    return Math.atan2(dy, dx);
  };

  ctx.globalAlpha = 1;
  ctx.fillStyle = "#061733";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  const count = Math.round((w * h) / 60);
  for (let i = 0; i < count; i++) {
    let x = rand() * w;
    let y = rand() * h;
    const nearWhirl = whirls.some((c) => (x - c.x) ** 2 + (y - c.y) ** 2 < (c.r * 0.7) ** 2);
    const pale = nearWhirl && rand() < 0.38;
    ctx.strokeStyle = pale ? PALE[Math.floor(rand() * PALE.length)] : STROKES[Math.floor(rand() * STROKES.length)];
    ctx.globalAlpha = pale ? 0.45 + rand() * 0.35 : 0.2 + rand() * 0.4;
    ctx.lineWidth = 0.6 + rand() * 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const steps = 8 + Math.floor(rand() * 20);
    for (let s = 0; s < steps; s++) {
      const a = direction(x, y);
      x += Math.cos(a) * 2.2;
      y += Math.sin(a) * 2.2;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function BannerArt({ name }: { name: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let frame = 0;
    const redraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => paint(canvas, name));
    };
    redraw();
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [name]);
  return <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden="true" />;
}
