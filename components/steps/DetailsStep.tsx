import { ARRIVAL_SLOTS, MAX_GUESTS, MIN_NAME_LENGTH } from "@/lib/constants";
import { formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { DETAILS } from "@/lib/i18n/details";
import { localizeEvent } from "@/lib/i18n/localize";
import type { NightEvent } from "@/lib/types";

interface DetailsStepProps {
  event: NightEvent;
  guests: number | null;
  name: string;
  arrival: string | null;
  splitBill: boolean | null;
  onGuests: (guests: number) => void;
  onName: (name: string) => void;
  onArrival: (arrival: string) => void;
  onSplitBill: (split: boolean) => void;
  onChangeDate: () => void;
}

const chip = (active: boolean) =>
  `grid h-12 place-items-center border text-sm tabular-nums transition ${
    active
      ? "border-acid bg-acid font-bold text-black"
      : "border-white/15 hover:border-acid hover:text-acid"
  }`;

const choice = (active: boolean) =>
  `border p-4 text-left transition ${active ? "border-acid bg-steel" : "border-white/15 hover:border-acid"}`;

export default function DetailsStep({
  event,
  guests,
  name,
  arrival,
  splitBill,
  onGuests,
  onName,
  onArrival,
  onSplitBill,
  onChangeDate,
}: DetailsStepProps) {
  const { t, locale } = useI18n();
  const d = DETAILS[locale];
  const shown = localizeEvent(event, t);

  const done = [
    guests !== null,
    name.trim().length >= MIN_NAME_LENGTH,
    arrival !== null,
    splitBill !== null,
  ];
  const completed = done.filter(Boolean).length;
  const allDone = completed === done.length;

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="font-display text-6xl leading-[.95] md:text-7xl">
        {d.title1}
        <span className="text-acid">{d.title2}</span>
      </h1>
      <p className="mt-4 max-w-xl text-white/55">{d.intro}</p>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border border-white/10 p-4">
        <div>
          <p className="label">{d.yourNight}</p>
          <p className="font-display text-2xl">{shown.title.toUpperCase()}</p>
          <p className="text-sm text-white/55">
            {formatLongDate(event.date, locale)}
          </p>
        </div>
        <button onClick={onChangeDate} className="btn btn-ghost !py-2.5">
          {d.changeDate}
        </button>
      </div>

      <div className="mt-8 grid gap-8">
        <fieldset>
          <legend className="label mb-3">1 · {d.guestsLabel}</legend>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={guests === n}
                onClick={() => onGuests(n)}
                className={chip(guests === n)}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="booking-name" className="label mb-3 block">
            2 · {d.nameLabel}
          </label>
          <input
            id="booking-name"
            value={name}
            maxLength={40}
            autoComplete="name"
            placeholder={d.namePlaceholder}
            onChange={(e) => onName(e.target.value)}
            className="w-full !py-3 !text-base"
          />
          <p className="mt-2 text-xs text-white/40">{d.nameHint}</p>
        </div>

        <fieldset>
          <legend className="label mb-3">3 · {d.arrivalLabel}</legend>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {ARRIVAL_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                aria-pressed={arrival === slot}
                onClick={() => onArrival(slot)}
                className={chip(arrival === slot)}
              >
                {slot}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label mb-3">4 · {d.splitLabel}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={splitBill === true}
              onClick={() => onSplitBill(true)}
              className={choice(splitBill === true)}
            >
              <span className="block font-display text-xl">
                {d.splitYes.toUpperCase()}
              </span>
              <span className="mt-1 block text-sm text-white/55">
                {d.splitYesText}
              </span>
            </button>
            <button
              type="button"
              aria-pressed={splitBill === false}
              onClick={() => onSplitBill(false)}
              className={choice(splitBill === false)}
            >
              <span className="block font-display text-xl">
                {d.splitNo.toUpperCase()}
              </span>
              <span className="mt-1 block text-sm text-white/55">
                {d.splitNoText}
              </span>
            </button>
          </div>
        </fieldset>
      </div>

      <div className="mt-8 border-t border-white/10 pt-5" role="status">
        <div className="flex gap-1">
          {done.map((ok, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 transition ${ok ? "bg-acid" : "bg-white/10"}`}
            />
          ))}
        </div>
        <p className="label mt-2 flex justify-between">
          <span>{d.progress(completed, done.length)}</span>
          <span className={allDone ? "!text-acid" : ""}>
            {allDone ? d.complete : d.incomplete}
          </span>
        </p>
      </div>
    </section>
  );
}
