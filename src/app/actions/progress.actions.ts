import { safeRevalidatePath } from "@/shared/lib/client-navigation";
import { requireVerifiedSession } from "@/shared/lib/supabase/session";
import { getSupabasePublicEnv } from "@/shared/lib/supabase/env";
import type { ProgressResult } from "@/features/learning/domain/lesson-progress";

async function callProgressRpc(
  functionName:
    | "start_lesson"
    | "complete_lesson"
    | "pause_lesson"
    | "resume_lesson"
    | "heartbeat_lesson",
  lessonId: string,
): Promise<ProgressResult> {
  try {
    const { client, user, profile } = await requireVerifiedSession();
    let { data, error } = await client.rpc(functionName, {
      p_lesson_id: lessonId,
    });

    // Auto-enroll staff/admin/superadmin previewing a lesson only when access/enrollment was missing
    const isStaffRole =
      profile?.role === "superadmin" ||
      profile?.role === "admin" ||
      profile?.role === "instructor";
    const isMissingEnrollment =
      error?.code === "42501" ||
      /not available/i.test(error?.message ?? "");

    if (error && isStaffRole && isMissingEnrollment) {
      try {
        const { createSupabaseAdminClient } = await import(
          "@/shared/lib/supabase/admin"
        );
        const adminClient = createSupabaseAdminClient();
        const { data: lesson } = await adminClient
          .from("lessons")
          .select("course_id")
          .eq("id", lessonId)
          .maybeSingle();
        if (lesson?.course_id) {
          await adminClient.from("course_enrollments").upsert(
            { user_id: user.id, course_id: lesson.course_id },
            { onConflict: "user_id,course_id", ignoreDuplicates: true },
          );
          const retry = await client.rpc(functionName, {
            p_lesson_id: lessonId,
          });
          data = retry.data;
          error = retry.error;
        }
      } catch { }
    }
    if (
      error ||
      !data ||
      data.user_id !== user.id ||
      data.lesson_id !== lessonId ||
      !Number.isInteger(data.active_seconds) ||
      data.active_seconds < 0 ||
      typeof data.is_completed !== "boolean" ||
      typeof data.is_active !== "boolean" ||
      (functionName === "complete_lesson" && !data.is_completed)
    ) {
      const isMinimumTimeError =
        error?.code === "22023" ||
        /minimum active reading time/i.test(error?.message ?? "");
      return {
        error: isMinimumTimeError
          ? "Aún no ha transcurrido el tiempo mínimo de lectura requerido en el servidor para completar la lección."
          : "No se pudo confirmar el progreso. Comprueba tu conexión y reintenta; el tiempo mínimo debe estar registrado en el servidor.",
      };
    }
    return { success: true, progress: data };
  } catch {
    return {
      error:
        "No se pudo confirmar el progreso. Comprueba tu sesión y conexión.",
    };
  }
}
export async function startLessonAction(lessonId: string) {
  return callProgressRpc("start_lesson", lessonId);
}
export async function completeLessonAction(
  lessonId: string,
  _pathToRevalidate: string,
): Promise<ProgressResult> {
  const result = await callProgressRpc("complete_lesson", lessonId);
  if ("success" in result) {
    safeRevalidatePath("/courses", "layout");
    safeRevalidatePath("/admin/progress");
  }
  return result;
}
export async function pauseLessonAction(lessonId: string) {
  return callProgressRpc("pause_lesson", lessonId);
}
export async function resumeLessonAction(lessonId: string) {
  return callProgressRpc("resume_lesson", lessonId);
}
export async function heartbeatLessonAction(lessonId: string) {
  return callProgressRpc("heartbeat_lesson", lessonId);
}

/** Guarda cuántas diapositivas lleva completadas en orden (el servidor solo lo deja avanzar). */
export async function saveSlideProgressAction(
  lessonId: string,
  completedSlides: number,
): Promise<{ success: true; completedSlides: number } | { error: string }> {
  try {
    const { client, user } = await requireVerifiedSession();
    const { data, error } = await client.rpc("save_slide_progress", {
      p_lesson_id: lessonId,
      p_completed_slides: Math.max(0, Math.floor(completedSlides)),
    });
    if (error || !data || data.user_id !== user.id || data.lesson_id !== lessonId) {
      return { error: "No se pudo guardar la diapositiva alcanzada." };
    }
    return { success: true, completedSlides: Number(data.completed_slides) || 0 };
  } catch {
    return { error: "No se pudo guardar la diapositiva alcanzada." };
  }
}

/** Visionado guardado de los vídeos de una lección: id de YouTube → bits de segundos vistos. */
export async function getVideoProgressAction(
  lessonId: string,
): Promise<Record<string, string>> {
  try {
    const { client, user } = await requireVerifiedSession();
    const { data, error } = await client
      .from("user_video_progress")
      .select("video_id, watched")
      .eq("user_id", user.id)
      .eq("lesson_id", lessonId);
    if (error || !data) return {};
    return Object.fromEntries(
      data
        .filter((row) => typeof row.watched === "string")
        .map((row) => [row.video_id as string, row.watched as string]),
    );
  } catch {
    return {};
  }
}

/** Token de la sesión actual, para el guardado final al cerrar o recargar la página. */
export async function getVideoSaveTokenAction(): Promise<string | null> {
  try {
    const { client } = await requireVerifiedSession();
    const { data } = await client.auth.getSession();
    return data.session?.access_token ?? null;
  } catch {
    return null;
  }
}

/**
 * Guardado final al cerrar o recargar la página: petición directa a la función de Supabase con `keepalive`,
 * que el navegador completa aunque la página se descargue (una acción normal se cortaría).
 */
export function saveVideoProgressOnUnload(
  input: { lessonId: string; videoId: string; durationSeconds: number; watchedBits: string },
  accessToken: string,
): void {
  try {
    const { url, publishableKey } = getSupabasePublicEnv();
    void fetch(`${url}/rest/v1/rpc/save_video_progress`, {
      method: "POST",
      keepalive: true,
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_lesson_id: input.lessonId,
        p_video_id: input.videoId,
        p_duration_seconds: input.durationSeconds,
        p_watched: input.watchedBits,
      }),
    }).catch(() => {});
  } catch {
    // Sin configuración pública de Supabase: no hay guardado final.
  }
}

/** Guarda (uniendo con lo ya guardado) los segundos vistos de un vídeo de la lección. */
export async function saveVideoProgressAction(input: {
  lessonId: string;
  videoId: string;
  durationSeconds: number;
  watchedBits: string;
}): Promise<{ success: true; watchedSeconds: number } | { error: string }> {
  try {
    const { client } = await requireVerifiedSession();
    const { data, error } = await client.rpc("save_video_progress", {
      p_lesson_id: input.lessonId,
      p_video_id: input.videoId,
      p_duration_seconds: input.durationSeconds,
      p_watched: input.watchedBits,
    });
    if (error || !data) {
      return { error: "No se pudo guardar el visionado del vídeo." };
    }
    return { success: true, watchedSeconds: Number(data.watched_seconds) || 0 };
  } catch {
    return { error: "No se pudo guardar el visionado del vídeo." };
  }
}
