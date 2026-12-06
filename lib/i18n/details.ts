import type { Locale } from "./locale";

interface DetailsText {
  step: string;
  title1: string;
  title2: string;
  intro: string;
  yourNight: string;
  changeDate: string;
  guestsLabel: string;
  nameLabel: string;
  namePlaceholder: string;
  nameHint: string;
  arrivalLabel: string;
  splitLabel: string;
  splitYes: string;
  splitYesText: string;
  splitNo: string;
  splitNoText: string;
  progress: (done: number, total: number) => string;
  complete: string;
  incomplete: string;
  bookedUnder: string;
  bill: string;
  splitYesShort: string;
  splitNoShort: string;
}

export const DETAILS: Record<Locale, DetailsText> = {
  en: {
    step: "Details",
    title1: "YOUR ",
    title2: "DETAILS.",
    intro:
      "Tell us about your group first. Table and menu open once everything below is filled in.",
    yourNight: "Your night",
    changeDate: "Change date",
    guestsLabel: "How many people?",
    nameLabel: "Booking under the name of",
    namePlaceholder: "e.g. Sam Wijaya",
    nameHint:
      "At least 2 characters. This is the name we look for at the door.",
    arrivalLabel: "What time will you arrive?",
    splitLabel: "Split the bill?",
    splitYes: "Yes, split it",
    splitYesText: "Everyone pays their own share through an invite link.",
    splitNo: "No, I’ll pay",
    splitNoText: "One person settles the whole bill.",
    progress: (done, total) => `${done} of ${total} completed`,
    complete:
      "All set. Continue to pick your table, then order food and drinks.",
    incomplete: "Fill in every field to continue.",
    bookedUnder: "Booked under",
    bill: "Bill",
    splitYesShort: "Split between guests",
    splitNoShort: "Paid by one person",
  },
  id: {
    step: "Detail",
    title1: "DETAIL ",
    title2: "PEMESANAN.",
    intro:
      "Ceritakan dulu tentang rombonganmu. Meja dan menu terbuka setelah semua isian di bawah terisi.",
    yourNight: "Malammu",
    changeDate: "Ubah tanggal",
    guestsLabel: "Berapa orang?",
    nameLabel: "Pemesanan atas nama",
    namePlaceholder: "mis. Sam Wijaya",
    nameHint: "Minimal 2 karakter. Nama ini yang kami cari di pintu masuk.",
    arrivalLabel: "Jam berapa kamu datang?",
    splitLabel: "Patungan?",
    splitYes: "Ya, patungan",
    splitYesText: "Semua orang membayar bagiannya sendiri lewat link undangan.",
    splitNo: "Tidak, aku yang bayar",
    splitNoText: "Satu orang menyelesaikan seluruh tagihan.",
    progress: (done, total) => `${done} dari ${total} terisi`,
    complete:
      "Semua siap. Lanjut memilih meja, lalu pesan makanan dan minuman.",
    incomplete: "Isi semua kolom untuk melanjutkan.",
    bookedUnder: "Atas nama",
    bill: "Tagihan",
    splitYesShort: "Dibagi antar tamu",
    splitNoShort: "Dibayar satu orang",
  },
};
