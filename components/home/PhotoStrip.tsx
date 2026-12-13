"use client";
import Heading from "@/components/ui/Heading";
import { HOME_CREDITS, STRIP_IMAGES } from "@/lib/data/section-images";
import { useI18n } from "@/lib/i18n";
import { GALLERY } from "@/lib/i18n/gallery";

function Row() {
  return (
    <ul className="flex shrink-0 gap-4 pr-4">
      {STRIP_IMAGES.map((image) => (
        <li
          key={image.src}
          className="photo relative h-56 w-72 shrink-0 overflow-hidden bg-steel md:h-72 md:w-[26rem]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="photo-grade h-full w-full object-cover"
          />
          <span aria-hidden className="photo-tint absolute inset-0" />
        </li>
      ))}
    </ul>
  );
}

/** Slow-moving band of photos; pauses on hover. Also carries the photo credits for the whole home page. */
export default function PhotoStrip() {
  const { locale } = useI18n();
  const g = GALLERY[locale];

  return (
    <section className="border-t border-white/10 py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Heading
          first={g.title1}
          accent={g.title2}
          className="font-display text-5xl md:text-6xl"
        />
      </div>

      <div aria-hidden className="marquee mt-10">
        <div className="marquee-track flex w-max">
          <Row />
          <Row />
        </div>
      </div>

      <p className="label mx-auto mt-6 flex max-w-7xl flex-wrap gap-x-4 gap-y-1 px-5 md:px-10">
        <span>{g.credits} · Unsplash</span>
        {HOME_CREDITS.map(({ author, page }) => (
          <a
            key={author}
            href={page}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:!text-acid hover:underline hover:underline-offset-4"
          >
            {author}
          </a>
        ))}
      </p>
    </section>
  );
}
