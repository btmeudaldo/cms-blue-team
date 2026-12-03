export type LessonProgress = {
  user_id: string;
  lesson_id: string;
  active_seconds: number;
  is_completed: boolean;
  is_active: boolean;
  /** Diapositivas completadas en orden; null/ausente = sin dato (progreso anterior al 3-dic-2026). */
  completed_slides?: number | null;
};
export type ProgressResult =
  { success: true; progress: LessonProgress } | { error: string };
export function formatLessonSeconds(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  if (safe < 60) return `${safe}s`;
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${String(rem).padStart(2, "0")}`;
}
export function getSlideRealMinSeconds(
  minSeconds: number,
  totalSlides: number,
): number {
  const safeMin = Math.max(0, Math.floor(minSeconds));
  if (safeMin === 0) return 0;
  const safeSlides = Math.max(1, Math.floor(totalSlides));
  return Math.max(1, Math.ceil(safeMin / safeSlides));
}

export function getSlideVideoSeconds(slideHtml: string): number {
  if (!slideHtml) return 0;
  let total = 0;
  for (const match of slideHtml.matchAll(/data-video-seconds=["'](\d+)["']/gi)) {
    const seconds = Number(match[1]);
    if (Number.isFinite(seconds) && seconds > 0) {
      total += seconds;
    }
  }
  return total;
}

/** Perfil equilibrado: 135 ppm (~0,44 s/palabra) + 20 s por imagen, acotado a 30–160 s. */
export const SLIDE_READING_WPM = 135;
export const SLIDE_IMAGE_SECONDS = 20;
export const SLIDE_MIN_SECONDS = 30;
export const SLIDE_MAX_SECONDS = 160;

export function hasSlideImage(slideHtml: string): boolean {
  if (!slideHtml) return false;
  const noComments = slideHtml.replace(/<!--[\s\S]*?-->/g, "");
  return /<img\s/i.test(noComments);
}

export function getSlideWordCount(slideHtml: string): number {
  if (!slideHtml) return 0;
  const noComments = slideHtml.replace(/<!--[\s\S]*?-->/g, "");
  const gridAttrIdx = noComments.indexOf("data-left-pct=");
  const gridContentStart =
    gridAttrIdx >= 0 ? noComments.indexOf(">", gridAttrIdx) : -1;
  const target =
    gridContentStart >= 0 ? noComments.slice(gridContentStart + 1) : noComments;
  const plainText = target.replace(/<[^>]+>/g, " ").trim();
  if (!plainText) return 0;
  return plainText.split(/\s+/).filter(Boolean).length;
}

/**
 * Tiempo estimado de estudio de una diapositiva:
 * - Si contiene vídeo (`data-video-seconds`), toma exactamente todo el tiempo del vídeo.
 * - Si es de texto o texto + imagen, suma tiempo de lectura por palabras (`SLIDE_READING_WPM`)
 *   más `SLIDE_IMAGE_SECONDS` si lleva imagen, acotado entre `SLIDE_MIN_SECONDS` y `SLIDE_MAX_SECONDS`.
 */
export function estimateSlideSeconds(slideHtml: string): number {
  const videoSeconds = getSlideVideoSeconds(slideHtml);
  if (videoSeconds > 0) return videoSeconds;
  const words = getSlideWordCount(slideHtml);
  const readingSeconds = Math.round((words / SLIDE_READING_WPM) * 60);
  const imageSeconds = hasSlideImage(slideHtml) ? SLIDE_IMAGE_SECONDS : 0;
  return Math.max(
    SLIDE_MIN_SECONDS,
    Math.min(SLIDE_MAX_SECONDS, readingSeconds + imageSeconds),
  );
}

export function getSlideTargetSecondsList(
  minSeconds: number,
  slides: string[],
): number[] {
  const safeMin = Math.max(0, Math.floor(minSeconds));
  if (slides.length === 0) return [];
  if (safeMin === 0) return slides.map(() => 0);

  const videoSecondsList = slides.map(getSlideVideoSeconds);
  const totalVideoSeconds = videoSecondsList.reduce((sum, s) => sum + s, 0);
  const remainingBudget = Math.max(0, safeMin - totalVideoSeconds);
  const weights = slides.map((s, idx) =>
    videoSecondsList[idx] > 0 ? 0 : estimateSlideSeconds(s),
  );
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  return weights.map((weight, idx) => {
    if (videoSecondsList[idx] > 0) {
      return Math.max(1, videoSecondsList[idx]);
    }
    const base =
      remainingBudget > 0 && totalWeight > 0
        ? Math.ceil((remainingBudget * weight) / totalWeight)
        : 0;
    return Math.max(1, base);
  });
}

export function getSlideRealMinSecondsForIndex(
  minSeconds: number,
  slides: string[],
  slideIndex: number,
): number {
  const targets = getSlideTargetSecondsList(minSeconds, slides);
  return (
    targets[slideIndex] ?? getSlideRealMinSeconds(minSeconds, slides.length)
  );
}

export type RestoredSlideProgress = {
  completedPages: Record<number, boolean>;
  pageSecondsElapsed: Record<number, number>;
  resumePageIndex: number;
};

/**
 * Reconstruye el avance al volver a entrar en una lección.
 * El tiempo activo del servidor marca el máximo posible; `completedSlides` (diapositivas completadas
 * en orden, guardadas en el servidor) lo limita, porque el tiempo de más en una diapositiva no
 * significa haber leído las siguientes. Sin `completedSlides` (dato antiguo) solo cuenta el tiempo.
 */
export function restoreSlideProgressFromActiveSeconds(
  activeSeconds: number,
  slideTargets: number[],
  completedSlides?: number | null,
): RestoredSlideProgress {
  if (slideTargets.length === 0) {
    return { completedPages: {}, pageSecondsElapsed: {}, resumePageIndex: 0 };
  }
  let remaining = Math.max(0, Math.floor(activeSeconds));
  const completedPages: Record<number, boolean> = {};
  const pageSecondsElapsed: Record<number, number> = {};
  let resumePageIndex = slideTargets.length - 1;
  const limit =
    typeof completedSlides === "number" && Number.isFinite(completedSlides)
      ? Math.max(0, Math.floor(completedSlides))
      : Number.POSITIVE_INFINITY;

  for (let i = 0; i < slideTargets.length; i++) {
    const target = Math.max(1, Math.floor(slideTargets[i]));
    if (i >= limit) {
      // Diapositiva aún no completada: se empieza de cero aunque sobre tiempo.
      resumePageIndex = i;
      break;
    }
    if (remaining >= target) {
      completedPages[i] = true;
      pageSecondsElapsed[i] = target;
      remaining -= target;
    } else {
      if (remaining > 0) {
        pageSecondsElapsed[i] = remaining;
      }
      resumePageIndex = i;
      break;
    }
  }

  return { completedPages, pageSecondsElapsed, resumePageIndex };
}
export function remainingLessonSeconds(
  minimum: number,
  progress: Pick<LessonProgress, "active_seconds" | "is_completed"> | null,
) {
  return progress?.is_completed
    ? 0
    : Math.max(0, minimum - (progress?.active_seconds ?? 0));
}
export function canCompleteLesson(
  progress: Pick<LessonProgress, "active_seconds" | "is_completed"> | null,
  minimum: number,
  scrolled: boolean,
  armed: boolean,
  blocked: boolean,
) {
  return Boolean(
    progress &&
    !blocked &&
    remainingLessonSeconds(minimum, progress) === 0 &&
    scrolled &&
    armed,
  );
}
