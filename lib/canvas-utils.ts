export type Ctx = CanvasRenderingContext2D;

const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export const spacing = (ctx: Ctx, px: number) => {
  (ctx as Ctx & { letterSpacing: string }).letterSpacing = `${px}px`;
};

/** Same fonts as the site (next/font exposes them as CSS variables). */
export async function loadFonts() {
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

/** Asks Unsplash for an already-cropped photo of the poster's size; other URLs (local files) are used as they are. */
export function posterPhotoUrl(src: string, width: number, height: number) {
  if (src.startsWith("/")) return src;
  try {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("h", String(height));
    url.searchParams.set("fit", "crop");
    url.searchParams.set("q", "75");
    return url.toString();
  } catch {
    return src;
  }
}

const images = new Map<string, Promise<HTMLImageElement | null>>();

/** Loads an image for canvas use (CORS-enabled so the canvas can still be exported). Resolves null on failure. */
export function loadImage(src: string) {
  let pending = images.get(src);
  if (!pending) {
    pending = new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
    images.set(src, pending);
  }
  return pending;
}

/** Draws the image to fill the whole area (like object-fit: cover). */
export function drawCover(
  ctx: Ctx,
  img: HTMLImageElement,
  width: number,
  height: number,
) {
  const scale = Math.max(width / img.width, height / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
}

/** Dark gradient over a photo so light text stays readable. */
export function shade(ctx: Ctx, width: number, height: number) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "rgba(7,7,7,.6)");
  gradient.addColorStop(0.4, "rgba(7,7,7,.45)");
  gradient.addColorStop(1, "rgba(7,7,7,.94)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}
