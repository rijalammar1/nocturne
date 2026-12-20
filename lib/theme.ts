export type PaletteId = "lime" | "ember" | "magenta" | "ice";

interface Palette {
  name: string;
  accent: string;
  /** Lighter shade used when hovering primary buttons. */
  hover: string;
  rgb: [number, number, number];
}

/** Add your own entry here, then point ACTIVE_PALETTE at it. */
export const PALETTES: Record<PaletteId, Palette> = {
  lime: {
    name: "Lime",
    accent: "#c6ff00",
    hover: "#d8ff4d",
    rgb: [198, 255, 0],
  },
  ember: {
    name: "Ember",
    accent: "#ff6a2b",
    hover: "#ff8553",
    rgb: [255, 106, 43],
  },
  magenta: {
    name: "Magenta",
    accent: "#ff3d9a",
    hover: "#ff66b0",
    rgb: [255, 61, 154],
  },
  ice: {
    name: "Ice",
    accent: "#8fd3ff",
    hover: "#b3e2ff",
    rgb: [143, 211, 255],
  },
};

/** The palette the whole site uses. Change this one word to re-colour everything. */
export const ACTIVE_PALETTE: PaletteId = "lime";

export const palette = PALETTES[ACTIVE_PALETTE];
export const ACCENT = palette.accent;

/** rgba() string for canvas and SVG, e.g. accentRgba(0.16). */
export const accentRgba = (alpha: number) =>
  `rgba(${palette.rgb.join(",")},${alpha})`;

/** Overrides the Tailwind colour tokens (bg-acid, text-acid, border-acid...) for the whole site. */
export const THEME_CSS = `:root{--color-acid:${palette.accent};--color-acid-hover:${palette.hover}}`;
