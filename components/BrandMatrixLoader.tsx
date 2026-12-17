/**
 * Official-logo 3×3 matrix loader.
 *
 * The GDP globe mark (same paths as app/icon.svg) is sliced into a
 * 3×3 grid: each tile clips its third of the silhouette and pulses
 * in diagonal stagger, so the logo assembles itself while loading.
 * Pure SVG + CSS — safe in server components (app/loading.tsx) and
 * inline client loading states. Reduced-motion shows the full logo.
 */
const TILES = Array.from({ length: 9 }, (_, index) => ({
  col: index % 3,
  row: Math.floor(index / 3),
}));

function GlobeMark() {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
      <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
      <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
      <circle cx="12" cy="12" r="10" />
    </g>
  );
}

export default function BrandMatrixLoader({
  size = "md",
  label,
}: {
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  const px = size === "sm" ? 36 : size === "lg" ? 84 : 54;
  return (
    <span
      className={`brand-matrix-loader brand-matrix-${size}`}
      role="status"
      aria-label={label ?? "Loading"}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {TILES.map(({ col, row }) => (
            <clipPath key={`${col}-${row}`} id={`gdp-tile-${col}-${row}`}>
              <rect x={col * 8} y={row * 8} width="8" height="8" />
            </clipPath>
          ))}
        </defs>
        {TILES.map(({ col, row }) => (
          <g
            key={`${col}-${row}`}
            className="brand-matrix-tile"
            style={{ animationDelay: `${(row + col) * 0.11}s` }}
          >
            <rect
              className="brand-matrix-cell"
              x={col * 8 + 0.35}
              y={row * 8 + 0.35}
              width="7.3"
              height="7.3"
              rx="1.6"
            />
            <g clipPath={`url(#gdp-tile-${col}-${row})`}>
              <GlobeMark />
            </g>
          </g>
        ))}
        <circle className="brand-matrix-dot" cx="21.4" cy="21.4" r="1.35" />
      </svg>
      {label ? <span className="brand-matrix-label">{label}</span> : null}
    </span>
  );
}
