import { ChevronLeft, ChevronRight } from "lucide-react";
import { monthLayout, shiftMonth, toDateKey } from "@/lib/calendar";
import { isPast } from "@/lib/events";
import { formatMonthTitle } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { CALENDAR } from "@/lib/i18n/calendar";
import { ENDED } from "@/lib/i18n/ended";
import type { EventKind, NightEvent } from "@/lib/types";

interface CalendarProps {
  month: Date;
  events: NightEvent[];
  selectedId: string | null;
  /** Current time in ms; null until the page has mounted. Nights that are over cannot be picked. */
  now: number | null;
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

/** Same look as the arrows of the event slider. */
const ARROW =
  "grid h-10 w-10 place-items-center border border-white/15 transition hover:border-acid hover:text-acid";

/** yyyy-mm-dd in local time, the same format as NightEvent.date. */
const keyOf = (ms: number) => {
  const d = new Date(ms);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
};

const dayClass = (
  event: NightEvent | undefined,
  selected: boolean,
  over: boolean,
) =>
  !event
    ? "text-white/20"
    : over
      ? "border border-white/10 text-white/30 line-through decoration-white/20"
      : selected
        ? DAY_STYLES[event.kind].selected
        : DAY_STYLES[event.kind].idle;

export default function Calendar({
  month,
  events,
  selectedId,
  now,
  onMonthChange,
  onSelect,
}: CalendarProps) {
  const { t, locale } = useI18n();
  const c = CALENDAR[locale];
  const ended = ENDED[locale];
  const { leadingBlanks, daysInMonth } = monthLayout(month);
  const todayKey = now === null ? null : keyOf(now);

  return (
    <div className="border border-white/10 p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-display text-2xl">
          {formatMonthTitle(month, locale)}
        </span>
        <div className="flex gap-2">
          <button
            aria-label={t.date.prevMonth}
            className={ARROW}
            onClick={() => onMonthChange(shiftMonth(month, -1))}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            aria-label={t.date.nextMonth}
            className={ARROW}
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
          const key = toDateKey(month, day);
          const event = events.find((e) => e.date === key);
          const over = !!event && now !== null && isPast(event, now);
          const isToday = key === todayKey;
          const selected = event?.id === selectedId;

          return (
            <button
              key={day}
              disabled={!event || over}
              aria-pressed={event ? selected : undefined}
              aria-label={
                event
                  ? `${day} · ${event.title}${over ? ` · ${ended.ended}` : ""}`
                  : undefined
              }
              onClick={() => event && !over && onSelect(event.id)}
              title={
                event
                  ? over
                    ? ended.ended
                    : c[event.kind]
                  : isToday
                    ? ended.today
                    : undefined
              }
              className={`relative aspect-square text-sm transition ${dayClass(event, selected, over)} ${isToday && !event ? "!text-white/60" : ""}`}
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
              {isToday && (
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-1.5 mx-auto h-0.5 w-3 bg-current opacity-70"
                />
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
        <li>
          <i className="mr-2 inline-block h-2 w-2 border border-white/30" />
          {ended.ended}
        </li>
      </ul>
    </div>
  );
}
