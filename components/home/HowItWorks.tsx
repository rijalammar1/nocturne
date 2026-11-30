"use client";
import { useInView } from "@/hooks/useInView";
import { useI18n } from "@/lib/i18n";

export default function HowItWorks() {
  const { t } = useI18n();
  const { ref, inView } = useInView<HTMLOListElement>(0.3);

  return (
    <section
      id="how"
      className="scroll-mt-20 border-t border-white/10 px-5 py-20 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          className="reveal font-display text-5xl md:text-6xl"
          data-in={inView}
        >
          {t.how.title}
        </h2>
        <ol ref={ref} className="relative mt-10 grid gap-10 md:grid-cols-4">
          <span
            aria-hidden
            data-in={inView}
            className="how-line absolute inset-x-0 top-0 hidden h-px bg-acid md:block"
          />
          {t.how.steps.map((step, i) => (
            <li
              key={step.title}
              data-in={inView}
              className="reveal border-t border-white/15 pt-4 md:border-t-0"
              style={{ transitionDelay: `${300 + i * 250}ms` }}
            >
              <span className="font-display text-3xl text-acid">0{i + 1}</span>
              <h3 className="mt-3 text-lg">{step.title}</h3>
              <p className="mt-2 text-sm text-white/50">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
