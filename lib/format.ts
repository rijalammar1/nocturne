import type { Locale } from "./i18n/locale";

const TAGS: Record<Locale, string> = { en: "en-GB", id: "id-ID" };

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export const formatCurrency = (amount: number) => rupiah.format(amount);

export const formatLongDate = (iso: string, locale: Locale = "en") =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(TAGS[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const formatMonthTitle = (month: Date, locale: Locale = "en") =>
  month
    .toLocaleDateString(TAGS[locale], { month: "long", year: "numeric" })
    .toUpperCase();

export function formatDayMonth(iso: string, locale: Locale = "en") {
  const date = new Date(`${iso}T12:00:00`);
  return {
    day: String(date.getDate()).padStart(2, "0"),
    month: date
      .toLocaleDateString(TAGS[locale], { month: "short" })
      .replace(".", "")
      .toUpperCase(),
  };
}
