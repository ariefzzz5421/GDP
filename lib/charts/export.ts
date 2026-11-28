import { countryColor } from "@/components/charts/RaceChart";

import {
  formatMetric,
  metricUnit,
  ranked,
  type Observation,
  type Country,
  type Dataset,
  type Metric,
} from "@/lib/data/model";

export function download(content: Blob, filename: string) {
  const u = URL.createObjectURL(content);
  const a = document.createElement("a");
  a.href = u;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}

export async function exportRace(
  rows: Observation[],
  countries: Country[],
  dataset: Dataset,
  metric: Metric,
  year: number,
) {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 190 + rows.length * 52;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas unavailable");

  ctx.fillStyle = "#0b111b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#f0f5fa";
  ctx.font = "bold 38px sans-serif";
  ctx.fillText(
    `GDP.  ${metric === "gdp" ? "Economic power" : metric === "pc" ? "Prosperity per person" : "Population of the world"} / ${year}`,
    45,
    65,
  );
  ctx.font = "18px sans-serif";
  ctx.fillStyle = "#a4b2c5";
  ctx.fillText(`${dataset.source} · ${metricUnit(metric, dataset.unit)}`, 45, 103);
  const max = rows[0]?.[metric] ?? 1;

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const c = countries.find((c) => c.code === r.code)!;
    const y = 140 + i * 52;
    ctx.font = "18px sans-serif";
    ctx.fillStyle = "#d9e1eb";
    ctx.fillText(`${i + 1}.`, 45, y + 24);
    try {
      const flag = new Image();
      flag.src = `/flags/${c.iso2 === "JG" ? "xx" : c.iso2.toLowerCase()}.svg`;
      await flag.decode();
      ctx.drawImage(flag, 80, y + 4, 30, 22);
    } catch {
      /* Country name remains the accessible fallback. */
    }
    ctx.fillText(c.name, 125, y + 24, 225);
    ctx.fillStyle = countryColor(r.code);
    const width = ((r[metric] ?? 0) / max) * 970;
    ctx.fillRect(370, y, width, 30);
    ctx.fillStyle = "#edf6fa";
    ctx.fillText(formatMetric(r[metric], metric), 385 + width, y + 23);
  }

  ctx.fillStyle = "#8fa0b3";
  ctx.font = "14px sans-serif";
  ctx.fillText(
    `${dataset.version} · Snapshot ${dataset.retrievedAt.slice(0, 10)} · ${dataset.mode === "historical" ? "Historical estimates" : dataset.mode === "outlook" ? "Actuals / estimates / projections" : "Reported actuals; subject to revision"}`,
    45,
    canvas.height - 20,
  );

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve),
  );
  if (!blob) throw Error("Image export failed");
  download(blob, `gdp-${dataset.mode}-${metric}-${year}.png`);
}

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/** MediaRecorder formats, in preference order: MP4 first, WebM as fallback. */
const VIDEO_MIME_CANDIDATES = [
  "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
  "video/mp4",
  "video/webm;codecs=vp9",
  "video/webm",
] as const;

/**
 * Records the bar-chart race as a video: the top 15 of the given country
 * codes per year, ~140ms per year. By default every year of the dataset is
 * recorded; `options.startYear` / `options.endYear` narrow the range (they
 * are clamped to the dataset bounds and swapped if reversed). The video is
 * recorded as MP4 where the browser's MediaRecorder supports it, and falls
 * back to WebM otherwise. `onProgress` is called with a 0–1 fraction after
 * each year is drawn. Returns the format actually recorded (`"mp4"` or
 * `"webm"`) so callers can label the download honestly.
 */
export async function exportRaceVideo(
  dataset: Dataset,
  countries: Country[],
  metric: Metric,
  codes: string[],
  onProgress?: (progress: number) => void,
  options?: { startYear?: number; endYear?: number },
): Promise<"mp4" | "webm"> {
  if (
    typeof MediaRecorder === "undefined" ||
    typeof HTMLCanvasElement === "undefined" ||
    !("captureStream" in HTMLCanvasElement.prototype)
  ) {
    throw Error(
      "Video export is not supported in this browser (MediaRecorder / canvas capture unavailable). Try Chrome or Edge.",
    );
  }

  const width = 1600;
  const height = 1000;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas unavailable");

  const countryByCode = new Map(countries.map((c) => [c.code, c]));
  const codeSet = new Set(codes);
  const clampYear = (value: number | undefined, fallback: number) =>
    value !== undefined && Number.isFinite(value)
      ? Math.min(dataset.maxYear, Math.max(dataset.minYear, Math.round(value)))
      : fallback;
  let startYear = clampYear(options?.startYear, dataset.minYear);
  let endYear = clampYear(options?.endYear, dataset.maxYear);
  if (startYear > endYear) [startYear, endYear] = [endYear, startYear];
  const years: number[] = [];
  for (let y = startYear; y <= endYear; y++) years.push(y);

  const drawYear = (year: number) => {
    const rows = ranked(dataset.rows, year, metric)
      .filter((r) => codeSet.has(r.code))
      .slice(0, 15);
    const max = rows[0]?.[metric] ?? 1;

    ctx.fillStyle = "#0b111b";
    ctx.fillRect(0, 0, width, height);

    // Year watermark, echoing the on-screen race chart.
    ctx.fillStyle = "#1e2e41";
    ctx.font = "bold 190px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(String(year), width - 55, height - 60);
    ctx.textAlign = "left";

    ctx.fillStyle = "#f0f5fa";
    ctx.font = "bold 38px sans-serif";
    ctx.fillText(
      `GDP.  ${metric === "gdp" ? "Economic power" : metric === "pc" ? "Prosperity per person" : "Population of the world"} / ${year}`,
      45,
      65,
    );
    ctx.font = "18px sans-serif";
    ctx.fillStyle = "#a4b2c5";
    ctx.fillText(
      `${dataset.source} · ${metricUnit(metric, dataset.unit)}`,
      45,
      103,
    );

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const c = countryByCode.get(r.code);
      if (!c) continue;
      const y = 140 + i * 52;
      ctx.font = "18px sans-serif";
      ctx.fillStyle = "#d9e1eb";
      ctx.fillText(`${i + 1}.`, 45, y + 24);
      ctx.fillText(c.name, 85, y + 24, 265);
      ctx.fillStyle = countryColor(r.code);
      const barWidth = ((r[metric] ?? 0) / max) * 970;
      ctx.fillRect(370, y, barWidth, 30);
      ctx.fillStyle = "#edf6fa";
      ctx.fillText(formatMetric(r[metric], metric), 385 + barWidth, y + 23);
    }
    if (!rows.length) {
      ctx.font = "20px sans-serif";
      ctx.fillStyle = "#8fa0b3";
      ctx.fillText("No data for this year.", 45, 180);
    }

    ctx.fillStyle = "#8fa0b3";
    ctx.font = "14px sans-serif";
    ctx.fillText(
      `${dataset.version} · ${dataset.mode === "historical" ? "Historical estimates" : dataset.mode === "outlook" ? "Actuals / estimates / projections" : "Reported actuals; subject to revision"}`,
      45,
      height - 20,
    );
  };

  drawYear(years[0]);

  const stream = canvas.captureStream(30);
  const mimeType = VIDEO_MIME_CANDIDATES.find((candidate) =>
    MediaRecorder.isTypeSupported(candidate),
  );
  const recorder = new MediaRecorder(stream, {
    ...(mimeType ? { mimeType } : {}),
    videoBitsPerSecond: 5_000_000,
  });
  // Trust the recorder's actual format over the requested one: browsers may
  // substitute their default when the requested type is only partly usable.
  const recordedType = recorder.mimeType || mimeType || "video/webm";
  const format: "mp4" | "webm" = recordedType.includes("mp4")
    ? "mp4"
    : "webm";
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size) chunks.push(event.data);
  };
  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  recorder.start(200);
  for (let i = 0; i < years.length; i++) {
    drawYear(years[i]);
    onProgress?.((i + 1) / years.length);
    await sleep(140);
  }
  recorder.stop();
  await stopped;

  const blob = new Blob(chunks, { type: recordedType.split(";")[0] });
  if (!blob.size) throw Error("Video export failed");
  download(
    blob,
    `gdp-${dataset.mode}-${metric}-${startYear}-${endYear}.${format}`,
  );
  return format;
}
