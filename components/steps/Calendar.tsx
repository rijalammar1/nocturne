import { ChevronLeft, ChevronRight } from "lucide-react";
import { monthLayout, shiftMonth, toDateKey } from "@/lib/calendar";
import { formatMonthTitle } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { CALENDAR } from "@/lib/i18n/calendar";
import type { EventKind, NightEvent } from "@/lib/types";

interface CalendarProps {
  month: Date;
  events: NightEvent[];
  selectedId: string | null;
  onMonthChange: (month: Date) => void;
  onSelect: (eventId: string) => void;
}

/** Weekly nights are lime; special events are amber so they stand out in the grid. */
const DAY_STYLES: Record<EventKind, { idle: string; selected: string }> = {
  weekly: {
    idle: "border border-acid/50 text-acid hover:bg-acid/15",
    selected: "bg-acid font-bold text-black",
  },
  special: {
    idle: "border border-amber-400/60 text-amber-300 hover:bg-amber-400/15",
    selected: "bg-amber-400 font-bold text-black",
  },
};

const dayClass = (event: NightEvent | undefined, selected: boolean) =>
  !event
    ? "text-white/20"
    : selected
      ? DAY_STYLES[event.kind].selected
      : DAY_STYLES[event.kind].idle;

export default function Calendar({
  month,
  events,
  selectedId,
  onMonthChange,
  onSelect,
}: CalendarProps) {
  const { t, locale } = useI18n();
  const c = CALENDAR[locale];
  const { leadingBlanks, daysInMonth } = monthLayout(month);

  return (
    <div className="border border-white/10 p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-display text-2xl">
          {formatMonthTitle(month, locale)}
        </span>
        <div className="flex gap-1">
          <button
            aria-label={t.date.prevMonth}
            className="btn btn-ghost !p-2"
            onClick={() => onMonthChange(shiftMonth(month, -1))}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            aria-label={t.date.nextMonth}
            className="btn btn-ghost !p-2"
            onClick={() => onMonthChange(shiftMonth(month, 1))}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {t.date.weekdays.map((d, i) => (
          <span key={i} className="label py-1">
            {d}
          </span>
        ))}
        {Array.from({ length: leadingBlanks }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const event = events.find((e) => e.date === toDateKey(month, day));
          return (
            <button
              key={day}
              disabled={!event}
              onClick={() => event && onSelect(event.id)}
              title={event ? c[event.kind] : undefined}
              className={`relative aspect-square text-sm transition ${dayClass(event, event?.id === selectedId)}`}
            >
              {day}
              {event?.kind === "special" && (
                <span
                  aria-hidden
                  className="absolute right-1 top-0.5 text-[9px] leading-none"
                >
                  ✦
                </span>
              )}
            </button>
          );
        })}
      </div>

      <ul className="label mt-4 flex flex-wrap gap-x-5 gap-y-2">
        <li>
          <i className="mr-2 inline-block h-2 w-2 bg-acid" />
          {c.weekly}
        </li>
        <li>
          <i className="mr-2 inline-block h-2 w-2 bg-amber-400" />
          {c.special} ✦
        </li>
      </ul>
    </div>
  );
}
