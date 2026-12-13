"use client";
import { useEffect, useState } from "react";
import { EVENTS } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

const DOORS_TIME = "21:00:00";
const pad = (n: number) => String(n).padStart(2, "0");

function nextNight(now: number) {
  for (const event of EVENTS) {
    const at = new Date(`${event.date}T${DOORS_TIME}`).getTime();
    if (at > now) return { event, at };
  }
  return null;
}

export default function Countdown() {
  const { t } = useI18n();
  // Start empty so server and client markup match; fill in after mount.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const next = now === null ? null : nextNight(now);
  const left = next && now !== null ? Math.max(0, next.at - now) : 0;
  const parts: [label: string, value: number][] = [
    [t.hero.days, Math.floor(left / 864e5)],
    [t.hero.hrs, Math.floor(left / 36e5) % 24],
    [t.hero.min, Math.floor(left / 6e4) % 60],
    [t.hero.sec, Math.floor(left / 1e3) % 60],
  ];

  return (
    <div
      className={`mt-14 min-h-24 transition-opacity duration-700 ${next ? "opacity-100" : "opacity-0"}`}
    >
      <p className="label">
        {t.hero.nextNight} ·{" "}
        <span className="text-white">{next?.event.title ?? ""}</span>
      </p>
      <div className="mt-3 flex gap-6">
        {parts.map(([label, value]) => (
          <div key={label}>
            <span
              key={value}
              className="tick font-display text-5xl tabular-nums md:text-6xl"
            >
              {pad(value)}
            </span>
            <span className="label mt-1 block">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
