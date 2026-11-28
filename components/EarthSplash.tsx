"use client";

import { useEffect, useState } from "react";
import HeroGlobe from "@/components/HeroGlobe";

const DISPLAY_MS = 2800;
const FADE_MS = 600;

/**
 * Intro overlay shown by default on every full page load: the real 3D
 * Earth (NASA Blue Marble) over the brand mark. It fades/scales in gently
 * on mount, dismisses itself after ~2.8s with a slow fade, or on any
 * tap/click. Renders nothing on the server, so it never interferes with
 * SSR or hydration, and it is skipped entirely for reduced-motion users.
 */
export default function EarthSplash() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- The splash decision depends on browser-only matchMedia state, synchronized once after hydration (same pattern as Observatory). */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setVisible(true);
    const fadeTimer = setTimeout(() => setLeaving(true), DISPLAY_MS);
    const hideTimer = setTimeout(
      () => setVisible(false),
      DISPLAY_MS + FADE_MS,
    );
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!visible) return null;

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => setVisible(false), FADE_MS);
  };

  return (
    <div
      className={`earth-splash${leaving ? " earth-splash-leaving" : ""}`}
      role="presentation"
      onClick={dismiss}
    >
      <HeroGlobe />
      <p className="earth-splash-brand">
        GDP<span>.</span>
      </p>
      <p className="earth-splash-caption">GLOBAL ECONOMIC OBSERVATORY</p>
    </div>
  );
}
