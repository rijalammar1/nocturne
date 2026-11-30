import { NIGHT_LENGTH, NIGHT_STEP, formatNightClock } from "@/lib/crowd";
import { useI18n } from "@/lib/i18n";

interface NightSliderProps {
  minute: number;
  onChange: (minute: number) => void;
  playing: string | null;
  sampleName: string;
}

export default function NightSlider({
  minute,
  onChange,
  playing,
  sampleName,
}: NightSliderProps) {
  const { t } = useI18n();

  return (
    <div className="mt-4 border border-white/10 p-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="label">
            {t.nightSlider.timeline} · {sampleName}
          </p>
          <p className="font-display text-4xl tabular-nums text-acid">
            {formatNightClock(minute)}
          </p>
        </div>
        <p className="text-right text-sm text-white/60">
          <span className="label block">{t.nightSlider.onDecks}</span>
          {playing ?? t.nightSlider.lastCall}
        </p>
      </div>
      <input
        type="range"
        aria-label={t.nightSlider.ariaTime}
        min={0}
        max={NIGHT_LENGTH}
        step={NIGHT_STEP}
        value={minute}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4 w-full !border-0 !bg-transparent !p-0 accent-acid"
      />
      <div className="label mt-1 flex justify-between">
        <span>21:00</span>
        <span>00:00</span>
        <span>03:00</span>
      </div>
    </div>
  );
}
