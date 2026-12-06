"use client";
import { useState } from "react";

interface MenuImageProps {
  src: string;
  /** Used for the fallback tile only; the photo itself is decorative. */
  label: string;
  className?: string;
}

/** Menu photo that degrades to a lettered tile if the image fails to load. */
export default function MenuImage({
  src,
  label,
  className = "",
}: MenuImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-hidden
        className={`grid place-items-center bg-steel font-display text-5xl text-white/20 ${className}`}
      >
        {label.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={`bg-steel object-cover ${className}`}
    />
  );
}
