import type { Locale } from "./locale";

interface SpecialsText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  codeLabel: string;
  bookLabel: string;
  open: string;
  prev: string;
  next: string;
}

export const SPECIALS: Record<Locale, SpecialsText> = {
  en: {
    eyebrow: "Specials",
    title1: "PROMOS & ",
    title2: "PERKS.",
    body: "Deals for the nights ahead. Click a poster to enlarge it and note the code.",
    codeLabel: "Code",
    bookLabel: "Book online",
    open: "View poster",
    prev: "Previous",
    next: "Next",
  },
  id: {
    eyebrow: "Spesial",
    title1: "PROMO & ",
    title2: "KEUNTUNGAN.",
    body: "Penawaran untuk malam-malam mendatang. Klik poster untuk memperbesar dan catat kodenya.",
    codeLabel: "Kode",
    bookLabel: "Pesan online",
    open: "Lihat poster",
    prev: "Sebelumnya",
    next: "Berikutnya",
  },
};
