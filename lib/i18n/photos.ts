import type { Locale } from "./locale";

interface PhotosText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  photographer: string;
  view: string;
  soon: string;
}

export const PHOTOS: Record<Locale, PhotosText> = {
  en: {
    eyebrow: "Event photos",
    title1: "RELIVE THE ",
    title2: "NIGHT.",
    body: "Every night is photographed. Once an event is over, the full gallery is shared on Google Drive.",
    photographer: "Photographer",
    view: "View photos",
    soon: "Photos available after the event",
  },
  id: {
    eyebrow: "Foto event",
    title1: "KENANG ",
    title2: "MALAMNYA.",
    body: "Setiap malam didokumentasikan. Setelah event selesai, galeri lengkapnya dibagikan lewat Google Drive.",
    photographer: "Fotografer",
    view: "Lihat foto",
    soon: "Foto tersedia setelah event selesai",
  },
};
