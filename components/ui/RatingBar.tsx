interface RatingBarProps {
  label: string;
  value: number;
  max?: number;
}

export default function RatingBar({ label, value, max = 5 }: RatingBarProps) {
  return (
    <div
      className="flex items-center gap-4"
      role="img"
      aria-label={`${label}: ${value} of ${max}`}
    >
      <span className="label w-16">{label}</span>
      <div className="flex gap-1">
        {Array.from({ length: max }, (_, i) =>
          i < value ? (
            <span
              key={i}
              className="eq-seg h-1.5 w-7 bg-acid"
              style={{ animationDelay: `${i * 140}ms` }}
            />
          ) : (
            <span key={i} className="h-1.5 w-7 bg-white/15" />
          ),
        )}
      </div>
    </div>
  );
}
