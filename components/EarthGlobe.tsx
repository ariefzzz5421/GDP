/**
 * Pure-CSS animated Earth (styles in app/globals.css, `.earth-globe*`).
 * Decorative only — no images, no canvas, no client JS required.
 */
export default function EarthGlobe({ size = "large" }: { size?: "large" | "small" }) {
  return (
    <div className={`earth-globe earth-globe-${size}`} aria-hidden="true">
      <span className="earth-star earth-star-1" />
      <span className="earth-star earth-star-2" />
      <span className="earth-star earth-star-3" />
      <span className="earth-star earth-star-4" />
      <span className="earth-orbit">
        <span className="earth-moon" />
      </span>
      <div className="earth-sphere">
        <span className="earth-continents" />
        <span className="earth-shade" />
      </div>
    </div>
  );
}
