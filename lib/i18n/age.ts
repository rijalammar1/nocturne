import type { Locale } from "./locale";

interface AgeText {
  eyebrow: string;
  title: string;
  body: string;
  yes: string;
  no: string;
  remember: string;
  deniedTitle: string;
  deniedBody: string;
}

export const AGE: Record<Locale, AgeText> = {
  en: {
    eyebrow: "Age check",
    title: "ARE YOU 18 OR OLDER?",
    body: "NOCTURNE is an adults-only venue. You must be at least 18 to enter this site and the club.",
    yes: "I’m 18 or older",
    no: "I’m under 18",
    remember: "We remember your answer on this device for 30 days.",
    deniedTitle: "SORRY, YOU CAN’T ENTER.",
    deniedBody:
      "You must be 18 or older to visit NOCTURNE. Come back when you’re old enough.",
  },
  id: {
    eyebrow: "Cek usia",
    title: "APAKAH USIAMU 18+?",
    body: "NOCTURNE adalah venue khusus dewasa. Kamu harus berusia minimal 18 tahun untuk masuk ke situs dan klub ini.",
    yes: "Usiaku 18 tahun atau lebih",
    no: "Usiaku di bawah 18 tahun",
    remember: "Kami mengingat jawabanmu di perangkat ini selama 30 hari.",
    deniedTitle: "MAAF, KAMU BELUM BISA MASUK.",
    deniedBody:
      "Kamu harus berusia 18 tahun atau lebih untuk mengunjungi NOCTURNE. Kembali lagi kalau sudah cukup umur.",
  },
};
