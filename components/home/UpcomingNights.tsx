import Link from "next/link";
import { EVENTS } from "@/lib/data";
import { formatDayMonth } from "@/lib/format";

export default function UpcomingNights() {
  return (
    <section
      id="nights"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10"
    >
      <h2 className="font-display text-5xl md:text-6xl">UPCOMING NIGHTS</h2>
      <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {EVENTS.map((event) => {
          const { day, month } = formatDayMonth(event.date);
          const headliner = event.lineup.find((a) => a.headliner)?.dj;
          return (
            <li key={event.id}>
              <Link
                href="/book"
                className="group grid items-center gap-4 py-6 md:grid-cols-[110px_1.4fr_1fr_auto]"
              >
                <span className="flex items-baseline gap-2">
                  <span className="font-display text-5xl text-acid">{day}</span>
                  <span className="label">{month}</span>
                </span>
                <span>
                  <span className="block font-display text-3xl transition group-hover:text-acid">
                    {event.title.toUpperCase()}
                  </span>
                  <span className="text-sm text-white/50">{event.theme}</span>
                </span>
                <span className="text-sm text-white/60">
                  <span className="label block">Headliner</span>
                  {headliner}
                </span>
                <span className="label transition group-hover:!text-acid">
                  Book a table →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
