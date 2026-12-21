"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useHeaderHidden } from "@/hooks/useHeaderHidden";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { HOW } from "@/lib/i18n/how";
import LanguageToggle from "./LanguageToggle";

export default function SiteHeader() {
  const hidden = useHeaderHidden();
  const { t, locale } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#about", label: HOME[locale].navAbout },
    { href: "/venue", label: t.nav.venue },
    { href: "/#nights", label: t.nav.nights },
    { href: "/#how", label: HOW[locale].nav },
  ];

  return (
    <header
      className={`sticky top-0 z-20 flex h-[4.5rem] items-center justify-between border-b px-5 transition-[transform,background-color,border-color,backdrop-filter] duration-300 md:px-10 ${
        hidden ? "-translate-y-full" : ""
      } ${scrolled ? "border-white/10 bg-ink/70 backdrop-blur-xl" : "border-transparent bg-transparent"}`}
    >
      <Link href="/" className="font-display text-2xl tracking-wider">
        NOCTURNE<span className="text-acid">.</span>
      </Link>
      <nav className="flex items-center gap-4 sm:gap-7">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="nav-link label hidden hover:!text-white sm:block"
          >
            {label}
          </Link>
        ))}
        <LanguageToggle />
        <Link href="/book" className="btn btn-acid !py-2.5">
          {t.nav.book}
        </Link>
      </nav>
    </header>
  );
}
