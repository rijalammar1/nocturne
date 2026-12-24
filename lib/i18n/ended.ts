import type { Locale } from "./locale";

interface EndedText {
  /** Calendar legend entry and tooltip for nights that are over. */
  ended: string;
  /** Tooltip for today's date in the calendar. */
  today: string;
  /** Shown instead of the Drive button while no real gallery link is set. */
  galleryLater: string;
  /** Empty state when no night is left to book. */
  noUpcoming: string;
}

export const ENDED: Record<Locale, EndedText> = {
  en: {
    ended: "Ended",
    today: "Today",
    galleryLater: "Gallery coming soon",
    noUpcoming: "New nights are announced soon.",
  },
  id: {
    ended: "Selesai",
    today: "Hari ini",
    galleryLater: "Galeri segera hadir",
    noUpcoming: "Malam berikutnya segera diumumkan.",
  },
};
