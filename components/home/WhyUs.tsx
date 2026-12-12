"use client";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { WHY_IMAGE } from "@/lib/data/section-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";

export default function WhyUs() {
  const { locale } = useI18n();
  const w = HOME[locale].why;

  return (
    <section className="border-t border-white/10 px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_1.3fr]">
        <div>
          <Reveal>
            <h2 className="font-display text-5xl leading-[.95] md:text-7xl">
              {w.title1}
              <span className="text-acid">{w.title2}</span>
            </h2>
          </Reveal>
          <div className="mt-8 hidden md:block">
            <Photo
              src={WHY_IMAGE.src}
              speed={0.04}
              className="aspect-[4/5] w-full"
            />
          </div>
        </div>

        <ul className="h-fit divide-y divide-white/10 border-y border-white/10">
          {w.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 100} className="flex gap-5 py-6">
                <span className="font-display text-2xl text-acid">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl">
                    {item.title.toUpperCase()}
                  </h3>
                  <p className="mt-1 text-white/55">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
