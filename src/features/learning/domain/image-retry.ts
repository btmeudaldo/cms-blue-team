/**
 * Reintento de imágenes de lección que fallan al cargar.
 *
 * Hostalia sirve a veces una página anti-bots («One moment, please...», 200 text/html) en lugar de la imagen
 * cuando recibe muchas peticiones seguidas, y nginx puede tener cacheada una respuesta HTML para una URL ?v=…
 * concreta. En ambos casos el <img> falla. Se reintenta con un parámetro extra (`_r`), que también salta la caché.
 */

/** Número máximo de reintentos por imagen. */
export const IMAGE_RETRY_MAX = 2;

/** Espera antes de cada reintento (ms): 3 s y 8 s. */
export function imageRetryDelayMs(attempt: number): number {
  return attempt <= 1 ? 3000 : 8000;
}

/** URL para el reintento `attempt` (1, 2…): añade o sustituye `_r=<attempt>` conservando el resto de la URL. */
export function buildImageRetryUrl(src: string, attempt: number): string {
  const [beforeHash, hash = ""] = src.split("#", 2);
  const [path, query = ""] = beforeHash.split("?", 2);
  const params = query
    .split("&")
    .filter((p) => p && !p.startsWith("_r="));
  params.push(`_r=${attempt}`);
  return `${path}?${params.join("&")}${hash ? `#${hash}` : ""}`;
}
