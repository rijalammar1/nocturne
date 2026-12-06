"use client";
import { useEffect } from "react";

const CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
const DISCO_MS = 5000;

/** Easter egg: Konami code turns on a smooth colour-cycle for a few seconds. */
export default function Konami() {
  useEffect(() => {
    let progress = 0;
    let timer = 0;

    const onKey = (e: KeyboardEvent) => {
      // Browser autofill dispatches keydown events with no `key`.
      if (typeof e.key !== "string") return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      progress =
        key === CODE[progress] ? progress + 1 : key === CODE[0] ? 1 : 0;
      if (progress < CODE.length) return;

      progress = 0;
      const root = document.documentElement;
      root.dataset.disco = "on";
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        delete root.dataset.disco;
      }, DISCO_MS);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, []);

  return null;
}
