"use client";

import { useEffect, useRef } from "react";

// Animated pixel "current" behind the hero. Pixels drift in slow ocean-like waves,
// swell and light up around the pointer, and send out a ripple on click/tap.
const GAP = 18;
const SIZE = 5;
const RADIUS = 150;
const BUTTER = "255, 233, 168";
const RED = "230, 57, 70";

export default function PixelField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, cols = 0, rows = 0, raf = 0, visible = true;
    let heat = new Float32Array(0);
    let seed = new Float32Array(0);
    const mouse = { x: -9999, y: -9999 };
    const ripples: { x: number; y: number; t: number }[] = [];

    const resize = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      heat = new Float32Array(cols * rows);
      seed = new Float32Array(cols * rows);
      for (let i = 0; i < seed.length; i++) {
        const s = Math.sin(i * 12.9898) * 43758.5453;
        seed[i] = s - Math.floor(s);
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const px = x * GAP;
          const py = y * GAP;

          // Slow drifting wave bands.
          const tt = still ? 0 : t * 0.0004;
          const wave =
            (Math.sin(x * 0.17 + tt) + Math.sin(y * 0.21 - tt * 1.3 + x * 0.06) + Math.sin((x + y) * 0.09 + tt * 0.7)) / 3;
          const base = Math.max(0, wave) * 0.22 + (seed[i] < 0.04 ? 0.08 : 0) + (seed[i] < 0.035 ? 0.35 : 0);

          // Pointer glow + ripples.
          let target = 0;
          const d = Math.hypot(px - mouse.x, py - mouse.y);
          if (d < RADIUS) target = 1 - d / RADIUS;
          for (const r of ripples) {
            const rad = (t - r.t) * 0.5;
            const band = 1 - Math.abs(Math.hypot(px - r.x, py - r.y) - rad) / 26;
            if (band > 0) target = Math.max(target, band * Math.max(0, 1 - rad / 700));
          }
          heat[i] += (target - heat[i]) * (target > heat[i] ? 0.35 : 0.06);

          const hot = seed[i] < 0.035 || (seed[i] < 0.12 && heat[i] > 0.3);
          const a = Math.min(hot ? 0.9 : 0.6, base + heat[i] * 0.55);
          if (a < 0.02) continue;
          const s = SIZE + heat[i] * 5;
          ctx.fillStyle = `rgba(${hot ? RED : BUTTER}, ${a})`;
          ctx.fillRect(px - s / 2, py - s / 2, s, s);
        }
      }
      for (let k = ripples.length - 1; k >= 0; k--) if (t - ripples[k].t > 1600) ripples.splice(k, 1);
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (still) draw(0);
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const onDown = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      if (e.clientY > r.bottom) return;
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
    };

    resize();
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(cv);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    if (!still) {
      window.addEventListener("pointerdown", onDown);
      raf = requestAnimationFrame(loop);
    } else {
      draw(0);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="pixel-field" aria-hidden />;
}
