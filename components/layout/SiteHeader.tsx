"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { useHeaderHidden } from "@/hooks/useHeaderHidden";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { HOW } from "@/lib/i18n/how";
import { MENU } from "@/lib/i18n/menu";
import LanguageToggle from "./LanguageToggle";

export default function SiteHeader() {
  const hiddenOnScroll = useHeaderHidden();
  const { t, locale } = useI18n();
  const m = MENU[locale];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the phone menu is open: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The phone menu has no place on wider screens (e.g. after rotating a tablet).
  useEffect(() => {
    const query = matchMedia("(min-width: 640px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const links = [
    { href: "/#about", label: HOME[locale].navAbout },
    { href: "/venue", label: t.nav.venue },
    { href: "/#nights", label: t.nav.nights },
    { href: "/#how", label: HOW[locale].nav },
  ];
  const close = () => setOpen(false);
  const solid = open || scrolled;

  return (
    <>
      <header
        className={`sticky top-0 z-40 flex h-[4.5rem] items-center justify-between border-b px-5 transition-[transform,background-color,border-color,backdrop-filter] duration-300 md:px-10 ${
          hiddenOnScroll && !open ? "-translate-y-full" : ""
        } ${solid ? "border-white/10 bg-ink/80 backdrop-blur-xl" : "border-transparent bg-transparent"}`}
      >
        <Link
          href="/"
          onClick={close}
          className="font-display text-2xl tracking-wider"
        >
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
          {/* On phones the booking button lives in the menu, so the header never overflows */}
          <div className="hidden sm:block">
            <Link href="/book" className="btn btn-acid !py-2.5">
              {t.nav.book}
            </Link>
          </div>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? m.close : m.open}
            className="grid h-11 w-11 place-items-center border border-white/20 transition hover:border-acid hover:text-acid sm:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      {/* Sibling of the header (not a child): the header's backdrop blur would otherwise trap fixed children */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[39] flex flex-col bg-ink/95 px-5 pb-8 pt-[5.5rem] backdrop-blur-xl sm:hidden"
        >
          <nav
            aria-label="Menu"
            className="flex flex-1 flex-col justify-center"
          >
            {links.map(({ href, label }, i) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                className="rise flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-4xl transition hover:text-acid"
                style={{ "--i": i } as CSSProperties}
              >
                <span className="label !text-acid">0{i + 1}</span>
                {label.toUpperCase()}
              </Link>
            ))}
          </nav>
          <Link
            href="/book"
            onClick={close}
            className="btn btn-acid rise w-full justify-center"
            style={{ "--i": links.length } as CSSProperties}
          >
            {t.nav.book}
          </Link>
        </div>
      )}
    </>
  );
}
