import type { GroupId } from "@/lib/organismo/model";
import { cadenceOf } from "@/lib/organismo/model";
import { live } from "@/lib/organismo/live";

/** Curvas no desenho da UTI fisiológica: varredura, apagador e forma do sinal real. */
export type CanalId = "ecg" | "pa" | "pleth" | "co2" | "emg" | "baroHz" | "quimioHz" | "muscularHz" | "temp" | "gli" | "vol";

export function canaisDoGrupo(id: GroupId): CanalId[] {
  if (id === "coracao") return ["ecg", "pa"];
  if (id === "resp") return ["co2", "pleth"];
  if (id === "sensores") return ["pa", "baroHz"];
  if (id === "centro") return ["baroHz", "quimioHz", "muscularHz"];
  if (id === "musculo") return ["emg"];
  if (id === "pele") return ["temp"];
  if (id === "renal") return ["vol"];
  return ["gli"];
}

export const CANAL_META: Record<
  CanalId,
  { rot: string; cor: string; lo: number; hi: number; janela: number }
> = {
  baroHz:{rot:"BARO",cor:"#39d5ff",lo:0,hi:60,janela:6},
  quimioHz:{rot:"QUIMIO",cor:"#ffd23f",lo:0,hi:100,janela:6},
  muscularHz:{rot:"MUSC",cor:"#c29bff",lo:0,hi:100,janela:6},
  ecg: { rot: "II", cor: "#3dff7f", lo: -0.9, hi: 1.55, janela: 6 },
  pa: { rot: "PA", cor: "#ff6b5a", lo: 0, hi: 180, janela: 6 },
  pleth: { rot: "Pleth", cor: "#39d5ff", lo: -0.1, hi: 1.35, janela: 6 },
  co2: { rot: "CO₂", cor: "#ffd23f", lo: 0, hi: 70, janela: 6 },
  emg: { rot: "EMG", cor: "#c29bff", lo: -0.25, hi: 1.35, janela: 6 },
  temp: { rot: "TEMP", cor: "#f2f2f2", lo: 35, hi: 41, janela: 40 },
  gli: { rot: "GLI", cor: "#ffe08a", lo: 30, hi: 200, janela: 40 },
  vol: { rot: "VOL", cor: "#9ff0c7", lo: 0.7, hi: 1.16, janela: 40 },
};

function g(t: number, c: number, a: number, w: number) {
  return a * Math.exp(-((t - c) * (t - c)) / (2 * w * w));
}

type Beat = { t0: number; rr: number };

function beatsFor(store: Beat[], t: number, fc: number) {
  const rr0 = 60 / Math.max(28, fc);
  if (!store.length) store.push({ t0: t, rr: rr0 });
  let ult = store[store.length - 1];
  while (ult.t0 + ult.rr < t + 1) {
    const rr = (60 / Math.max(28, fc)) * (1 + (Math.random() - 0.5) * 0.04);
    ult = { t0: ult.t0 + ult.rr, rr };
    store.push(ult);
  }
  while (store.length > 40) store.shift();
  for (let i = store.length - 1; i >= 0; i--) if (store[i].t0 <= t) return store[i];
  return store[0];
}

export function criarAmostra(canal: CanalId) {
  const beats: Beat[] = [];
  return (t: number) => {
    const v = live.vitals;
    const ruido = (Math.random() - 0.5) * 0.02;
    if(canal==="baroHz") return v.hzEnviado;
    if(canal==="quimioHz") return v.qEnviado;
    if(canal==="muscularHz") return v.mEnviado;
    if (canal === "temp") return v.temp + ruido * 0.4;
    if (canal === "gli") return v.glicemia + ruido * 8;
    if (canal === "vol") return v.volume + ruido * 0.01;
    if (canal === "co2") {
      const fr = Math.max(4, live.controls.resp.fr);
      const T = 60 / fr;
      const ti = T / 3;
      const fase = ((t % T) + T) % T;
      const et = v.pco2;
      if (fase < ti) return fase < 0.12 ? et * (1 - fase / 0.12) : 0;
      const e = fase - ti;
      return e < 0.25 ? et * 0.85 * Math.sin((e / 0.25) * Math.PI * 0.5) : et * (0.85 + 0.15 * Math.min(1, (e - 0.25) / Math.max(0.05, T - ti - 0.25)));
    }
    if (canal === "emg") {
      const periodo = 60 / Math.max(80, cadenceOf(live.controls.musculo.forca));
      const fase = ((t % periodo) + periodo) % periodo;
      const amp = 0.35 + live.controls.musculo.passada / 2.4;
      if (fase < 0.11) return Math.sin((fase / 0.11) * Math.PI) * amp * (0.55 + Math.random() * 0.45);
      return ruido;
    }
    const b = beatsFor(beats, t, v.fc);
    const tau = t - b.t0;
    if (canal === "ecg") {
      const qt = Math.sqrt(Math.max(0.3, b.rr));
      let y =
        g(tau, 0.08, 0.13, 0.022) +
        g(tau, 0.17, -0.09, 0.009) +
        g(tau, 0.19, 1, 0.011) +
        g(tau, 0.215, -0.22, 0.013);
      const tc = 0.19 + 0.22 * qt;
      y += g(tau, tc, 0.32, 0.045 * qt);
      return y + ruido;
    }
    if (canal === "pa") {
      const atraso = 0.22;
      const bb = beatsFor(beats, t - atraso, v.fc);
      const u = t - atraso - bb.t0;
      return v.pad + (v.pas - v.pad) * pulso(u, bb.rr);
    }
    const atraso = 0.4;
    const bb = beatsFor(beats, t - atraso, v.fc);
    const u = t - atraso - bb.t0;
    const amp = Math.min(1.2, Math.max(0.08, (v.vsEfetivo / 80) * v.volume));
    if (u < 0) return ruido;
    if (u < 0.16) return amp * Math.sin((u / 0.16) * Math.PI * 0.5);
    const d = Math.max(0.1, bb.rr - 0.16);
    return amp * Math.exp(-(u - 0.16) / (d * 0.5)) + ruido;
  };
}

function pulso(u: number, rr: number) {
  if (u < 0) return 0;
  if (u < 0.09) return Math.sin((u / 0.09) * Math.PI * 0.5);
  if (u < 0.27) return 1 - 0.4 * ((u - 0.09) / 0.18);
  if (u < 0.33) return 0.6 - 0.07 * Math.sin(((u - 0.27) / 0.06) * Math.PI);
  const d = Math.max(0.08, rr - 0.33);
  const k = 0.55;
  return (0.6 * (Math.exp(-(u - 0.33) / (d * k)) - Math.exp(-1 / k))) / (1 - Math.exp(-1 / k));
}
