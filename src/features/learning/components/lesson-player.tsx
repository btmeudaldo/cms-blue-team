"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PreflightInteractiveHub, type ExerciseType } from "./preflight-simulator/preflight-interactive-hub";
import { splitLessonPages } from "@/features/learning/domain/lesson-pages";
import {
  getSlideVisibility,
  setSlideVisibility,
  getVisibleSlidesForUser,
  type SlideVisibility,
} from "@/features/learning/domain/slide-visibility";
import { updateSlideVisibilityAction } from "@/app/actions/lesson.actions";

import {
  completeLessonAction,
  getVideoProgressAction,
  getVideoSaveTokenAction,
  heartbeatLessonAction,
  pauseLessonAction,
  saveSlideProgressAction,
  saveVideoProgressAction,
  saveVideoProgressOnUnload,
  resumeLessonAction,
  startLessonAction,
} from "@/app/actions/progress.actions";
import {
  canCompleteLesson,
  formatLessonSeconds,
  getSlideTargetSecondsList,
  getSlideVideoSeconds,
  remainingLessonSeconds,
  restoreSlideProgressFromActiveSeconds,
  type LessonProgress,
  type ProgressResult,
} from "@/features/learning/domain/lesson-progress";
import { Header } from "@/shared/components/header";
import { sanitizeLessonHtml } from "@/features/learning/domain/sanitize-html";
import { ImageLightbox } from "./image-lightbox";
import { MaximizeWindowBanner } from "./maximize-window-banner";
import { withBasePath, withBasePathHtml } from "@/shared/lib/base-path";
import { getNextAdvanceButtonPosition } from "@/features/learning/domain/advance-button-position";
import { getLessonScrollProgress } from "@/features/learning/domain/lesson-scroll-progress";
import {
  IMAGE_RETRY_MAX,
  buildImageRetryUrl,
  imageRetryDelayMs,
} from "@/features/learning/domain/image-retry";
import {
  countWatchedSeconds,
  createWatchedSeconds,
  mergeSavedBits,
  recordPlayback,
  requiredWatchSeconds,
  watchedToBits,
} from "@/features/learning/domain/video-watch";
import {
  YT_PLAYING,
  ensureIframeApiParams,
  loadYouTubeIframeApi,
  type YouTubePlayer,
} from "./youtube-iframe-api";
import { getLessonLayoutClasses } from "@/features/learning/domain/lesson-layout";
import {
  C172_COURSE_ID,
  C172_COURSE_SLUG,
  C172_DOCUMENTATION,
  type CourseDocumentationItem,
} from "@/features/learning/content/c172-course-data";
import {
  MCC_COURSE_ID,
  MCC_COURSE_SLUG,
} from "@/features/learning/content/mcc-course-data";
import {
  MCC_GLOSSARY,
  MCC_GLOSSARY_MAP,
  type GlossaryEntry,
} from "@/features/learning/content/mcc-glossary";
import { annotateGlossaryHtml } from "@/features/learning/domain/glossary-markup";
import {
  groupLessonsByModule,
  isArchiveModule,
} from "@/features/learning/domain/lesson-modules";
import { GlossaryDrawer, GlossaryPopover } from "./glossary-popover";
import { readSlideNarration } from "@/features/learning/content/mcc/narration";
import {
  NarrationFloatingButton,
  NarrationHeaderPill,
  useSlideNarration,
} from "./slide-narration-player";

/** Preferencia del visor en localStorage, o null si no hay almacenamiento (servidor, navegación privada). */
function readLocalPreference(key: string): string | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export type LessonSummary = {
  id: string;
  title: string;
  sequence_order: number;
  slug?: string;
  module_title?: string | null;
};

type LessonPlayerProps = {
  contentHtml: string;
  lessonId: string;
  courseId: string;
  courseTitle?: string;
  lessonTitle: string;
  minSeconds: number;
  pathToRevalidate: string;
  nextLessonId?: string | null;
  prevLessonId?: string | null;
  isAlreadyCompleted?: boolean;
  userEmail?: string;
  userName?: string;
  role?: string;
  lessonsSummary?: LessonSummary[];
  completedLessonIds?: string[];
  quiz?: any;
  quizAttempt?: any;
  courseDocs?: CourseDocumentationItem[];
  isSuperAdmin?: boolean;
};

export function LessonPlayer({
  contentHtml,
  lessonId,
  courseId,
  courseTitle = "Curso",
  lessonTitle,
  minSeconds,
  pathToRevalidate,
  nextLessonId,
  prevLessonId,
  isAlreadyCompleted = false,
  userEmail = "",
  userName = "",
  role = "student",
  lessonsSummary = [],
  completedLessonIds = [],
  quiz,
  quizAttempt,
  courseDocs,
  isSuperAdmin: isSuperAdminProp = false,
}: LessonPlayerProps) {
  const router = useRouter();
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [pageSecondsElapsed, setPageSecondsElapsed] = useState<
    Record<number, number>
  >({});
  const [completedPages, setCompletedPages] = useState<Record<number, boolean>>(
    {},
  );
  const contentRef = useRef<HTMLDivElement>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const progressQueue = useRef(Promise.resolve());
  const completingRef = useRef(false);
  const hasUserScrolledRef = useRef(true);
  const hasHydratedServerProgressRef = useRef(false);
  const savedSlidesRef = useRef(0);
  const prevLessonIdRef = useRef(lessonId);

  const [serverProgress, setServerProgress] = useState<LessonProgress | null>(
    null,
  );
  const remainingSeconds = isAlreadyCompleted
    ? 0
    : remainingLessonSeconds(minSeconds, serverProgress);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [reachedScrollThreshold, setReachedScrollThreshold] =
    useState(true);
  const showScrollIndicator = false; // Desplazamiento ocultado a petición del usuario
  const [isCompleting, setIsCompleting] = useState(false);
  const [isCompletedSuccess, setIsCompletedSuccess] =
    useState(isAlreadyCompleted);
  const [showCompletionToast, setShowCompletionToast] = useState(false);
  const [showQuizPromptModal, setShowQuizPromptModal] = useState(false);
  const [showExercisePendingModal, setShowExercisePendingModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isActivityPaused, setIsActivityPaused] = useState(false);
  const [retryVersion, setRetryVersion] = useState(0);
  const [isAdvanceArmed, setIsAdvanceArmed] = useState(isAlreadyCompleted);
  // Preferencias guardadas: se leen al montar (el visor solo se pinta en el cliente).
  const [staffTimerMode, setStaffTimerMode] = useState<"fast" | "real">(() => {
    const saved = readLocalPreference("cms_lesson_staff_timer_mode");
    return saved === "real" ? "real" : "fast";
  });
  const [isPreviewFinished, setIsPreviewFinished] = useState(false);

  // Focus & Visibility state
  const [isWindowFocused, setIsWindowFocused] = useState(true);

  // Layout & Index State
  // layoutMode: "top-header" (Standard header on top) vs "vertical-left" (Navbar & panel integrated into left vertical column)
  const [layoutMode, setLayoutMode] = useState<"top-header" | "vertical-left">(() =>
    readLocalPreference("cms_lesson_layout_mode") === "vertical-left" ? "vertical-left" : "top-header",
  );
  // isIndexOpen: toggleable index visibility (default false for clean AVSEC slide view)
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSiteHeaderHidden, setIsSiteHeaderHidden] = useState(false);

  // Documentation Drawer State (POH & flight manuals)
  const isC172Course =
    courseId === C172_COURSE_SLUG || courseId === C172_COURSE_ID;
  const isMccCourse =
    courseId === MCC_COURSE_SLUG || courseId === MCC_COURSE_ID;
  // The APS MCC course has no POH documentation drawer (hidden on request).
  const activeDocs = isMccCourse
    ? undefined
    : (courseDocs ?? (isC172Course ? C172_DOCUMENTATION : undefined));
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  // Interactive Glossary State (hover + click/tap + drawer)
  const [isGlossaryDrawerOpen, setIsGlossaryDrawerOpen] = useState(false);
  const [activeGlossary, setActiveGlossary] = useState<{
    entry: GlossaryEntry;
    rect: { top: number; bottom: number; left: number; width: number };
    pinned: boolean;
  } | null>(null);
  const glossaryOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glossaryCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearGlossaryTimers = () => {
    if (glossaryOpenTimerRef.current) {
      clearTimeout(glossaryOpenTimerRef.current);
      glossaryOpenTimerRef.current = null;
    }
    if (glossaryCloseTimerRef.current) {
      clearTimeout(glossaryCloseTimerRef.current);
      glossaryCloseTimerRef.current = null;
    }
  };

  // Hydration-safe random horizontal & vertical position for anti-cheating button
  const [horizontalPosition, setHorizontalPosition] = useState(50);
  const [verticalPosition, setVerticalPosition] = useState(50);
  const [verticalOffset, setVerticalOffset] = useState(0);
  const [visibilityOverrides, setVisibilityOverrides] = useState<
    Record<number, SlideVisibility>
  >({});
  const [isUpdatingVisibility, setIsUpdatingVisibility] = useState(false);

  const rawLessonPages = useMemo(() => {
    const pages = splitLessonPages(contentHtml);
    return pages.map((slide, idx) =>
      visibilityOverrides[idx]
        ? setSlideVisibility(slide, visibilityOverrides[idx])
        : slide,
    );
  }, [contentHtml, visibilityOverrides]);

  const isSuperAdmin = Boolean(isSuperAdminProp || role === "superadmin");
  const isStaff =
    isSuperAdmin || role === "admin" || role === "instructor";
  const { visibleSlides, visibleToOriginalIndexMap } = useMemo(
    () => getVisibleSlidesForUser(rawLessonPages, role),
    [rawLessonPages, role],
  );
  const lessonPages = isSuperAdmin ? rawLessonPages : visibleSlides;
  const totalLessonPages = lessonPages.length;
  const effectivePageIndex = Math.min(
    currentPageIndex,
    Math.max(0, totalLessonPages - 1),
  );
  const currentSlideHtml =
    lessonPages[effectivePageIndex] ?? lessonPages[0] ?? "";
  const sanitizedSlideHtml = useMemo(
    () => withBasePathHtml(sanitizeLessonHtml(currentSlideHtml)),
    [currentSlideHtml],
  );
  // Narración en inglés de la diapositiva (MCC): se lee del HTML sin sanear, donde la puso buildMccSlide.
  // En la pantalla final (después de la última diapositiva) no hay narración: el audio se para.
  const isPastLastPage = currentPageIndex >= totalLessonPages;
  const slideNarration = useMemo(
    () => (isMccCourse && !isPastLastPage ? readSlideNarration(currentSlideHtml) : null),
    [isMccCourse, isPastLastPage, currentSlideHtml],
  );
  const narration = useSlideNarration(slideNarration?.url ?? null, slideNarration?.seconds ?? 0);
  const safeContentHtml = useMemo(
    () =>
      isMccCourse
        ? annotateGlossaryHtml(sanitizedSlideHtml, MCC_GLOSSARY)
        : sanitizedSlideHtml,
    [isMccCourse, sanitizedSlideHtml],
  );

  // Al cambiar de diapositiva se cancelan los temporizadores del glosario; el estado se limpia más abajo,
  // durante el render (ver pageForResets).
  useEffect(() => {
    clearGlossaryTimers();
  }, [effectivePageIndex]);

  useEffect(() => {
    if (!activeGlossary?.pinned) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        el?.closest("[data-glossary-term]") ||
        el?.closest("[data-glossary-popover]")
      ) {
        return;
      }
      setActiveGlossary(null);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [activeGlossary?.pinned]);

  // Interactive simulator widget state & gating
  const [exerciseContainer, setExerciseContainer] = useState<HTMLElement | null>(null);
  const [exerciseLeftPct, setExerciseLeftPct] = useState<number>(50);
  const [completedExercises, setCompletedExercises] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!contentRef.current) {
      setExerciseContainer(null);
      return;
    }
    const container = contentRef.current.querySelector<HTMLElement>("[data-interactive-exercise]");
    if (container) {
      const grid = container.querySelector<HTMLElement>("[data-left-pct]") || (container.hasAttribute("data-left-pct") ? container : null);
      const rawPct = grid?.getAttribute("data-left-pct");
      const parsedPct = rawPct ? parseInt(rawPct, 10) : 50;
      const validPct = !isNaN(parsedPct) && parsedPct >= 15 && parsedPct <= 85 ? parsedPct : 50;
      setExerciseLeftPct(validPct);
      container.replaceChildren();
      setExerciseContainer(container);
    } else {
      setExerciseContainer(null);
    }
  }, [effectivePageIndex, safeContentHtml]);

  // Reproductor de narración superpuesto en el centro de la cabecera de la diapositiva MCC: no ocupa sitio,
  // así que la cabecera no crece. Si taparía el título o la fuente (pantalla estrecha, temario abierto),
  // se oculta y el reproductor pasa a la barra superior del visor.
  const [narrationSlot, setNarrationSlot] = useState<HTMLElement | null>(null);
  const [narrationSlotFits, setNarrationSlotFits] = useState(false);
  useEffect(() => {
    const header = slideNarration
      ? contentRef.current?.querySelector<HTMLElement>(".lesson-slide-container > div:first-child")
      : null;
    if (!header || header.children.length < 1 || typeof ResizeObserver === "undefined") {
      setNarrationSlot(null);
      return;
    }
    const slot = document.createElement("div");
    slot.setAttribute("data-narration-slot", "");
    slot.className = "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden sm:block";
    slot.style.visibility = "hidden";
    if (getComputedStyle(header).position === "static") header.style.position = "relative";
    header.appendChild(slot);
    setNarrationSlot(slot);

    const GAP = 12;
    const check = () => {
      const pill = slot.firstElementChild as HTMLElement | null;
      const others = Array.from(header.children).filter((child) => child !== slot) as HTMLElement[];
      const title = others[0]?.getBoundingClientRect();
      const source = others.length > 1 ? others[others.length - 1].getBoundingClientRect() : null;
      const p = pill?.getBoundingClientRect();
      const fits =
        Boolean(p && p.width > 0 && title) &&
        p!.left >= title!.right + GAP &&
        (!source || source.width === 0 || p!.right <= source.left - GAP);
      slot.style.visibility = fits ? "visible" : "hidden";
      setNarrationSlotFits(fits);
    };
    const observer = new ResizeObserver(check);
    observer.observe(header);
    observer.observe(slot);
    return () => {
      observer.disconnect();
      slot.remove();
    };
  }, [effectivePageIndex, safeContentHtml, slideNarration]);

  const activeExerciseType = useMemo(() => {
    return (exerciseContainer?.getAttribute("data-interactive-exercise") as ExerciseType) || null;
  }, [exerciseContainer]);

  const activeAircraft = useMemo<"c172" | "da40" | "da42">(() => {
    const attr = exerciseContainer?.getAttribute("data-aircraft");
    if (attr === "da42" || attr === "da40" || attr === "c172") return attr;
    const lowerCourse = (courseTitle || "").toLowerCase();
    const lowerLesson = (lessonTitle || "").toLowerCase();
    if (lowerCourse.includes("da42") || lowerLesson.includes("da42")) {
      return "da42";
    }
    if (lowerCourse.includes("da40") || lowerCourse.includes("diamond") || lowerLesson.includes("da40")) {
      return "da40";
    }
    return "c172";
  }, [exerciseContainer, courseTitle, lessonTitle]);

  const isCurrentExerciseCompleted = useMemo(() => {
    if (!activeExerciseType || activeExerciseType === "fuel_chart" || activeExerciseType === "takeoff_charts") return true;
    return isAlreadyCompleted || isCompletedSuccess || isStaff || Boolean(completedExercises[effectivePageIndex]);
  }, [activeExerciseType, isAlreadyCompleted, isCompletedSuccess, isStaff, completedExercises, effectivePageIndex]);

  const handleExerciseCompleted = () => {
    setCompletedExercises((prev) => ({ ...prev, [effectivePageIndex]: true }));
    setCompletedPages((prev) => ({ ...prev, [effectivePageIndex]: true }));
  };

  const currentRawIndex = isSuperAdmin
    ? effectivePageIndex
    : (visibleToOriginalIndexMap[effectivePageIndex] ?? effectivePageIndex);
  const currentSlideRaw = rawLessonPages[currentRawIndex] ?? "";
  const currentSlideVisibility = getSlideVisibility(currentSlideRaw);

  const handleLiveVisibilityChange = async (newVisibility: SlideVisibility) => {
    if (!isSuperAdmin || isUpdatingVisibility) return;
    setIsUpdatingVisibility(true);
    setVisibilityOverrides((prev) => ({
      ...prev,
      [currentRawIndex]: newVisibility,
    }));
    try {
      await updateSlideVisibilityAction({
        lessonId,
        courseId,
        slideIndex: currentRawIndex,
        visibility: newVisibility,
      });
      router.refresh();
    } catch (err) {
      console.error("Error al actualizar visibilidad de diapositiva:", err);
    } finally {
      setIsUpdatingVisibility(false);
    }
  };

  const isSlideMode =
    totalLessonPages > 1 ||
    contentHtml.includes("lesson-slide-container") ||
    contentHtml.includes("<!-- DIAPOSITIVA");
  const slideTargets = useMemo(
    () => getSlideTargetSecondsList(minSeconds, lessonPages),
    [minSeconds, lessonPages],
  );
  const realSecondsPerPage = slideTargets[effectivePageIndex] ?? 0;
  const isStaffFastTimer =
    isStaff && staffTimerMode === "fast" && (totalLessonPages > 1 || isSlideMode);
  // Diapositivas con vídeo: el tiempo del vídeo no corre con el reloj, sino con la reproducción real
  // (API de YouTube). El temporizador solo cubre la parte de texto, y además hay que ver el 90 % del vídeo.
  const currentSlideVideoSeconds = getSlideVideoSeconds(currentSlideHtml);
  const hasVideoGate =
    currentSlideVideoSeconds > 0 &&
    !isStaffFastTimer &&
    !isAlreadyCompleted &&
    !isCompletedSuccess;
  const minSecondsPerPage = isStaffFastTimer
    ? 1
    : hasVideoGate
      ? Math.max(1, realSecondsPerPage - currentSlideVideoSeconds)
      : realSecondsPerPage;
  const [videoWatchedSeconds, setVideoWatchedSeconds] = useState<Record<number, number>>({});
  const videoRequiredSeconds = requiredWatchSeconds(currentSlideVideoSeconds);
  const videoWatchedOnPage = videoWatchedSeconds[effectivePageIndex] ?? 0;
  const videoRemainingSeconds = hasVideoGate
    ? Math.max(0, videoRequiredSeconds - videoWatchedOnPage)
    : 0;
  const isOnLastSlide = !isSlideMode || effectivePageIndex >= totalLessonPages - 1;
  const isAfterLastSlide = isSlideMode && currentPageIndex >= totalLessonPages;
  const isCurrentPageDone =
    isAfterLastSlide ||
    (isAlreadyCompleted ||
      isCompletedSuccess ||
      Boolean(completedPages[effectivePageIndex])) &&
    isCurrentExerciseCompleted;
  const elapsedOnCurrentPage = pageSecondsElapsed[effectivePageIndex] ?? 0;
  const currentPageRemainingSeconds = isCurrentPageDone
    ? 0
    : Math.max(0, minSecondsPerPage - elapsedOnCurrentPage) + videoRemainingSeconds;
  const needsTotalTimeOnSlide =
    !isStaffFastTimer &&
    isOnLastSlide &&
    !isAlreadyCompleted &&
    !isCompletedSuccess &&
    remainingSeconds > 0;
  const activeRemainingSeconds =
    totalLessonPages > 1 && !needsTotalTimeOnSlide
      ? currentPageRemainingSeconds
      : remainingSeconds;

  const handleStaffTimerModeChange = (mode: "fast" | "real") => {
    if (!isStaff) return;
    setStaffTimerMode(mode);
    setIsPreviewFinished(false);
    if (mode === "fast") {
      setErrorMessage(null);
      setIsActivityPaused(false);
    }
    try {
      localStorage.setItem("cms_lesson_staff_timer_mode", mode);
    } catch { }
  };

  const completedLessonSet = new Set(completedLessonIds);
  const lessonLayoutClasses = getLessonLayoutClasses(isIndexOpen, isSlideMode);

  useEffect(() => {
    function handleHeaderVisibility(event: Event) {
      const customEvent = event as CustomEvent<{ hidden?: boolean }>;
      setIsSiteHeaderHidden(customEvent.detail?.hidden === true);
    }

    window.addEventListener("lesson-header-visibility", handleHeaderVisibility);
    return () =>
      window.removeEventListener(
        "lesson-header-visibility",
        handleHeaderVisibility,
      );
  }, []);

  const toggleLayoutMode = (mode: "top-header" | "vertical-left") => {
    setLayoutMode(mode);
    try {
      localStorage.setItem("cms_lesson_layout_mode", mode);
    } catch (e) { }
  };

  const toggleIndexOpen = () => {
    setIsIndexOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("cms_lesson_index_open", String(next));
      } catch (e) { }
      return next;
    });
  };

  useEffect(() => {
    const array = new Uint32Array(2);
    crypto.getRandomValues(array);
    const randomPos = 10 + (array[0] % 80);
    const randomVertPct = 25 + (array[1] % 51);
    const randomVert = (array[1] % 21) - 10;
    const frame = window.requestAnimationFrame(() => {
      setHorizontalPosition(randomPos);
      setVerticalPosition(randomVertPct);
      setVerticalOffset(randomVert);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (prevLessonIdRef.current === lessonId) return;
    prevLessonIdRef.current = lessonId;
    hasHydratedServerProgressRef.current = false;
    setCurrentPageIndex(0);
    setCompletedPages({});
    setPageSecondsElapsed({});
  }, [lessonId]);

  useEffect(() => {
    if (
      isAlreadyCompleted ||
      isCompletedSuccess ||
      isStaffFastTimer ||
      !serverProgress ||
      serverProgress.lesson_id !== lessonId ||
      hasHydratedServerProgressRef.current ||
      totalLessonPages <= 1
    )
      return;
    hasHydratedServerProgressRef.current = true;
    savedSlidesRef.current = serverProgress.completed_slides ?? 0;
    if (serverProgress.active_seconds > 0) {
      const restored = restoreSlideProgressFromActiveSeconds(
        serverProgress.active_seconds,
        slideTargets,
        serverProgress.completed_slides,
      );
      // Sincroniza con el progreso guardado en el servidor (dato externo que llega tras el montaje).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompletedPages((prev) => ({ ...restored.completedPages, ...prev }));
      setPageSecondsElapsed((prev) => {
        const next = { ...prev };
        for (const [k, v] of Object.entries(restored.pageSecondsElapsed)) {
          const idx = Number(k);
          next[idx] = Math.max(next[idx] ?? 0, v);
        }
        return next;
      });
      setCurrentPageIndex((prev) => Math.max(prev, restored.resumePageIndex));
    }
  }, [
    isAlreadyCompleted,
    isCompletedSuccess,
    isStaffFastTimer,
    serverProgress,
    lessonId,
    totalLessonPages,
    slideTargets,
  ]);

  // Guarda en el servidor cuántas diapositivas lleva completadas en orden, para retomar ahí
  // (y no donde diga el tiempo total) al volver a entrar.
  const completedSlidesInOrder = useMemo(() => {
    let count = 0;
    while (count < totalLessonPages && completedPages[count]) count++;
    return count;
  }, [completedPages, totalLessonPages]);
  useEffect(() => {
    if (totalLessonPages <= 1 || isStaffFastTimer) return;
    if (isAlreadyCompleted || isCompletedSuccess) return;
    if (!hasHydratedServerProgressRef.current) return;
    if (completedSlidesInOrder <= savedSlidesRef.current) return;
    const previous = savedSlidesRef.current;
    const target = completedSlidesInOrder;
    savedSlidesRef.current = target;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    const save = (attempt: number) => {
      void saveSlideProgressAction(lessonId, target)
        .then((result) => ("error" in result ? Promise.reject(result.error) : undefined))
        .catch(() => {
          // Si falla (red, servidor), un reintento a los 5 s; si vuelve a fallar, se libera el valor
          // para que el siguiente cambio de diapositiva lo vuelva a enviar.
          if (savedSlidesRef.current !== target) return;
          if (attempt === 0) retryTimer = setTimeout(() => save(1), 5000);
          else savedSlidesRef.current = previous;
        });
    };
    save(0);
    return () => {
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [
    completedSlidesInOrder,
    totalLessonPages,
    isStaffFastTimer,
    isAlreadyCompleted,
    isCompletedSuccess,
    lessonId,
  ]);

  // Per-slide countdown timer when lesson has multiple pages
  useEffect(() => {
    if (totalLessonPages <= 1) return;
    if (isAlreadyCompleted || isCompletedSuccess || isCurrentPageDone) return;
    if (
      !isWindowFocused ||
      isActivityPaused ||
      Boolean(errorMessage) ||
      isCompleting
    )
      return;

    const timer = window.setInterval(() => {
      setPageSecondsElapsed((prev) => {
        const current = prev[currentPageIndex] ?? 0;
        if (current >= minSecondsPerPage) return prev;
        return {
          ...prev,
          [currentPageIndex]: current + 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    totalLessonPages,
    isAlreadyCompleted,
    isCompletedSuccess,
    isCurrentPageDone,
    isWindowFocused,
    isActivityPaused,
    errorMessage,
    isCompleting,
    currentPageIndex,
    minSecondsPerPage,
  ]);

  useEffect(() => {
    if (totalLessonPages <= 1 || isStaffFastTimer || isAfterLastSlide) return;
    if (isAlreadyCompleted || isCompletedSuccess) return;
    if (!isCurrentExerciseCompleted) return;
    if (videoRemainingSeconds > 0) return;
    if (
      minSecondsPerPage > 0 &&
      (pageSecondsElapsed[effectivePageIndex] ?? 0) >= minSecondsPerPage
    ) {
      // El tiempo de la diapositiva llega con el contador de actividad: se marca completada en ese momento.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompletedPages((prev) =>
        prev[effectivePageIndex] ? prev : { ...prev, [effectivePageIndex]: true },
      );
    }
  }, [
    totalLessonPages,
    isStaffFastTimer,
    isAfterLastSlide,
    isAlreadyCompleted,
    isCompletedSuccess,
    isCurrentExerciseCompleted,
    pageSecondsElapsed,
    effectivePageIndex,
    minSecondsPerPage,
    videoRemainingSeconds,
  ]);

  useEffect(() => {
    if (isAlreadyCompleted || isCompletedSuccess || isStaffFastTimer) return;
    let mounted = true;
    let started = false;
    let activityConfirmed = false;
    let pendingHeartbeat = false;
    const focused = () =>
      document.visibilityState === "visible" && document.hasFocus();
    const acknowledge = (result: ProgressResult, expectsActive = false) => {
      if ("error" in result) {
        activityConfirmed = false;
        if (mounted) {
          setErrorMessage(result.error);
          setIsActivityPaused(false);
        }
        return false;
      }
      const paused =
        expectsActive &&
        !result.progress.is_active &&
        !result.progress.is_completed;
      activityConfirmed = result.progress.is_active;
      if (mounted) {
        setServerProgress(result.progress);
        setIsActivityPaused(paused);
        setErrorMessage(
          paused
            ? "Registro pausado. Otra lección puede estar activa. Reanuda esta lectura para seguir registrando tiempo."
            : null,
        );
      }
      return true;
    };
    const enqueue = (
      operation: () => Promise<ProgressResult>,
      requiresConfirmation = false,
      expectsActive = false,
    ) => {
      progressQueue.current = progressQueue.current.then(async () => {
        if (
          requiresConfirmation &&
          (!activityConfirmed || !mounted || !focused())
        ) {
          pendingHeartbeat = false;
          return;
        }
        try {
          acknowledge(await operation(), expectsActive);
        } catch {
          activityConfirmed = false;
          if (mounted)
            setErrorMessage(
              "No se pudo confirmar el progreso. Comprueba tu conexión.",
            );
        }
      });
    };
    progressQueue.current = progressQueue.current.then(async () => {
      if (mounted) setIsWindowFocused(focused());
      try {
        started = acknowledge(await startLessonAction(lessonId));
        if (started) {
          const shouldResume = focused() && mounted;
          acknowledge(
            await (shouldResume
              ? resumeLessonAction(lessonId)
              : pauseLessonAction(lessonId)),
            shouldResume,
          );
        }
      } catch {
        activityConfirmed = false;
        if (mounted)
          setErrorMessage(
            "No se pudo iniciar el registro. Comprueba tu conexión y reintenta.",
          );
      }
    });
    function updateFocusState() {
      if (completingRef.current) return;
      const isFocused = focused();
      setIsWindowFocused(isFocused);
      enqueue(
        async () => {
          if (!started)
            return {
              error: "No se pudo iniciar el registro. Reintenta la conexión.",
            };
          return isFocused && mounted
            ? resumeLessonAction(lessonId)
            : pauseLessonAction(lessonId);
        },
        false,
        isFocused,
      );
    }
    window.addEventListener("focus", updateFocusState);
    window.addEventListener("blur", updateFocusState);
    document.addEventListener("visibilitychange", updateFocusState);
    const heartbeat = window.setInterval(() => {
      if (
        !started ||
        !activityConfirmed ||
        !focused() ||
        pendingHeartbeat ||
        completingRef.current
      )
        return;
      pendingHeartbeat = true;
      enqueue(
        async () => {
          try {
            return await heartbeatLessonAction(lessonId);
          } finally {
            pendingHeartbeat = false;
          }
        },
        true,
        true,
      );
    }, 10_000);
    return () => {
      mounted = false;
      window.clearInterval(heartbeat);
      window.removeEventListener("focus", updateFocusState);
      window.removeEventListener("blur", updateFocusState);
      document.removeEventListener("visibilitychange", updateFocusState);
      enqueue(async () =>
        started
          ? pauseLessonAction(lessonId)
          : { error: "Registro no iniciado" },
      );
    };
  }, [isAlreadyCompleted, isCompletedSuccess, lessonId, retryVersion, isStaffFastTimer]);

  const requirementsMet =
    (totalLessonPages > 1 && (!isOnLastSlide || isStaffFastTimer)
      ? currentPageRemainingSeconds === 0
      : remainingSeconds === 0) && reachedScrollThreshold;
  const canAdvance =
    isAlreadyCompleted ||
    (isCurrentExerciseCompleted &&
      canCompleteLesson(
        serverProgress,
        minSeconds,
        reachedScrollThreshold,
        isAdvanceArmed,
        isCompleting || Boolean(errorMessage) || !isWindowFocused,
      ));
  const isBottomBarVisible =
    isAlreadyCompleted ||
    isCompletedSuccess ||
    (totalLessonPages > 1
      ? isCurrentPageDone || currentPageRemainingSeconds === 0
      : remainingSeconds === 0);

  const handleAdvanceSlide = () => {
    if (!isCurrentExerciseCompleted) return;
    setCompletedPages((prev) => ({
      ...prev,
      [currentPageIndex]: true,
    }));

    const array = new Uint32Array(2);
    crypto.getRandomValues(array);
    const randomPos = 10 + (array[0] % 80);
    const randomVertPct = 15 + (array[1] % 71);
    const randomVert = (array[1] % 21) - 10;
    setHorizontalPosition(randomPos);
    setVerticalPosition(randomVertPct);
    setVerticalOffset(randomVert);

    setCurrentPageIndex((prev) => Math.min(totalLessonPages - 1, prev + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!requirementsMet || isAlreadyCompleted) return;

    const array = new Uint32Array(2);
    crypto.getRandomValues(array);
    let armTimer: number | undefined;
    const movementFrame = window.requestAnimationFrame(() => {
      setHorizontalPosition((currentPosition) =>
        getNextAdvanceButtonPosition(currentPosition, array[0]),
      );
      const randomVertPct = 15 + (array[1] % 71);
      setVerticalPosition(randomVertPct);
      setVerticalOffset((array[1] % 21) - 10);
      setIsAdvanceArmed(false);
      armTimer = window.setTimeout(() => setIsAdvanceArmed(true), 850);
    });

    return () => {
      window.cancelAnimationFrame(movementFrame);
      if (armTimer) window.clearTimeout(armTimer);
    };
  }, [isAlreadyCompleted, requirementsMet]);

  // Scroll listener
  useEffect(() => {
    function handleWindowScroll() {
      const article = contentRef.current;
      if (!article) return;
      hasUserScrolledRef.current = true;
      const bounds = article.getBoundingClientRect();
      const pct = getLessonScrollProgress({
        articleHeight: bounds.height,
        articleTop: bounds.top,
        hasUserScrolled: hasUserScrolledRef.current,
        viewportHeight: window.innerHeight,
      });
      setScrollProgress(pct);
      if (pct >= 90) {
        setReachedScrollThreshold(true);
      }
    }

    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleWindowScroll);
  }, []);

  // Reintento de imágenes que fallan (página anti-bots de Hostalia o respuesta HTML cacheada por nginx):
  // hasta IMAGE_RETRY_MAX veces, con un parámetro `_r` que también salta la caché.
  useEffect(() => {
    const article = contentRef.current;
    if (!article) return;
    const timers = new Set<number>();

    const scheduleRetry = (img: HTMLImageElement) => {
      const attempt = Number(img.dataset.imgRetry ?? "0") + 1;
      if (attempt > IMAGE_RETRY_MAX || img.dataset.imgRetryPending === "1") return;
      img.dataset.imgRetryPending = "1";
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        img.dataset.imgRetry = String(attempt);
        delete img.dataset.imgRetryPending;
        img.src = buildImageRetryUrl(img.getAttribute("src") ?? img.src, attempt);
      }, imageRetryDelayMs(attempt));
      timers.add(timer);
    };

    const handleError = (event: Event) => {
      if (event.target instanceof HTMLImageElement && article.contains(event.target)) {
        scheduleRetry(event.target);
      }
    };

    // Los eventos "error" de <img> no burbujean: se capturan en el contenedor.
    article.addEventListener("error", handleError, true);
    // Imágenes que ya fallaron antes de montar el listener.
    article.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) scheduleRetry(img);
    });

    return () => {
      article.removeEventListener("error", handleError, true);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [safeContentHtml]);

  // Visionado real de vídeos de YouTube: se marca cada segundo reproducido en esta página (no en youtube.com,
  // ni con la pestaña oculta, ni saltando con la barra). Usa la API del reproductor, que no necesita clave.
  const [videoStatusContainer, setVideoStatusContainer] = useState<HTMLElement | null>(null);
  const [videoActionsContainer, setVideoActionsContainer] = useState<HTMLElement | null>(null);
  const watchedMapsRef = useRef<Record<number, boolean[]>>({});

  // Visionado guardado en Supabase (user_video_progress): se carga al abrir la lección y se une a lo que se vea.
  const savedVideoBitsRef = useRef<Record<string, string>>({});
  const [savedVideoVersion, setSavedVideoVersion] = useState(0);
  // Token de sesión para el guardado final con keepalive (se renueva cada 5 min; el de Supabase dura 1 h).
  const videoSaveTokenRef = useRef<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () =>
      void getVideoSaveTokenAction().then((token) => {
        if (cancelled) return;
        videoSaveTokenRef.current = token;
        timer = setTimeout(refresh, 5 * 60_000);
      });
    refresh();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [lessonId]);
  useEffect(() => {
    let cancelled = false;
    void getVideoProgressAction(lessonId).then((saved) => {
      if (cancelled || Object.keys(saved).length === 0) return;
      savedVideoBitsRef.current = saved;
      setSavedVideoVersion((v) => v + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  // «Ver en grande»: amplía el vídeo dentro de la página (solo estilos, sin mover el iframe para que no se
  // recargue), así sigue reproduciéndose aquí y su tiempo cuenta. Se cierra con el botón o con Esc.
  const [isVideoExpanded, setIsVideoExpanded] = useState(false);
  const videoExpandButton = (
    <button
      type="button"
      data-video-expand
      data-glossary-skip="true"
      onClick={() => setIsVideoExpanded(true)}
      className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-[#1a80ff] hover:bg-blue-50 dark:hover:bg-slate-700 cursor-pointer"
    >
      ⤢ Ver en grande
    </button>
  );
  // Cambio de diapositiva: se cierra el glosario y el vídeo ampliado (ajuste durante el render, sin efecto).
  const [pageForResets, setPageForResets] = useState(effectivePageIndex);
  if (pageForResets !== effectivePageIndex) {
    setPageForResets(effectivePageIndex);
    setActiveGlossary(null);
    setIsVideoExpanded(false);
  }
  useEffect(() => {
    const box = contentRef.current?.querySelector<HTMLIFrameElement>('iframe[src*="youtube"]')?.parentElement;
    if (!box || !isVideoExpanded) return;
    const previous = box.getAttribute("style") ?? "";
    box.setAttribute(
      "style",
      `${previous}; position: fixed; z-index: 90; top: 50%; left: 50%; transform: translate(-50%, -50%);` +
        " width: min(96vw, calc((100vh - 96px) * 16 / 9)); aspect-ratio: 16 / 9; box-shadow: 0 20px 60px rgba(0,0,0,.6);",
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsVideoExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      box.setAttribute("style", previous);
      window.removeEventListener("keydown", onKey);
    };
  }, [isVideoExpanded, safeContentHtml]);
  useEffect(() => {
    const article = contentRef.current;
    const iframe = article?.querySelector<HTMLIFrameElement>('iframe[src*="youtube"]') ?? null;
    const wrapper = iframe?.closest<HTMLElement>(".lesson-video-wrapper") ?? null;
    // Encima del vídeo para que el aviso se vea sin desplazarse; en contenido antiguo, al final del contenedor.
    const statusSlot = wrapper?.querySelector<HTMLElement>("[data-video-status-slot]") ?? wrapper;
    setVideoStatusContainer(statusSlot);
    // «Ver en grande» va debajo del vídeo, junto al crédito; en contenido antiguo, junto al aviso de arriba.
    setVideoActionsContainer(wrapper?.querySelector<HTMLElement>("[data-video-actions-slot]") ?? null);
    if (!iframe || currentSlideVideoSeconds <= 0) return;

    const pageIndex = effectivePageIndex;
    const videoId = iframe.getAttribute("src")?.match(/\/embed\/([\w-]{11})/)?.[1] ?? null;
    const watched = (watchedMapsRef.current[pageIndex] ??= createWatchedSeconds(currentSlideVideoSeconds));
    // Lo ya visto en sesiones anteriores (si coincide la duración del vídeo).
    if (videoId) mergeSavedBits(watched, savedVideoBitsRef.current[videoId]);
    setVideoWatchedSeconds((prev) =>
      prev[pageIndex] === countWatchedSeconds(watched)
        ? prev
        : { ...prev, [pageIndex]: countWatchedSeconds(watched) },
    );
    ensureIframeApiParams(iframe);

    let cancelled = false;
    let poll: number | undefined;
    let saveTimer: number | undefined;
    let lastTime: number | null = null;
    let dirty = false;
    const save = () => {
      if (!dirty || !videoId) return;
      dirty = false;
      const watchedBits = watchedToBits(watched);
      void saveVideoProgressAction({
        lessonId,
        videoId,
        durationSeconds: currentSlideVideoSeconds,
        watchedBits,
      }).then((result) => {
        if ("error" in result) dirty = true; // se reintenta en el siguiente guardado
        else savedVideoBitsRef.current[videoId] = watchedBits;
      });
    };
    // Al ocultar, recargar o cerrar la pestaña la página puede descargarse antes de que termine una acción
    // normal: se usa una petición con keepalive, que el navegador completa igualmente.
    const saveOnUnload = () => {
      const token = videoSaveTokenRef.current;
      if (!dirty || !videoId) return;
      if (!token) return save();
      dirty = false;
      const watchedBits = watchedToBits(watched);
      saveVideoProgressOnUnload(
        { lessonId, videoId, durationSeconds: currentSlideVideoSeconds, watchedBits },
        token,
      );
      savedVideoBitsRef.current[videoId] = watchedBits;
    };
    const onHidden = () => {
      if (document.visibilityState === "hidden") saveOnUnload();
    };
    document.addEventListener("visibilitychange", onHidden);
    window.addEventListener("pagehide", saveOnUnload);

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled) return;
        const player: YouTubePlayer = new YT.Player(iframe, {});
        poll = window.setInterval(() => {
          if (typeof player.getPlayerState !== "function") return; // aún no está listo
          const playing =
            player.getPlayerState() === YT_PLAYING && document.visibilityState === "visible";
          const time = player.getCurrentTime();
          if (playing && lastTime !== null && recordPlayback(watched, lastTime, time) > 0) {
            dirty = true;
            setVideoWatchedSeconds((prev) => ({ ...prev, [pageIndex]: countWatchedSeconds(watched) }));
          }
          lastTime = playing ? time : null;
        }, 1000);
        // Guardado en Supabase cada 10 s si hay segundos nuevos.
        saveTimer = window.setInterval(save, 10_000);
      })
      .catch((error) => console.warn("Seguimiento de vídeo no disponible:", error));

    return () => {
      cancelled = true;
      if (poll) window.clearInterval(poll);
      if (saveTimer) window.clearInterval(saveTimer);
      document.removeEventListener("visibilitychange", onHidden);
      window.removeEventListener("pagehide", saveOnUnload);
      save(); // al cambiar de diapositiva o salir de la lección
    };
  }, [safeContentHtml, effectivePageIndex, currentSlideVideoSeconds, lessonId, savedVideoVersion]);

  async function handleComplete(event: React.MouseEvent<HTMLButtonElement>) {
    if (!event.isTrusted && process.env.NODE_ENV === "production") {
      alert("Operación denegada: Clic automatizado detectado.");
      return;
    }
    if (!canAdvance) return;

    completingRef.current = true;
    setIsCompleting(true);
    setErrorMessage(null);

    try {
      await progressQueue.current;
      const result = await completeLessonAction(lessonId, pathToRevalidate);
      if ("error" in result) {
        setErrorMessage(result.error);
        return;
      }
      setServerProgress(result.progress);
      setIsCompletedSuccess(true);
      setShowCompletionToast(true);

      // When finishing a lesson:
      if (isSlideMode) {
        // En modo diapositivas, avanzar limpiamente a la pantalla final después de la última diapositiva
        setCurrentPageIndex(totalLessonPages);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (quiz && !quizAttempt?.passed) {
        setShowQuizPromptModal(true);
      } else {
        // If there is no quiz (or it was already passed), return directly to the lesson selection panel
        setTimeout(() => {
          router.push(`/courses/${courseId}`);
        }, 1500);
      }
    } catch (err) {
      setErrorMessage((err as Error).message);
    } finally {
      completingRef.current = false;
      setIsCompleting(false);
    }
  }

  useEffect(() => {
    if (!showCompletionToast) return;
    const timer = window.setTimeout(() => {
      setShowCompletionToast(false);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [showCompletionToast]);

  const timerPct =
    totalLessonPages > 1 && !needsTotalTimeOnSlide
      ? minSecondsPerPage > 0
        ? Math.min(
          100,
          Math.round(
            ((minSecondsPerPage - currentPageRemainingSeconds) /
              minSecondsPerPage) *
            100,
          ),
        )
        : 100
      : minSeconds > 0
        ? Math.round(((minSeconds - remainingSeconds) / minSeconds) * 100)
        : 100;

  // Render Lesson Navigation list component
  const renderLessonsNav = () => {
    const { hasModules, groups } = groupLessonsByModule(lessonsSummary);

    // displayNumber: posición dentro de su módulo (empieza en 1 en cada módulo).
    const renderNavItem = (les: LessonSummary, index: number, displayNumber = index + 1) => {
      const isCurrent = les.id === lessonId || les.slug === lessonId;
      const isDone = completedLessonSet.has(les.id);
      return (
        <Link
          key={les.id}
          href={`/courses/${courseId}/lessons/${les.slug || les.id}`}
          onClick={() => setIsMobileSidebarOpen(false)}
          className={`flex items-center gap-3 p-2.5 rounded-2xl text-xs font-semibold transition-colors ${isCurrent
              ? "bg-blue-50 dark:bg-blue-950/60 text-[#1a80ff] border border-blue-200 dark:border-blue-900/40"
              : isDone
                ? "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60"
            }`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${isCurrent
                ? "bg-[#1a80ff] text-white"
                : isDone
                  ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-400"
              }`}
          >
            {isDone ? "✓" : displayNumber}
          </span>
          <span className="line-clamp-2 flex-1">{les.title}</span>
        </Link>
      );
    };

    if (!hasModules) {
      return (
        <nav className="space-y-1.5">
          {lessonsSummary.map((les, index) => renderNavItem(les, index))}
        </nav>
      );
    }

    return (
      <nav className="space-y-4">
        {groups.map((group, groupIndex) => {
          if (isArchiveModule(group.moduleTitle)) {
            const hasCurrent = group.items.some(
              ({ lesson: les }) => les.id === lessonId || les.slug === lessonId,
            );
            return (
              <details
                key={`${groupIndex}-${group.moduleTitle ?? "otros"}`}
                open={hasCurrent ? true : undefined}
                className="group"
              >
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:bg-slate-100/70 dark:hover:bg-slate-800/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a80ff]">
                  <span className="truncate">
                    {group.moduleTitle} ({group.items.length})
                  </span>
                  <svg
                    className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </summary>
                <div className="space-y-1.5 mt-1.5">
                  {group.items.map(({ lesson: les, index }, position) => renderNavItem(les, index, position + 1))}
                </div>
              </details>
            );
          }

          // Módulos plegables: solo se abre el que contiene la lección actual.
          const hasCurrentLesson = group.items.some(
            ({ lesson: les }) => les.id === lessonId || les.slug === lessonId,
          );
          return (
            <details
              key={`${groupIndex}-${group.moduleTitle ?? "otros"}`}
              open={hasCurrentLesson ? true : undefined}
              className="group"
            >
              <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a80ff]">
                <span className="truncate">
                  {group.moduleTitle ?? "Otros temas"} ({group.items.length})
                </span>
                <svg
                  className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </summary>
              <div className="space-y-1.5 mt-1.5">
                {group.items.map(({ lesson: les, index }, position) => renderNavItem(les, index, position + 1))}
              </div>
            </details>
          );
        })}
      </nav>
    );
  };

  return (
    <div
      className={`flex ${isSlideMode ? "min-h-screen xl:h-screen xl:max-h-screen xl:overflow-hidden" : "min-h-screen"
        } bg-slate-50 dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 transition-colors`}
    >
      {/* ------------------------------------------------------------- */}
      {/* MODE 1: LEFT VERTICAL NAVBAR (Navbar & Header on Left)       */}
      {/* ------------------------------------------------------------- */}
      {layoutMode === "vertical-left" && (
        <aside
          className={`hidden lg:flex flex-col shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 z-30 sticky top-0 h-screen overflow-y-auto ${isIndexOpen ? "w-80 p-5 space-y-4" : "w-16 p-3 items-center"
            }`}
        >
          {/* Top Bar inside Left Sidebar */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 w-full">
            <Link
              href={`/courses/${courseId}`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
              title="Volver al curso"
            >
              &larr;
            </Link>

            {isIndexOpen && (
              <span className="text-[11px] font-extrabold uppercase text-[#1a80ff] tracking-wider truncate px-2">
                BLUE TEAM
              </span>
            )}

            {/* Collapse/Expand Sidebar Toggle */}
            <button
              onClick={toggleIndexOpen}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold transition-colors cursor-pointer shrink-0"
              title={isIndexOpen ? "Ocultar Índice" : "Mostrar Índice"}
            >
              {isIndexOpen ? "◀" : "▶"}
            </button>
          </div>

          {/* Expanded Sidebar Content */}
          {isIndexOpen ? (
            <div className="space-y-4 flex-1">
              {/* Course Title & Overall Progress */}
              <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <span className="text-[10px] font-extrabold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                  Curso Actual
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                  {courseTitle}
                </h3>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <span>Avance</span>
                    <span>
                      {lessonsSummary.length > 0
                        ? Math.round(
                          (completedLessonSet.size / lessonsSummary.length) *
                          100,
                        )
                        : 0}
                      %
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-[#1a80ff] transition-all duration-300"
                      style={{
                        width: `${lessonsSummary.length > 0
                            ? Math.round(
                              (completedLessonSet.size /
                                lessonsSummary.length) *
                              100,
                            )
                            : 0
                          }%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Lessons Index */}
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase text-[#1a80ff] tracking-wider">
                  Índice de Lecciones
                </span>
                {renderLessonsNav()}
              </div>
            </div>
          ) : (
            /* Collapsed Icon Bar */
            <div className="flex flex-col items-center gap-4 pt-4 flex-1">
              <button
                onClick={toggleIndexOpen}
                className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-[#1a80ff] hover:scale-110 transition-transform cursor-pointer"
                title="Abrir Índice de Lecciones"
              >
                📑
              </button>
            </div>
          )}

          {/* User profile footer at bottom of left bar */}
          {isIndexOpen && (
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
              <p className="truncate font-semibold text-slate-700 dark:text-slate-300">
                {userName || userEmail || "Estudiante"}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-[#1a80ff]">
                Modo Navbar Izquierda
              </p>
            </div>
          )}
        </aside>
      )}

      {/* Main Content & Top Bar Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 ${isSlideMode ? "min-h-screen xl:h-screen xl:max-h-screen xl:overflow-hidden" : "min-h-screen"
          }`}
      >
        {/* MODE 2: TOP HEADER (if in top-header mode) */}
        {layoutMode === "top-header" && (
          <Header
            userEmail={userEmail}
            userName={userName}
            role={role}
            autoHideOnScroll
          />
        )}

        {/* Sticky Control Bar */}
        <div
          className={`sticky z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xs ${isSlideMode ? "py-1.5 sm:py-2" : "py-3"
            } px-4 sm:px-6 lg:px-8 transition-transform duration-300 ease-out ${layoutMode === "top-header" ? "top-[112px]" : "top-0"
            }`}
          style={
            layoutMode === "top-header" && isSiteHeaderHidden
              ? {
                transform: "translateY(-112px)",
              }
              : undefined
          }
        >
          <div className="mx-auto max-w-[1400px] flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">
            {/* Title & Index Toggle (min-w-0: long lesson titles truncate instead of wrapping the bar) */}
            <div className="flex min-w-0 flex-1 items-center gap-3">
              {layoutMode === "top-header" && (
                <Link
                  href={`/courses/${courseId}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Volver al curso"
                >
                  &larr;
                </Link>
              )}

              {/* Toggle Index Button (Works in both Modes) */}
              <button
                onClick={() => {
                  if (window.innerWidth < 1280) {
                    setIsMobileSidebarOpen(!isMobileSidebarOpen);
                  } else {
                    toggleIndexOpen();
                  }
                }}
                className={`flex h-9 shrink-0 whitespace-nowrap px-2.5 sm:px-3 items-center gap-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${isIndexOpen || isMobileSidebarOpen
                    ? "bg-[#1a80ff] text-white border-blue-600 shadow-xs"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                title="Mostrar u Ocultar el Temario de lecciones"
              >
                <span>📑</span>
                <span className="hidden sm:inline">{isIndexOpen || isMobileSidebarOpen ? "Ocultar Temario" : "Temario"}</span>
                <span className="sm:hidden">Temario</span>
              </button>

              {/* Toggle Documentation Drawer Button */}
              {activeDocs && activeDocs.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveGlossary(null);
                    setIsDocsOpen((prev) => !prev);
                  }}
                  className={`flex h-9 shrink-0 whitespace-nowrap px-2.5 sm:px-3 items-center gap-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${isDocsOpen
                      ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                      : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  title="Mostrar u Ocultar Documentación y Manuales POH"
                >
                  <span>📚</span>
                  <span className="hidden sm:inline">{isDocsOpen ? "Ocultar Docs" : "Documentación POH"}</span>
                  <span className="sm:hidden">Docs</span>
                </button>
              )}

              {/* Toggle Glossary Drawer Button (APS MCC) */}
              {isMccCourse && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveGlossary(null);
                    setIsGlossaryDrawerOpen((prev) => !prev);
                  }}
                  className={`flex h-9 shrink-0 whitespace-nowrap px-2.5 sm:px-3 items-center gap-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${isGlossaryDrawerOpen
                      ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                      : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  title="Mostrar u Ocultar Glosario A320 (siglas y conceptos)"
                >
                  <span>📖</span>
                  <span className="hidden sm:inline">{isGlossaryDrawerOpen ? "Ocultar Glosario" : "Glosario A320"}</span>
                  <span className="sm:hidden">Glosario</span>
                </button>
              )}

              <div className="min-w-0">
                <h2
                  className="text-sm font-extrabold text-slate-900 dark:text-white truncate"
                  title={lessonTitle}
                >
                  {lessonTitle}
                </h2>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium truncate">
                  {courseTitle}
                </p>
              </div>
            </div>

            {/* Monitor Badges */}
            <div className="flex shrink-0 flex-wrap lg:flex-nowrap items-center gap-3">
              {/* Timer Countdown Badge */}
              <div className="flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1.5 border border-slate-200 dark:border-slate-700">
                <div className="relative flex h-5 w-5 items-center justify-center">
                  <svg
                    className="w-5 h-5 -rotate-90 transform"
                    viewBox="0 0 36 36"
                  >
                    <path
                      className="text-slate-200 dark:text-slate-700"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className={
                        activeRemainingSeconds === 0
                          ? "text-emerald-500"
                          : isActivityPaused || !isWindowFocused
                            ? "text-rose-500 animate-pulse"
                            : "text-[#1a80ff]"
                      }
                      strokeDasharray={`${timerPct}, 100`}
                      strokeWidth="4"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-500">
                    {(totalLessonPages > 1 || isSlideMode) && !needsTotalTimeOnSlide
                      ? `Tiempo Diapositiva ${activeRemainingSeconds > 0 ? `(${formatLessonSeconds(activeRemainingSeconds)})` : ""}`
                      : `Tiempo Exigido ${activeRemainingSeconds > 0 ? `(${formatLessonSeconds(activeRemainingSeconds)})` : ""}`}
                  </span>
                  <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    {activeRemainingSeconds === 0
                      ? "✓ Cumplido"
                      : isActivityPaused || !isWindowFocused
                        ? "⏸ Pausado"
                        : "En proceso..."}
                  </span>
                </div>
              </div>

              {/* Slide Counter Badge */}
              {(totalLessonPages > 1 || isSlideMode) && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 px-3 py-1.5 border border-sky-200 dark:border-sky-800">
                    <span className="text-[10px] font-bold uppercase text-sky-600 dark:text-sky-400">
                      Diapositiva
                    </span>
                    <span className="text-xs font-extrabold text-sky-800 dark:text-sky-200 font-mono">
                      {currentPageIndex + 1}/{totalLessonPages}
                    </span>
                  </div>
                </div>
              )}

              {/* Narración (MCC): aquí solo si no cabe superpuesta en la cabecera de la diapositiva; en el móvil va el botón flotante */}
              <NarrationHeaderPill
                narration={narration}
                className={narrationSlot && narrationSlotFits ? "hidden" : "hidden sm:flex"}
              />

              {/* Scroll Badge (Oculto a petición del usuario) */}
              {showScrollIndicator && (
                <div className="flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1.5 border border-slate-200 dark:border-slate-700">
                  <div className="flex flex-col leading-tight text-right">
                    <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-500">
                      Desplazamiento 90%
                    </span>
                    <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                      {reachedScrollThreshold
                        ? "✓ Alcanzado"
                        : `${scrollProgress}%`}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Drawer Overlay */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm min-[1280px]:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          >
            <aside
              className="absolute left-0 top-0 bottom-0 w-80 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-[#1a80ff] tracking-wider">
                    Navegación del Curso
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                    {courseTitle}
                  </h3>
                </div>
                <button
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-lg font-bold p-1"
                >
                  ✕
                </button>
              </div>

              {renderLessonsNav()}
            </aside>
          </div>
        )}

        {/* Lateral Documentation Drawer (Hidden by default, slides out when toggled) */}
        {isDocsOpen && activeDocs && activeDocs.length > 0 && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setIsDocsOpen(false)}
          >
            <aside
              className="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4 overflow-y-auto border-l border-slate-200 dark:border-slate-800 animate-in slide-in-from-right duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">📚</span>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase text-[#1a80ff] tracking-wider block">
                      Biblioteca Oficial de Flota
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Documentación POH y Hojas de Carga
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDocsOpen(false)}
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 font-bold transition-colors cursor-pointer"
                  title="Cerrar documentación"
                >
                  ✕
                </button>
              </div>

              <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs text-sky-800 dark:text-sky-300 leading-relaxed">
                Manuales de vuelo oficiales (POH), suplementos diésel y hojas de masa y centrado (F.OPS.04) segmentados por aeronave conforme a EASA Part-FCL.710.
              </div>

              {/* Group items by category */}
              <div className="space-y-4 pt-1">
                {Array.from(new Set(activeDocs.map((d) => d.category))).map(
                  (category) => {
                    const items = activeDocs.filter(
                      (d) => d.category === category,
                    );
                    return (
                      <div key={category} className="space-y-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 block border-b border-slate-100 dark:border-slate-800 pb-1">
                          {category}
                        </span>
                        <div className="grid grid-cols-1 gap-2">
                          {items.map((doc, idx) => (
                            <a
                              key={idx}
                              href={withBasePath(doc.url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center justify-between p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-500 bg-white dark:bg-slate-800/80 hover:bg-sky-50/50 dark:hover:bg-sky-950/30 transition shadow-2xs"
                            >
                              <div className="space-y-0.5 pr-2">
                                <div className="flex items-center gap-1.5">
                                  {doc.badge && (
                                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                                      {doc.badge}
                                    </span>
                                  )}
                                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                    {doc.title}
                                  </span>
                                </div>
                                {doc.registration && (
                                  <span className="text-[10px] text-slate-400 font-mono">
                                    Matrícula: {doc.registration}
                                  </span>
                                )}
                              </div>
                              <span className="text-slate-400 group-hover:text-sky-600 text-xs shrink-0 font-bold">
                                ↗
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    );
                  },
                )}
              </div>
            </aside>
          </div>
        )}

        {isMccCourse && (
          <GlossaryDrawer
            open={isGlossaryDrawerOpen}
            onClose={() => setIsGlossaryDrawerOpen(false)}
            entries={MCC_GLOSSARY}
          />
        )}

        {/* Panoramic layout: the index reserves space and aligns with the lesson card. */}
        <div className={lessonLayoutClasses.outer}>
          {layoutMode === "top-header" && isIndexOpen && (
            <aside className="hidden min-[1280px]:block w-full max-h-[calc(100vh-18rem)] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl p-5 shadow-2xl space-y-4 animate-in fade-in slide-in-from-left-4 duration-200">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-[#1a80ff] tracking-wider">
                    Navegación del Curso
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                    {courseTitle}
                  </h3>
                </div>
                <button
                  onClick={toggleIndexOpen}
                  className="h-7 w-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 font-bold transition-colors cursor-pointer"
                  title="Cerrar índice flotante"
                >
                  ✕
                </button>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  <span>Avance General</span>
                  <span>
                    {lessonsSummary.length > 0
                      ? Math.round(
                        (completedLessonSet.size / lessonsSummary.length) *
                        100,
                      )
                      : 0}
                    %
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-[#1a80ff] transition-all duration-300"
                    style={{
                      width: `${lessonsSummary.length > 0
                          ? Math.round(
                            (completedLessonSet.size /
                              lessonsSummary.length) *
                            100,
                          )
                          : 0
                        }%`,
                    }}
                  />
                </div>
              </div>

              {/* Lessons List */}
              {renderLessonsNav()}
            </aside>
          )}

          {/* Main Article Container Area: adapts to the available viewport width. */}
          <main className={lessonLayoutClasses.main}>
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-800/80 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center justify-between gap-2 shadow-2xs"
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span>⚠</span>
                  <span className="truncate">{errorMessage}</span>
                </div>
                <button
                  type="button"
                  className="shrink-0 underline font-bold cursor-pointer hover:text-rose-900 dark:hover:text-rose-100"
                  onClick={() => setRetryVersion((version) => version + 1)}
                >
                  {isActivityPaused
                    ? "Reanudar lectura"
                    : "Reintentar conexión"}
                </button>
              </div>
            )}

            {showCompletionToast && (
              <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 rounded-2xl bg-emerald-600/95 text-white shadow-2xl backdrop-blur-md px-6 py-3 text-xs sm:text-sm font-bold flex items-center gap-2.5 animate-in fade-in slide-in-from-top-4 duration-300 pointer-events-none">
                <span>🎉</span>
                <span>
                  {quiz && !quizAttempt?.passed
                    ? "¡Lección completada con éxito! Esta lección incluye examen de evaluación."
                    : "¡Lección completada con éxito! Volviendo al panel de lecciones..."}
                </span>
              </div>
            )}

            {/* Top Slide / Page Navigator Bar (Shown when lesson has multiple slides or isSlideMode) */}
            {(totalLessonPages > 1 || isSlideMode) ? (
              <nav
                aria-label="Navegación de diapositivas"
                className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xs backdrop-blur-sm min-h-[44px]"
              >
                {/* Left: Previous Button + Staff Slide Timer Mode Selector (1s vs Real) */}
                <div className="flex items-center gap-2 shrink-0 z-10">
                  <button
                    type="button"
                    disabled={currentPageIndex === 0}
                    onClick={() => {
                      setIsPreviewFinished(false);
                      setCurrentPageIndex((prev) => Math.max(0, prev - 1));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${currentPageIndex === 0
                        ? "opacity-30 cursor-not-allowed text-slate-400"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:text-sky-600 cursor-pointer border border-slate-200 dark:border-slate-700"
                      }`}
                    title="Diapositiva anterior"
                  >
                    <span>&larr;</span>
                    <span className="hidden sm:inline">Anterior</span>
                  </button>

                  {isStaff && (
                    <div
                      role="group"
                      aria-label="Modo de tiempo por diapositiva"
                      className="flex items-center gap-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700"
                    >
                      <button
                        type="button"
                        onClick={() => handleStaffTimerModeChange("fast")}
                        aria-pressed={staffTimerMode === "fast"}
                        title="Modo revisión rápida (1s por diapositiva; no registra la lección ni el curso como realizados)"
                        className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                          staffTimerMode === "fast"
                            ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-2xs border border-sky-200 dark:border-sky-800"
                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                        }`}
                      >
                        <span>⚡</span>
                        <span>1s</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStaffTimerModeChange("real")}
                        aria-pressed={staffTimerMode === "real"}
                        title={`Modo tiempo real (${formatLessonSeconds(realSecondsPerPage)} por diapositiva, igual que el alumno)`}
                        className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                          staffTimerMode === "real"
                            ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-2xs border border-emerald-200 dark:border-emerald-800"
                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                        }`}
                      >
                        <span>⏱️</span>
                        <span>Real</span>
                        <span className="hidden md:inline opacity-75">
                          ({formatLessonSeconds(realSecondsPerPage)})
                        </span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Center: Slide Indicator cleanly centered without overlapping left/right controls */}
                <div className="flex-1 min-w-0 flex items-center justify-center gap-2 pointer-events-auto">
                  <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 whitespace-nowrap truncate">
                    {isAfterLastSlide
                      ? isPreviewFinished && !isAlreadyCompleted && !isCompletedSuccess
                        ? "Vista previa finalizada · Sin registrar"
                        : "Fin de la Lección · Evaluación"
                      : `Diapositiva ${effectivePageIndex + 1} de ${totalLessonPages}`}
                  </span>
                  <div className="hidden md:flex items-center gap-1">
                    {lessonPages.map((slide, idx) => {
                      const isCompletedSlide = Boolean(completedPages[idx]);
                      const isClickable =
                        isStaff ||
                        idx <= effectivePageIndex ||
                        isAlreadyCompleted ||
                        isCompletedSuccess ||
                        isCompletedSlide ||
                        (idx > 0 && Boolean(completedPages[idx - 1]));
                      const isPrivate =
                        isStaff && getSlideVisibility(slide) === "private";
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={!isClickable}
                          onClick={() => {
                            if (isClickable) {
                              setIsPreviewFinished(false);
                              setCurrentPageIndex(idx);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                          }}
                          className={`h-2.5 rounded-full transition-all ${!isAfterLastSlide && idx === effectivePageIndex
                              ? isPrivate
                                ? "w-6 bg-amber-500"
                                : "w-6 bg-[#1a80ff]"
                              : isPrivate
                                ? "w-2.5 bg-amber-400 dark:bg-amber-600 hover:bg-amber-500 cursor-pointer"
                                : isCompletedSlide
                                  ? "w-2.5 bg-emerald-400 dark:bg-emerald-600 hover:bg-emerald-500 cursor-pointer"
                                  : isClickable
                                    ? "w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 cursor-pointer"
                                    : "w-2.5 bg-slate-200 dark:bg-slate-800 opacity-40 cursor-not-allowed"
                            }`}
                          title={
                            isPrivate
                              ? `Ir a Diapositiva ${idx + 1} (🔒 Solo visible para mí)`
                              : isCompletedSlide
                                ? `Ir a Diapositiva ${idx + 1} (✓ completada)`
                                : isClickable
                                  ? `Ir a Diapositiva ${idx + 1}`
                                  : `Diapositiva ${idx + 1} bloqueada (completa el tiempo de las anteriores)`
                          }
                        />
                      );
                    })}
                    {quiz && (isAlreadyCompleted || isCompletedSuccess || quizAttempt?.passed) && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsPreviewFinished(false);
                          setCurrentPageIndex(totalLessonPages);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${isAfterLastSlide
                            ? "w-6 bg-emerald-500 shadow-xs"
                            : "w-2.5 bg-emerald-300 dark:bg-emerald-700 hover:bg-emerald-400"
                          }`}
                        title="Ir a Evaluación / Examen (Fin de Lección)"
                      />
                    )}
                  </div>
                </div>

                {/* Right: Maximize + SuperAdmin Visibility Selector */}
                <div className="flex items-center gap-2 shrink-0 z-10">
                  <div className="hidden xl:block">
                    <MaximizeWindowBanner compact />
                  </div>
                  {isSuperAdmin ? (
                    <div className="flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700 pointer-events-auto">
                      <button
                        type="button"
                        disabled={isUpdatingVisibility}
                        onClick={() => handleLiveVisibilityChange("public")}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${currentSlideVisibility === "public"
                            ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-2xs border border-emerald-200 dark:border-emerald-800"
                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                          }`}
                        aria-label="Visible para todos los alumnos y personal"
                        title="Visible para todos los alumnos y personal"
                      >
                        <span>🌐</span>
                      </button>
                      <button
                        type="button"
                        disabled={isUpdatingVisibility}
                        onClick={() => handleLiveVisibilityChange("private")}
                        className={`flex items-center justify-center px-2.5 py-1 rounded-lg text-sm transition-all cursor-pointer ${currentSlideVisibility === "private"
                            ? "bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 shadow-2xs border border-amber-300 dark:border-amber-700"
                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                          }`}
                        aria-label="Solo a la vista para mí (Borrador de instructor)"
                        title="Solo a la vista para mí (Borrador de instructor)"
                      >
                        <span>🔒</span>
                      </button>
                    </div>
                  ) : !isStaff ? (
                    <div className="w-16 hidden sm:block pointer-events-none" />
                  ) : null}
                </div>
              </nav>
            ) : (
              <div className="fixed bottom-4 right-4 z-40">
                <MaximizeWindowBanner compact />
              </div>
            )}

            {/* SuperAdmin Private Slide Banner ocultado a petición del usuario para evitar scroll vertical */}

            {/* Content Article Container: Full reading width preserved without forced screen scroll */}
            {totalLessonPages === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
                Esta lección está en preparación y estará disponible próximamente.
              </div>
            ) : isAfterLastSlide ? (
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 sm:p-10 flex flex-col justify-center items-center my-auto min-h-[460px] max-w-3xl mx-auto w-full text-center space-y-6 animate-in fade-in zoom-in-95 duration-200">
                {isPreviewFinished && !isAlreadyCompleted && !isCompletedSuccess ? (
                  <div className="space-y-6 w-full">
                    <div className="w-16 h-16 rounded-2xl bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-300 flex items-center justify-center text-3xl mx-auto shadow-inner">
                      👁️
                    </div>
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950 px-3.5 py-1 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                        ⚡ Modo revisión (1s) · Sin registro en progreso
                      </span>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                        Vista previa finalizada
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                        Has recorrido todas las diapositivas en modo rápido (1s). Esta lección y el curso <strong>no</strong> se han registrado como completados.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsPreviewFinished(false);
                          setCurrentPageIndex(totalLessonPages - 1);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="w-full sm:w-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition-all text-center cursor-pointer"
                      >
                        &larr; Repasar Diapositivas
                      </button>
                      <Link
                        href={`/courses/${courseId}`}
                        className="w-full sm:w-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-center"
                      >
                        Volver al Panel de Lecciones
                      </Link>
                      {quiz && (
                        <Link
                          href={`/quizzes/${quiz.id}`}
                          className="w-full sm:w-auto rounded-2xl border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/60 px-5 py-2.5 text-xs font-bold text-sky-800 dark:text-sky-200 hover:bg-sky-100 transition-all text-center"
                        >
                          📝 Abrir Examen (Vista previa)
                        </Link>
                      )}
                      {nextLessonId && (
                        <Link
                          href={`/courses/${courseId}/lessons/${nextLessonId}`}
                          className="w-full sm:w-auto rounded-2xl bg-[#1a80ff] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0066e6] transition-all text-center shadow-xs"
                        >
                          Siguiente Lección &rarr;
                        </Link>
                      )}
                    </div>
                  </div>
                ) : quiz ? (
                  quizAttempt?.passed ? (
                    <div className="space-y-6 w-full">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 flex items-center justify-center text-3xl mx-auto shadow-inner">
                        🏆
                      </div>
                      <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3.5 py-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                          Examen Aprobado ({quizAttempt.score_percentage}%)
                        </span>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                          {quiz.title}
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                          Lectura verificada y examen aprobado registrados satisfactoriamente.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentPageIndex(totalLessonPages - 1);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="w-full sm:w-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition-all text-center cursor-pointer"
                        >
                          &larr; Repasar Diapositivas
                        </button>
                        <Link
                          href={`/quizzes/${quiz.id}`}
                          className="w-full sm:w-auto rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-5 py-2.5 text-xs font-bold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 transition-all text-center"
                        >
                          Revisar Examen
                        </Link>
                        <Link
                          href={`/courses/${courseId}`}
                          className="w-full sm:w-auto rounded-2xl bg-[#1a80ff] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0066e6] transition-all text-center shadow-xs"
                        >
                          Volver al Panel de Lecciones &rarr;
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6 w-full">
                      <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#1a80ff] flex items-center justify-center text-3xl mx-auto shadow-inner">
                        ✨
                      </div>
                      <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 dark:bg-blue-950 px-3.5 py-1 text-xs font-extrabold text-[#1a80ff]">
                          ✨ Lectura Verificada — Examen Activado
                        </span>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                          {quiz.title}
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                          Has completado la lectura. ¿Deseas realizar el examen teórico ahora?
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentPageIndex(totalLessonPages - 1);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="w-full sm:w-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-center cursor-pointer"
                        >
                          &larr; Repasar Diapositivas
                        </button>
                        <Link
                          href={`/courses/${courseId}`}
                          className="w-full sm:w-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-center"
                        >
                          Volver al Panel de Lecciones
                        </Link>
                        <Link
                          href={`/quizzes/${quiz.id}`}
                          className="w-full sm:w-auto rounded-2xl bg-[#1a80ff] px-6 py-3 text-xs font-extrabold text-white shadow-md shadow-blue-500/20 hover:bg-[#0066e6] transition-all text-center"
                        >
                          📝 Realizar Examen Teórico Ahora &rarr;
                        </Link>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="space-y-6 w-full">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 flex items-center justify-center text-3xl mx-auto shadow-inner">
                      🎉
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                        ¡Lección Completada!
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                        Has completado todas las diapositivas de esta lección.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentPageIndex(totalLessonPages - 1);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="w-full sm:w-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition-all text-center cursor-pointer"
                      >
                        &larr; Repasar Diapositivas
                      </button>
                      <Link
                        href={`/courses/${courseId}`}
                        className="w-full sm:w-auto rounded-2xl bg-[#1a80ff] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0066e6] transition-all text-center shadow-xs"
                      >
                        Volver al Panel de Lecciones &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <article
                  ref={contentRef}
                  onMouseOver={(e) => {
                    if (!isMccCourse) return;
                    const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-glossary-term]");
                    if (!trigger || !contentRef.current?.contains(trigger)) return;
                    const termKey = trigger.getAttribute("data-glossary-term");
                    const entry = termKey ? MCC_GLOSSARY_MAP.get(termKey) : undefined;
                    if (!entry) return;
                    if (glossaryCloseTimerRef.current) {
                      clearTimeout(glossaryCloseTimerRef.current);
                      glossaryCloseTimerRef.current = null;
                    }
                    const rect = trigger.getBoundingClientRect();
                    const snap = { top: rect.top, bottom: rect.bottom, left: rect.left, width: rect.width };
                    if (activeGlossary?.pinned && activeGlossary.entry !== entry) return;
                    const delay = activeGlossary ? 0 : 120;
                    if (glossaryOpenTimerRef.current) clearTimeout(glossaryOpenTimerRef.current);
                    glossaryOpenTimerRef.current = setTimeout(() => {
                      setActiveGlossary((prev) =>
                        prev?.pinned && prev.entry !== entry
                          ? prev
                          : { entry, rect: snap, pinned: prev?.pinned ?? false },
                      );
                    }, delay);
                  }}
                  onMouseOut={(e) => {
                    if (!isMccCourse) return;
                    const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-glossary-term]");
                    if (!trigger) return;
                    if (glossaryOpenTimerRef.current) {
                      clearTimeout(glossaryOpenTimerRef.current);
                      glossaryOpenTimerRef.current = null;
                    }
                    if (activeGlossary?.pinned) return;
                    glossaryCloseTimerRef.current = setTimeout(() => {
                      setActiveGlossary((prev) => (prev?.pinned ? prev : null));
                    }, 160);
                  }}
                  onFocus={(e) => {
                    if (!isMccCourse) return;
                    const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-glossary-term]");
                    if (!trigger || !contentRef.current?.contains(trigger)) return;
                    const termKey = trigger.getAttribute("data-glossary-term");
                    const entry = termKey ? MCC_GLOSSARY_MAP.get(termKey) : undefined;
                    if (!entry) return;
                    const rect = trigger.getBoundingClientRect();
                    setActiveGlossary({
                      entry,
                      rect: { top: rect.top, bottom: rect.bottom, left: rect.left, width: rect.width },
                      pinned: false,
                    });
                  }}
                  onBlur={(e) => {
                    if (!isMccCourse || activeGlossary?.pinned) return;
                    const nextTarget = e.relatedTarget as HTMLElement | null;
                    if (nextTarget?.closest("[data-glossary-popover]") || nextTarget?.closest("[data-glossary-term]")) {
                      return;
                    }
                    setActiveGlossary(null);
                  }}
                  onClick={(e) => {
                    const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-glossary-term]");
                    if (trigger && contentRef.current?.contains(trigger)) {
                      e.stopPropagation();
                      const termKey = trigger.getAttribute("data-glossary-term");
                      const entry = termKey ? MCC_GLOSSARY_MAP.get(termKey) : undefined;
                      if (!entry) return;
                      clearGlossaryTimers();
                      const rect = trigger.getBoundingClientRect();
                      setActiveGlossary((prev) =>
                        prev?.pinned && prev.entry === entry
                          ? null
                          : {
                              entry,
                              rect: { top: rect.top, bottom: rect.bottom, left: rect.left, width: rect.width },
                              pinned: true,
                            },
                      );
                      return;
                    }
                    const img = (e.target as HTMLElement).closest("img");
                    if (img && contentRef.current?.contains(img)) {
                      setLightboxImage({ src: img.currentSrc || img.src, alt: img.alt || "" });
                    }
                  }}
                  className={`rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm text-slate-800 dark:text-slate-200 [&_img]:cursor-zoom-in ${isSlideMode
                      ? "flex-1 min-h-0 overflow-y-auto p-3.5 sm:p-5 lg:px-6 lg:py-4 flex flex-col [&_.lesson-slide-container]:h-full [&_.lesson-slide-container]:flex-1 [&_.lesson-slide-container]:min-h-0"
                      : "prose prose-slate lg:prose-lg xl:prose-xl dark:prose-invert max-w-none p-5 sm:p-7 lg:p-9 shadow-sm leading-relaxed space-y-4 [&_img]:mx-auto [&_img]:rounded-2xl [&_img]:shadow-md [&_iframe]:w-full [&_iframe]:aspect-video [&_iframe]:rounded-2xl"
                    }`}
                  dangerouslySetInnerHTML={{ __html: safeContentHtml }}
                />
                {videoStatusContainer &&
                  currentSlideVideoSeconds > 0 &&
                  createPortal(
                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                      <p
                        data-video-watch-status
                        data-glossary-skip="true"
                        className={`my-0 text-[11px] sm:text-xs font-semibold ${
                          videoWatchedOnPage < videoRequiredSeconds
                            ? "text-amber-700 dark:text-amber-300"
                            : "text-emerald-700 dark:text-emerald-300"
                        }`}
                      >
                        {videoWatchedOnPage >= videoRequiredSeconds
                          ? `✓ Vídeo visto (${formatLessonSeconds(videoWatchedOnPage)} de ${formatLessonSeconds(currentSlideVideoSeconds)})`
                          : hasVideoGate
                            ? `Visto ${formatLessonSeconds(videoWatchedOnPage)} de ${formatLessonSeconds(currentSlideVideoSeconds)} · Para avanzar hay que ver al menos el 90 %. Solo cuenta mientras se reproduce aquí, no en YouTube.`
                            : `Visto ${formatLessonSeconds(videoWatchedOnPage)} de ${formatLessonSeconds(currentSlideVideoSeconds)}`}
                      </p>
                      {!videoActionsContainer && videoExpandButton}
                    </div>,
                    videoStatusContainer,
                  )}
                {videoActionsContainer &&
                  currentSlideVideoSeconds > 0 &&
                  createPortal(videoExpandButton, videoActionsContainer)}
                {isVideoExpanded &&
                  typeof document !== "undefined" &&
                  createPortal(
                    <div
                      data-video-expanded-backdrop
                      className="fixed inset-0 z-[85] bg-black/85"
                      onClick={() => setIsVideoExpanded(false)}
                    >
                      <div className="absolute top-3 left-0 right-0 flex items-center justify-center gap-3 px-4 text-white text-xs sm:text-sm font-semibold">
                        <span>
                          {videoWatchedOnPage >= videoRequiredSeconds
                            ? `✓ Vídeo visto (${formatLessonSeconds(videoWatchedOnPage)} de ${formatLessonSeconds(currentSlideVideoSeconds)})`
                            : `Visto ${formatLessonSeconds(videoWatchedOnPage)} de ${formatLessonSeconds(currentSlideVideoSeconds)} · el tiempo sigue contando`}
                        </span>
                        <button
                          type="button"
                          data-video-collapse
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsVideoExpanded(false);
                          }}
                          className="rounded-lg bg-white/15 hover:bg-white/25 px-3 py-1 font-bold cursor-pointer"
                        >
                          ✕ Cerrar
                        </button>
                      </div>
                    </div>,
                    document.body,
                  )}
                {activeGlossary &&
                  typeof document !== "undefined" &&
                  createPortal(
                    <GlossaryPopover
                      entry={activeGlossary.entry}
                      anchorRect={activeGlossary.rect}
                      pinned={activeGlossary.pinned}
                      onClose={() => setActiveGlossary(null)}
                      onMouseEnter={() => {
                        if (glossaryCloseTimerRef.current) {
                          clearTimeout(glossaryCloseTimerRef.current);
                          glossaryCloseTimerRef.current = null;
                        }
                      }}
                      onMouseLeave={() => {
                        if (activeGlossary.pinned) return;
                        glossaryCloseTimerRef.current = setTimeout(() => {
                          setActiveGlossary((prev) => (prev?.pinned ? prev : null));
                        }, 160);
                      }}
                    />,
                    document.body,
                  )}
                {narrationSlot && createPortal(<NarrationHeaderPill narration={narration} className="flex" />, narrationSlot)}
                {exerciseContainer && activeExerciseType && createPortal(
                  <PreflightInteractiveHub
                    key={`${activeAircraft}_${activeExerciseType}_slide_${effectivePageIndex}`}
                    exerciseType={activeExerciseType}
                    aircraft={activeAircraft}
                    leftPct={exerciseLeftPct}
                    onExerciseCompleted={handleExerciseCompleted}
                    isAlreadyCompleted={false}
                  />,
                  exerciseContainer
                )}
                {lightboxImage && (
                  <ImageLightbox
                    src={lightboxImage.src}
                    alt={lightboxImage.alt}
                    onClose={() => setLightboxImage(null)}
                  />
                )}
              </>
            )}

            {/* Bottom Slide Status (Shown only when not in slide mode) */}
            {!isSlideMode && totalLessonPages > 1 && (
              <div className="flex items-center justify-between gap-3 px-4 py-2 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 text-xs">
                <span className="text-[11px] text-slate-500 font-medium">
                  Diapositiva {currentPageIndex + 1} de {totalLessonPages}
                </span>
                <div className="flex items-center gap-2">
                  {currentPageIndex > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentPageIndex((prev) => prev - 1);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-600 transition cursor-pointer"
                    >
                      &larr; Diapositiva Anterior
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* End of Lesson Quiz Action Banner (Shown ONLY for non-slide mode lessons at the bottom of the document) */}
            {!isSlideMode && quiz && (isAlreadyCompleted || isCompletedSuccess || quizAttempt?.passed) && (
              <div className="mt-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-md space-y-4 animate-in fade-in duration-300">
                {quizAttempt?.passed ? (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="space-y-1 text-center sm:text-left">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        🏆 Examen Aprobado ({quizAttempt.score_percentage}%)
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        {quiz.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {isAlreadyCompleted || isCompletedSuccess
                          ? "Lectura verificada y examen aprobado registrados."
                          : "Examen aprobado. La lectura verificada sigue pendiente."}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
                      <Link
                        href={`/quizzes/${quiz.id}`}
                        className="w-full sm:w-auto rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-5 py-2.5 text-xs font-bold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 transition-all text-center"
                      >
                        Revisar Examen
                      </Link>
                      <Link
                        href={`/courses/${courseId}`}
                        className="w-full sm:w-auto rounded-2xl bg-[#1a80ff] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0066e6] transition-all text-center shadow-xs"
                      >
                        Volver al Panel de Lecciones &rarr;
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                      <div className="space-y-1 text-center sm:text-left">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 dark:bg-blue-950 px-3 py-1 text-xs font-extrabold text-[#1a80ff]">
                          ✨ Lectura Verificada — Examen Activado
                        </span>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                          {quiz.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          Has completado la lectura. ¿Deseas realizar el examen teórico ahora?
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3">
                      <Link
                        href={`/courses/${courseId}`}
                        className="w-full sm:w-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-center"
                      >
                        Volver al Panel de Lecciones
                      </Link>

                      <Link
                        href={`/quizzes/${quiz.id}`}
                        className="w-full sm:w-auto rounded-2xl bg-[#1a80ff] px-6 py-3 text-xs font-extrabold text-white shadow-md shadow-blue-500/20 hover:bg-[#0066e6] transition-all text-center"
                      >
                        📝 Realizar Examen Teórico Ahora &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Modal / Dialog when finishing a lesson that has an exam */}
            {showQuizPromptModal && quiz && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="quiz-modal-title"
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
              >
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-5 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-[#1a80ff] flex items-center justify-center text-3xl mx-auto shadow-inner">
                    📝
                  </div>
                  <div className="space-y-2">
                    <h3 id="quiz-modal-title" className="text-xl font-black text-slate-900 dark:text-white">
                      ¡Lección Completada!
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Esta lección incluye un examen de evaluación: <strong className="text-slate-800 dark:text-slate-200">{quiz.title}</strong>. ¿Deseas realizar las preguntas del examen ahora?
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowQuizPromptModal(false);
                        router.push(`/courses/${courseId}`);
                      }}
                      className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/60 px-4 py-3 text-xs font-bold text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
                    >
                      Volver al Panel de Lecciones
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowQuizPromptModal(false);
                        router.push(`/quizzes/${quiz.id}`);
                      }}
                      className="flex-1 rounded-2xl bg-[#1a80ff] hover:bg-[#0066e6] px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                    >
                      Realizar Examen Ahora &rarr;
                    </button>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>

        {/* Narración (MCC) en el móvil: botón flotante por encima de la cápsula de requisitos y la barra inferior */}
        {isSlideMode && <NarrationFloatingButton narration={narration} />}

        {/* Requirements Checklist Floating Capsule for Mobile Screens */}
        {!canAdvance && !isStaffFastTimer && (
          <div className="lg:hidden fixed bottom-20 left-1/2 -translate-x-1/2 z-40 bg-slate-900/95 dark:bg-slate-900/95 text-white backdrop-blur-xl px-5 py-2 rounded-full shadow-2xl border border-slate-700/80 text-xs font-semibold flex items-center gap-2.5 whitespace-nowrap pointer-events-none max-w-[95vw] overflow-x-auto">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold transition-all whitespace-nowrap shrink-0 ${activeRemainingSeconds === 0
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : isActivityPaused || !isWindowFocused
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse"
                    : "bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse"
                }`}
            >
              {activeRemainingSeconds === 0
                ? "✓ Tiempo cumplido"
                : isActivityPaused || !isWindowFocused
                  ? isActivityPaused
                    ? "⏸ Pausado (Reanuda esta lectura)"
                    : "⏸ Pausado (Selecciona esta ventana)"
                  : "⏳ Tiempo en proceso"}
            </span>

            {showScrollIndicator && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold transition-all whitespace-nowrap shrink-0 ${reachedScrollThreshold
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse"
                  }`}
              >
                {reachedScrollThreshold
                  ? "✓ Desplazamiento cumplido"
                  : "📜 Desplazamiento al final"}
              </span>
            )}
          </div>
        )}

        {/* Bottom Horizontal Action Dock Bar - Appears ONLY when required anticheat time has passed for current page */}
        {isBottomBarVisible && !isAfterLastSlide && (
          <section
            aria-label="Avance de lección"
            className="fixed bottom-0 left-0 right-0 z-40 h-16 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg shadow-2xl flex items-center px-4 sm:px-8 animate-in fade-in slide-in-from-bottom duration-300"
          >
            <div className="relative w-full mx-auto max-w-[1400px] h-full flex items-center">
              <div
                style={{
                  left: `${horizontalPosition}%`,
                  transform: "translate(-50%, -50%)",
                }}
                className="absolute top-1/2 transition-all duration-300"
              >
                {currentPageIndex < totalLessonPages - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (!isCurrentExerciseCompleted) {
                        setShowExercisePendingModal(true);
                      } else {
                        handleAdvanceSlide();
                      }
                    }}
                    className={`inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-2.5 text-xs font-extrabold shadow-lg transition-all whitespace-nowrap cursor-pointer ${!isCurrentExerciseCompleted
                        ? "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/20 hover:scale-105 active:scale-95"
                        : "text-white bg-[#1a80ff] hover:bg-[#0066e6] shadow-blue-500/30 hover:scale-105 active:scale-95"
                      }`}
                  >
                    {!isCurrentExerciseCompleted ? (
                      <span>🔒 Ejercicios pendientes (pulsa para info)</span>
                    ) : (
                      <>
                        <span>Siguiente Diapositiva ({currentPageIndex + 2}/{totalLessonPages})</span>
                        <span>➔</span>
                      </>
                    )}
                  </button>
                ) : isSlideMode ? (
                  isStaffFastTimer && !isAlreadyCompleted && !isCompletedSuccess ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!isCurrentExerciseCompleted) {
                            setShowExercisePendingModal(true);
                          } else {
                            setIsPreviewFinished(true);
                            setCurrentPageIndex(totalLessonPages);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }
                        }}
                        className={`inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-2.5 text-xs font-extrabold shadow-lg transition-all whitespace-nowrap cursor-pointer ${!isCurrentExerciseCompleted
                            ? "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/20 hover:scale-105 active:scale-95"
                            : "bg-[#1a80ff] hover:bg-[#0066e6] text-white shadow-blue-500/30 hover:scale-105 active:scale-95"
                          }`}
                      >
                        {!isCurrentExerciseCompleted
                          ? "🔒 Ejercicios pendientes (pulsa para info)"
                          : "Finalizar vista previa (sin registrar) ➔"}
                      </button>
                      {nextLessonId && (
                        <Link
                          href={`/courses/${courseId}/lessons/${nextLessonId}`}
                          className="inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-xs font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
                        >
                          Siguiente lección ➔
                        </Link>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          if (!isCurrentExerciseCompleted) {
                            setShowExercisePendingModal(true);
                          } else if (isAlreadyCompleted || isCompletedSuccess) {
                            setCurrentPageIndex(totalLessonPages);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          } else {
                            handleComplete(e);
                          }
                        }}
                        disabled={!canAdvance && isCurrentExerciseCompleted}
                        className={`inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-2.5 text-xs font-extrabold shadow-lg transition-all whitespace-nowrap cursor-pointer ${!isCurrentExerciseCompleted
                            ? "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/20 hover:scale-105 active:scale-95"
                            : canAdvance
                              ? "bg-[#1a80ff] hover:bg-[#0066e6] text-white shadow-blue-500/30 hover:scale-105 active:scale-95"
                              : "bg-slate-300 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed shadow-none"
                          }`}
                      >
                        {!isCurrentExerciseCompleted ? (
                          <span>🔒 Ejercicios pendientes (pulsa para info)</span>
                        ) : isCompleting ? (
                          "Verificando en servidor..."
                        ) : isCompletedSuccess || isAlreadyCompleted ? (
                          "Finalizar y Ver Examen ➔"
                        ) : !canAdvance && remainingSeconds > 0 ? (
                          `⏳ Tiempo mínimo restante: ${formatLessonSeconds(remainingSeconds)}`
                        ) : quiz && !quizAttempt?.passed ? (
                          "Completar y Ver Examen ➔"
                        ) : (
                          "Completar y Salir ➔"
                        )}
                      </button>
                      {isStaff && !canAdvance && !isAlreadyCompleted && !isCompletedSuccess && (
                        <Link
                          href={`/courses/${courseId}`}
                          className="inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-xs font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
                        >
                          Salir (vista previa)
                        </Link>
                      )}
                    </div>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      if (!isCurrentExerciseCompleted) {
                        setShowExercisePendingModal(true);
                      } else {
                        handleComplete(e);
                      }
                    }}
                    disabled={!canAdvance && isCurrentExerciseCompleted}
                    className={`inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-2.5 text-xs font-extrabold shadow-lg transition-all whitespace-nowrap cursor-pointer ${!isCurrentExerciseCompleted
                        ? "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/20 hover:scale-105 active:scale-95"
                        : canAdvance
                          ? "bg-[#1a80ff] hover:bg-[#0066e6] text-white shadow-blue-500/30 hover:scale-105 active:scale-95"
                          : "bg-slate-300 dark:bg-slate-800 text-slate-500 dark:text-slate-500 cursor-not-allowed shadow-none"
                      }`}
                  >
                    {!isCurrentExerciseCompleted ? (
                      <span>🔒 Ejercicios pendientes (pulsa para info)</span>
                    ) : isCompleting ? (
                      "Verificando en servidor..."
                    ) : isCompletedSuccess || isAlreadyCompleted ? (
                      "✓ Finalizado"
                    ) : quiz && !quizAttempt?.passed ? (
                      "Completar y Ver Examen ➔"
                    ) : (
                      "Completar y Salir ➔"
                    )}
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Modal / Dialog when student clicks next with interactive exercises pending */}
        {showExercisePendingModal && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
          >
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 text-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center text-3xl mx-auto shadow-inner">
                🔒
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Ejercicios Prácticos Pendientes
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Para avanzar a la siguiente diapositiva debes finalizar los ejercicios interactivos de esta sección.
                  <br className="hidden sm:inline" />
                  El primer ejercicio (<strong>Misión 1</strong>) se muestra resuelto como modelo guiado; debes resolver y validar las misiones <strong>M2</strong> y <strong>M3</strong> antes de continuar.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowExercisePendingModal(false)}
                  className="w-full rounded-2xl bg-[#1a80ff] hover:bg-[#0066e6] text-white py-3 text-xs font-bold transition shadow-md shadow-blue-500/20 cursor-pointer"
                >
                  Entendido, resolver ejercicios ➔
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
