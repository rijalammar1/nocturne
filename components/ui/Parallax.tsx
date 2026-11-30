"use client";
import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

interface ParallaxProps {
  children: ReactNode;
  /** Horizontal px moved per px scrolled (negative moves left as you scroll down). */
  speed?: number;
  className?: string;
  style?: CSSProperties;
}

export default function Parallax({
  children,
  speed = -0.15,
  className,
  style,
}: ParallaxProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      el.style.transform = `translate3d(${window.scrollY * speed}px, 0, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <span
      ref={ref}
      aria-hidden
      className={className}
      style={{ willChange: "transform", ...style }}
    >
      {children}
    </span>
  );
}
