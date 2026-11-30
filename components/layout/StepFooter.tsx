import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface StepFooterProps {
  canGoBack: boolean;
  canContinue: boolean;
  showContinue: boolean;
  onBack: () => void;
  onNext: () => void;
}

export default function StepFooter({
  canGoBack,
  canContinue,
  showContinue,
  onBack,
  onNext,
}: StepFooterProps) {
  const { t } = useI18n();
  return (
    <div className="mt-10 flex justify-between border-t border-white/10 pt-6">
      <button disabled={!canGoBack} onClick={onBack} className="btn btn-ghost">
        <ArrowLeft size={14} /> {t.common.back}
      </button>
      {showContinue && (
        <button
          disabled={!canContinue}
          onClick={onNext}
          className="btn btn-acid"
        >
          {t.common.continue} <ArrowRight size={14} />
        </button>
      )}
    </div>
  );
}
