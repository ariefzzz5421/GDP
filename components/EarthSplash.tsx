"use client";

import { useEffect, useRef, useState } from "react";
import HeroGlobe from "@/components/HeroGlobe";

const DISPLAY_MS = 2950;
const FADE_MS = 520;

/**
 * Exploded-Earth intro, shown once per session on first open: the planet
 * starts blown apart into glowing shards, the fragments swirl back and
 * reassemble into the globe with a soft shockwave, the brand lands, then
 * the splash fades into the page. Tap/click skips; reduced-motion users
 * skip it entirely. Server-rendered so it is present at first paint; the
 * pre-paint script in layout.tsx hides it when skipped.
 */
export default function EarthSplash() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* eslint-disable react-hooks/set-state-in-effect -- Splash decision depends on browser-only session/matchMedia state, synchronized once after hydration. */
  useEffect(() => {
    if (document.documentElement.dataset.splash === "skip") {
      setVisible(false);
      return;
    }
    const fadeTimer = setTimeout(() => setLeaving(true), DISPLAY_MS);
    const hideTimer = setTimeout(() => setVisible(false), DISPLAY_MS + FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = window.innerWidth;
    let h = window.innerHeight;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    // Deterministic pseudo-random so every open explodes the same way.
    let seed = 5421;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const palette = ["#4fb3dd", "#5fc98f", "#2e7fb8", "#9fd4ee", "#d9b878", "#1f5c8a", "#3a9a7c"];
    type Shard = {
      angle: number;
      home: number; // resting radius, as a multiple of the globe radius
      burst: number; // exploded radius, same units
      size: number;
      spin: number;
      phase: number;
      color: string;
      points: number[];
    };
    const shards: Shard[] = Array.from({ length: 88 }, () => ({
      angle: rand() * Math.PI * 2,
      home: 0.9 + rand() * 0.34,
      burst: 1.35 + rand() * 0.95,
      size: 2.5 + rand() * 9,
      spin: (rand() - 0.5) * 5,
      phase: rand() * Math.PI * 2,
      color: palette[Math.floor(rand() * palette.length)],
      points: Array.from({ length: 5 }, () => 0.45 + rand() * 0.75),
    }));

    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const easeInOutCubic = (v: number) =>
      v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      // Globe sits slightly above centre (brand lands below it).
      const cy = h * 0.44;
      const globeR = Math.min(w * 0.36, 190);

      // Core glow + orbit ring so the centre reads as a planet forming
      // even before the globe texture lands.
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, globeR * 1.45);
      core.addColorStop(0, "rgba(99,201,238,0.20)");
      core.addColorStop(0.62, "rgba(99,201,238,0.07)");
      core.addColorStop(1, "rgba(99,201,238,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR * 1.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = "#63c9ee";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 7]);
      ctx.lineDashOffset = -t * 14;
      ctx.beginPath();
      ctx.ellipse(cx, cy, globeR * 1.04, globeR * 1.0, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // Assembly: shards hang exploded, then gravity pulls them home.
      const p = easeInOutCubic(clamp01((t - 0.3) / 1.45));
      const fadeIn = clamp01(t / 0.22);
      const mergeFade = 1 - clamp01((p - 0.86) / 0.14);

      for (const s of shards) {
        // Slight outward drift while exploded, swirl as they fall home.
        const drift = (1 - p) * Math.min(0.16, t * 0.1);
        const radius = (s.burst + drift + (s.home - s.burst) * p) * globeR;
        const angle = s.angle + (1 - p) * 0.85 + Math.sin(t * 1.6 + s.phase) * 0.02 * (1 - p);
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius * 0.96;
        const size = s.size * (1.25 - p * 0.45) * (globeR / 190 + 0.35);
        const alpha = fadeIn * mergeFade * (0.42 + p * 0.5);
        if (alpha <= 0.01) continue;

        // Motion trail pointing back along the fall path.
        if (p > 0.04 && p < 0.97) {
          const trailR = radius + (1 - p) * 46;
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = alpha * 0.35;
          ctx.lineWidth = Math.max(1, size * 0.16);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * trailR, cy + Math.sin(angle) * trailR * 0.96);
          ctx.lineTo(x, y);
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(s.phase + t * s.spin * (1 - p * 0.8));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        s.points.forEach((m, i) => {
          const a = (i / s.points.length) * Math.PI * 2;
          const px = Math.cos(a) * size * m;
          const py = Math.sin(a) * size * m;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Reassembly shockwaves + core flash as the last shards land.
      for (const [at, maxR, width] of [
        [1.72, 2.5, 2.4],
        [1.88, 3.1, 1.4],
      ] as const) {
        const rp = clamp01((t - at) / 0.75);
        if (rp <= 0 || rp >= 1) continue;
        const eased = 1 - Math.pow(1 - rp, 3);
        ctx.globalAlpha = (1 - rp) * 0.55;
        ctx.strokeStyle = "#8fdcff";
        ctx.lineWidth = width * (1 - rp) + 0.4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, globeR * (1 + eased * maxR), globeR * (1 + eased * maxR) * 0.96, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      const flash = clamp01((t - 1.66) / 0.16) * (1 - clamp01((t - 1.82) / 0.5));
      if (flash > 0) {
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, globeR * 1.7);
        grad.addColorStop(0, `rgba(191,233,255,${0.34 * flash})`);
        grad.addColorStop(1, "rgba(191,233,255,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, globeR * 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (t < DISPLAY_MS / 1000 + 0.4) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [visible]);

  if (!visible) return null;

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => setVisible(false), FADE_MS);
  };

  return (
    <div
      className={`earth-splash exploded-splash${leaving ? " earth-splash-leaving" : ""}`}
      role="presentation"
      onClick={dismiss}
    >
      <div className="exploded-earth">
        <HeroGlobe labels={false} spinUp />
      </div>
      <canvas ref={canvasRef} className="exploded-splash-canvas" aria-hidden="true" />
      <div className="exploded-brand" aria-hidden="true">
        <strong>
          GDP<span>.</span>
        </strong>
        <small>GLOBAL ECONOMIC OBSERVATORY</small>
      </div>
    </div>
  );
}
