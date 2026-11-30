"use client";
import { Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";

interface HoldTimerProps {
  expiresAt: number;
  onExpire: () => void;
}

export default function HoldTimer({ expiresAt, onExpire }: HoldTimerProps) {
  const { t } = useI18n();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = Math.max(0, Math.ceil((expiresAt - now) / 1000));

  useEffect(() => {
    if (left === 0) onExpire();
  }, [left, onExpire]);

  const urgent = left <= 60;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div
      role="timer"
      className={`mb-6 flex items-center justify-between border px-4 py-2 text-sm ${urgent ? "border-red-400/60 text-red-300" : "border-acid/40"}`}
    >
      <span className="flex items-center gap-2">
        <Timer size={14} /> {t.hold.held}
      </span>
      <span className="font-display text-xl tabular-nums">
        {mm}:{ss}
      </span>
    </div>
  );
}
