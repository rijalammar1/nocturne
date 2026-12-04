"use client";
import { useEffect, useState } from "react";
import { AGE_DENIED_KEY, AGE_EVENT, AGE_STORAGE_KEY, MIN_AGE } from "@/lib/age";
import { useI18n } from "@/lib/i18n";
import { AGE } from "@/lib/i18n/age";
import LanguageToggle from "./LanguageToggle";

/** Full-screen age confirmation shown before anything else. Visibility is driven by html[data-age]. */
export default function AgeGate() {
  const { locale } = useI18n();
  const a = AGE[locale];
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setDenied(root.dataset.age === "denied");
    if (root.dataset.age !== "ok") document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const confirm = () => {
    try {
      localStorage.setItem(AGE_STORAGE_KEY, String(Date.now()));
    } catch {
      /* storage unavailable */
    }
    document.documentElement.dataset.age = "ok";
    document.body.style.overflow = "";
    window.dispatchEvent(new Event(AGE_EVENT)); // lets the intro start now
  };

  const deny = () => {
    try {
      sessionStorage.setItem(AGE_DENIED_KEY, "1");
    } catch {
      /* storage unavailable */
    }
    document.documentElement.dataset.age = "denied";
    setDenied(true);
  };

  return (
    <div
      className="age-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-title"
    >
      <div className="absolute right-5 top-5 md:right-10 md:top-8">
        <LanguageToggle />
      </div>

      <div className="max-w-xl text-center">
        <p className="font-display text-2xl tracking-wider">
          NOCTURNE<span className="text-acid">.</span>
        </p>

        {denied ? (
          <>
            <h1
              id="age-title"
              className="mt-10 font-display text-5xl leading-[.95] md:text-7xl"
            >
              {a.deniedTitle}
            </h1>
            <p className="mt-5 text-white/55">{a.deniedBody}</p>
          </>
        ) : (
          <>
            <p className="label mt-10 !text-acid">{a.eyebrow}</p>
            <h1
              id="age-title"
              className="mt-3 font-display text-5xl leading-[.95] md:text-7xl"
            >
              {a.title}
            </h1>
            <p className="mt-5 text-white/55">{a.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={confirm} className="btn btn-acid">
                {a.yes}
              </button>
              <button onClick={deny} className="btn btn-ghost">
                {a.no}
              </button>
            </div>
            <p className="label mt-6">
              {MIN_AGE}+ · {a.remember}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
