"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Narración de diapositivas (curso APS MCC): un único <audio> compartido por dos vistas.
 * - `NarrationHeaderPill`: insignia de la cabecera del visor, desde 640 px.
 * - `NarrationFloatingButton`: botón redondo fijo en el móvil (< 640 px) que se despliega al pulsarlo.
 * «Auto» (leer al cambiar de diapositiva) viene desactivado y se recuerda en localStorage, igual que la velocidad.
 * No altera el tiempo mínimo de la diapositiva.
 */

const SPEEDS = [1, 1.15, 1.3, 0.9] as const;
const STORAGE_AUTO = "mccNarration.auto";
const STORAGE_SPEED = "mccNarration.speed";

const readStorage = (key: string) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};
const writeStorage = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Navegación privada o almacenamiento bloqueado: la preferencia dura solo esta visita.
  }
};

const formatTime = (value: number) => {
  const t = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

export type SlideNarration = ReturnType<typeof useSlideNarration>;

// Preferencias en localStorage como almacén externo (sin setState en efectos y sin desajuste de hidratación).
const PREFS_EVENT = "mcc-narration-prefs";
const subscribePrefs = (onChange: () => void) => {
  window.addEventListener(PREFS_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(PREFS_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};
const setPref = (key: string, value: string) => {
  writeStorage(key, value);
  window.dispatchEvent(new Event(PREFS_EVENT));
};
const readSpeedIndex = () => {
  const stored = Number(readStorage(STORAGE_SPEED));
  return Number.isInteger(stored) && stored >= 0 && stored < SPEEDS.length ? stored : 0;
};

type AudioTime = { src: string; current: number; duration: number };

export function useSlideNarration(url: string | null, fallbackSeconds = 0) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState<AudioTime>({ src: "", current: 0, duration: 0 });
  // Audio que no se pudo cargar (404, red): el reproductor se oculta para esa diapositiva.
  const [failedSrc, setFailedSrc] = useState("");
  const auto = useSyncExternalStore(subscribePrefs, () => readStorage(STORAGE_AUTO) === "1", () => false);
  const speedIndex = useSyncExternalStore(subscribePrefs, readSpeedIndex, () => 0);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = "metadata";
      const sync = () =>
        setTime({
          src: audio.src,
          current: audio.currentTime,
          duration: Number.isFinite(audio.duration) ? audio.duration : 0,
        });
      audio.addEventListener("play", () => setPlaying(true));
      audio.addEventListener("pause", () => setPlaying(false));
      audio.addEventListener("ended", () => setPlaying(false));
      audio.addEventListener("timeupdate", sync);
      audio.addEventListener("loadedmetadata", sync);
      audio.addEventListener("error", () => {
        setPlaying(false);
        if (audio.src) setFailedSrc(audio.src);
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  // Cambio de diapositiva: para lo anterior y carga el audio nuevo; solo lo reproduce si «Auto» está activado.
  useEffect(() => {
    if (!url) {
      // Diapositiva sin audio (o lección de otro curso): no se crea ningún <audio>.
      const previous = audioRef.current;
      if (previous) {
        previous.pause();
        previous.removeAttribute("src");
        previous.load();
      }
      return;
    }
    const audio = getAudio();
    audio.pause();
    audio.src = url;
    audio.playbackRate = SPEEDS[readSpeedIndex()];
    if (readStorage(STORAGE_AUTO) === "1") audio.play().catch(() => setPlaying(false));
  }, [url, getAudio]);

  // Al salir del visor: para el audio y libera la descarga en curso.
  useEffect(
    () => () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    },
    [],
  );

  // El tiempo guardado solo vale si es del audio actual (al cambiar de diapositiva vuelve a 0).
  const available = Boolean(url) && failedSrc !== url;
  const isCurrentAudio = available && time.src === url;
  const current = isCurrentAudio ? time.current : 0;
  const duration = isCurrentAudio && time.duration > 0 ? time.duration : fallbackSeconds;

  const toggle = useCallback(() => {
    const audio = getAudio();
    if (!url) return;
    if (audio.paused || audio.ended) {
      audio.playbackRate = SPEEDS[readSpeedIndex()];
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [getAudio, url]);

  const seek = useCallback(
    (fraction: number) => {
      const audio = getAudio();
      if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = fraction * audio.duration;
    },
    [getAudio],
  );

  const cycleSpeed = useCallback(() => {
    const next = (readSpeedIndex() + 1) % SPEEDS.length;
    getAudio().playbackRate = SPEEDS[next];
    setPref(STORAGE_SPEED, String(next));
  }, [getAudio]);

  const toggleAuto = useCallback(() => {
    setPref(STORAGE_AUTO, readStorage(STORAGE_AUTO) === "1" ? "0" : "1");
  }, []);

  return {
    available,
    playing: isCurrentAudio && playing,
    current,
    duration,
    speed: SPEEDS[speedIndex],
    auto,
    toggle,
    seek,
    cycleSpeed,
    toggleAuto,
  };
}

function PlayIcon({ playing }: { playing: boolean }) {
  return playing ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect x="6" y="5" width="4.2" height="14" rx="1.2" fill="currentColor" />
      <rect x="13.8" y="5" width="4.2" height="14" rx="1.2" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
    </svg>
  );
}

function Controls({ narration, barClassName }: { narration: SlideNarration; barClassName: string }) {
  const { playing, current, duration, speed, auto, toggle, seek, cycleSpeed, toggleAuto } = narration;
  const progress = duration > 0 ? Math.min(1000, Math.round((current / duration) * 1000)) : 0;
  return (
    <>
      <button
        type="button"
        onClick={toggle}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#1a80ff] text-white hover:bg-[#0066e6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a80ff]"
        aria-label={playing ? "Pausar la narración" : "Escuchar la diapositiva"}
        title={playing ? "Pausar la narración" : "Escuchar la diapositiva"}
      >
        <PlayIcon playing={playing} />
      </button>
      <div className={`flex min-w-0 flex-col justify-center leading-none ${barClassName}`}>
        <span className="mb-0.5 text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">Narración</span>
        <input
          type="range"
          min={0}
          max={1000}
          value={progress}
          onChange={(e) => seek(Number(e.target.value) / 1000)}
          className="h-3 w-full cursor-pointer accent-[#1a80ff] dark:accent-sky-400 dark:[color-scheme:dark]"
          aria-label="Posición del audio"
        />
      </div>
      <span className="shrink-0 whitespace-nowrap font-mono text-xs font-extrabold text-slate-800 dark:text-slate-200">
        {formatTime(current)} / {formatTime(duration)}
      </span>
      <button
        type="button"
        onClick={cycleSpeed}
        className="h-[26px] shrink-0 whitespace-nowrap rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
        title="Velocidad de lectura"
      >
        {String(speed).replace(".", ",")}×
      </button>
      <button
        type="button"
        onClick={toggleAuto}
        aria-pressed={auto}
        className={`h-[26px] shrink-0 whitespace-nowrap rounded-lg border px-1.5 text-[11px] font-bold cursor-pointer ${auto
          ? "border-sky-300 bg-sky-100 text-sky-700 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300"
          : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          }`}
        title="Leer automáticamente al cambiar de diapositiva"
      >
        Auto
      </button>
    </>
  );
}

/**
 * Insignia del reproductor. Va en la cabecera de la diapositiva (entre título y fuente) en pantallas anchas
 * y en la barra superior del visor en tabletas; `className` decide en qué anchos se ve.
 */
export function NarrationHeaderPill({
  narration,
  className = "hidden sm:flex",
}: {
  narration: SlideNarration;
  className?: string;
}) {
  if (!narration.available) return null;
  return (
    <div className={`${className} h-10 shrink-0 items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-1 pl-1 pr-2`}>
      <Controls narration={narration} barClassName="w-28" />
    </div>
  );
}

/** Botón flotante del móvil (< 640 px): redondo y plegado hasta que se pulsa. */
export function NarrationFloatingButton({ narration }: { narration: SlideNarration }) {
  const [open, setOpen] = useState(false);
  if (!narration.available) return null;
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          narration.toggle();
        }}
        className="sm:hidden fixed right-4 bottom-32 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#1a80ff] text-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.6)] cursor-pointer"
        aria-label="Escuchar la diapositiva"
        title="Escuchar la diapositiva"
      >
        <PlayIcon playing={narration.playing} />
      </button>
    );
  }
  return (
    <div className="sm:hidden fixed right-4 bottom-32 z-40 flex h-10 max-w-[calc(100vw-2rem)] items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-1 pl-1 pr-2 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.45)]">
      <Controls narration={narration} barClassName="w-24 flex-1" />
      <button
        type="button"
        onClick={() => {
          if (narration.playing) narration.toggle();
          setOpen(false);
        }}
        className="h-[26px] w-[26px] shrink-0 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
        aria-label="Parar y plegar el reproductor"
        title="Parar y plegar el reproductor"
      >
        ✕
      </button>
    </div>
  );
}
