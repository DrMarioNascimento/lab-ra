import { clamp, type Phase } from "./model";

let ctx: AudioContext | null = null;
let nextBeat = 0;
let nextStep = 0;
let lastPhase: Phase = "ready";

export function unlockAudio() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") void ctx.resume();
}

function blip(time: number, freq: number, dur: number, gain: number, type: OscillatorType) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, time);
  g.gain.setValueAtTime(gain, time);
  g.gain.exponentialRampToValueAtTime(0.001, time + dur);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(time);
  o.stop(time + dur + 0.02);
}

export function pumpAudio(opts: { enabled: boolean; phase: Phase; fc: number; ritmo: number }) {
  if (!ctx || ctx.state !== "running") return;
  if (opts.phase !== lastPhase && (opts.phase === "failed" || opts.phase === "finished") && opts.enabled) {
    const t = ctx.currentTime;
    blip(t, opts.phase === "finished" ? 660 : 180, 0.18, 0.07, "triangle");
    blip(t + 0.16, opts.phase === "finished" ? 880 : 120, 0.28, 0.06, "triangle");
  }
  lastPhase = opts.phase;
  if (!opts.enabled || opts.phase !== "running") {
    nextBeat = 0;
    nextStep = 0;
    return;
  }
  const t = ctx.currentTime;
  if (!nextBeat || nextBeat < t) nextBeat = t + 0.02;
  const beat = 60 / clamp(opts.fc, 42, 190);
  while (nextBeat < t + 0.25) {
    blip(nextBeat, 78, 0.07, 0.045, "sine");
    nextBeat += beat;
  }
  if (opts.ritmo > 1) {
    if (!nextStep || nextStep < t) nextStep = t + 0.02;
    const stepEvery = clamp(0.55 - opts.ritmo * 0.02, 0.22, 0.5);
    while (nextStep < t + 0.25) {
      blip(nextStep, 180, 0.03, 0.03, "triangle");
      nextStep += stepEvery;
    }
  }
}
