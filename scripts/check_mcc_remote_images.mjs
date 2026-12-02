/**
 * Comprueba que todas las imágenes del curso APS MCC existen de verdad en Hostalia.
 *
 * Una imagen que falta no da 404: el .htaccess sirve la página de la app (200, text/html) y el navegador muestra
 * la imagen rota. Por eso no basta con pedir cada URL; este script abre UNA sola conexión FTP, lista la carpeta
 * media/mcc/pdp (MLSD) y la compara con las imágenes que usan las lecciones. Sin reintentos: Hostalia
 * (Imunify360) bloquea la IP con conexiones repetidas.
 *
 * Uso: npm run check:mcc-images   (sale con código 1 si falta alguna imagen)
 *
 * --http: además pide por HTTP (HEAD) cada URL exacta que usan las lecciones, de una en una y espaciadas
 * (4 s), y comprueba que devuelve image/*. Detecta URLs con ?v=… cacheadas en nginx como HTML aunque el
 * archivo exista. Las que fallan se vuelven a comprobar una vez al final (tras 1 min) y solo se dan por rotas
 * si fallan las dos veces. Para en el primer error de red, ante un 403/429 o una página anti-bots.
 * Unas 420 URLs ≈ 30 min: usarlo solo cuando haga falta.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "basic-ftp";
import dotenv from "dotenv";
import { MCC_LESSONS } from "../src/features/learning/content/mcc-course-data.ts";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(projectRoot, ".env.local") });
dotenv.config({ path: path.join(projectRoot, ".env") });

const basePathSegment =
  (process.env.NEXT_PUBLIC_BASE_PATH || "/elearning").trim().replace(/^\/+|\/+$/g, "") || "elearning";
const PUBLIC_PREFIX = `https://www.blueteam.es/${basePathSegment}/media/mcc/pdp/`;

const CHECK_HTTP = process.argv.includes("--http");
const HTTP_SPACING_MS = 4000;
const RECHECK_PAUSE_MS = 60000;
/** URL exacta (con ?v=…) → diapositivas que la usan; solo para --http. */
const usedUrls = new Map();

/** Imágenes que usa cada lección: archivo → diapositivas que lo usan. */
function collectUsedImages() {
  const used = new Map();
  for (const lesson of MCC_LESSONS) {
    lesson.content_html.split(/<!--\s*pagebreak\s*-->/i).forEach((slide, idx) => {
      const label = (slide.match(/<!--\s*SLIDE\s+([^:|>]+)/i)?.[1] ?? `${lesson.slug} #${idx + 1}`).trim();
      for (const m of slide.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) {
        const src = m[1];
        if (!src.startsWith(PUBLIC_PREFIX)) {
          console.warn(`⚠️  ${label}: imagen fuera de ${PUBLIC_PREFIX} → ${src}`);
          continue;
        }
        const file = src.slice(PUBLIC_PREFIX.length).split("?")[0];
        if (!used.has(file)) used.set(file, new Set());
        used.get(file).add(label);
        if (!usedUrls.has(src)) usedUrls.set(src, new Set());
        usedUrls.get(src).add(label);
      }
    });
  }
  return used;
}

function normalizeRemoteRoot(rawDir) {
  const cleaned = rawDir.trim().replace(/\\/g, "/").replace(/\/+$/g, "");
  const normalized = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  if (normalized.endsWith(`/${basePathSegment}`)) return normalized;
  if (normalized.endsWith("/elearning")) return `${normalized.slice(0, -10)}/${basePathSegment}`;
  if (normalized.endsWith("/cms")) return `${normalized.slice(0, -4)}/${basePathSegment}`;
  return `${normalized === "/" ? "" : normalized}/${basePathSegment}`;
}

async function listRemoteImages() {
  const host = process.env.FTP_HOST?.trim();
  const user = process.env.FTP_USER?.trim();
  const password = process.env.FTP_PASSWORD;
  if (!host || !user || !password) {
    throw new Error("Faltan credenciales FTP (FTP_HOST, FTP_USER, FTP_PASSWORD) en .env.local.");
  }
  const client = new Client(60000);
  try {
    await client.access({
      host,
      user,
      password,
      port: Number(process.env.FTP_PORT || "21"),
      secure: process.env.FTP_SECURE === "true",
    });
    let root;
    if (process.env.FTP_REMOTE_DIR?.trim()) {
      root = normalizeRemoteRoot(process.env.FTP_REMOTE_DIR);
    } else {
      const dirs = new Set((await client.list()).filter((e) => e.isDirectory).map((e) => e.name));
      root = dirs.has("httpdocs")
        ? `/httpdocs/${basePathSegment}`
        : dirs.has("public_html")
          ? `/public_html/${basePathSegment}`
          : `/${basePathSegment}`;
    }
    const remoteDir = path.posix.join(root, "media", "mcc", "pdp");
    // basic-ftp usa MLSD cuando el servidor lo admite (lista también los archivos ocultos).
    const entries = await client.list(remoteDir);
    return { remoteDir, files: new Map(entries.filter((e) => e.isFile).map((e) => [e.name, e.size])) };
  } finally {
    client.close();
  }
}

const used = collectUsedImages();
console.log(`🔎 ${used.size} imágenes distintas en ${MCC_LESSONS.length} lecciones MCC.`);

let remote;
try {
  remote = await listRemoteImages();
} catch (error) {
  console.error(`❌ No se pudo listar Hostalia por FTP (sin reintentos): ${error.message}`);
  process.exit(2);
}
console.log(`📂 ${remote.files.size} archivos en ${remote.remoteDir}`);

const missing = [];
const empty = [];
for (const [file, slides] of used) {
  if (!remote.files.has(file)) missing.push([file, slides]);
  else if (!remote.files.get(file)) empty.push([file, slides]);
}

for (const [file, slides] of missing) console.error(`❌ Falta: ${file}  ←  ${[...slides].join(", ")}`);
for (const [file, slides] of empty) console.error(`❌ Vacía (0 bytes): ${file}  ←  ${[...slides].join(", ")}`);

if (missing.length || empty.length) {
  console.error(`\n${missing.length} imágenes faltan y ${empty.length} están vacías en Hostalia.`);
  process.exit(1);
}
console.log("✅ Todas las imágenes del curso MCC están en Hostalia.");

if (CHECK_HTTP) {
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  // «One moment, please...» es la página de verificación anti-bots que sirve Hostalia (detectada el 30-nov-2026).
  const ANTIBOT = /one moment, please|imunify|captcha|challenge|access denied|too many requests|bot protection|cloudflare/i;

  /** Devuelve null si la URL sirve una imagen; si no, una descripción del problema. Aborta ante bloqueos. */
  async function checkUrl(url) {
    let res;
    try {
      res = await fetch(url, { method: "HEAD", redirect: "manual" });
    } catch (error) {
      console.error(`❌ Error de red en ${url}: ${error.message}. Paro sin reintentar.`);
      process.exit(2);
    }
    if (res.status === 403 || res.status === 429) {
      console.error(`❌ Hostalia responde ${res.status}: paro para no provocar un bloqueo de IP.`);
      process.exit(2);
    }
    const type = res.headers.get("content-type") ?? "";
    if (res.status === 200 && type.startsWith("image/")) return null;

    // No es una imagen: se lee el HTML para distinguir una página anti-bots de la página de la app.
    let body = "";
    try {
      body = (await (await fetch(url, { redirect: "manual" })).text()).slice(0, 4000);
    } catch {}
    if (ANTIBOT.test(body)) {
      console.error(
        `❌ Hostalia ha empezado a responder con una página de verificación anti-bots (${url}).\n` +
          "   Paro: los resultados no serían fiables y seguir podría bloquear la IP. Repetir más tarde.",
      );
      process.exit(2);
    }
    const title = body.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
    return `${res.status} ${type || "(sin tipo)"}${title ? ` «${title}»` : ""}`;
  }

  console.log(`🌐 Comprobando ${usedUrls.size} URLs por HTTP, una cada ${HTTP_SPACING_MS / 1000} s...`);
  const suspects = [];
  let checked = 0;
  for (const url of usedUrls.keys()) {
    const problem = await checkUrl(url);
    if (problem) {
      suspects.push(url);
      console.warn(`⚠️  ${problem}: ${url}`);
    }
    checked += 1;
    if (checked % 50 === 0) console.log(`   ↳ ${checked}/${usedUrls.size}`);
    await sleep(HTTP_SPACING_MS);
  }

  // Segunda pasada solo con las sospechosas, tras una pausa: un fallo pasajero del servidor no cuenta.
  const broken = [];
  if (suspects.length) {
    console.log(`\n🔁 ${suspects.length} sospechosas. Espero ${RECHECK_PAUSE_MS / 1000} s y las compruebo una vez más...`);
    await sleep(RECHECK_PAUSE_MS);
    for (const url of suspects) {
      const problem = await checkUrl(url);
      if (problem) {
        broken.push(url);
        console.error(`❌ ${problem}: ${url}  ←  ${[...usedUrls.get(url)].join(", ")}`);
      }
      await sleep(HTTP_SPACING_MS);
    }
  }

  if (broken.length) {
    console.error(
      `\n${broken.length} URLs no devuelven una imagen en las dos pasadas ` +
        "(si el archivo existe, es caché de nginx: subir la ?v= de esa lección).",
    );
    process.exit(1);
  }
  const transient = suspects.length - broken.length;
  console.log(
    `✅ Todas las URLs de imagen devuelven image/*${transient ? ` (${transient} fallos pasajeros en la primera pasada)` : ""}.`,
  );
}
