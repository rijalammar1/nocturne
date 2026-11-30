import { useI18n } from "@/lib/i18n";
import type { TimelineLine } from "@/lib/types";

export default function Timeline({ lines }: { lines: TimelineLine[] }) {
  const { t } = useI18n();

  if (!lines.length) {
    return <p className="text-sm text-white/40">{t.menuStep.emptyTimeline}</p>;
  }
  return (
    <ol className="border-l border-white/15">
      {lines.map((line) => (
        <li key={line.id} className="relative flex gap-4 py-2 pl-5">
          <span className="absolute -left-[3px] top-4 h-1.5 w-1.5 bg-acid" />
          <span className="w-12 font-display text-lg text-acid">
            {line.time}
          </span>
          <span className="text-sm">
            {line.qty}× {t.menu[line.id]?.name ?? line.name}
          </span>
        </li>
      ))}
    </ol>
  );
}
