/**
 * Seguimiento del visionado real de un vídeo embebido (API del reproductor de YouTube).
 *
 * Se marca cada segundo del vídeo que se reproduce en la página. Solo cuenta el avance normal de la
 * reproducción: un salto hacia delante (buscar en la barra) no marca los segundos saltados, y volver a ver
 * un tramo no suma dos veces. Para poder avanzar de diapositiva hay que haber visto VIDEO_WATCH_THRESHOLD
 * de la duración.
 */

/** Fracción del vídeo que hay que ver para poder avanzar. */
export const VIDEO_WATCH_THRESHOLD = 0.9;

/** Mayor avance entre dos muestras (s) que se considera reproducción normal y no un salto. */
export const MAX_PLAYBACK_STEP_SECONDS = 3;

/** Mapa de segundos vistos de un vídeo de `durationSeconds`. */
export function createWatchedSeconds(durationSeconds: number): boolean[] {
  return new Array(Math.max(0, Math.ceil(durationSeconds))).fill(false);
}

/**
 * Registra la reproducción entre dos muestras de tiempo del reproductor y devuelve cuántos segundos nuevos
 * se han marcado. Ignora retrocesos y saltos mayores que MAX_PLAYBACK_STEP_SECONDS.
 */
export function recordPlayback(watched: boolean[], previousTime: number, currentTime: number): number {
  if (!Number.isFinite(previousTime) || !Number.isFinite(currentTime)) return 0;
  const step = currentTime - previousTime;
  if (step <= 0 || step > MAX_PLAYBACK_STEP_SECONDS) return 0;
  let added = 0;
  const from = Math.max(0, Math.floor(previousTime));
  const to = Math.min(watched.length, Math.ceil(currentTime));
  for (let s = from; s < to; s += 1) {
    if (!watched[s]) {
      watched[s] = true;
      added += 1;
    }
  }
  return added;
}

export function countWatchedSeconds(watched: boolean[]): number {
  return watched.reduce((sum, seen) => sum + (seen ? 1 : 0), 0);
}

/** Mapa de segundos vistos → cadena de bits ("0101…") para guardarlo en user_video_progress. */
export function watchedToBits(watched: boolean[]): string {
  return watched.map((seen) => (seen ? "1" : "0")).join("");
}

/**
 * Une en `watched` lo guardado en el servidor (cadena de bits). Si la duración no coincide (vídeo sustituido),
 * se ignora lo guardado. Devuelve true si ha añadido algún segundo.
 */
export function mergeSavedBits(watched: boolean[], bits: string | null | undefined): boolean {
  if (!bits || bits.length !== watched.length || !/^[01]+$/.test(bits)) return false;
  let added = false;
  for (let s = 0; s < bits.length; s += 1) {
    if (bits[s] === "1" && !watched[s]) {
      watched[s] = true;
      added = true;
    }
  }
  return added;
}

/** Segundos que hay que ver de un vídeo de `durationSeconds` para poder avanzar. */
export function requiredWatchSeconds(durationSeconds: number, threshold = VIDEO_WATCH_THRESHOLD): number {
  return Math.ceil(Math.max(0, durationSeconds) * threshold);
}
