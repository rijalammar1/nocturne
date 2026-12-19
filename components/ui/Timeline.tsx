import { useI18n } from "@/lib/i18n";
import type { TimelineLine } from "@/lib/types";

interface Group {
  time: string;
  items: TimelineLine[];
}

/** Lines arrive sorted by time; neighbours with the same time share one row. */
function groupByTime(lines: TimelineLine[]) {
  return lines.reduce<Group[]>((groups, line) => {
    const last = groups[groups.length - 1];
    if (last && last.time === line.time) last.items.push(line);
    else groups.push({ time: line.time, items: [line] });
    return groups;
  }, []);
}

export default function Timeline({ lines }: { lines: TimelineLine[] }) {
  const { t } = useI18n();

  if (!lines.length) {
    return <p className="text-sm text-white/40">{t.menuStep.emptyTimeline}</p>;
  }

  return (
    <ol className="border-l border-white/15">
      {groupByTime(lines).map((group) => (
        <li key={group.time} className="relative flex gap-4 py-2 pl-5">
          <span className="absolute -left-[3px] top-4 h-1.5 w-1.5 bg-acid" />
          <span className="w-12 shrink-0 font-display text-lg text-acid">
            {group.time}
          </span>
          <ul className="flex flex-wrap gap-x-4 gap-y-0.5 pt-1 text-sm">
            {group.items.map((line) => (
              <li key={line.id}>
                {line.qty}× {t.menu[line.id]?.name ?? line.name}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
