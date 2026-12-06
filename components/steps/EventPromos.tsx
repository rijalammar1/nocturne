import type { Promo } from "@/lib/i18n/event-info";

interface EventPromosProps {
  title: string;
  codeLabel: string;
  promos: Promo[];
}

export default function EventPromos({
  title,
  codeLabel,
  promos,
}: EventPromosProps) {
  return (
    <section>
      <h3 className="label !text-acid">{title}</h3>
      <ul className="mt-3 grid gap-px border border-white/10 bg-white/10">
        {promos.map((promo) => (
          <li
            key={promo.title}
            className="flex flex-wrap items-start justify-between gap-3 bg-ink p-4"
          >
            <div className="min-w-0">
              <p className="font-display text-xl">
                {promo.title.toUpperCase()}
              </p>
              <p className="mt-1 text-sm text-white/60">{promo.text}</p>
            </div>
            {promo.code && (
              <span className="label shrink-0 border border-acid/60 px-2.5 py-1 !text-acid">
                {codeLabel}: {promo.code}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
