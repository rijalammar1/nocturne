interface RatingBarProps {
  label: string;
  value: number;
  max?: number;
  /** Smaller bars for tight layouts (two per row). */
  compact?: boolean;
}

export default function RatingBar({
  label,
  value,
  max = 5,
  compact = false,
}: RatingBarProps) {
  return (
    <div
      className={`flex items-center ${compact ? "gap-3" : "gap-4"}`}
      role="img"
      aria-label={`${label}: ${value} of ${max}`}
    >
      <span className={`label ${compact ? "w-14" : "w-16"}`}>{label}</span>
      <div className="flex gap-1">
        {Array.from({ length: max }, (_, i) =>
          i < value ? (
            <span
              key={i}
              className={`eq-seg h-1.5 bg-acid ${compact ? "w-5" : "w-7"}`}
              style={{ animationDelay: `${i * 140}ms` }}
            />
          ) : (
            <span
              key={i}
              className={`h-1.5 bg-white/15 ${compact ? "w-5" : "w-7"}`}
            />
          ),
        )}
      </div>
    </div>
  );
}
