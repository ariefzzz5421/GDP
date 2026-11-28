"use client";

import { useEffect, useState } from "react";
import EarthGlobe from "@/components/EarthGlobe";

const STORAGE_KEY = "gdp-earth-splash";
const DISPLAY_MS = 2600;
const FADE_MS = 450;

/**
 * Once-per-session intro overlay: an animated Earth over the brand mark.
 * Renders nothing on the server and nothing after it has been seen, so it
 * never interferes with SSR or hydration.
 */
export default function EarthSplash() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- The splash decision depends on browser-only sessionStorage / matchMedia state, synchronized once after hydration (same pattern as Observatory). */
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
      if (!seen) sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* Storage unavailable (private mode etc.) — still show it once. */
    }
    if (seen) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setVisible(true);
    const fadeTimer = setTimeout(() => setLeaving(true), DISPLAY_MS);
    const hideTimer = setTimeout(() => setVisible(false), DISPLAY_MS + FADE_MS);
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
      <EarthGlobe size="small" />
      <p className="earth-splash-brand">
        GDP<span>.</span>
      </p>
      <p className="earth-splash-caption">GLOBAL ECONOMIC OBSERVATORY</p>
      <button
        type="button"
        className="earth-splash-skip"
        onClick={(event) => {
          event.stopPropagation();
          dismiss();
        }}
      >
        Skip
      </button>
    </div>
  );
}
