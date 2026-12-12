import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const [baselinePath, fragmentPath, outputPath] = process.argv.slice(2);
if (!baselinePath || !fragmentPath || !outputPath || outputPath === baselinePath || outputPath === fragmentPath) {
  throw new Error("Uso: node compose-rules.mjs regras-base.txt regras-corrida.inc saida.rules");
}
const [baseline, fragment] = await Promise.all([readFile(baselinePath, "utf8"), readFile(fragmentPath, "utf8")]);
const closing = /\n([\t ]*)}\s*}\s*$/.exec(baseline);
if (!closing || !baseline.includes("match /databases/{database}/documents")) {
  throw new Error("Estrutura da revisão base inesperada. Faça a composição manual e valide o diff.");
}
if (baseline.includes("BEGIN SISTEMAS EM CORRIDA") || baseline.includes("/salasCorrida/") || baseline.includes("/config/corrida-mestres")) {
  throw new Error("A revisão base já contém o namespace Corrida. Não adicione outro bloco.");
}
const combined = baseline.slice(0, closing.index) + "\n" + fragment.trimEnd() + baseline.slice(closing.index);
await writeFile(outputPath, combined, { flag: "wx" });
console.log("SHA256 da revisão base:", createHash("sha256").update(baseline).digest("hex"));
console.log("SHA256 da revisão candidata:", createHash("sha256").update(combined).digest("hex"));
console.log("A composição não confirma ausência de regras abrangentes, nem envia nada ao Firebase.");
