"use client";
import { useState } from "react";

interface MenuImageProps {
  src?: string;
  emoji: string;
  className?: string;
}

/** Menu photo that falls back to a big emoji tile when there is no photo or it fails to load. */
export default function MenuImage({
  src,
  emoji,
  className = "",
}: MenuImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        aria-hidden
        className={`grid place-items-center bg-steel text-6xl ${className}`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 40%, rgb(198 255 0 / .12), transparent 65%)",
        }}
      >
        {emoji}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`bg-steel object-cover ${className}`}
    />
  );
}
