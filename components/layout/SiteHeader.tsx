"use client";
import Link from "next/link";
import { useHeaderHidden } from "@/hooks/useHeaderHidden";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { HOW } from "@/lib/i18n/how";
import LanguageToggle from "./LanguageToggle";

export default function SiteHeader() {
  const hidden = useHeaderHidden();
  const { t, locale } = useI18n();

  return (
    <header
      className={`sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink/90 px-5 py-4 backdrop-blur transition-transform duration-300 md:px-10 ${hidden ? "-translate-y-full" : ""}`}
    >
      <Link href="/" className="font-display text-2xl tracking-wider">
        NOCTURNE<span className="text-acid">.</span>
      </Link>
      <nav className="flex items-center gap-4 sm:gap-6">
        <Link
          href="/#about"
          className="label hidden hover:!text-white sm:block"
        >
          {HOME[locale].navAbout}
        </Link>
        <Link href="/venue" className="label hidden hover:!text-white sm:block">
          {t.nav.venue}
        </Link>
        <Link
          href="/#nights"
          className="label hidden hover:!text-white sm:block"
        >
          {t.nav.nights}
        </Link>
        <Link href="/#how" className="label hidden hover:!text-white sm:block">
          {HOW[locale].nav}
        </Link>
        <LanguageToggle />
        <Link href="/book" className="btn btn-acid !py-2.5">
          {t.nav.book}
        </Link>
      </nav>
    </header>
  );
}
