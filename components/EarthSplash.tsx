"use client";

import { useEffect, useRef, useState } from "react";
import HeroGlobe from "@/components/HeroGlobe";

const DISPLAY_MS = 2350;
const FADE_MS = 520;

/**
 * Splash shown once per session on first open: wind streaks sweep past
 * while the Earth spins up to full speed, then unmask-expands until it
 * fills the whole screen and the page opens underneath. Tap/click
 * skips; reduced-motion users skip it entirely. Server-rendered so it
 * is present at first paint; pre-paint script hides it when skipped.
 */
export default function EarthSplash() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* eslint-disable react-hooks/set-state-in-effect -- Splash decision depends on browser-only session/matchMedia state, synchronized once after hydration. */
  useEffect(() => {
    // Decision was made pre-paint by the inline script in layout.tsx
    // (data-splash), so the splash is already on screen — no flash of
    // page, no delayed pop-in. CSS hides it instantly when skipped.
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
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    type Streak = { x: number; y: number; len: number; speed: number; drift: number; alpha: number; width: number };
    const streaks: Streak[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      len: 40 + Math.random() * 160,
      speed: 6 + Math.random() * 14,
      drift: (Math.random() - 0.5) * 1.6,
      alpha: 0.08 + Math.random() * 0.4,
      width: 0.6 + Math.random() * 1.8,
    }));
    let frame = 0;
    const start = performance.now();
    let w = window.innerWidth;
    let h = window.innerHeight;
    const onResize = () => { w = window.innerWidth; h = window.innerHeight; };
    window.addEventListener("resize", onResize);
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // Wind builds with the spin, peaks as the Earth unmasks fullscreen.
      const gust = 0.35 + Math.min(1.9, Math.pow(Math.max(0, t - 0.2) / 1.6, 2) * 1.9);
      for (const s of streaks) {
        s.x += s.speed * gust * (1 + Math.sin(t * 2 + s.y) * 0.3);
        s.y += s.drift + Math.sin((s.x + t * 220) / 90) * 0.9;
        if (s.x - s.len > w) {
          s.x = -s.len;
          s.y = Math.random() * h;
        }
        // No per-streak gradients (allocation jank): flat stroke + alpha.
        ctx.strokeStyle = "rgb(190,235,255)";
        ctx.globalAlpha = Math.min(0.85, s.alpha * gust);
        ctx.lineWidth = s.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.x - s.len, s.y + Math.sin(s.x / 70) * 6);
        ctx.quadraticCurveTo(s.x - s.len / 2, s.y - 8, s.x, s.y);
        ctx.stroke();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", onResize);
    };
  }, [visible]);

  if (!visible) return null;

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => setVisible(false), FADE_MS);
  };

  return (
    <div
      className={`earth-splash wind-splash${leaving ? " earth-splash-leaving" : ""}`}
      role="presentation"
      onClick={dismiss}
    >
      <canvas ref={canvasRef} className="wind-splash-canvas" aria-hidden="true" />
      <div className="wind-splash-earth spin-earth">
        <HeroGlobe labels={false} spinUp />
      </div>
    </div>
  );
}
