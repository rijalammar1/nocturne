"use client";
import { useI18n } from "@/lib/i18n";

export default function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-white/10 px-5 py-8 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <span className="font-display text-xl tracking-wider">
          NOCTURNE<span className="text-acid">.</span>
        </span>
        <p className="label">{t.footer.note}</p>
      </div>
    </footer>
  );
}
