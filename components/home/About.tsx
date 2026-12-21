"use client";
import Heading from "@/components/ui/Heading";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { ABOUT_IMAGES } from "@/lib/data/section-images";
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
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* Text: heading and copy together, centred vertically against the photos */}
        <div>
          <Reveal>
            <p className="label !text-acid">{a.eyebrow}</p>
          </Reveal>
          <Heading
            first={a.title1}
            accent={a.title2}
            className="mt-4 font-display text-5xl leading-[.95] md:text-7xl"
          />
          <Reveal delay={150}>
            <div className="mt-6 space-y-5 text-lg text-white/60">
              {a.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="label mt-8 border-t border-white/10 pt-4">
              {a.hours}
            </p>
          </Reveal>
        </div>

        {/* Photos: on the left from md up, below the text on phones */}
        <div className="relative mx-auto w-full max-w-md pb-12 pr-10 md:order-first md:mx-0">
          <Photo
            src={ABOUT_IMAGES.large.src}
            speed={0.05}
            className="aspect-[4/5] w-full"
          />
          <div className="absolute bottom-0 right-0 w-2/5 border-4 border-ink">
            <Photo
              src={ABOUT_IMAGES.small.src}
              speed={-0.07}
              className="aspect-square w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
