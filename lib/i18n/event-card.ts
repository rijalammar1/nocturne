import type { Locale } from "./locale";

export const CARD: Record<
  Locale,
  { flip: string; unflip: string; prev: string; next: string }
> = {
  en: {
    flip: "Click for details",
    unflip: "Back to poster",
    prev: "Previous event",
    next: "Next event",
  },
  id: {
    flip: "Klik untuk detail",
    unflip: "Kembali ke poster",
    prev: "Event sebelumnya",
    next: "Event berikutnya",
  },
};
