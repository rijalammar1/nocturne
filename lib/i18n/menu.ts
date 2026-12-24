import type { Locale } from "./locale";

export const MENU: Record<Locale, { open: string; close: string }> = {
  en: { open: "Open menu", close: "Close menu" },
  id: { open: "Buka menu", close: "Tutup menu" },
};
