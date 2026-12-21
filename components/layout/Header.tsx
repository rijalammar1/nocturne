import { Check } from "lucide-react";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { WIZARD_STEPS } from "@/lib/constants";
import type { StepId, WizardStepId } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";
import { DETAILS } from "@/lib/i18n/details";
import LanguageToggle from "./LanguageToggle";

interface HeaderProps {
  step: StepId;
  stepIndex: number;
  onNavigate: (id: StepId) => void;
}

export default function Header({ step, stepIndex, onNavigate }: HeaderProps) {
  const { t, locale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const label = (id: WizardStepId) =>
    id === "details" ? DETAILS[locale].step : t.steps[id];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const total = WIZARD_STEPS.length;
  const confirmed = step === "confirmed";
  const progress = confirmed ? 100 : ((stepIndex + 1) / total) * 100;
  const current = WIZARD_STEPS[Math.max(0, stepIndex)];

  return (
    <header
      className={`sticky top-0 z-20 flex h-[4.5rem] items-center justify-between border-b px-5 transition-[background-color,border-color,backdrop-filter] duration-300 md:px-10 ${
        scrolled
          ? "border-white/10 bg-ink/70 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <Link href="/" className="font-display text-2xl tracking-wider">
        NOCTURNE<span className="text-acid">.</span>
      </Link>

      <div className="flex items-center gap-5">
        {!confirmed && (
          <>
            <nav
              aria-label="Booking steps"
              className="hidden items-center md:flex"
            >
              {WIZARD_STEPS.map((s, i) => {
                const done = i < stepIndex;
                const active = i === stepIndex;
                return (
                  <Fragment key={s.id}>
                    <button
                      disabled={i > stepIndex}
                      onClick={() => onNavigate(s.id)}
                      aria-current={active ? "step" : undefined}
                      className="group flex items-center gap-2"
                    >
                      <span
                        className={`grid h-7 w-7 place-items-center border text-xs tabular-nums transition-colors duration-300 ${
                          done
                            ? "border-acid bg-acid text-black"
                            : active
                              ? "border-acid text-acid"
                              : "border-white/20 text-white/40"
                        }`}
                      >
                        {done ? <Check size={13} strokeWidth={3} /> : i + 1}
                      </span>
                      <span
                        className={`label transition-colors ${active ? "!text-acid" : done ? "!text-white/80" : ""}`}
                      >
                        {label(s.id)}
                      </span>
                    </button>
                    {i < total - 1 && (
                      <span
                        aria-hidden
                        className="relative mx-3 h-px w-8 bg-white/15"
                      >
                        <span
                          className="absolute inset-y-0 left-0 bg-acid transition-all duration-500"
                          style={{ width: done ? "100%" : "0%" }}
                        />
                      </span>
                    )}
                  </Fragment>
                );
              })}
            </nav>
            <p className="label md:hidden">
              <span className="text-acid">0{stepIndex + 1}</span> / 0{total} ·{" "}
              {label(current.id)}
            </p>
          </>
        )}
        <LanguageToggle />
      </div>

      <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
        <div
          className="h-full bg-acid transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
