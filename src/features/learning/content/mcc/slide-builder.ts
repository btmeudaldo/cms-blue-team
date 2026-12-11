/**
 * Builder de diapositivas del curso APS MCC (A320).
 *
 * Genera el mismo `content_html` de 2 columnas que esperan LessonPlayer y Supabase
 * (`lesson-slide-container`, tarjetas de 590 px, `<!-- pagebreak -->`).
 *
 * Los imports relativos llevan extensión `.ts` para que los scripts de siembra
 * (`node scripts/seed_mcc_course.mjs`) puedan cargar estos módulos sin compilar.
 */
import { estimateSlideSeconds, getSlideVideoSeconds } from "../../domain/lesson-progress.ts";
import { mccNarrationUrl, mccSlideId } from "./narration.ts";
import { MCC_NARRATION } from "./narration-manifest.ts";

export interface MccCard {
  heading: string;
  bullets?: string[];
  paragraph?: string;
}

export interface MccTable {
  headers: string[];
  rows: string[][];
  /** Alinea arriba el contenido de las celdas (columnas de flujo con distinto número de pasos). */
  alignTop?: boolean;
}

export interface MccAlert {
  level: "WARNING" | "CAUTION" | "NOTE";
  text: string;
}

/** Vídeo público de YouTube embebido (reproductor oficial, dominio sin cookies). Debe aprobarlo el HT. */
export interface MccVideo {
  /** ID de YouTube (11 caracteres), p. ej. el de https://www.youtube.com/watch?v=<id>. */
  youtubeId: string;
  /** Título accesible del iframe. */
  title: string;
  /** Canal que publica el vídeo, para el crédito visible. */
  channel: string;
  /** Duración que se suma al tiempo computable de la lección (s). */
  durationSeconds: number;
  /** Segundo de inicio opcional. */
  start?: number;
}

export interface MccSlideSpec {
  comment: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  leftTitle: string;
  rightTitle: string;
  /** Imagen de la columna derecha. Sin imagen, la columna derecha muestra `rightCards` / `rightTable` / `rightAlert`. */
  image?: string;
  imageAlt?: string;
  /** Vídeo de YouTube en la columna derecha; tiene prioridad sobre `image`. */
  video?: MccVideo;
  /** Fuente de la diapositiva. No se muestra: se guarda en el comentario HTML de la diapositiva. */
  sourceRef: string;
  cards: MccCard[];
  /** Par de tarjetas lado a lado (p. ej. columnas PF | PM o CAPT | F/O) dentro del panel izquierdo. */
  splitCards?: [MccCard, MccCard];
  table?: MccTable;
  alert?: MccAlert;
  rightCards?: MccCard[];
  rightTable?: MccTable;
  rightAlert?: MccAlert;
  /** Ancho inicial (%) de la columna izquierda; el editor de lecciones puede ajustarlo después. Por defecto 50. */
  leftPct?: number;
}

/** Mismo límite que el ajuste de columnas del editor (lesson-editor-toolbar.tsx). */
export function clampLeftPct(leftPct = 50): number {
  return Math.max(15, Math.min(85, Math.round(leftPct)));
}

export function renderAlert(alert?: MccAlert): string {
  if (!alert) return "";
  const styles = {
    WARNING:
      "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900/60 text-red-900 dark:text-red-200",
    CAUTION:
      "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200",
    NOTE: "bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-900/60 text-sky-900 dark:text-sky-200",
  }[alert.level];
  const icon = alert.level === "NOTE" ? "ℹ️" : "⚠️";
  return `
          <div class="p-2 rounded-xl border flex items-start gap-2 text-xs sm:text-[13px] leading-snug ${styles}">
            <span class="text-sm shrink-0">${icon}</span>
            <span><strong>${alert.level}:</strong> ${alert.text}</span>
          </div>`;
}

export function renderTable(table?: MccTable): string {
  if (!table) return "";
  const ths = table.headers
    .map(
      (h) =>
        `<th class="px-2 py-1 text-left font-bold text-[#0B2E59] dark:text-sky-300 border-b border-slate-200 dark:border-slate-700">${h}</th>`,
    )
    .join("");
  const trs = table.rows
    .map(
      (r) =>
        `<tr class="border-b border-slate-100 dark:border-slate-800 last:border-b-0">${r
          .map((c) => `<td class="px-2 py-1 text-slate-700 dark:text-slate-200${table.alignTop ? " align-top" : ""}">${c}</td>`)
          .join("")}</tr>`,
    )
    .join("");
  return `
          <div class="rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xs">
            <table class="w-full text-xs sm:text-[13px] leading-snug border-collapse">
              <thead class="bg-slate-50 dark:bg-slate-900/60"><tr>${ths}</tr></thead>
              <tbody>${trs}</tbody>
            </table>
          </div>`;
}

export function renderCards(cards: MccCard[] = []): string {
  return cards
    .map((card) => {
      const pHtml = card.paragraph
        ? `<p class="text-slate-700 dark:text-slate-200 text-[13px] sm:text-sm leading-snug">${card.paragraph}</p>`
        : "";
      const bHtml = card.bullets?.length
        ? `<ul class="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-slate-200 text-[13px] sm:text-sm leading-snug">${card.bullets
            .map((b) => `<li>${b}</li>`)
            .join("")}</ul>`
        : "";
      return `
          <div class="p-2.5 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-2xs space-y-1">
            <strong class="text-[#0B2E59] dark:text-sky-300 block text-[13px] sm:text-sm border-b border-slate-100 dark:border-slate-700 pb-0.5 uppercase tracking-wide">${card.heading}</strong>${pHtml}${bHtml}
          </div>`;
    })
    .join("");
}

function renderSplitCards(splitCards?: [MccCard, MccCard]): string {
  if (!splitCards) return "";
  return `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${renderCards(splitCards)}
          </div>`;
}

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** URL de inserción sin cookies; solo usa caracteres que admite `sanitizeLessonHtml`. */
export function youtubeEmbedUrl(video: MccVideo): string {
  if (!YOUTUBE_ID.test(video.youtubeId)) throw new Error(`ID de YouTube no válido: ${video.youtubeId}`);
  if (video.start !== undefined && (!Number.isFinite(video.start) || video.start < 0)) {
    throw new Error(`Segundo de inicio no válido para el vídeo ${video.youtubeId}: ${video.start}`);
  }
  const start = video.start && video.start > 0 ? `&start=${Math.floor(video.start)}` : "";
  // enablejsapi=1: el reproductor de lecciones usa la API de YouTube para contar solo la reproducción real.
  return `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&enablejsapi=1${start}`;
}

export function renderVideo(video: MccVideo): string {
  if (!(video.durationSeconds > 0)) throw new Error(`Duración no válida para el vídeo ${video.youtubeId}`);
  return `
          <div class="w-full flex-1 min-h-0 flex flex-col items-center justify-center gap-1 p-1 lesson-video-wrapper" data-video-seconds="${Math.round(video.durationSeconds)}">
            <div class="w-full text-center" data-video-status-slot="true"></div>
            <div class="w-full rounded-xl overflow-hidden bg-black" style="aspect-ratio: 16 / 9;">
              <iframe src="${youtubeEmbedUrl(video)}" title="${escapeAttr(video.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full h-full" style="border: 0; width: 100%; height: 100%;"></iframe>
            </div>
            <div class="w-full flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <p class="text-[11px] text-[#6A7686] dark:text-slate-400 my-0" data-glossary-skip="true">Video: ${escapeAttr(video.channel)} (YouTube)</p>
              <span data-video-actions-slot="true"></span>
            </div>
          </div>`;
}

/** Segundos de vídeo de un conjunto de diapositivas (se suman al tiempo computable). */
export function mccVideoSeconds(slides: MccSlideSpec[]): number {
  return slides.reduce((sum, s) => sum + (s.video ? Math.round(s.video.durationSeconds) : 0), 0);
}

function renderRightBody(spec: MccSlideSpec): string {
  if (spec.video) return renderVideo(spec.video);
  if (spec.image) {
    return `
          <div class="w-full flex-1 min-h-0 rounded-xl overflow-hidden bg-transparent border-0 shadow-none flex items-center justify-center p-1 lesson-img-wrapper" draggable="false" style="position: relative; width: 100%; float: none; clear: both;">
            <img src="${spec.image}" alt="${spec.imageAlt ?? ""}" class="w-full h-full object-contain rounded-lg" style="object-fit: contain; width: 100%; height: 100%; max-width: 100%; max-height: 100%; aspect-ratio: auto;">
          </div>`;
  }
  return `
          <div class="flex-1 min-h-0 overflow-y-auto space-y-1.5 py-0.5 text-[13px] sm:text-sm">${renderCards(spec.rightCards)}${renderTable(spec.rightTable)}${renderAlert(spec.rightAlert)}
          </div>`;
}

export function buildMccSlide(spec: MccSlideSpec): string {
  const leftPct = clampLeftPct(spec.leftPct);
  const rightPct = 100 - leftPct;
  // Narración en inglés (narration.ts): solo diapositivas sin vídeo con audio generado.
  const slideId = mccSlideId(spec.comment);
  const narrationUrl = spec.video ? null : mccNarrationUrl(slideId);
  const narrationAttrs = narrationUrl && slideId
    ? ` data-narration="${narrationUrl}" data-narration-seconds="${MCC_NARRATION[slideId].seconds}"`
    : "";

  // La fuente no se muestra al alumno: queda como comentario HTML para trazabilidad y revisión.
  return `<!-- ${spec.comment} | ${spec.sourceRef} -->
<div class="lesson-slide-container h-full flex flex-col justify-start text-slate-800 dark:text-slate-100"${narrationAttrs}>
  <div class="border-b border-[#DCE4EE] dark:border-slate-800 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 shrink-0">
    <div>
      <div class="text-[10px] font-bold text-[#2361A8] dark:text-sky-400 uppercase tracking-wider">${spec.eyebrow}</div>
      <h1 class="text-lg sm:text-xl font-bold text-[#0B2E59] dark:text-sky-300 tracking-tight leading-tight my-0">${spec.title}</h1>
    </div>
    <span class="text-[11px] text-[#6A7686] dark:text-slate-400 font-semibold hidden sm:block">${spec.subtitle}</span>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-2 items-stretch py-0.5" data-left-pct="${leftPct}" style="--col-left: ${leftPct}fr; --col-right: ${rightPct}fr; grid-template-columns: minmax(0px, ${leftPct}fr) minmax(0px, ${rightPct}fr) !important;">
    <div class="flex flex-col lg:col-span-6" style="grid-column: auto !important;">
      <div class="h-[590px] flex flex-col justify-start p-2.5 rounded-2xl bg-[#F8FAFC] dark:bg-slate-900/90 border-2 border-slate-200 dark:border-slate-800 shadow-xs overflow-y-auto" style="height: 590px;">
        <div class="flex items-center justify-between shrink-0 pb-1 border-b border-slate-200 dark:border-slate-800 mb-1">
          <span class="font-bold text-[#0B2E59] dark:text-sky-300 uppercase tracking-wider text-xs sm:text-sm">${spec.leftTitle}</span>
        </div>
        <div class="space-y-1.5 py-0.5 text-[13px] sm:text-sm">${renderSplitCards(spec.splitCards)}${renderCards(spec.cards)}${renderTable(spec.table)}${renderAlert(spec.alert)}
        </div>
      </div>
    </div>

    <div class="flex flex-col lg:col-span-6" style="grid-column: auto !important;">
      <div class="h-[590px] flex flex-col justify-between p-2.5 rounded-2xl bg-[#F8FAFC] dark:bg-slate-900/90 border-2 border-slate-200 dark:border-slate-800 shadow-xs" style="height: 590px;">
        <div class="space-y-1.5 flex-1 min-h-0 flex flex-col">
          <div class="flex items-center justify-between shrink-0 pb-1 border-b border-slate-200 dark:border-slate-800">
            <span class="font-bold text-[#0B2E59] dark:text-sky-300 uppercase tracking-wider text-xs sm:text-sm">${spec.rightTitle}</span>
          </div>${renderRightBody(spec)}
        </div>
      </div>
    </div>
  </div>
</div>`;
}

/** Vídeo que se intercala después de la diapositiva numerada `after` (p. ej. "12.6"). */
export interface MccVideoInsert {
  /** Número de la diapositiva tras la que va el vídeo, tal como empieza su título ("12.6"). */
  after: string;
  /** Letra de la diapositiva intercalada: "b", "c"… */
  suffix: string;
  /** Título sin número (p. ej. "Video: engine failure after V1"); en inglés en los bloques ya traducidos (CRM). */
  title: string;
  video: MccVideo;
}

/**
 * Intercala diapositivas de vídeo. Cada una repite a la izquierda el texto literal de la diapositiva a la que
 * acompaña (misma fuente y aplicabilidad) y muestra el vídeo a la derecha.
 */
export function insertVideoSlides(slides: MccSlideSpec[], inserts: MccVideoInsert[]): MccSlideSpec[] {
  const result = [...slides];
  for (const insert of inserts) {
    const anchorTitle = `${insert.after} `;
    const anchorIdx = result.findIndex((s) => s.title.startsWith(anchorTitle));
    if (anchorIdx < 0) throw new Error(`No existe la diapositiva ${insert.after} para el vídeo ${insert.video.youtubeId}`);
    // Tras la ancla y las intercaladas que ya tenga («12.6b» antes que «12.6c»).
    let insertAt = anchorIdx + 1;
    while (insertAt < result.length && new RegExp(`^${insert.after.replace(".", "\\.")}[a-z] `).test(result[insertAt].title)) {
      insertAt += 1;
    }
    const anchor = result[anchorIdx];
    // El comentario lleva el código de lección y el índice («SOP-10.5»); el título, el número visible («10.5»).
    const anchorCommentId = anchor.comment.match(/^SLIDE ([A-Z0-9-]+\.\d+)/)?.[1];
    if (!anchorCommentId) throw new Error(`Comentario sin código de lección: ${anchor.comment}`);
    const number = `${insert.after}${insert.suffix}`;
    result.splice(insertAt, 0, {
      comment: `SLIDE ${anchorCommentId}${insert.suffix}: Video - ${insert.video.title.replace(/[|>]/g, " ")}`,
      eyebrow: anchor.eyebrow,
      title: `${number} ${insert.title}`,
      subtitle: anchor.subtitle,
      leftPct: anchor.leftPct,
      leftTitle: anchor.leftTitle,
      rightTitle: `VIDEO · ${insert.video.title.toUpperCase()}`.slice(0, 70),
      video: insert.video,
      sourceRef: `${anchor.sourceRef} · Video: ${insert.video.channel} (YouTube ${insert.video.youtubeId})`,
      cards: anchor.cards,
      splitCards: anchor.splitCards,
      table: anchor.table,
      alert: anchor.alert,
    });
  }
  return result;
}

export function joinSlides(slides: MccSlideSpec[]): string {
  return slides.map(buildMccSlide).join("\n\n<!-- pagebreak -->\n\n");
}

/**
 * Tiempo mínimo computable de una lección MCC según su contenido real:
 * suma `estimateSlideSeconds` de cada diapositiva (palabras + imagen, o duración íntegra si es vídeo),
 * redondeado al minuto (`60 s`).
 */
export function mccLessonMinSeconds(slidesOrHtml: MccSlideSpec[] | string): number {
  const htmlSlides =
    typeof slidesOrHtml === "string"
      ? slidesOrHtml.split("<!-- pagebreak -->")
      : slidesOrHtml.map(buildMccSlide);
  if (htmlSlides.length === 0) return 0;
  const total = htmlSlides.reduce((sum, html) => sum + estimateSlideSeconds(html), 0);
  return Math.max(60, Math.round(total / 60) * 60);
}

/**
 * Horas de formación teórica del Anexo 10 (§2.1): 35 h. Se imparten 30 h online y 5 h presenciales
 * (repaso y examen de todo el curso), que se descuentan de forma proporcional a cada bloque.
 */
export const MCC_ANNEX_HOURS = { CRM: 12, CTA: 18, VAAF: 3, EOA: 2 } as const;
export const MCC_ONLINE_RATIO = 30 / 35;

/** Tiempo online objetivo de un bloque del Anexo 10 (s): sus horas × 30/35. */
export function mccBlockTargetSeconds(block: keyof typeof MCC_ANNEX_HOURS): number {
  return Math.round(MCC_ANNEX_HOURS[block] * 3600 * MCC_ONLINE_RATIO);
}

function lessonVideoSeconds(lesson: MccLesson): number {
  return lesson.content_html
    .split("<!-- pagebreak -->")
    .reduce((sum, slide) => sum + getSlideVideoSeconds(slide), 0);
}

/**
 * Ajusta el tiempo mínimo de un bloque a su objetivo del Anexo 10 sin quitar contenido.
 * Los vídeos conservan su duración entera; solo se escala la parte de lectura (texto e imágenes)
 * con un factor común del bloque (nunca mayor que 1). Devuelve copias con `min_seconds` redondeado al minuto.
 */
export function applyBlockPacing<T extends MccLesson>(lessons: T[], targetSeconds: number): T[] {
  const videos = lessons.map(lessonVideoSeconds);
  const totalVideo = videos.reduce((s, v) => s + v, 0);
  const totalReading = lessons.reduce((s, l, i) => s + Math.max(0, l.min_seconds - videos[i]), 0);
  if (totalReading <= 0) return lessons.map((l) => ({ ...l }));
  const factor = Math.min(1, Math.max(0, (targetSeconds - totalVideo) / totalReading));
  return lessons.map((lesson, i) => {
    const reading = Math.max(0, lesson.min_seconds - videos[i]);
    // El redondeo al minuto nunca deja la lección por debajo de sus vídeos completos.
    const paced = Math.max(60, Math.ceil(videos[i] / 60) * 60, Math.round((videos[i] + reading * factor) / 60) * 60);
    return { ...lesson, min_seconds: paced };
  });
}

/**
 * Ritmo de estudio: 2 min por diapositiva de texto (referencia legada para pruebas unitarias).
 */
export const MCC_SECONDS_PER_SLIDE = 120;

/**
 * Tiempo mínimo computable de una lección (fórmula legada por conteo fijo de diapositivas).
 */
export function mccMinSeconds(slideCount: number, videoSeconds = 0): number {
  return Math.round((slideCount * MCC_SECONDS_PER_SLIDE + videoSeconds) / 300) * 300;
}

export const MCC_MODULES = {
  INTRO: "Module 0 · Introduction to the Airbus Philosophy",
  NORMAL_SOP: "Module 1 · Standard and Normal Procedures",
  ABNORMAL_SOP: "Module 2 · Abnormal and Emergency Procedures",
  SYSTEMS: "Module 3 · Aircraft Systems and FMS",
  VAAF: "Module 4 · Swept Wing, Performance and UPRT",
  CRM: "Module 5 · CRM and Human Factors",
  EOA: "Module 6 · Airline Operations Scenarios",
} as const;

/** Lección del curso MCC tal como la consumen mock-store y el script de siembra. */
export interface MccLesson {
  id: string;
  course_id: string;
  title: string;
  slug: string;
  sequence_order: number;
  lesson_order: number;
  min_seconds: number;
  module_title?: string | null;
  content_html: string;
}
