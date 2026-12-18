import {
  drawCover,
  loadFonts,
  loadImage,
  posterPhotoUrl,
  shade,
  spacing,
} from "./canvas-utils";
import type { Ctx } from "./canvas-utils";
import { promoPhoto } from "./data/poster-photos";
import { formatDayMonth } from "./format";
import type { Locale } from "./i18n/locale";
import type { SpecialPromo } from "./promos";
import { ACCENT, accentRgba } from "@/components/venue/constants";

export const PROMO_POSTER_W = 1080;
export const PROMO_POSTER_H = 1350;

const PAD = 72;
const MAX_TITLE_LINES = 3;
const MAX_BODY_LINES = 5;

interface Theme {
  bg: string;
  fg: string;
  accent: string;
  onAccent: string;
  ring: string;
}

/** Colourways used when there is no photo, cycled by position. */
const THEMES: Theme[] = [
  {
    bg: "#070707",
    fg: "#ffffff",
    accent: ACCENT,
    onAccent: "#070707",
    ring: accentRgba(0.16),
  },
  {
    bg: ACCENT,
    fg: "#070707",
    accent: "#070707",
    onAccent: ACCENT,
    ring: "rgba(7,7,7,.12)",
  },
  {
    bg: "#ffb020",
    fg: "#070707",
    accent: "#070707",
    onAccent: "#ffb020",
    ring: "rgba(7,7,7,.12)",
  },
];

/** With a photo the text is always light; only the accent colour rotates between promos. */
const PHOTO_ACCENTS = [ACCENT, "#ffffff", "#ffb020"];

export interface PromoPosterOptions {
  locale: Locale;
  codeLabel: string;
  bookLabel: string;
}

/** Splits text into lines that fit maxWidth with the font currently set on ctx. */
function wrap(ctx: Ctx, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const attempt = line ? `${line} ${word}` : word;
    if (!line || ctx.measureText(attempt).width <= maxWidth) line = attempt;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function drawPromoPoster(
  canvas: HTMLCanvasElement,
  promo: SpecialPromo,
  index: number,
  options: PromoPosterOptions,
) {
  const { display, text } = await loadFonts();
  const photoSrc = promoPhoto(promo.key, promo.event.id);
  const photo = photoSrc
    ? await loadImage(posterPhotoUrl(photoSrc, PROMO_POSTER_W, PROMO_POSTER_H))
    : null;

  canvas.width = PROMO_POSTER_W;
  canvas.height = PROMO_POSTER_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const theme: Theme = photo
    ? {
        bg: "#070707",
        fg: "#ffffff",
        accent: PHOTO_ACCENTS[index % PHOTO_ACCENTS.length],
        onAccent: "#070707",
        ring: "rgba(255,255,255,.12)",
      }
    : THEMES[index % THEMES.length];
  const contentW = PROMO_POSTER_W - PAD * 2;
  ctx.textBaseline = "alphabetic";

  // background: photo under a dark gradient, or the colourway
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, PROMO_POSTER_W, PROMO_POSTER_H);
  if (photo) {
    drawCover(ctx, photo, PROMO_POSTER_W, PROMO_POSTER_H);
    shade(ctx, PROMO_POSTER_W, PROMO_POSTER_H);
  }
  ctx.strokeStyle = theme.ring;
  ctx.lineWidth = 2;
  for (const radius of [260, 380, 500]) {
    ctx.beginPath();
    ctx.arc(PROMO_POSTER_W - 120, 300, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  // wordmark and event date
  ctx.textAlign = "left";
  ctx.fillStyle = theme.fg;
  ctx.font = `44px ${display}`;
  spacing(ctx, 2);
  ctx.fillText("NOCTURNE.", PAD, PAD + 40);

  const { day, month } = formatDayMonth(promo.event.date, options.locale);
  ctx.textAlign = "right";
  ctx.font = `600 24px ${text}`;
  spacing(ctx, 6);
  ctx.fillText(`${day} ${month}`, PROMO_POSTER_W - PAD, PAD + 36);

  // event name
  ctx.textAlign = "left";
  ctx.fillStyle = theme.accent;
  ctx.font = `600 26px ${text}`;
  spacing(ctx, 8);
  ctx.fillText(promo.event.title.toUpperCase(), PAD, 280);

  // title: as large as fits in three lines
  spacing(ctx, 0);
  const title = promo.title.toUpperCase();
  let size = 230;
  let lines: string[] = [];
  for (; size >= 80; size -= 8) {
    ctx.font = `${size}px ${display}`;
    lines = wrap(ctx, title, contentW);
    if (lines.length <= MAX_TITLE_LINES) break;
  }
  ctx.fillStyle = theme.fg;
  let y = 330 + size;
  for (const line of lines) {
    ctx.fillText(line, PAD, y);
    y += size * 0.95;
  }

  // description
  ctx.font = `500 34px ${text}`;
  ctx.globalAlpha = photo ? 0.92 : 0.8;
  wrap(ctx, promo.text, contentW)
    .slice(0, MAX_BODY_LINES)
    .forEach((line, i) => ctx.fillText(line, PAD, y + 20 + i * 46));
  ctx.globalAlpha = 1;

  // promo code banner
  if (promo.code) {
    ctx.fillStyle = theme.accent;
    ctx.fillRect(PAD, 1090, contentW, 120);
    ctx.fillStyle = theme.onAccent;
    ctx.font = `600 20px ${text}`;
    spacing(ctx, 6);
    ctx.fillText(options.codeLabel.toUpperCase(), PAD + 28, 1128);
    ctx.font = `76px ${display}`;
    spacing(ctx, 4);
    ctx.fillText(promo.code, PAD + 28, 1192);
  }

  // footer
  ctx.fillStyle = theme.fg;
  ctx.globalAlpha = 0.8;
  ctx.font = `600 22px ${text}`;
  spacing(ctx, 6);
  ctx.fillText(
    `${promo.event.title.toUpperCase()} · ${options.bookLabel.toUpperCase()}`,
    PAD,
    1296,
  );
  ctx.globalAlpha = 1;
}
