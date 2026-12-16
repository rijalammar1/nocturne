"use client";
import BackdropImage from "@/components/ui/BackdropImage";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { useI18n } from "@/lib/i18n";

export default function VenueHero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <BackdropImage
        src={ZONE_IMAGES.Floor.src}
        className="kenburns photo-grade opacity-70"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #070707 8%, rgb(7 7 7 / .55) 60%, rgb(7 7 7 / .25)), linear-gradient(to top, #070707 2%, transparent 45%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-16 md:px-10 md:pb-20 md:pt-24">
        <Reveal>
          <p className="label !text-acid">{t.venue.eyebrow}</p>
        </Reveal>
        <Heading
          first={t.venue.title1}
          accent={t.venue.title2}
          className="mt-4 font-display text-7xl leading-[.9] md:text-9xl"
        />
        <Reveal delay={200}>
          <p className="mt-5 max-w-md text-white/70">{t.venue.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
