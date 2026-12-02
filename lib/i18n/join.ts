import type { Locale } from "./locale";

interface JoinText {
  badge: string;
  heading: string;
  intro: string;
  share: string;
  shareNote: (guests: number) => string;
  nameLabel: string;
  namePlaceholder: string;
  imIn: string;
  cantMake: string;
  friend: string;
  inTitle: (name: string) => string;
  inText: string;
  outTitle: string;
  outText: string;
  changeAnswer: string;
  payShare: string;
  paid: string;
  payNote: string;
  addCalendar: string;
  invalidTitle: string;
  invalidText: string;
  goHome: string;
  previewInvite: string;
}

export const JOIN: Record<Locale, JoinText> = {
  en: {
    badge: "You’re invited",
    heading: "SAVE YOUR SPOT.",
    intro: "A friend booked a table and saved a place for you.",
    share: "Your share",
    shareNote: (n) => `Split equally between ${n} guests.`,
    nameLabel: "Your name",
    namePlaceholder: "e.g. Sam",
    imIn: "I’m in",
    cantMake: "Can’t make it",
    friend: "friend",
    inTitle: (name) => `SEE YOU THERE, ${name.toUpperCase()}!`,
    inText:
      "You are on the guest list. Pay your share now or settle with the host later.",
    outTitle: "MAYBE NEXT TIME.",
    outText:
      "We let the host know you can’t make it. (Prototype: nothing is actually sent.)",
    changeAnswer: "Change my answer",
    payShare: "Pay my share",
    paid: "Paid",
    payNote: "Prototype: no payment is processed.",
    addCalendar: "Add to calendar",
    invalidTitle: "THIS INVITE LINK LOOKS BROKEN",
    invalidText: "Ask the host to send the link again.",
    goHome: "Back to home",
    previewInvite: "Preview invite",
  },
  id: {
    badge: "Kamu diundang",
    heading: "AMANKAN TEMPATMU.",
    intro: "Temanmu memesan meja dan menyisakan tempat untukmu.",
    share: "Bagianmu",
    shareNote: (n) => `Dibagi rata untuk ${n} tamu.`,
    nameLabel: "Namamu",
    namePlaceholder: "mis. Sam",
    imIn: "Aku ikut",
    cantMake: "Tidak bisa",
    friend: "teman",
    inTitle: (name) => `SAMPAI JUMPA, ${name.toUpperCase()}!`,
    inText:
      "Kamu sudah masuk daftar tamu. Bayar bagianmu sekarang atau selesaikan dengan pemesan nanti.",
    outTitle: "LAIN KALI YA.",
    outText:
      "Kami kabari pemesan bahwa kamu tidak bisa datang. (Prototype: tidak ada yang benar-benar dikirim.)",
    changeAnswer: "Ubah jawabanku",
    payShare: "Bayar bagianku",
    paid: "Lunas",
    payNote: "Prototype: tidak ada pembayaran yang diproses.",
    addCalendar: "Tambah ke kalender",
    invalidTitle: "LINK UNDANGAN INI BERMASALAH",
    invalidText: "Minta pemesan mengirim ulang linknya.",
    goHome: "Kembali ke beranda",
    previewInvite: "Pratinjau undangan",
  },
};
