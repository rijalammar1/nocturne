import type { Locale } from "./locale";

interface ReceiptText {
  stamp: string;
  fees: string;
  how: string;
  paidStamp: string;
}

export const RECEIPT: Record<Locale, ReceiptText> = {
  en: {
    stamp: "Estimate",
    fees: "Service, tax & fees",
    how: "How is this calculated?",
    paidStamp: "Paid",
  },
  id: {
    stamp: "Perkiraan",
    fees: "Service, pajak & biaya",
    how: "Bagaimana ini dihitung?",
    paidStamp: "Lunas",
  },
};
