import { useEffect, useRef } from "react";
import { fmt } from "@/lib/organismo/model";
import { live } from "@/lib/organismo/live";
import { CANAL_META, criarAmostra, type CanalId } from "@/lib/organismo/ondas";

function leitura(canal: CanalId) {
  const v = live.vitals;
  if(canal==="baroHz")return {num:fmt(v.hzEnviado,0),unit:"Hz eq."};
  if(canal==="quimioHz")return {num:fmt(v.qEnviado,0),unit:"Hz eq."};
  if(canal==="muscularHz")return {num:fmt(v.mEnviado,0),unit:"Hz eq."};
  if (canal === "ecg") return { num: fmt(v.fc, 0), unit: "bpm" };
  if (canal === "pa") return { num: `${fmt(v.pas, 0)}/${fmt(v.pad, 0)}`, unit: "mmHg" };
  if (canal === "pleth") return { num: fmt(v.po2, 0), unit: "PO₂" };
  if (canal === "co2") return { num: fmt(v.pco2, 0), unit: "mmHg" };
  if (canal === "emg") return { num: fmt(live.controls.musculo.passada, 2), unit: "m" };
  if (canal === "temp") return { num: fmt(v.temp, 1), unit: "°C" };
  if (canal === "gli") return { num: fmt(v.glicemia, 0), unit: "mg/dL" };
  return { num: fmt(v.volume * 100, 0), unit: "%" };
}

export function Monitor({ canais }: { canais: CanalId[] }) {
  const refs = useRef<(HTMLCanvasElement | null)[]>([]);
  const key = canais.join(",");

  useEffect(() => {
    const canvases = canais.map((canal, i) => {
      const cv = refs.current[i];
      if (!cv) return null;
      return { canal, cv, ctx: cv.getContext("2d"), amostra: criarAmostra(canal), x: 0, yAnt: null as number | null, W: 0, H: 0 };
    }).filter((c): c is NonNullable<typeof c> => Boolean(c?.ctx));
    let raf = 0;
    let last = performance.now();
    let tReal = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      tReal += dt;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      for (const c of canvases) {
        const meta = CANAL_META[c.canal];
        const W = Math.max(50, Math.floor(c.cv.clientWidth * dpr));
        const H = Math.max(30, Math.floor(c.cv.clientHeight * dpr));
        if (!c.ctx) continue;
        if (W !== c.W || H !== c.H) {
          c.cv.width = W;
          c.cv.height = H;
          c.W = W;
          c.H = H;
          c.ctx.fillStyle = "#000";
          c.ctx.fillRect(0, 0, W, H);
          c.x = 0;
          c.yAnt = null;
        }
        const passos = Math.max(1, Math.round(dt * (c.W / meta.janela)));
        const dtPx = dt / passos;
        const Y = (val: number) =>
          c.H - 4 * dpr - ((Math.min(meta.hi, Math.max(meta.lo, val)) - meta.lo) / (meta.hi - meta.lo)) * (c.H - 12 * dpr);
        for (let i = 0; i < passos; i++) {
          const t = tReal - dt + dtPx * (i + 1);
          const x = c.x;
          let yMin = Infinity;
          let yMax = -Infinity;
          let yPrim = 0;
          let y = 0;
          for (let k = 0; k < 5; k++) {
            const yy = Y(c.amostra(t - dtPx + dtPx * ((k + 1) / 5)));
            if (k === 0) yPrim = yy;
            yMin = Math.min(yMin, yy);
            yMax = Math.max(yMax, yy);
            y = yy;
          }
          c.ctx.fillStyle = "#000";
          c.ctx.fillRect(x, 0, 14 * dpr, c.H);
          c.ctx.strokeStyle = meta.cor;
          c.ctx.lineWidth = 2 * dpr;
          c.ctx.lineJoin = "round";
          c.ctx.lineCap = "round";
          c.ctx.beginPath();
          if (c.yAnt != null) {
            c.ctx.moveTo(x - 1, c.yAnt);
            c.ctx.lineTo(x, yPrim);
          } else c.ctx.moveTo(x, yPrim);
          c.ctx.moveTo(x, yMin);
          c.ctx.lineTo(x, yMax);
          c.ctx.stroke();
          c.yAnt = y;
          c.x += 1;
          if (c.x >= c.W) {
            c.x = 0;
            c.yAnt = null;
          }
        }
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [key]);

  return (
    <div className="uti" aria-label="Monitor">
      {canais.map((canal, i) => {
        const meta = CANAL_META[canal];
        const ler = leitura(canal);
        return (
          <div className="uti-canal" key={canal}>
            <div className="uti-onda">
              <span className="uti-rot" style={{ color: meta.cor }}>
                {meta.rot}
              </span>
              <canvas
                ref={(node) => {
                  refs.current[i] = node;
                }}
                aria-hidden
              />
            </div>
            <div className="uti-num" style={{ color: meta.cor }}>
              <span>{ler.unit}</span>
              <b className="num">{ler.num}</b>
            </div>
          </div>
        );
      })}
    </div>
  );
}
