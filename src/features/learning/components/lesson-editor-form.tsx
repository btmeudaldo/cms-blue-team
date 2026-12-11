"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LessonEditorToolbar } from "./lesson-editor-toolbar";
import { calculateReadingTime } from "../domain/reading-time";
import {
  clearLessonDraft,
  hasUnsavedDraftDifference,
  loadLessonDraft,
  saveLessonDraft,
  saveLessonRevision,
  loadLessonRevisions,
  type LessonDraft,
} from "../domain/lesson-draft-storage";

type LessonEditorFormProps = {
  action: (formData: FormData) => Promise<void>;
  courseId: string;
  defaultTitle?: string;
  defaultSlug?: string;
  defaultOrder?: number;
  defaultMinSeconds?: number;
  defaultContentHtml?: string;
  isEditing?: boolean;
};

export function LessonEditorForm({
  action,
  courseId,
  defaultTitle = "",
  defaultSlug = "",
  defaultOrder = 1,
  defaultMinSeconds,
  defaultContentHtml = "",
  isEditing = false,
}: LessonEditorFormProps) {
  const router = useRouter();
  const [contentHtml, setContentHtml] = useState(defaultContentHtml);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(
    null,
  );

  const draftIdentifier = defaultSlug || "new";
  const [draftSavedAt, setDraftSavedAt] = useState<string | null>(null);
  // Borrador sin guardar y revisiones locales: se leen al montar y de nuevo si cambia la lección
  // (ajuste durante el render en lugar de un efecto; el editor solo se pinta en el cliente).
  const readRecoveredDraft = () => {
    const existing = loadLessonDraft(courseId, draftIdentifier);
    return existing && hasUnsavedDraftDifference(defaultContentHtml, existing.contentHtml)
      ? existing.contentHtml
      : null;
  };
  const [recoveredDraft, setRecoveredDraft] = useState<string | null>(readRecoveredDraft);
  const [revisions, setRevisions] = useState<LessonDraft[]>(() => loadLessonRevisions(courseId, draftIdentifier));
  const [showRevisions, setShowRevisions] = useState(false);
  const draftSourceKey = `${courseId}\u0000${draftIdentifier}\u0000${defaultContentHtml}`;
  const [loadedDraftSourceKey, setLoadedDraftSourceKey] = useState(draftSourceKey);
  if (loadedDraftSourceKey !== draftSourceKey) {
    setLoadedDraftSourceKey(draftSourceKey);
    setRevisions(loadLessonRevisions(courseId, draftIdentifier));
    const next = readRecoveredDraft();
    if (next !== null) setRecoveredDraft(next);
  }

  // Debounced auto-save to localStorage
  useEffect(() => {
    if (!contentHtml || contentHtml === defaultContentHtml) return;
    const timer = setTimeout(() => {
      saveLessonDraft(courseId, draftIdentifier, contentHtml);
      const now = new Date();
      setDraftSavedAt(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    }, 1500);
    return () => clearTimeout(timer);
  }, [contentHtml, courseId, draftIdentifier, defaultContentHtml]);

  const wordCount = contentHtml
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const calculatedReadingSeconds = calculateReadingTime(contentHtml);
  const formattedReadingTime =
    calculatedReadingSeconds >= 60
      ? `${Math.floor(calculatedReadingSeconds / 60)}m ${calculatedReadingSeconds % 60}s`
      : `${calculatedReadingSeconds}s`;

  async function executeSave(stayOnPage: boolean, formEl?: HTMLFormElement | null) {
    setIsSubmitting(true);
    setErrorMessage(null);
    setSaveSuccessMessage(null);

    const form = formEl || (document.querySelector("form.lesson-editor-form") as HTMLFormElement);
    const formData = form ? new FormData(form) : new FormData();
    formData.set("contentHtml", contentHtml);

    try {
      await action(formData);
      saveLessonRevision(courseId, draftIdentifier, contentHtml);
      setRevisions(loadLessonRevisions(courseId, draftIdentifier));
      clearLessonDraft(courseId, draftIdentifier);
      const timeStr = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setSaveSuccessMessage(
        `✅ Lección sincronizada y guardada en la base de datos a las ${timeStr}`,
      );
      if (!stayOnPage) {
        router.push(`/admin/courses/${courseId}`);
        router.refresh();
      } else {
        router.refresh();
      }
    } catch (err) {
      console.error("Error al guardar lección:", err);
      setErrorMessage((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await executeSave(false, event.currentTarget);
  }

  return (
    <form onSubmit={handleSubmit} className="lesson-editor-form space-y-6">
      {errorMessage && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4 text-xs font-semibold text-rose-700 dark:text-rose-300">
          ⚠️ Error al sincronizar con la base de datos: {errorMessage}
        </div>
      )}

      {saveSuccessMessage && (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 p-4 text-xs font-bold text-emerald-800 dark:text-emerald-300 shadow-xs flex items-center justify-between">
          <span>{saveSuccessMessage}</span>
          <button
            type="button"
            onClick={() => setSaveSuccessMessage(null)}
            className="text-xs text-emerald-600 hover:text-emerald-900 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {recoveredDraft && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 text-xs font-semibold text-amber-900 dark:text-amber-200 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="text-base">⚠️</span>
            <span>
              Se ha detectado un borrador local no guardado para esta lección.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setContentHtml(recoveredDraft);
                setRecoveredDraft(null);
              }}
              className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
            >
              Restaurar Borrador
            </button>
            <button
              type="button"
              onClick={() => {
                clearLessonDraft(courseId, draftIdentifier);
                setRecoveredDraft(null);
              }}
              className="rounded-xl border border-amber-300 dark:border-amber-700 px-3 py-1.5 text-xs font-bold hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors cursor-pointer"
            >
              Descartar
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Título de la Lección
          </label>
          <input
            name="title"
            type="text"
            defaultValue={defaultTitle}
            placeholder="Ej. 1. Introducción a la respuesta ante incidentes"
            required
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1a80ff] focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Orden de Secuencia
          </label>
          <input
            name="sequenceOrder"
            type="number"
            defaultValue={defaultOrder}
            required
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1a80ff] focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Slug URL (Identificador)
          </label>
          <input
            name="slug"
            type="text"
            defaultValue={defaultSlug}
            placeholder="introduccion-respuesta-incidentes"
            required
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1a80ff] focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Tiempo Mínimo Exigido (Segundos)
          </label>
          <input
            name="minSeconds"
            type="number"
            defaultValue={defaultMinSeconds}
            placeholder="Ej. 30 (Opcional - Calculado si se deja vacío)"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1a80ff] focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-all"
          />
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            Si se deja vacío, el sistema calculará automáticamente según el
            número de palabras.
          </p>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Contenido Enriquecido con Texto e Imágenes
          </label>
          <div className="flex items-center gap-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {draftSavedAt && (
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
                <span>📝</span>
                <span>Borrador local: {draftSavedAt}</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => executeSave(true)}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer disabled:opacity-50"
              title="Guarda directamente en la base de datos Supabase sin salir de la página"
            >
              <span>💾</span>
              <span>Guardar en Base de Datos</span>
            </button>
            {revisions.length > 0 && (
              <button
                type="button"
                onClick={() => setShowRevisions(!showRevisions)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs shadow-xs transition-all cursor-pointer"
                title="Ver historial de versiones guardadas"
              >
                <span>📜</span>
                <span>Historial ({revisions.length})</span>
              </button>
            )}
            <span className="inline-flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
              <span>📊 {wordCount} palabras</span>
              <span>·</span>
              <span>⏱ ~{calculatedReadingSeconds}s lectura ({formattedReadingTime})</span>
            </span>
          </div>
        </div>

        {showRevisions && (
          <div className="mb-4 rounded-2xl border-2 border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-slate-900 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-indigo-100 dark:border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-base">📜</span>
                <strong className="text-xs sm:text-sm text-indigo-950 dark:text-indigo-200">
                  Historial de Versiones Guardadas
                </strong>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  (Últimas {revisions.length} versiones registradas en este equipo)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowRevisions(false)}
                className="text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer"
              >
                ✕ Cerrar
              </button>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {revisions.map((rev, idx) => {
                const dateStr = new Date(rev.savedAt).toLocaleString();
                const revWords = rev.contentHtml
                  .replace(/<[^>]*>/g, " ")
                  .split(/\s+/)
                  .filter(Boolean).length;
                const isCurrent = rev.contentHtml === contentHtml;
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition-colors ${
                      isCurrent
                        ? "bg-white dark:bg-slate-800 border-indigo-400 dark:border-indigo-500"
                        : "bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                        #{revisions.length - idx}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">
                        {dateStr}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        {revWords} palabras
                      </span>
                      {isCurrent && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                          Versión Actual
                        </span>
                      )}
                    </div>
                    {!isCurrent && (
                      <button
                        type="button"
                        onClick={() => {
                          setContentHtml(rev.contentHtml);
                          setShowRevisions(false);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer transition-colors"
                      >
                        Restaurar
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <LessonEditorToolbar
          contentHtml={contentHtml}
          onChangeContentHtml={setContentHtml}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <Link
          href={`/admin/courses/${courseId}`}
          className="rounded-xl border border-slate-200 dark:border-slate-800 px-5 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          Cancelar
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => executeSave(true)}
            disabled={isSubmitting}
            className="rounded-xl border border-emerald-600 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 px-5 py-2.5 text-xs font-bold transition-all disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
          >
            <span>💾</span>
            <span>Guardar y Seguir Editando</span>
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-xl bg-[#1a80ff] px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-[#0066e6] transition-all disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
          >
            {isSubmitting
              ? "Guardando..."
              : isEditing
                ? "Guardar y Salir"
                : "Guardar Lección"}
          </button>
        </div>
      </div>
    </form>
  );
}
