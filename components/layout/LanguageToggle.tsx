"use client";
import { useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/locale";

const OPTIONS: Locale[] = ["en", "id"];

export default function LanguageToggle() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.language}
      className="flex border border-white/15"
    >
      {OPTIONS.map((code) => (
        <button
          key={code}
          aria-pressed={code === locale}
          onClick={() => setLocale(code)}
          className={`label px-2.5 py-1.5 ${code === locale ? "!bg-acid !text-black" : "hover:!text-white"}`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
