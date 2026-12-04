export interface Track {
  id: string;
  name: string;
  bpm: number;
  /** One bar of eighth notes. 1 = hit. */
  kick: number[];
  hat: number[];
  /** Bass frequency per eighth note in Hz; 0 = rest. */
  bass: number[];
  wave: OscillatorType;
  cutoff: number;
  hatGain: number;
}

export const TRACKS: Track[] = [
  {
    id: "warehouse",
    name: "Warehouse Pulse",
    bpm: 122,
    kick: [1, 0, 1, 0, 1, 0, 1, 0],
    hat: [0, 1, 0, 1, 0, 1, 0, 1],
    bass: [55, 55, 82.41, 55, 65.41, 65.41, 98, 65.41],
    wave: "sawtooth",
    cutoff: 900,
    hatGain: 0.25,
  },
  {
    id: "night-drive",
    name: "Night Drive",
    bpm: 116,
    kick: [1, 0, 1, 0, 1, 0, 1, 0],
    hat: [1, 1, 1, 1, 1, 1, 1, 1],
    bass: [49, 0, 49, 73.42, 0, 49, 55, 0],
    wave: "square",
    cutoff: 600,
    hatGain: 0.12,
  },
  {
    id: "after-hours",
    name: "After Hours",
    bpm: 128,
    kick: [1, 0, 0, 1, 1, 0, 1, 0],
    hat: [0, 1, 0, 1, 0, 1, 1, 1],
    bass: [65.41, 65.41, 0, 98, 65.41, 0, 87.31, 98],
    wave: "sawtooth",
    cutoff: 1200,
    hatGain: 0.2,
  },
];

export interface Player {
  analyser: AnalyserNode;
  setTrack: (index: number) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

const LOOKAHEAD = 0.12;
const VOLUME = 0.5;
const FADE = 0.3;

function kick(ctx: AudioContext, out: AudioNode, t: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(150, t);
  osc.frequency.exponentialRampToValueAtTime(45, t + 0.12);
  gain.gain.setValueAtTime(0.9, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
  osc.connect(gain).connect(out);
  osc.start(t);
  osc.stop(t + 0.4);
}

function hat(
  ctx: AudioContext,
  out: AudioNode,
  t: number,
  noise: AudioBuffer,
  level: number,
) {
  const source = ctx.createBufferSource();
  const highpass = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = noise;
  highpass.type = "highpass";
  highpass.frequency.value = 7000;
  gain.gain.setValueAtTime(level, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
  source.connect(highpass).connect(gain).connect(out);
  source.start(t);
  source.stop(t + 0.1);
}

function bass(
  ctx: AudioContext,
  out: AudioNode,
  t: number,
  freq: number,
  length: number,
  track: Track,
) {
  const osc = ctx.createOscillator();
  const lowpass = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = track.wave;
  osc.frequency.value = freq;
  lowpass.type = "lowpass";
  lowpass.Q.value = 6;
  lowpass.frequency.setValueAtTime(track.cutoff, t);
  lowpass.frequency.exponentialRampToValueAtTime(180, t + length);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.2, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, t + length * 0.95);
  osc.connect(lowpass).connect(gain).connect(out);
  osc.start(t);
  osc.stop(t + length);
}

/** Synthesises house loops in the browser. Must be created from a user gesture. */
export function createPlayer(startIndex = 0): Player {
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  const ctx = new Ctor();

  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 0.4);

  const analyser = ctx.createAnalyser();
  analyser.fftSize = 128;
  analyser.smoothingTimeConstant = 0.8;
  master.connect(analyser);
  analyser.connect(ctx.destination);

  const noise = ctx.createBuffer(
    1,
    Math.floor(ctx.sampleRate * 0.1),
    ctx.sampleRate,
  );
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  let timer = 0;
  let trackGain: GainNode | null = null;

  /** Fades the current track out and starts the requested one. */
  const setTrack = (index: number) => {
    clearInterval(timer);

    if (trackGain) {
      const old = trackGain;
      old.gain.cancelScheduledValues(ctx.currentTime);
      old.gain.setValueAtTime(old.gain.value, ctx.currentTime);
      old.gain.linearRampToValueAtTime(0, ctx.currentTime + FADE);
      window.setTimeout(() => old.disconnect(), FADE * 1000 + 200);
    }

    const track =
      TRACKS[((index % TRACKS.length) + TRACKS.length) % TRACKS.length];
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(1, ctx.currentTime + FADE);
    gain.connect(master);
    trackGain = gain;

    const eighth = 60 / track.bpm / 2;
    let next = ctx.currentTime + 0.05;
    let step = 0;
    timer = window.setInterval(() => {
      while (next < ctx.currentTime + LOOKAHEAD) {
        const i = step % 8;
        if (track.kick[i]) kick(ctx, gain, next);
        if (track.hat[i]) hat(ctx, gain, next, noise, track.hatGain);
        if (track.bass[i]) bass(ctx, gain, next, track.bass[i], eighth, track);
        next += eighth;
        step += 1;
      }
    }, 25);
  };

  setTrack(startIndex);

  return {
    analyser,
    setTrack,
    // A suspended context freezes its clock, so the scheduler pauses with it.
    pause: () => void ctx.suspend(),
    resume: () => void ctx.resume(),
    stop() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
      window.setTimeout(() => void ctx.close(), 300);
    },
  };
}
