/**
 * Narración en inglés de las diapositivas MCC (voz Kokoro bf_emma, generada en local).
 *
 * - `mccNarrationText` extrae del HTML de una diapositiva el texto que lee la voz: el cuerpo en
 *   inglés (encabezados de tarjeta, párrafos, viñetas, tablas y avisos). El título en español no se lee.
 * - `MCC_NARRATION` (narration-manifest.ts, lo escribe scripts/generate_mcc_narration.mjs) lista los
 *   audios generados con el SHA-256 del texto: un test avisa si una diapositiva cambia sin regenerar su audio.
 * - Las diapositivas de vídeo no se narran.
 *
 * Sin dependencias de Node: este módulo también se carga en el navegador.
 */
import { MCC_NARRATION } from "./narration-manifest.ts";

export const MCC_NARRATION_BASE_URL = "https://www.blueteam.es/elearning/media/mcc/audio";
export const MCC_NARRATION_VOICE = "kokoro-82m/bf_emma";

const decodeEntities = (s: string) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lsquo;|&rsquo;|&#39;/g, "'")
    .replace(/&amp;/g, "&");

/** Limpieza para la voz: sin marcas editoriales y con unidades y abreviaturas legibles. */
export function speakableText(raw: string): string {
  return decodeEntities(raw.replace(/<[^>]+>/g, " "))
    .replace(/\s*\[\.\.\.\]\s*/g, " ")
    .replace(/\[([^\]]+)\]/g, "$1")
    .replace(/(\d)\s?ft\b/g, "$1 feet")
    .replace(/(\d)\s?kts?\b/g, "$1 knots")
    .replace(/\be\.g\./g, "for example")
    .replace(/\bi\.e\./g, "that is")
    .replace(/\betc\b\.?/g, "etcetera")
    .replace(/\s+/g, " ")
    .trim();
}

/** Código de la diapositiva (p. ej. "CRM-01.2", "CRM-01.3b" o "VAAF-T1.4") a partir de su comentario. */
export function mccSlideId(commentOrHtml: string): string | null {
  return /SLIDE ([A-Z0-9]+-[A-Z]?\d+\.\d+[a-z]?)/.exec(commentOrHtml)?.[1] ?? null;
}

// En orden de aparición: bloques de texto, avisos (<span><strong>NOTE:</strong> …</span>) y encabezados de tarjeta
// (<strong class="… block …">). Un encabezado que solo es una referencia, p. ej. "(a)", no se lee.
const NARRATED_BLOCKS =
  /<(h3|h4|p|li|th|td)\b[^>]*>([\s\S]*?)<\/\1>|<span><strong>(WARNING|CAUTION|NOTE):<\/strong>([\s\S]*?)<\/span>|<strong\b[^>]*\bblock\b[^>]*>([\s\S]*?)<\/strong>/g;

export function isVideoSlideHtml(slideHtml: string): boolean {
  return /youtube-nocookie\.com/.test(slideHtml);
}

/**
 * Texto en inglés que lee la voz para una diapositiva (cadena vacía en diapositivas de vídeo): encabezados de tarjeta,
 * párrafos, viñetas, tablas y avisos, en el orden de la diapositiva.
 */
export function mccNarrationText(slideHtml: string): string {
  if (isVideoSlideHtml(slideHtml)) return "";
  const body = slideHtml.replace(/<!--[\s\S]*?-->/g, " ");
  const parts: string[] = [];
  for (const m of body.matchAll(NARRATED_BLOCKS)) {
    let t: string;
    if (m[1]) t = speakableText(m[2]);
    else if (m[3]) t = `${m[3][0]}${m[3].slice(1).toLowerCase()}: ${speakableText(m[4])}`;
    else {
      t = speakableText(m[5]);
      if (!/[A-Za-z]{3,}/.test(t)) continue;
    }
    if (t) parts.push(/[.!?:;"”]$/.test(t) ? t : `${t}.`);
  }
  return parts.join(" ");
}

/** URL del MP3 de una diapositiva, o null si no tiene audio generado. */
export function mccNarrationUrl(slideId: string | null): string | null {
  if (!slideId) return null;
  const entry = MCC_NARRATION[slideId];
  if (!entry) return null;
  const folder = slideId.split(".")[0].toLowerCase();
  return `${MCC_NARRATION_BASE_URL}/${folder}/${slideId}.mp3?v=${entry.sha256.slice(0, 10)}`;
}

/** Lee del HTML de una diapositiva el audio que le añadió buildMccSlide. */
export function readSlideNarration(slideHtml: string): { url: string; seconds: number } | null {
  const url = /data-narration="([^"]+)"/.exec(slideHtml)?.[1];
  if (!url) return null;
  const seconds = Number(/data-narration-seconds="([\d.]+)"/.exec(slideHtml)?.[1] ?? 0);
  return { url: url.replace(/&amp;/g, "&"), seconds };
}
