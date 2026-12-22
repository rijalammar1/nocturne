import type { Locale } from "./locale";

interface VenuePageText {
  zones: { eyebrow: string; title1: string; title2: string; body: string };
  match: { eyebrow: string };
  info: { eyebrow: string; glance: string };
}

export const VENUE_PAGE: Record<Locale, VenuePageText> = {
  en: {
    zones: {
      eyebrow: "The zones",
      title1: "FIND YOUR ",
      title2: "SPOT.",
      body: "Pick a zone to see how it feels, how busy it gets and what its tables cost.",
    },
    match: { eyebrow: "Not sure yet?" },
    info: { eyebrow: "Before you come", glance: "At a glance" },
  },
  id: {
    zones: {
      eyebrow: "Zona",
      title1: "TEMUKAN ",
      title2: "POSISIMU.",
      body: "Pilih zona untuk melihat suasananya, seberapa ramai, dan berapa harga mejanya.",
    },
    match: { eyebrow: "Masih bingung?" },
    info: { eyebrow: "Sebelum datang", glance: "Sekilas" },
  },
};
