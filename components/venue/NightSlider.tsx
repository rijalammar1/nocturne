import { NIGHT_LENGTH, NIGHT_STEP, formatNightClock } from "@/lib/crowd";
import { useI18n } from "@/lib/i18n";

interface NightSliderProps {
  minute: number;
  onChange: (minute: number) => void;
  playing: string | null;
  sampleName: string;
  /** Tighter spacing and a smaller clock, for layouts that must fit on one screen. */
  compact?: boolean;
}

export default function NightSlider({
  minute,
  onChange,
  playing,
  sampleName,
  compact = false,
}: NightSliderProps) {
  const { t } = useI18n();

  return (
    <div
      className={`border border-white/10 ${compact ? "mt-2 p-3" : "mt-4 p-4"}`}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="label">
            {t.nightSlider.timeline} · {sampleName}
          </p>
          <p
            className={`font-display tabular-nums text-acid ${compact ? "text-3xl" : "text-4xl"}`}
          >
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
        className={`w-full !border-0 !bg-transparent !p-0 accent-acid ${compact ? "mt-2" : "mt-4"}`}
      />
      <div className="label mt-1 flex justify-between">
        <span>21:00</span>
        <span>00:00</span>
        <span>03:00</span>
      </div>
    </div>
  );
}
