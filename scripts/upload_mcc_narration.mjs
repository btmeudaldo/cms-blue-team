/*
 * Sube a Hostalia los MP3 de narración MCC generados en scratch/narration/<carpeta>/.
 * Destino: /elearning/media/mcc/audio/<carpeta>/<id>.mp3 (carpeta `media`, protegida del deploy).
 *
 * Uso: node scripts/upload_mcc_narration.mjs --only=crm-01 [--dry-run] [--force]
 *
 * Una sola conexión FTP y sin reintentos: Imunify360 bloquea la IP con reconexiones seguidas.
 * Solo sube los MP3 que figuran en narration-manifest.ts y cuyo tamaño remoto difiere.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Client } from "basic-ftp";
import dotenv from "dotenv";
import { MCC_NARRATION } from "../src/features/learning/content/mcc/narration-manifest.ts";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const only = (process.argv.find((a) => a.startsWith("--only="))?.slice(7) ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
const dryRun = process.argv.includes("--dry-run");
const force = process.argv.includes("--force");
if (!only.length) throw new Error("Falta --only=<carpeta>, p. ej. --only=crm-01");

const localRoot = path.resolve("scratch", "narration");
const folders = new Map();
for (const id of Object.keys(MCC_NARRATION)) {
  const folder = id.split(".")[0].toLowerCase();
  if (!only.includes(folder)) continue;
  const local = path.join(localRoot, folder, `${id}.mp3`);
  if (!fs.existsSync(local)) throw new Error(`Falta ${local}: genera antes con generate_mcc_narration.mjs`);
  if (!folders.has(folder)) folders.set(folder, []);
  folders.get(folder).push({ name: `${id}.mp3`, local, size: fs.statSync(local).size });
}
const total = [...folders.values()].flat();
console.log(`${total.length} MP3 (${(total.reduce((a, f) => a + f.size, 0) / 1048576).toFixed(1)} MB) en ${[...folders.keys()].join(", ")}`);

function elearningRoot(configured, dirs) {
  if (configured && configured.trim()) {
    const n = ("/" + configured.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "")).replace(/^\/$/, "");
    if (n.endsWith("/elearning")) return n;
    if (n.endsWith("/elearning-preview")) return n.slice(0, -18) + "/elearning";
    if (n.endsWith("/cms")) return n.slice(0, -4) + "/elearning";
    return n + "/elearning";
  }
  if (dirs.has("httpdocs")) return "/httpdocs/elearning";
  if (dirs.has("public_html")) return "/public_html/elearning";
  return "/elearning";
}

const client = new Client(120000);
try {
  await client.access({
    host: process.env.FTP_HOST?.trim(),
    user: process.env.FTP_USER?.trim(),
    password: process.env.FTP_PASSWORD,
    port: Number(process.env.FTP_PORT || "21"),
    secure: process.env.FTP_SECURE === "true",
  });
  const dirs = process.env.FTP_REMOTE_DIR ? new Set() : new Set((await client.list()).filter((e) => e.isDirectory).map((e) => e.name));
  const mediaDir = `${elearningRoot(process.env.FTP_REMOTE_DIR, dirs)}/media`;
  const mediaList = await client.list(mediaDir);
  if (!mediaList.some((e) => e.name === "mcc")) throw new Error(`${mediaDir} no tiene la carpeta mcc; paro.`);
  let uploaded = 0;
  let skipped = 0;
  for (const [folder, files] of folders) {
    const remoteDir = `${mediaDir}/mcc/audio/${folder}`;
    console.log(`Destino: ${remoteDir}`);
    if (dryRun) continue;
    await client.ensureDir(remoteDir);
    const htaccess = path.join(os.tmpdir(), "mcc_audio_htaccess.txt");
    fs.writeFileSync(htaccess, [
      "<IfModule mod_headers.c>",
      '  Header always set Access-Control-Allow-Origin "*"',
      '  Header set Cache-Control "public, max-age=31536000, immutable"',
      "</IfModule>",
      "",
    ].join("\n"));
    await client.uploadFrom(htaccess, ".htaccess");
    fs.rmSync(htaccess, { force: true });
    const remoteSizes = new Map((await client.list()).filter((e) => e.isFile).map((e) => [e.name, Number(e.size)]));
    for (const f of files) {
      if (!force && remoteSizes.get(f.name) === f.size) {
        skipped += 1;
        continue;
      }
      await client.uploadFrom(f.local, f.name);
      uploaded += 1;
    }
  }
  if (dryRun) console.log("--dry-run: no se sube nada.");
  else console.log(`Subidos ${uploaded}, sin cambios ${skipped}.`);
} finally {
  client.close();
}
