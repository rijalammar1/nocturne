import { ChevronLeft, ChevronRight } from "lucide-react";
import { WEEKDAYS, monthLayout, shiftMonth, toDateKey } from "@/lib/calendar";
import { formatMonthTitle } from "@/lib/format";
import type { NightEvent } from "@/lib/types";

interface CalendarProps {
  month: Date;
  events: NightEvent[];
  selectedId: string | null;
  onMonthChange: (month: Date) => void;
  onSelect: (eventId: string) => void;
}

const dayClass = (hasEvent: boolean, selected: boolean) =>
  !hasEvent
    ? "text-white/20"
    : selected
      ? "bg-acid font-bold text-black"
      : "border border-acid/50 text-acid hover:bg-acid/15";

export default function Calendar({
  month,
  events,
  selectedId,
  onMonthChange,
  onSelect,
}: CalendarProps) {
  const { leadingBlanks, daysInMonth } = monthLayout(month);

  return (
    <div className="border border-white/10 p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-display text-2xl">{formatMonthTitle(month)}</span>
        <div className="flex gap-1">
          <button
            aria-label="Previous month"
            className="btn btn-ghost !p-2"
            onClick={() => onMonthChange(shiftMonth(month, -1))}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            aria-label="Next month"
            className="btn btn-ghost !p-2"
            onClick={() => onMonthChange(shiftMonth(month, 1))}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d, i) => (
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
              className={`aspect-square text-sm transition ${dayClass(!!event, event?.id === selectedId)}`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
