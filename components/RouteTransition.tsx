"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandMatrixLoader from "@/components/BrandMatrixLoader";

/**
 * Route-transition indicator: a thin top progress line plus a small
 * logo-matrix chip while an internal navigation is in flight.
 *
 * Anti-stuck by construction: it hides the moment the pathname
 * changes, and a hard 4s timeout force-hides it even if navigation
 * is cancelled or the destination renders from cache without a
 * pathname event. It never shows on first load, so the existing
 * EarthSplash intro stays the only splash.
 */
export default function RouteTransition() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const timer = useRef<number | null>(null);

  const stop = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setActive(false);
  };

  useEffect(() => {
    stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      if (anchor.target && anchor.target !== "_self") return;
      const destination = href.split(/[?#]/)[0] || "/";
      if (destination === window.location.pathname) return;
      if (timer.current !== null) window.clearTimeout(timer.current);
      setActive(true);
      timer.current = window.setTimeout(() => {
        timer.current = null;
        setActive(false);
      }, 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  if (!active) return null;
  return (
    <div className="route-transition" aria-hidden="true">
      <span className="route-transition-bar" />
      <span className="route-transition-chip">
        <BrandMatrixLoader size="sm" />
      </span>
    </div>
  );
}
