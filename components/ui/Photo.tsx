"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface PhotoProps {
  src: string;
  /** Sizing classes, e.g. "aspect-[4/5] w-full". */
  className?: string;
  /** Lime duotone that turns back to colour on hover. */
  duotone?: boolean;
  /** Wipe the photo in when it scrolls into view. */
  reveal?: boolean;
  /** Parallax strength; negative moves against the scroll. 0 turns it off. */
  speed?: number;
}

export default function Photo({
  src,
  className = "",
  duotone = true,
  reveal = true,
  speed = 0,
}: PhotoProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const inner = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!speed || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = ref.current?.getBoundingClientRect();
      if (!box || !inner.current) return;
      const offset =
        (box.top + box.height / 2 - window.innerHeight / 2) * speed;
      inner.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.2)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [speed, ref]);

  return (
    <div
      ref={ref}
      data-in={inView}
      className={`photo relative overflow-hidden bg-steel ${reveal ? "img-reveal" : ""} ${className}`}
    >
      {!failed && (
        <>
          <div ref={inner} className="absolute inset-0 will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover ${duotone ? "duotone-img" : ""}`}
            />
          </div>
          {duotone && (
            <span aria-hidden className="duotone-tint absolute inset-0" />
          )}
        </>
      )}
    </div>
  );
}
