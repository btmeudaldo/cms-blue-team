/*
 * Genera la narración (MP3) de las diapositivas MCC y actualiza narration-manifest.ts.
 *
 * Uso:
 *   node scripts/generate_mcc_narration.mjs --only=crm-01 [--python=<ruta python del venv TTS>] [--force] [--dry-run]
 *
 * - --only: prefijos de slug separados por comas (crm-01,crm-02). Obligatorio.
 * - Solo regenera las diapositivas cuyo texto (sha256 de mccNarrationText) ha cambiado o cuyo MP3 falta.
 * - El python por defecto se toma de MCC_TTS_PYTHON. Necesita kokoro>=0.9.2, soundfile y spaCy en_core_web_sm.
 * - Los MP3 quedan en scratch/narration/<carpeta>/<id>.mp3 (64 kbps mono) para subirlos con upload_mcc_narration.mjs.
 */
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { MCC_LESSONS } from "../src/features/learning/content/mcc-course-data.ts";
import { mccNarrationText, mccSlideId } from "../src/features/learning/content/mcc/narration.ts";
import { MCC_NARRATION } from "../src/features/learning/content/mcc/narration-manifest.ts";

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const only = (arg("only") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const python = arg("python") ?? process.env.MCC_TTS_PYTHON;
const force = process.argv.includes("--force");
const dryRun = process.argv.includes("--dry-run");
if (!only.length) throw new Error("Falta --only=<prefijo de slug>, p. ej. --only=crm-01");

const root = process.cwd();
const outRoot = path.join(root, "scratch", "narration");
const manifestPath = path.join(root, "src", "features", "learning", "content", "mcc", "narration-manifest.ts");
const manifest = { ...MCC_NARRATION };
const sha = (t) => crypto.createHash("sha256").update(t, "utf8").digest("hex");
const mp3Path = (id) => path.join(outRoot, id.split(".")[0].toLowerCase(), `${id}.mp3`);

const lessons = MCC_LESSONS.filter((l) => only.some((p) => l.slug.startsWith(p)));
if (!lessons.length) throw new Error(`Ninguna lección coincide con ${only.join(", ")}`);

const jobs = [];
for (const lesson of lessons) {
  for (const slide of lesson.content_html.split("<!-- pagebreak -->")) {
    const id = mccSlideId(slide);
    const text = mccNarrationText(slide);
    if (!id || !text) continue;
    const hash = sha(text);
    const fresh = manifest[id]?.sha256 === hash && fs.existsSync(mp3Path(id));
    if (fresh && !force) continue;
    jobs.push({ id, text, hash, wav: path.join(outRoot, "_wav", `${id}.wav`), words: text.split(/\s+/).length });
  }
}
console.log(`${lessons.map((l) => l.slug).join(", ")}: ${jobs.length} diapositivas por generar`);
for (const j of jobs) console.log(`  ${j.id}  ${j.words} palabras`);
if (dryRun || !jobs.length) process.exit(0);
if (!python || !fs.existsSync(python)) throw new Error("Indica el python del venv TTS con --python= o MCC_TTS_PYTHON");

fs.mkdirSync(path.join(outRoot, "_wav"), { recursive: true });
const jobsFile = path.join(outRoot, "_wav", "jobs.json");
fs.writeFileSync(jobsFile, JSON.stringify(jobs.map(({ id, text, wav }) => ({ id, text, wav }))));
const run = spawnSync(python, ["-I", path.join(root, "scripts", "narration_kokoro.py"), jobsFile], {
  encoding: "utf8",
  env: { ...process.env, PYTHONIOENCODING: "utf-8" },
  maxBuffer: 64 * 1024 * 1024,
});
if (run.status !== 0) throw new Error(`Kokoro falló:\n${run.stderr.slice(-2000)}`);
const seconds = Object.fromEntries(
  run.stdout.split(/\r?\n/).filter((l) => l.startsWith("{")).map((l) => JSON.parse(l)).map((r) => [r.id, r.seconds]),
);

for (const j of jobs) {
  if (!(j.id in seconds)) throw new Error(`Kokoro no devolvió ${j.id}`);
  fs.mkdirSync(path.dirname(mp3Path(j.id)), { recursive: true });
  const ff = spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-i", j.wav, "-codec:a", "libmp3lame", "-b:a", "64k", "-ac", "1", mp3Path(j.id)]);
  if (ff.status !== 0) throw new Error(`ffmpeg falló en ${j.id}: ${ff.stderr}`);
  fs.rmSync(j.wav, { force: true });
  manifest[j.id] = { sha256: j.hash, seconds: seconds[j.id] };
  console.log(`  ✓ ${j.id}  ${seconds[j.id]} s  (${Math.round((j.words / seconds[j.id]) * 60)} palabras/min)`);
}

const body = Object.keys(manifest)
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
  .map((id) => `  "${id}": { sha256: "${manifest[id].sha256}", seconds: ${manifest[id].seconds} },`)
  .join("\n");
fs.writeFileSync(
  manifestPath,
  `// Generado por scripts/generate_mcc_narration.mjs. No editar a mano.
// sha256: del texto de mccNarrationText(); seconds: duración del MP3.
export const MCC_NARRATION: Record<string, { sha256: string; seconds: number }> = {
${body}
};
`,
);
console.log(`Manifiesto actualizado: ${Object.keys(manifest).length} audios`);
