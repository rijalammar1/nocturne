"use client";
import Reveal from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";

export default function About() {
  const { locale } = useI18n();
  const a = HOME[locale].about;

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10 md:py-28"
    >
      <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="label !text-acid">{a.eyebrow}</p>
          <h2 className="mt-4 font-display text-5xl leading-[.95] md:text-7xl">
            {a.title1}
            <span className="text-acid">{a.title2}</span>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <div className="space-y-5 text-lg text-white/60">
            {a.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="label mt-8 border-t border-white/10 pt-4">{a.hours}</p>
        </Reveal>
      </div>
    </section>
  );
}
