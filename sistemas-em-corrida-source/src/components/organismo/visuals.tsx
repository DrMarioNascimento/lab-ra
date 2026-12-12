import { corridaAsset } from "@/lib/organismo/asset";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import {
  bandOf,
  clock,
  fmt,
  provaById,
  type Band,
  type GroupId,
} from "@/lib/organismo/model";
import { type SliderDef, type Tone, groupMeta } from "@/lib/organismo/groups";
import { live, locks, session } from "@/lib/organismo/live";

export function toneClass(tone: Tone) {
  if (tone === "violet") return "gbtn-violet";
  if (tone === "amber") return "gbtn-amber";
  if (tone === "coral") return "gbtn-coral";
  if (tone === "lime") return "gbtn-lime";
  if (tone === "prova") return "gbtn-prova";
  return "gbtn-cyan";
}

export function Runner({
  pace,
  dist,
  large,
}: {
  pace: number;
  dist: number;
  total: number;
  large?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [modelStatus, setModelStatus] = useState<"loading" | "ready" | "error">("loading");
  const distRef = useRef(dist);
  distRef.current = dist;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let dead = false;
    let renderer: any;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { setModelStatus("error");return; }
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 0.05, 40);
    camera.position.set(0.05, 0.12, 4.15);
    camera.lookAt(0, 0.02, 0);
    scene.add(new THREE.AmbientLight(0xfff6ee, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(1.5, 3.2, 2.4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7de7ff, 0.7);
    rim.position.set(-2.2, 1.4, -1.6);
    scene.add(rim);

    const ground = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.015, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x102830, transparent: true, opacity: 0.18 }),
    );
    ground.position.y = -0.46;
    scene.add(ground);
    const dashMat = new THREE.MeshBasicMaterial({ color: 0x0c8f86 });
    const dashes = new THREE.Group();
    const dashGeo = new THREE.BoxGeometry(0.34, 0.035, 0.06);
    for (let i = 0; i < 10; i++) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.position.set(-2.6 + i * 0.62, -0.52, 0);
      dashes.add(dash);
    }
    scene.add(dashes);

    const draco = new DRACOLoader();
    draco.setDecoderPath(corridaAsset("/draco/"));
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);
    let mixer: any = null;
    let run: any = null;
    let walk: any = null;
    let mode: "still" | "walk" | "run" = "still";

    loader.load(corridaAsset("/organismo/corredor.glb"), (gltf: any) => {
      if (dead) return;
      const model = gltf.scene;
      const box = new THREE.Box3();
      model.traverse((obj: any) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh) box.expandByObject(mesh);
      });
      const size = box.getSize(new THREE.Vector3());
      const height = Math.max(size.y, 0.001);
      model.scale.setScalar(0.98 / height);
      model.rotation.y = Math.PI / 2;
      model.updateMatrixWorld(true);
      const fitted = new THREE.Box3();
      model.traverse((obj: any) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh) fitted.expandByObject(mesh);
      });
      const fittedCenter=fitted.getCenter(new THREE.Vector3());
      model.position.x-=fittedCenter.x; model.position.z-=fittedCenter.z;
      model.position.y -= fitted.min.y + 0.42;
      model.traverse((obj: any) => {
        const mesh = obj as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.frustumCulled = false;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && "emissiveIntensity" in mat) mat.emissiveIntensity = 0.55;
      });
      scene.add(model);
      setModelStatus("ready");
      mixer = new THREE.AnimationMixer(model);
      const clips = gltf.animations;
      const runClip = clips.find((c: any) => /run/i.test(c.name)) ?? clips[0];
      const walkClip = clips.find((c: any) => /walk/i.test(c.name)) ?? runClip;
      if (!runClip) return;
      run = mixer.clipAction(runClip);
      walk = mixer.clipAction(walkClip);
      walk.play();
      walk.time = 0.2;
      walk.paused = true;
    }, undefined, () => { if (!dead) setModelStatus("error"); });

    let raf = 0;
    let last = performance.now();
    let smooth = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w > 2 && h > 2) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const pw = Math.floor(w * dpr);
        const ph = Math.floor(h * dpr);
        if (canvas.width !== pw || canvas.height !== ph) {
          renderer.setPixelRatio(dpr);
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
      }
      const p = live.phase === "running" ? live.vitals.ritmo : 0;
      smooth += (p - smooth) * Math.min(1, dt * 10);
      const effort = Math.min(1, Math.max(0, smooth / 14));
      const shake = effort * effort * 0.02;
      camera.fov = 30 - effort * 3;
      camera.position.set(
        0.04 + Math.sin(now * 0.01 * (1 + effort * 2)) * shake,
        0.28 - effort * 0.08 + Math.cos(now * 0.009) * shake * 0.4,
        5.25 - effort * 0.4,
      );
      camera.lookAt(0.04, 0.16, 0);
      camera.updateProjectionMatrix();
      if (mixer && run && walk) {
        const next: "still" | "walk" | "run" = smooth < 0.35 ? "still" : smooth < 8 ? "walk" : "run";
        if (next !== mode) {
          mode = next;
          if (next === "still") {
            run.paused = true;
            walk.paused = true;
          } else {
            const action = next === "run" ? run : walk;
            const other = next === "run" ? walk : run;
            other.fadeOut(0.12);
            action.reset().fadeIn(0.12).play();
            action.paused = false;
          }
        }
        const actualCadence=live.controls.musculo.passada>0 ? smooth*1000/(60*live.controls.musculo.passada):0;
        const rate = smooth < 0.35 ? 0 : Math.min(2.15, Math.max(0.22, actualCadence / (mode==="run"?170:115)));
        if (mode === "run") run.timeScale = rate;
        if (mode === "walk") walk.timeScale = rate;
        mixer.update(mode === "still" ? 0 : dt);
      }
      const span = 0.62;
      const shift = (distRef.current * (1.4 + effort * 1.6)) % span;
      dashes.children.forEach((dash: any, i: number) => {
        dash.position.x = -2.6 + i * span - shift;
      });
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      draco.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className={large ? "runner-wrap runner-lg" : "runner-wrap"} data-model-status={modelStatus}>
      <canvas ref={ref} className="runner" aria-hidden />
      {modelStatus === "error" && <span className="runner-fallback" role="status">Corredor 3D indisponível</span>}
      <span className="runner-pace">{fmt(pace, 1)} km/h</span>
    </div>
  );
}

function waveSample(kind: string, u: number, t: number, speed: number) {
  if (kind === "ecg") {
    const x = (u + t * speed) % 1;
    if (x < 0.08) return 0.08;
    if (x < 0.16) return -0.25;
    if (x < 0.2) return 1;
    if (x < 0.26) return -0.45;
    if (x < 0.42) return Math.sin(((x - 0.26) / 0.16) * Math.PI) * 0.28;
    return 0;
  }
  if (kind === "resp") return Math.sin((u + t * speed) * Math.PI * 2);
  if (kind === "baro") {
    const x = (u + t * speed) % 1;
    return Math.exp(-((x - 0.15) ** 2) / 0.004) * 0.9 + Math.sin(u * 40 + t) * 0.05;
  }
  if (kind === "heat") return Math.sin((u + t * 0.15) * Math.PI * 2) * 0.35 + Math.sin(u * 18) * 0.08;
  return Math.sin((u * 3 + t * speed) * Math.PI * 2) * 0.55 + Math.sin(u * 24 + t) * 0.12;
}

export function Wave({ kind, rate }: { kind: string; rate: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const data = useRef({ kind, rate });
  data.current = { kind, rate };
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let raf = 0;
    let last = performance.now();
    let time = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w > 2 && h > 2) {
        if (canvas.width !== Math.floor(w * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);
          ctx.beginPath();
          const speed = Math.max(0.15, data.current.rate);
          for (let x = 0; x <= w; x += 3) {
            const y = h * 0.55 - waveSample(data.current.kind, x / w, time, speed) * (h * 0.36);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = "#7ef0e2";
          ctx.lineWidth = 2;
          ctx.shadowColor = "rgba(126,240,226,0.65)";
          ctx.shadowBlur = 8;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="wave" aria-hidden />;
}

function bandClass(band?: Band) {
  if (band === "bad") return "bad";
  if (band === "warn") return "warn";
  return "";
}

export function CommonStrip({ large }: { large?: boolean }) {
  const s = live;
  const prova = provaById(s.config.provaId);
  const pct = Math.max(0, Math.min(100, (s.vitals.dist / prova.km) * 100));
  const resta = Math.max(0, prova.km - s.vitals.dist);
  const chips: { label: string; value: string; band?: Band }[] = [
    { label: "Ritmo", value: `${fmt(s.vitals.ritmo, 1)}` },
    { label: "Feito", value: `${fmt(s.vitals.dist, 2)}` },
    { label: "Resta", value: `${fmt(resta, 2)}` },
    { label: "FC", value: fmt(s.vitals.fc, 0), band: bandOf("fc", s.vitals.fc) },
    { label: "PA", value: `${fmt(s.vitals.pas, 0)}/${fmt(s.vitals.pad, 0)}`, band: bandOf("pam", s.vitals.pam) },
    { label: "PO₂", value: fmt(s.vitals.po2, 0), band: bandOf("po2", s.vitals.po2) },
    { label: "PCO₂", value: fmt(s.vitals.pco2, 0), band: bandOf("pco2", s.vitals.pco2) },
    { label: "Temp", value: fmt(s.vitals.temp, 1), band: bandOf("temp", s.vitals.temp) },
    { label: "Glicemia", value: fmt(s.vitals.glicemia, 0), band: bandOf("gli", s.vitals.glicemia) },
  ];
  return (
    <section className="card" aria-label="Painel comum da prova">
      <div className="flex items-baseline justify-between gap-3">
        <p className="kicker">{prova.nome}</p>
        <p className="num text-sm text-muted">
          {clock(s.simTime)} · {s.config.accel}×
        </p>
      </div>
      <div className="track" aria-hidden>
        <i style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-center text-xs font-semibold text-muted">
        {fmt(s.vitals.dist, 2)} / {fmt(prova.km, prova.km >= 20 ? 1 : 0)} km · {fmt(pct, 0)}%
      </p>
      <div className={`chips mt-2 ${large ? "text-lg" : ""}`}>
        {chips.map((c) => (
          <div key={c.label} className={`chip ${bandClass(c.band)}`}>
            <span>{c.label}</span>
            <b className="num">{c.value}</b>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ControlSlider({ spec, group }: { spec: SliderDef; group: GroupId }) {
  const value = spec.read(live);
  const meta = groupMeta(group);
  return (
    <label className={`control ${toneClass(spec.tone)}`}>
      <header>
        <img className="control-ico" src={meta.icon} alt="" />
        <div className="min-w-0 flex-1">
          <h3>{spec.label}</h3>
          <p>{spec.hint}</p>
        </div>
        <b className="num text-xl">{spec.format(value)}</b>
      </header>
      <input
        className="slider"
        type="range"
        min={spec.min}
        max={spec.max}
        step={spec.step}
        value={value}
        disabled={session.mode==="sala" && (session.role==="aluno"?!session.owned:session.role==="professor"&&!session.hostManual.has(group))}
        aria-label={spec.label}
        onPointerDown={() => {
          session.dragging = true;
        }}
        onPointerCancel={() => {session.dragging=false;}}
        onPointerUp={() => {
          session.dragging = false;
        }}
        onChange={(e) => {
          const n = Number(e.target.value);
          spec.write(live, n);
          live.manual[group] = true;
          locks[group] = performance.now() + 2200;
        }}
      />
    </label>
  );
}

export function useSimFrame(onFrame: (dt: number) => void) {
  const saved = useRef(onFrame);
  saved.current = onFrame;
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      saved.current(dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
}
