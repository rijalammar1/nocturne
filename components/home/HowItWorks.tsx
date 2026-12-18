"use client";
import { Box, CalendarDays, PartyPopper, UtensilsCrossed } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { useInView } from "@/hooks/useInView";
import { useI18n } from "@/lib/i18n";
import { HOW } from "@/lib/i18n/how";

const ICONS: LucideIcon[] = [CalendarDays, Box, UtensilsCrossed, PartyPopper];

export default function HowItWorks() {
  const { t, locale } = useI18n();
  const h = HOW[locale];
  const { ref, inView } = useInView<HTMLOListElement>(0.25);

  return (
    <section
      id="how"
      className="scroll-mt-20 border-t border-white/10 px-5 py-20 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="label !text-acid">{h.eyebrow}</p>
        </Reveal>
        <Heading
          first={h.title1}
          accent={h.title2}
          className="mt-4 font-display text-5xl md:text-6xl"
        />

        <ol ref={ref} className="relative mt-14 grid gap-4 md:grid-cols-4">
          <span
            aria-hidden
            data-in={inView}
            className="how-line absolute inset-x-0 -top-6 hidden h-px bg-acid md:block"
          />
          {t.how.steps.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <li
                key={step.title}
                data-in={inView}
                className="reveal"
                style={{ transitionDelay: `${300 + i * 200}ms` }}
              >
                <div className="group relative h-full overflow-hidden border border-white/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-acid hover:bg-steel">
                  <span
                    aria-hidden
                    className="ghost-num pointer-events-none absolute -right-2 -top-6 select-none font-display text-[9rem] leading-none"
                  >
                    {i + 1}
                  </span>
                  <span className="relative grid h-12 w-12 place-items-center border border-acid text-acid transition group-hover:bg-acid group-hover:text-black">
                    <Icon size={20} />
                  </span>
                  <p className="label relative mt-6 !text-acid">0{i + 1}</p>
                  <h3 className="relative mt-1 font-display text-3xl leading-tight">
                    {step.title.toUpperCase()}
                  </h3>
                  <p className="relative mt-3 text-sm text-white/55">
                    {step.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
