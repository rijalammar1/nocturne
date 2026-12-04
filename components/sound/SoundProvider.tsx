"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode, RefObject } from "react";
import { TRACKS, createPlayer } from "@/lib/ambient";
import type { Player } from "@/lib/ambient";

interface SoundState {
  on: boolean;
  paused: boolean;
  trackIndex: number;
  trackName: string;
  trackCount: number;
  /** Live analyser for visualisers; null while sound is off. */
  analyser: RefObject<AnalyserNode | null>;
  toggle: () => void;
  togglePause: () => void;
  next: () => void;
  previous: () => void;
  stop: () => void;
}

const SoundContext = createContext<SoundState | null>(null);

/** Owns the audio player so music keeps going while the visitor moves between pages. */
export function SoundProvider({ children }: { children: ReactNode }) {
  const player = useRef<Player | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const stop = useCallback(() => {
    player.current?.stop();
    player.current = null;
    analyser.current = null;
    setOn(false);
    setPaused(false);
  }, []);

  const start = useCallback(() => {
    try {
      const created = createPlayer(trackIndex);
      player.current = created;
      analyser.current = created.analyser;
      setOn(true);
      setPaused(false);
    } catch {
      /* audio unsupported or blocked */
    }
  }, [trackIndex]);

  const toggle = useCallback(
    () => (player.current ? stop() : start()),
    [start, stop],
  );

  const togglePause = useCallback(() => {
    const current = player.current;
    if (!current) return;
    if (paused) current.resume();
    else current.pause();
    setPaused((p) => !p);
  }, [paused]);

  const go = useCallback(
    (delta: number) => {
      const index = (trackIndex + delta + TRACKS.length) % TRACKS.length;
      setTrackIndex(index);
      player.current?.setTrack(index);
    },
    [trackIndex],
  );

  useEffect(() => () => player.current?.stop(), []);

  const value = useMemo<SoundState>(
    () => ({
      on,
      paused,
      trackIndex,
      trackName: TRACKS[trackIndex].name,
      trackCount: TRACKS.length,
      analyser,
      toggle,
      togglePause,
      next: () => go(1),
      previous: () => go(-1),
      stop,
    }),
    [on, paused, trackIndex, toggle, togglePause, go, stop],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) throw new Error("useSound must be used inside <SoundProvider>");
  return context;
}
