"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { GLOBE_LABELS, GLOBE_LABEL_YEAR, type GlobeLabel } from "@/lib/data/globe-labels";
import { compact } from "@/lib/data/model";

/** Chip offsets (px) so dense clusters (Europe) stay readable. */
const CHIP_OFFSETS: Record<string, [number, number]> = {
  GBR: [-30, -20],
  DEU: [40, -26],
  FRA: [-42, 6],
  ITA: [26, 14],
  ESP: [-34, 22],
  RUS: [30, -34],
  KOR: [30, -22],
  JPN: [34, 8],
  IND: [-8, -26],
  CHN: [-38, -30],
};

/**
 * Satellite Earth (MapLibre globe projection over Esri World Imagery, the
 * NarrativeFlow stack): auto-rotates, drag to spin, pinch/wheel/buttons to
 * zoom. Top-30 GDP pins — flag, #rank, value. Tapping a pin flies the
 * camera to that country ("FLYING TO …") and opens its preview card.
 */
export default function SatelliteGlobe() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<{ flyTo: (o: object) => void; remove: () => void } | null>(null);
  const markersRef = useRef<Map<string, HTMLElement>>(new Map());
  const [selected, setSelected] = useState<GlobeLabel | null>(null);
  const [flying, setFlying] = useState<GlobeLabel | null>(null);
  const selectedRef = useRef<GlobeLabel | null>(null);
  selectedRef.current = selected;
  const flyTimer = useRef(0);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    (async () => {
      const maplibregl = await import("maplibre-gl");
      // Next/Turbopack mangles MapLibre's bundled worker URL; self-host a
      // tiny module worker that imports the pinned upstream worker.
      maplibregl.setWorkerUrl("/maplibre/worker.mjs");
      if (cancelled || !containerRef.current) return;
      const map = new maplibregl.Map({
        container: containerRef.current,
        style: {
          version: 8,
          sources: {
            satellite: {
              type: "raster",
              tiles: [
                "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
              ],
              tileSize: 256,
              attribution: "Imagery © Esri, Maxar, Earthstar Geographics",
            },
          },
          layers: [{ id: "satellite", type: "raster", source: "satellite" }],
          projection: { type: "globe" },
        },
        center: [112, 18],
        zoom: 1.35,
        minZoom: 1.1,
        maxZoom: 5,
        attributionControl: { compact: true },
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        // One finger drags the earth. Page scroll stays usable via
        // touch-action: pan-y in globals.css (vertical = scroll page,
        // horizontal = rotate, pinch = zoom).
        cooperativeGestures: false,
        // Smooth on phones: cap render resolution, no tile fade work,
        // momentum glide after a flick.
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        fadeDuration: 0,
        dragPan: { linearity: 0.25, maxSpeed: 1600, deceleration: 2200 },
      });
      mapRef.current = map as never;
      map.on("load", () => map.resize());
      const ro = new ResizeObserver(() => map.resize());
      if (containerRef.current) ro.observe(containerRef.current);
      (map as unknown as { _ro?: ResizeObserver })._ro = ro;
      try {
        map.setSky({
          "sky-color": "#081426",
          "horizon-color": "#9db8d6",
          "fog-color": "#081426",
          "sky-horizon-blend": 0.6,
          "horizon-fog-blend": 0.6,
          "fog-ground-blend": 0.4,
          "atmosphere-blend": ["interpolate", ["linear"], ["zoom"], 0, 1, 4, 0] as never,
        });
      } catch {
        /* sky is decorative */
      }

      map.on("load", () => {
        try {
          // Diagonal hatch pattern for the selected country's territory.
          const size = 12;
          const cnv = document.createElement("canvas");
          cnv.width = cnv.height = size;
          const ctx = cnv.getContext("2d");
          if (ctx) {
            ctx.strokeStyle = "rgba(127,227,177,0.95)";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(-3, size + 3); ctx.lineTo(size + 3, -3);
            ctx.moveTo(-3, 3); ctx.lineTo(3, -3);
            ctx.moveTo(size - 3, size + 3); ctx.lineTo(size + 3, size - 3);
            ctx.stroke();
            if (!map.hasImage("gdp-hatch")) map.addImage("gdp-hatch", ctx.getImageData(0, 0, size, size));
          }
          map.addSource("territory", { type: "geojson", data: "/data/top30-countries.geojson" });
          map.addLayer({
            id: "territory-hatch", type: "fill", source: "territory",
            filter: ["==", ["get", "code"], ""],
            paint: { "fill-pattern": "gdp-hatch", "fill-opacity": 0 },
          });
          map.addLayer({
            id: "territory-line", type: "line", source: "territory",
            filter: ["==", ["get", "code"], ""],
            paint: { "line-color": "#7fe3b1", "line-width": 2.2, "line-opacity": 0 },
          });
        } catch { /* territory highlight is decorative */ }
      });

      GLOBE_LABELS.forEach((c) => {
        const dot = document.createElement("span");
        dot.className = "sat-globe-dot";
        dot.setAttribute("aria-hidden", "true");
        new maplibregl.Marker({ element: dot, anchor: "center" }).setLngLat([c.lon, c.lat]).addTo(map);

        const el = document.createElement("button");
        el.type = "button";
        el.className = c.rank > 15 ? "sat-globe-pin is-small" : "sat-globe-pin";
        el.setAttribute("aria-label", `#${c.rank} ${c.name}: ${compact(c.gdp)} GDP in ${GLOBE_LABEL_YEAR}. Fly there.`);
        el.innerHTML = `<img src="/flags/${c.iso2}.svg" alt="" width="16" height="12" /><b>#${c.rank}</b><span>${compact(c.gdp)}</span>`;
        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          setSelected(c);
          setFlying(c);
          window.clearTimeout(flyTimer.current);
          flyTimer.current = window.setTimeout(() => setFlying(null), 2100);
          map.flyTo({ center: [c.lon, c.lat], zoom: 2.6, duration: 2000, curve: 1.4, essential: true });
        });
        new maplibregl.Marker({ element: el, anchor: "bottom", offset: CHIP_OFFSETS[c.code] ?? [0, -10] })
          .setLngLat([c.lon, c.lat])
          .addTo(map);
        markersRef.current.set(c.code, el);
      });

      // Vertical one-finger swipes scroll the page, horizontal drags spin
      // the earth: intercept vertical-dominant moves before MapLibre can
      // preventDefault them (touch-action: pan-y does the rest).
      const host = containerRef.current;
      let touchStart: { x: number; y: number } | null = null;
      let verticalScroll = false;
      const onTouchStart = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          verticalScroll = false;
        } else touchStart = null;
      };
      const onTouchMove = (e: TouchEvent) => {
        if (!touchStart || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - touchStart.x;
        const dy = e.touches[0].clientY - touchStart.y;
        if (!verticalScroll && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.4) verticalScroll = true;
        if (verticalScroll) e.stopPropagation();
      };
      host?.addEventListener("touchstart", onTouchStart, { capture: true, passive: true });
      host?.addEventListener("touchmove", onTouchMove, { capture: true, passive: true });
      (map as unknown as { _touchCleanup?: () => void })._touchCleanup = () => {
        host?.removeEventListener("touchstart", onTouchStart, { capture: true });
        host?.removeEventListener("touchmove", onTouchMove, { capture: true });
      };

      let interacting = false;
      let idleTimer = 0;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.on("mousedown", () => { interacting = true; });
      map.on("touchstart", () => { interacting = true; });
      const release = () => {
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => { interacting = false; }, 2600);
      };
      map.on("mouseup", release);
      map.on("touchend", release);
      // While the camera moves, strip expensive paint (blur/shadows) from
      // the 60 pin/dot markers so drags stay at 60fps; restore at rest.
      let moveRaf = 0;
      map.on("movestart", () => containerRef.current?.classList.add("is-moving"));
      map.on("moveend", () => containerRef.current?.classList.remove("is-moving"));
      const density = () => {
        cancelAnimationFrame(moveRaf);
        moveRaf = requestAnimationFrame(() => {
          const z = map.getZoom();
          containerRef.current?.classList.toggle("zoom-far", z < 1.7);
          containerRef.current?.classList.toggle("zoom-near", z >= 2.4);
        });
      };
      map.on("zoom", density);
      density();
      let last = performance.now();
      const spin = (now: number) => {
        const dt = Math.min(now - last, 50);
        last = now;
        if (!reduced && !interacting && !selectedRef.current && !document.hidden && map.getZoom() < 1.8) {
          const center = map.getCenter();
          center.lng -= 0.0018 * dt; // ~1.8°/s, frame-rate independent
          map.setCenter(center);
        }
        raf = requestAnimationFrame(spin);
      };
      raf = requestAnimationFrame(spin);
    })().catch(() => {
      /* WebGL unavailable: tape + tables still carry the data. */
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(flyTimer.current);
      (mapRef.current as unknown as { _ro?: ResizeObserver; _touchCleanup?: () => void } | null)?._ro?.disconnect();
      (mapRef.current as unknown as { _touchCleanup?: () => void } | null)?._touchCleanup?.();
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    markersRef.current.forEach((el, code) => el.classList.toggle("is-selected", code === selected?.code));
    const map = mapRef.current as unknown as {
      setFilter?: (l: string, f: unknown) => void;
      setPaintProperty?: (l: string, p: string, v: unknown) => void;
    } | null;
    try {
      map?.setFilter?.("territory-hatch", ["==", ["get", "code"], selected?.code ?? ""]);
      map?.setFilter?.("territory-line", ["==", ["get", "code"], selected?.code ?? ""]);
      map?.setPaintProperty?.("territory-hatch", "fill-opacity", selected ? 0.55 : 0);
      map?.setPaintProperty?.("territory-line", "line-opacity", selected ? 0.95 : 0);
    } catch { /* layers may not be loaded yet */ }
  }, [selected]);

  const close = () => {
    setSelected(null);
    setFlying(null);
    mapRef.current?.flyTo({ zoom: 1.35, duration: 1400, curve: 1.3, essential: true });
  };

  return (
    <div className="sat-globe">
      <div
        ref={containerRef}
        className="sat-globe-map"
        role="img"
        aria-label={`Satellite Earth globe with the top 30 GDP countries pinned. Drag to rotate, pinch or scroll to zoom, tap a pin to fly to that country.`}
      />
      {flying && (
        <div className="sat-globe-flying" aria-live="polite">
          <span>FLYING TO</span>
          <strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/flags/${flying.iso2}.svg`} alt="" width={26} height={19} /> {flying.name}
          </strong>
        </div>
      )}
      {selected && !flying && (
        <div className="sat-globe-preview">
          <button type="button" className="sat-globe-preview-close" aria-label="Close preview" onClick={close}>
            <X size={15} />
          </button>
          <p className="sat-globe-preview-rank">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/flags/${selected.iso2}.svg`} alt="" width={22} height={16} />
            #{selected.rank} · {selected.name}
          </p>
          <strong>{compact(selected.gdp)}</strong>
          <span>
            GDP {GLOBE_LABEL_YEAR} · growth {selected.growth >= 0 ? "+" : ""}
            {selected.growth.toFixed(2)}% · World Bank
          </span>
        </div>
      )}
    </div>
  );
}
