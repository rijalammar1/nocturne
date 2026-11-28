import { WIZARD_STEPS } from "@/lib/constants";
import type { StepId } from "@/lib/constants";

interface HeaderProps {
  step: StepId;
  stepIndex: number;
  onNavigate: (id: StepId) => void;
  onHome: () => void;
}

export default function Header({
  step,
  stepIndex,
  onNavigate,
  onHome,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink/90 px-5 py-4 backdrop-blur md:px-10">
      <button onClick={onHome} className="font-display text-2xl tracking-wider">
        NOCTURNE<span className="text-acid">.</span>
      </button>
      {step !== "confirmed" && (
        <nav className="flex gap-5">
          {WIZARD_STEPS.map((s, i) => (
            <button
              key={s.id}
              disabled={i > stepIndex}
              onClick={() => onNavigate(s.id)}
              className={`label ${i === stepIndex ? "!text-acid" : i < stepIndex ? "!text-white/80" : ""}`}
            >
              <span className="hidden sm:inline">0{i + 1} </span>
              {s.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
