import Link from "next/link";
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
  const label = (id: WizardStepId) =>
    id === "details" ? DETAILS[locale].step : t.steps[id];

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink/90 px-5 py-4 backdrop-blur md:px-10">
      <Link href="/" className="font-display text-2xl tracking-wider">
        NOCTURNE<span className="text-acid">.</span>
      </Link>
      <div className="flex items-center gap-5">
        {step !== "confirmed" && (
          <nav className="flex gap-4 sm:gap-5">
            {WIZARD_STEPS.map((s, i) => (
              <button
                key={s.id}
                disabled={i > stepIndex}
                onClick={() => onNavigate(s.id)}
                className={`label ${i === stepIndex ? "!text-acid" : i < stepIndex ? "!text-white/80" : ""}`}
              >
                <span className="hidden sm:inline">0{i + 1} </span>
                {label(s.id)}
              </button>
            ))}
          </nav>
        )}
        <LanguageToggle />
      </div>
    </header>
  );
}
