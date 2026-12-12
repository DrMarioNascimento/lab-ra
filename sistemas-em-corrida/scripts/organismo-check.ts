import { createSim, provaById, startRace, step } from "../src/lib/organismo/model.ts";

function run(seconds: number, mutate?: (s: ReturnType<typeof createSim>) => void) {
  const s = createSim();
  s.config.provaId = "10k";
  s.config.ritmoAlvo = 11;
  s.config.accel = 1;
  startRace(s);
  mutate?.(s);
  const dt = 0.25;
  for (let t = 0; t < seconds; t += dt) step(s, dt);
  return s;
}

const easy = run(55 * 60);
const prova = provaById("10k");
console.log(
  "easy",
  easy.phase,
  "dist",
  easy.vitals.dist.toFixed(2),
  "gli",
  easy.vitals.glicemia.toFixed(1),
  "temp",
  easy.vitals.temp.toFixed(2),
  "pam",
  easy.vitals.pam.toFixed(1),
  "po2",
  easy.vitals.po2.toFixed(1),
  "pco2",
  easy.vitals.pco2.toFixed(1),
  "fc",
  easy.vitals.fc.toFixed(0),
  "vol",
  easy.vitals.volume.toFixed(3),
  "ritmo",
  easy.vitals.ritmo.toFixed(2),
  "k",
  easy.vitals.k.toFixed(2),
);

const crash = run(30 * 60, (s) => {
  s.manual.endo = true;
  s.controls.endo.insulina = 100;
  s.controls.endo.adrenalina = 8;
  s.manual.musculo = true;
  s.controls.musculo.passada = 1.45;
  s.controls.musculo.forca = 70;
});
console.log("insulin", crash.phase, crash.vitals.glicemia.toFixed(1), crash.failReason);

const heat = run(25 * 60, (s) => {
  s.manual.pele = true;
  s.controls.pele.suor = 0;
  s.controls.pele.vaso = 0;
});
console.log("heat", heat.phase, heat.vitals.temp.toFixed(2), "start 37");

let ok = true;
if (easy.phase === "failed") {
  console.error("autopilot failed", easy.failReason);
  ok = false;
}
if (easy.vitals.dist < prova.km * 0.85 && easy.phase !== "finished") {
  console.error("did not cover the race", easy.vitals.dist);
  ok = false;
}
if (easy.vitals.glicemia < 65 || easy.vitals.glicemia > 160) {
  console.error("glucose drift", easy.vitals.glicemia);
  ok = false;
}
if (easy.vitals.temp > 39.2 || easy.vitals.temp < 36.5) {
  console.error("temp drift", easy.vitals.temp);
  ok = false;
}
if (easy.vitals.pam < 80) {
  console.error("pressure low", easy.vitals.pam);
  ok = false;
}
if (easy.vitals.po2 < 85) {
  console.error("o2 low", easy.vitals.po2);
  ok = false;
}
if (crash.vitals.glicemia > 55 && crash.phase !== "failed") {
  console.error("insulin did not drop glucose", crash.vitals.glicemia);
  ok = false;
}
if (heat.vitals.temp < 37.7) {
  console.error("no sweat did not heat", heat.vitals.temp);
  ok = false;
}
if (!ok) process.exit(1);
console.log("ok");
