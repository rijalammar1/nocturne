"use client";
import { useState } from "react";

interface BackdropImageProps {
  src: string;
  className?: string;
}

/** Decorative full-bleed photo for a relatively positioned parent. Renders nothing if it fails to load. */
export default function BackdropImage({
  src,
  className = "",
}: BackdropImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
