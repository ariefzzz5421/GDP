"use client";

import { useEffect, useRef, useState } from "react";
import HeroGlobe from "@/components/HeroGlobe";

const DISPLAY_MS = 3100;
const FADE_MS = 650;
const SESSION_KEY = "gdp-wind-splash-seen";

/**
 * Wind splash shown once per session on first open: streams of wind
 * streaks sweep across the screen and part around the rising Earth,
 * revealing the brand. Tap/click skips; reduced-motion users skip it
 * entirely. Renders nothing on the server.
 */
export default function EarthSplash() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [assembled, setAssembled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* eslint-disable react-hooks/set-state-in-effect -- Splash decision depends on browser-only session/matchMedia state, synchronized once after hydration. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage unavailable: still show once for this load */
    }
    setVisible(true);
    const assembleTimer = setTimeout(() => setAssembled(true), 1650);
    const fadeTimer = setTimeout(() => setLeaving(true), DISPLAY_MS);
    const hideTimer = setTimeout(() => setVisible(false), DISPLAY_MS + FADE_MS);
    return () => {
      clearTimeout(assembleTimer);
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    type Streak = { x: number; y: number; len: number; speed: number; drift: number; alpha: number; width: number };
    const streaks: Streak[] = Array.from({ length: 90 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      len: 40 + Math.random() * 160,
      speed: 6 + Math.random() * 14,
      drift: (Math.random() - 0.5) * 1.6,
      alpha: 0.08 + Math.random() * 0.4,
      width: 0.6 + Math.random() * 1.8,
    }));
    // Particle assembly: fragments sampled from the earth texture fly
    // together and merge into the whole earth (unmask/unwind), then the
    // real globe crossfades in underneath.
    type Particle = { tx: number; ty: number; sx: number; sy: number; color: string; size: number; delay: number; spin: number };
    let particles: Particle[] = [];
    const img = new Image();
    img.src = "/images/blue-marble.webp";
    img.onload = () => {
      const w = window.innerWidth, h = window.innerHeight;
      const R = Math.min(w * 0.38, 190);
      const cx = w / 2, cy = h * 0.42;
      const off = document.createElement("canvas");
      off.width = 720; off.height = 360;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.drawImage(img, 0, 0, 720, 360);
      let data: Uint8ClampedArray;
      try { data = octx.getImageData(0, 0, 720, 360).data; } catch { return; }
      const count = w < 640 ? 2400 : 3400;
      const lon0 = -25; // centre longitude of the assembled face
      particles = Array.from({ length: count }, () => {
        // uniform point on the disc, orthographic projection
        const r = Math.sqrt(Math.random()), th = Math.random() * Math.PI * 2;
        const px = r * Math.cos(th), py = r * Math.sin(th);
        const lat = Math.asin(Math.max(-1, Math.min(1, py)));
        const lon = lon0 + (Math.atan2(px, Math.sqrt(Math.max(0.0001, 1 - r * r))) * 180) / Math.PI;
        const u = Math.floor((((lon + 180) % 360) + 360) % 360 * 2) % 720;
        const v = Math.min(359, Math.max(0, Math.floor((90 - (lat * 180) / Math.PI) * 2)));
        const i = (v * 720 + u) * 4;
        const shade = (0.72 + 0.38 * Math.sqrt(Math.max(0, 1 - r * r))) * 1.18; // limb darkening + lift
        const cr = Math.min(255, Math.round(data[i] * shade));
        const cg = Math.min(255, Math.round(data[i + 1] * shade * 1.05));
        const cb = Math.min(255, Math.round(data[i + 2] * shade * 1.35 + 18));
        // start scattered, wind-blown in from the left and around
        const ang = Math.random() * Math.PI * 2;
        const dist = R * (1.6 + Math.random() * 2.6);
        return {
          tx: cx + px * R, ty: cy - py * R,
          sx: cx + Math.cos(ang) * dist - w * 0.18, sy: cy + Math.sin(ang) * dist * 0.72,
          color: `rgb(${cr},${cg},${cb})`,
          size: 1.1 + Math.random() * 1.7,
          delay: Math.random() * 0.55,
          spin: (Math.random() - 0.5) * 2.4,
        };
      });
    };
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // Wind gathers, peaks as the brand lands, then settles.
      const gust = Math.min(1, t / 0.7) * (t > 1.9 ? Math.max(0.25, 1 - (t - 1.9)) : 1);
      for (const s of streaks) {
        s.x += s.speed * gust * (1 + Math.sin(t * 2 + s.y) * 0.3);
        s.y += s.drift + Math.sin((s.x + t * 220) / 90) * 0.9;
        if (s.x - s.len > w) {
          s.x = -s.len;
          s.y = Math.random() * h;
        }
        const grad = ctx.createLinearGradient(s.x - s.len, s.y, s.x, s.y);
        grad.addColorStop(0, "rgba(140,220,250,0)");
        grad.addColorStop(1, `rgba(190,235,255,${(s.alpha * gust).toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.x - s.len, s.y + Math.sin(s.x / 70) * 6);
        ctx.quadraticCurveTo(s.x - s.len / 2, s.y - 8, s.x, s.y);
        ctx.stroke();
      }
      // Earth fragments assemble (0.15s -> 1.75s), hold, then dissolve
      // as the real globe crossfades in.
      if (particles.length) {
        const fade = t > 1.95 ? Math.max(0, 1 - (t - 1.95) / 0.55) : 1;
        if (fade > 0) {
          for (const p of particles) {
            const lt = Math.min(1, Math.max(0, (t - 0.15 - p.delay) / 1.15));
            const e = 1 - Math.pow(1 - lt, 3);
            const swirl = (1 - e) * p.spin;
            const mx = p.sx + (p.tx - p.sx) * e;
            const my = p.sy + (p.ty - p.sy) * e;
            const dx = mx - window.innerWidth / 2, dy = my - window.innerHeight * 0.42;
            const cos = Math.cos(swirl * 0.35), sin = Math.sin(swirl * 0.35);
            const x = window.innerWidth / 2 + dx * cos - dy * sin;
            const yy = window.innerHeight * 0.42 + dx * sin + dy * cos;
            ctx.globalAlpha = Math.min(1, lt * 2.2) * fade;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(x, yy, p.size * (0.7 + 0.5 * e), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }
      frame = requestAnimationFrame(tick);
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
      className={`earth-splash wind-splash${leaving ? " earth-splash-leaving" : ""}`}
      role="presentation"
      onClick={dismiss}
    >
      <canvas ref={canvasRef} className="wind-splash-canvas" aria-hidden="true" />
      <div className={`wind-splash-earth particle-earth${assembled ? " is-assembled" : ""}`}>
        <HeroGlobe labels={false} />
      </div>
    </div>
  );
}
