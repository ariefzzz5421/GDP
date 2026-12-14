"use client";

import { useEffect, useState } from "react";
import HeroGlobe from "@/components/HeroGlobe";

const DISPLAY_MS = 2600;
const FADE_MS = 520;

/**
 * Earth-unmask intro, shown once per session on first open: nothing but
 * the planet — a circular mask opens from the centre while the Earth
 * settles from a slow zoom-out, the brand lands below it, then the
 * splash fades into the page. No shards, no rings, no lines.
 * Tap/click skips; reduced-motion users skip it entirely.
 * Server-rendered so it is present at first paint; the pre-paint script
 * in layout.tsx hides it when skipped. A static blue-marble sphere sits
 * under the WebGL globe so the unmask reveals a real Earth from the
 * first frame, before Three.js and its texture finish loading.
 */
export default function EarthSplash() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- Splash decision depends on browser-only session/matchMedia state, synchronized once after hydration. */
  useEffect(() => {
    if (document.documentElement.dataset.splash !== "show") {
      setVisible(false);
      return;
    }
    const fadeTimer = setTimeout(() => setLeaving(true), DISPLAY_MS);
    // Hero stays hidden until the splash has fully exited, then the
    // homepage intro (globe settle + capsule stagger) starts in sync.
    const hideTimer = setTimeout(() => {
      document.documentElement.dataset.splash = "done";
      window.dispatchEvent(new Event("gdp:splash-exit"));
      setVisible(false);
    }, DISPLAY_MS + FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!visible) return null;

  const dismiss = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => {
      document.documentElement.dataset.splash = "done";
      window.dispatchEvent(new Event("gdp:splash-exit"));
      setVisible(false);
    }, FADE_MS);
  };

  return (
    <div
      className={`earth-splash unmask-splash${leaving ? " earth-splash-leaving" : ""}`}
      role="presentation"
      onClick={dismiss}
    >
      <div className="unmask-earth">
        <div className="unmask-earth-inner">
          <div className="unmask-earth-static" aria-hidden="true" />
          <HeroGlobe labels={false} spinUp />
        </div>
      </div>
      <div className="unmask-brand" aria-hidden="true">
        <strong>
          GDP<span>.</span>
        </strong>
        <small>GLOBAL ECONOMIC OBSERVATORY</small>
      </div>
    </div>
  );
}
