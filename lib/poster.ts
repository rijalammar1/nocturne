import { formatDayMonth } from "./format";
import type { Locale } from "./i18n/locale";
import type { NightEvent } from "./types";

export const POSTER_W = 1080;
export const POSTER_H = 1350;

const ACCENT = "#c6ff00";
const INK = "#070707";
const PAD = 72;
const MAX_SUPPORT_ACTS = 2;

export interface PosterOptions {
  /** Highlighted banner at the bottom, e.g. "Table V1 · 4 guests · NCT-AB12C". */
  note?: string;
  locale?: Locale;
  doors?: string;
  headliner?: string;
}

type Ctx = CanvasRenderingContext2D;

const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const spacing = (ctx: Ctx, px: number) => {
  (ctx as Ctx & { letterSpacing: string }).letterSpacing = `${px}px`;
};

/** Uses the same fonts as the site (next/font exposes them as CSS variables). */
async function loadFonts() {
  const display = cssVar("--font-anton") || "Impact, sans-serif";
  const text = cssVar("--font-inter") || "system-ui, sans-serif";
  try {
    await Promise.all([
      document.fonts.load(`100px ${display}`),
      document.fonts.load(`600 20px ${text}`),
    ]);
  } catch {
    /* fall back to whatever is available */
  }
  return { display, text };
}

/** Shrinks the font until the text fits maxWidth, then leaves that font set on ctx. */
function fit(
  ctx: Ctx,
  label: string,
  family: string,
  maxWidth: number,
  start: number,
  weight = "",
) {
  let size = start;
  spacing(ctx, 0);
  for (; size > 24; size -= 4) {
    ctx.font = `${weight}${size}px ${family}`;
    if (ctx.measureText(label).width <= maxWidth) break;
  }
  ctx.font = `${weight}${size}px ${family}`;
  return size;
}

export async function drawPoster(
  canvas: HTMLCanvasElement,
  event: NightEvent,
  options: PosterOptions = {},
) {
  const { display, text } = await loadFonts();
  canvas.width = POSTER_W;
  canvas.height = POSTER_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const contentW = POSTER_W - PAD * 2;
  ctx.textBaseline = "alphabetic";

  // background + rings
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);
  ctx.strokeStyle = "rgba(198,255,0,.16)";
  ctx.lineWidth = 2;
  for (const radius of [260, 380, 500]) {
    ctx.beginPath();
    ctx.arc(POSTER_W - 120, 300, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  // wordmark + doors
  ctx.textAlign = "left";
  ctx.fillStyle = "#fff";
  ctx.font = `44px ${display}`;
  spacing(ctx, 2);
  ctx.fillText("NOCTURNE", PAD, PAD + 40);
  const wordmarkW = ctx.measureText("NOCTURNE").width;
  ctx.fillStyle = ACCENT;
  ctx.fillText(".", PAD + wordmarkW + 2, PAD + 40);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.font = `600 22px ${text}`;
  spacing(ctx, 6);
  ctx.fillText(
    (options.doors ?? "Doors 21:00").toUpperCase(),
    POSTER_W - PAD,
    PAD + 36,
  );

  // date
  const { day, month } = formatDayMonth(event.date, options.locale);
  ctx.textAlign = "left";
  spacing(ctx, 0);
  ctx.fillStyle = ACCENT;
  ctx.font = `400px ${display}`;
  ctx.fillText(day, PAD - 8, 560);
  const monthX = PAD + ctx.measureText(day).width + 28;

  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.font = `600 24px ${text}`;
  spacing(ctx, 6);
  ctx.fillText(event.date.slice(0, 4), monthX, 440);

  ctx.fillStyle = "#fff";
  ctx.font = `130px ${display}`;
  spacing(ctx, 0);
  ctx.fillText(month, monthX, 560);

  // title + theme
  ctx.fillStyle = "#fff";
  fit(ctx, event.title.toUpperCase(), display, contentW, 150);
  ctx.fillText(event.title.toUpperCase(), PAD, 720);

  ctx.fillStyle = "rgba(255,255,255,.55)";
  fit(ctx, event.theme, text, contentW, 30);
  ctx.fillText(event.theme, PAD, 770);

  ctx.fillStyle = "rgba(255,255,255,.15)";
  ctx.fillRect(PAD, 810, contentW, 2);

  // lineup: headliner large, the rest as rows
  const headliner = event.lineup.find((a) => a.headliner);
  const others = event.lineup
    .filter((a) => a !== headliner)
    .slice(0, MAX_SUPPORT_ACTS);

  let y = 870;
  if (headliner) {
    ctx.fillStyle = ACCENT;
    ctx.font = `600 20px ${text}`;
    spacing(ctx, 6);
    ctx.fillText((options.headliner ?? "Headliner").toUpperCase(), PAD, y);

    ctx.fillStyle = "#fff";
    fit(ctx, headliner.dj.toUpperCase(), display, contentW, 130);
    ctx.fillText(headliner.dj.toUpperCase(), PAD, y + 120);

    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.font = `600 26px ${text}`;
    spacing(ctx, 4);
    ctx.fillText(`${headliner.start} – ${headliner.end}`, PAD, y + 168);
    y += 240;
  }

  others.forEach((act, i) => {
    const rowY = y + i * 64;
    ctx.textAlign = "left";
    ctx.fillStyle = "#fff";
    ctx.font = `54px ${display}`;
    spacing(ctx, 0);
    ctx.fillText(act.dj.toUpperCase(), PAD, rowY);

    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.font = `600 26px ${text}`;
    spacing(ctx, 4);
    ctx.fillText(`${act.start} – ${act.end}`, POSTER_W - PAD, rowY);
  });

  // footer
  ctx.textAlign = "left";
  if (options.note) {
    ctx.fillStyle = ACCENT;
    ctx.fillRect(PAD, 1216, contentW, 62);
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    fit(ctx, options.note.toUpperCase(), display, contentW - 48, 34);
    ctx.fillText(options.note.toUpperCase(), POSTER_W / 2, 1259);
  }
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(255,255,255,.45)";
  fit(ctx, event.ticket, text, contentW, 24, "600 ");
  ctx.fillText(event.ticket, PAD, 1312);
}

export async function downloadPoster(
  event: NightEvent,
  options: PosterOptions = {},
  filename = `nocturne-${event.date}.png`,
) {
  const canvas = document.createElement("canvas");
  await drawPoster(canvas, event, options);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }, "image/png");
}
