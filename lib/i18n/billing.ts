import type { DiscountReason } from "../billing";
import { formatCurrency } from "../format";
import type { Locale } from "./locale";

interface MethodText {
  name: string;
  text: string;
  fee: string;
}

interface BillingText {
  codeTitle: string;
  codePlaceholder: string;
  apply: string;
  remove: string;
  appliedOk: string;
  kinds: { referral: string; promo: string };
  reasons: (reason: DiscountReason, detail?: string | number) => string;
  stale: (reason: string) => string;
  codes: Record<string, { label: string; about: string }>;
  bill: {
    title: string;
    orders: string;
    topUp: string;
    topUpHint: string;
    discount: string;
    subtotal: string;
    service: (percent: number) => string;
    tax: (percent: number) => string;
    bookingFee: string;
    total: string;
  };
  now: {
    title: string;
    deposit: (percent: number) => string;
    bookingFee: string;
    paymentFee: string;
    payNow: string;
    atVenue: string;
    atVenueHint: string;
  };
  methodsTitle: string;
  methods: Record<"qris" | "bank" | "card", MethodText>;
  pay: (amount: string) => string;
  processing: string;
  note: string;
  receipt: {
    title: string;
    method: string;
    paidNow: string;
    atVenue: string;
    reference: string;
  };
}

const ITEM: Record<Locale, Record<string, string>> = {
  en: { m4: "Acid Negroni", m8: "Champagne Bottle", m11: "Sparkler Parade" },
  id: { m4: "Acid Negroni", m8: "Botol Champagne", m11: "Sparkler Parade" },
};

export const BILLING: Record<Locale, BillingText> = {
  en: {
    codeTitle: "Referral or promo code",
    codePlaceholder: "Enter code",
    apply: "Apply",
    remove: "Remove code",
    appliedOk: "Code applied.",
    kinds: { referral: "Referral", promo: "Promo" },
    reasons: (reason, detail) => {
      switch (reason) {
        case "unknown":
          return "This code is not valid.";
        case "duplicate":
          return "This code is already applied.";
        case "event":
          return "This code does not apply to this event.";
        case "arrival":
          return `Only valid when you arrive before ${detail}.`;
        case "minOrders":
          return `Add at least ${formatCurrency(Number(detail))} of food and drinks to use this code.`;
        case "noOrders":
          return "Add food or drinks to your order first.";
        case "needsItem":
          return `Add ${ITEM.en[String(detail)] ?? "the required item"} to your order to use this code.`;
        case "needsPair":
          return `Order at least 2 × ${ITEM.en[String(detail)] ?? "the item"} to use this code.`;
      }
    },
    stale: (reason) => `No longer applies: ${reason}`,
    codes: {
      RAKA10: {
        label: "Referral from Raka Pratama",
        about: "10% off pre-orders (up to Rp 200.000)",
      },
      NADIA10: {
        label: "Referral from Nadia Putri",
        about: "10% off pre-orders (up to Rp 200.000)",
      },
      WELCOME: {
        label: "Welcome offer",
        about: "10% off pre-orders (up to Rp 150.000) from Rp 300.000",
      },
      EARLY: {
        label: "Early table deal",
        about: "Rp 100.000 off pre-orders when you arrive before 22:00",
      },
      BDAY: { label: "Birthday sparkler", about: "One Sparkler Parade on us" },
      BUDDY: {
        label: "Bring a friend",
        about: "Every second Acid Negroni on us",
      },
      BUBBLES: {
        label: "Bottle bundle",
        about: "15% off the champagne bottle",
      },
    },
    bill: {
      title: "Estimated bill",
      orders: "Food & drink pre-orders",
      topUp: "Minimum spend balance",
      topUpHint:
        "The part of your minimum spend not covered by pre-orders. You enjoy it at the venue.",
      discount: "Discount",
      subtotal: "Subtotal",
      service: (p) => `Service charge ${p}%`,
      tax: (p) => `Tax (PB1) ${p}%`,
      bookingFee: "Booking fee",
      total: "Estimated total",
    },
    now: {
      title: "Payment",
      deposit: (p) => `Deposit (${p}% of bill)`,
      bookingFee: "Booking fee (non-refundable)",
      paymentFee: "Payment fee",
      payNow: "Pay now",
      atVenue: "Pay at the venue",
      atVenueHint:
        "Remaining bill, settled on the night. Your deposit is deducted.",
    },
    methodsTitle: "Payment method",
    methods: {
      qris: {
        name: "QRIS",
        text: "Scan with any e-wallet or mobile banking app.",
        fee: "Fee 0.7%",
      },
      bank: {
        name: "Bank transfer",
        text: "Pay through a virtual account number.",
        fee: "Fee Rp 4.000",
      },
      card: {
        name: "Credit / debit card",
        text: "Visa or Mastercard.",
        fee: "Fee 2.9% + Rp 2.000",
      },
    },
    pay: (amount) => `Pay ${amount} & confirm`,
    processing: "Processing payment…",
    note: "Prototype checkout: no real payment is taken. Rates, fees and codes are sample values.",
    receipt: {
      title: "Payment",
      method: "Method",
      paidNow: "Paid now",
      atVenue: "To pay at the venue",
      reference: "Reference",
    },
  },
  id: {
    codeTitle: "Kode referral atau promo",
    codePlaceholder: "Masukkan kode",
    apply: "Pakai",
    remove: "Hapus kode",
    appliedOk: "Kode berhasil dipakai.",
    kinds: { referral: "Referral", promo: "Promo" },
    reasons: (reason, detail) => {
      switch (reason) {
        case "unknown":
          return "Kode ini tidak valid.";
        case "duplicate":
          return "Kode ini sudah dipakai.";
        case "event":
          return "Kode ini tidak berlaku untuk event ini.";
        case "arrival":
          return `Hanya berlaku jika kamu datang sebelum ${detail}.`;
        case "minOrders":
          return `Tambah makanan dan minuman minimal ${formatCurrency(Number(detail))} untuk memakai kode ini.`;
        case "noOrders":
          return "Tambahkan makanan atau minuman dulu.";
        case "needsItem":
          return `Tambahkan ${ITEM.id[String(detail)] ?? "item yang disyaratkan"} ke pesananmu untuk memakai kode ini.`;
        case "needsPair":
          return `Pesan minimal 2 × ${ITEM.id[String(detail)] ?? "item"} untuk memakai kode ini.`;
      }
    },
    stale: (reason) => `Tidak berlaku lagi: ${reason}`,
    codes: {
      RAKA10: {
        label: "Referral dari Raka Pratama",
        about: "Diskon 10% pesanan (maks. Rp 200.000)",
      },
      NADIA10: {
        label: "Referral dari Nadia Putri",
        about: "Diskon 10% pesanan (maks. Rp 200.000)",
      },
      WELCOME: {
        label: "Penawaran selamat datang",
        about: "Diskon 10% pesanan (maks. Rp 150.000) mulai Rp 300.000",
      },
      EARLY: {
        label: "Promo meja awal",
        about: "Potongan Rp 100.000 jika datang sebelum 22:00",
      },
      BDAY: {
        label: "Kembang api ulang tahun",
        about: "Satu Sparkler Parade gratis",
      },
      BUDDY: { label: "Ajak teman", about: "Setiap Acid Negroni kedua gratis" },
      BUBBLES: { label: "Paket botol", about: "Diskon 15% botol champagne" },
    },
    bill: {
      title: "Perkiraan tagihan",
      orders: "Pesanan makanan & minuman",
      topUp: "Sisa minimum spend",
      topUpHint:
        "Bagian minimum spend yang belum tertutup pesanan di muka. Dinikmati langsung di venue.",
      discount: "Diskon",
      subtotal: "Subtotal",
      service: (p) => `Service charge ${p}%`,
      tax: (p) => `Pajak (PB1) ${p}%`,
      bookingFee: "Biaya pemesanan",
      total: "Perkiraan total",
    },
    now: {
      title: "Pembayaran",
      deposit: (p) => `Deposit (${p}% dari tagihan)`,
      bookingFee: "Biaya pemesanan (tidak dapat dikembalikan)",
      paymentFee: "Biaya pembayaran",
      payNow: "Bayar sekarang",
      atVenue: "Dibayar di venue",
      atVenueHint:
        "Sisa tagihan, diselesaikan saat datang. Deposit sudah dipotong.",
    },
    methodsTitle: "Metode pembayaran",
    methods: {
      qris: {
        name: "QRIS",
        text: "Scan dengan e-wallet atau aplikasi mobile banking.",
        fee: "Biaya 0,7%",
      },
      bank: {
        name: "Transfer bank",
        text: "Bayar lewat nomor virtual account.",
        fee: "Biaya Rp 4.000",
      },
      card: {
        name: "Kartu kredit / debit",
        text: "Visa atau Mastercard.",
        fee: "Biaya 2,9% + Rp 2.000",
      },
    },
    pay: (amount) => `Bayar ${amount} & konfirmasi`,
    processing: "Memproses pembayaran…",
    note: "Checkout prototype: tidak ada pembayaran sungguhan. Tarif, biaya, dan kode hanyalah contoh.",
    receipt: {
      title: "Pembayaran",
      method: "Metode",
      paidNow: "Dibayar sekarang",
      atVenue: "Dibayar di venue",
      reference: "Referensi",
    },
  },
};
