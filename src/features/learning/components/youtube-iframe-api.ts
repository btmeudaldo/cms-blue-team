"use client";

/**
 * Carga perezosa de la API del reproductor embebido de YouTube (IFrame Player API). No necesita clave de API.
 * Solo se usa para saber si un vídeo embebido se está reproduciendo y en qué segundo va.
 */

export interface YouTubePlayer {
  getPlayerState(): number;
  getCurrentTime(): number;
  destroy(): void;
}

interface YouTubeNamespace {
  Player: new (
    element: HTMLIFrameElement | string,
    options: { events?: { onReady?: () => void } },
  ) => YouTubePlayer;
  PlayerState: { PLAYING: number };
}

declare global {
  interface Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

/** Estado «reproduciendo» de la API (YT.PlayerState.PLAYING). */
export const YT_PLAYING = 1;

let apiPromise: Promise<YouTubeNamespace> | null = null;

export function loadYouTubeIframeApi(): Promise<YouTubeNamespace> {
  if (typeof window === "undefined") return Promise.reject(new Error("Sin ventana"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        if (window.YT?.Player) resolve(window.YT);
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        apiPromise = null;
        reject(new Error("No se pudo cargar la API del reproductor de YouTube"));
      };
      document.head.appendChild(script);
    });
  }
  return apiPromise;
}

/**
 * Prepara un iframe de YouTube para la API: añade enablejsapi=1 si falta (contenido sembrado antes de este
 * cambio). Devuelve true si ha cambiado la URL (el iframe se recarga una vez).
 */
export function ensureIframeApiParams(iframe: HTMLIFrameElement): boolean {
  const src = iframe.getAttribute("src") ?? "";
  if (!/youtube(-nocookie)?\.com\/embed\//.test(src)) return false;
  const url = new URL(src, window.location.href);
  if (url.searchParams.get("enablejsapi") === "1") return false;
  url.searchParams.set("enablejsapi", "1");
  iframe.setAttribute("src", url.toString());
  return true;
}
