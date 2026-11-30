export interface Ambient {
  analyser: AnalyserNode;
  stop: () => void;
}

const BPM = 122;
const EIGHTH = 60 / BPM / 2;
const LOOKAHEAD = 0.12;
const VOLUME = 0.5;
const BASS_NOTES = [55, 55, 82.41, 55, 65.41, 65.41, 98, 65.41];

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

function hat(ctx: AudioContext, out: AudioNode, t: number, noise: AudioBuffer) {
  const source = ctx.createBufferSource();
  const highpass = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = noise;
  highpass.type = "highpass";
  highpass.frequency.value = 7000;
  gain.gain.setValueAtTime(0.25, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
  source.connect(highpass).connect(gain).connect(out);
  source.start(t);
  source.stop(t + 0.1);
}

function bass(ctx: AudioContext, out: AudioNode, t: number, freq: number) {
  const osc = ctx.createOscillator();
  const lowpass = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.value = freq;
  lowpass.type = "lowpass";
  lowpass.Q.value = 6;
  lowpass.frequency.setValueAtTime(900, t);
  lowpass.frequency.exponentialRampToValueAtTime(180, t + EIGHTH);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.22, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, t + EIGHTH * 0.95);
  osc.connect(lowpass).connect(gain).connect(out);
  osc.start(t);
  osc.stop(t + EIGHTH);
}

/** Synthesises a short house loop in the browser. Must be called from a user gesture. */
export function startAmbient(): Ambient {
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

  let next = ctx.currentTime + 0.05;
  let step = 0;
  const timer = window.setInterval(() => {
    while (next < ctx.currentTime + LOOKAHEAD) {
      if (step % 2 === 0) kick(ctx, master, next);
      else hat(ctx, master, next, noise);
      bass(ctx, master, next, BASS_NOTES[step % BASS_NOTES.length]);
      next += EIGHTH;
      step += 1;
    }
  }, 25);

  return {
    analyser,
    stop() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
      window.setTimeout(() => void ctx.close(), 300);
    },
  };
}
