import Link from "next/link";
import { EVENTS, TABLES } from "@/lib/data";

const STATS: [value: string, label: string][] = [
  [String(EVENTS.length), "Nights on sale"],
  [String(TABLES.length), "Tables to book"],
  ["3D", "Venue preview"],
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -right-6 select-none font-display text-[22vw] leading-none text-transparent"
        style={{ WebkitTextStroke: "1px rgb(255 255 255 / .07)" }}
      >
        NOCTURNE
      </span>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-10 md:pb-28 md:pt-32">
        <p className="label !text-acid">Electronic nights · Doors 21:00</p>
        <h1 className="mt-6 font-display text-7xl leading-[.9] md:text-[9rem]">
          YOUR TABLE.
          <br />
          <span className="text-acid">YOUR NIGHT.</span>
        </h1>
        <p className="mt-8 max-w-lg text-lg text-white/55">
          Walk the room in 3D, pick the table you want when the drop hits, and
          schedule every drink and plate before you arrive.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/book" className="btn btn-acid">
            Reserve a table
          </Link>
          <a href="#nights" className="btn btn-ghost">
            See the lineup
          </a>
        </div>

        <dl className="mt-20 grid max-w-xl grid-cols-3 border-t border-white/10 pt-6">
          {STATS.map(([value, label]) => (
            <div key={label}>
              <dd className="font-display text-4xl text-acid">{value}</dd>
              <dt className="label mt-1">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
