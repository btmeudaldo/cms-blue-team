import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import {
  MCC_COURSE_ID,
  MCC_COURSE_SLUG,
  MCC_COURSE_TITLE,
  MCC_COURSE_DESCRIPTION,
  MCC_COURSE_IMAGE_URL,
  MCC_LESSONS,
} from "../src/features/learning/content/mcc-course-data.ts";
import { mccMinSeconds } from "../src/features/learning/content/mcc/slide-builder.ts";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

/*
 * Opciones:
 *   --only=slug1,slug2  Sube solo esas lecciones (contenido completo). Al resto de lecciones del
 *                       curso que ya existan en Supabase solo se les actualiza el orden y módulo
 *                       (sequence_order / lesson_order / module_title), nunca el contenido. No toca la fila del curso.
 *   --order-only        Solo actualiza sequence_order, lesson_order y module_title de las lecciones
 *                       existentes del curso sin modificar content_html, min_seconds ni word_count.
 *   --private           Las lecciones que aún no existen en Supabase se crean con todas sus
 *                       diapositivas privadas (solo las ve el superadmin), y en las que ya existen
 *                       las diapositivas nuevas (sin equivalente remoto) también se crean privadas.
 *   --dry-run           Muestra lo que haría sin escribir nada.
 */
const args = process.argv.slice(2);
const onlyArg = args.find((a) => a.startsWith("--only="));
const ONLY_SLUGS = onlyArg ? onlyArg.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean) : null;
const ORDER_ONLY = args.includes("--order-only");
const FORCE_PRIVATE_NEW = args.includes("--private");
const DRY_RUN = args.includes("--dry-run");
const FORCE_LAYOUT = args.includes("--force-layout");

if (ONLY_SLUGS && ORDER_ONLY) {
  console.error("❌ No puedes combinar --only y --order-only.");
  process.exit(1);
}

if (ONLY_SLUGS) {
  const unknown = ONLY_SLUGS.filter((s) => !MCC_LESSONS.some((l) => l.slug === s));
  if (unknown.length) {
    console.error(`❌ Slugs desconocidos en --only: ${unknown.join(", ")}`);
    process.exit(1);
  }
}

/** Reordena (en 2 fases para evitar colisiones de índice único) y sincroniza module_title sin tocar contenido. */
async function reorderExistingLessons(selectedIds) {
  const others = MCC_LESSONS.filter((l) => !selectedIds.has(l.id));
  const { data: remote, error } = await supabase
    .from("lessons")
    .select("id, slug, sequence_order, lesson_order, module_title")
    .eq("course_id", MCC_COURSE_ID);
  if (error) throw error;
  const remoteById = new Map((remote ?? []).map((r) => [r.id, r]));

  const existingTargets = others.filter((l) => remoteById.has(l.id));
  const orderChanges = existingTargets.filter((l) => {
    const r = remoteById.get(l.id);
    const targetLessonOrder = l.lesson_order ?? l.sequence_order;
    return r.sequence_order !== l.sequence_order || r.lesson_order !== targetLessonOrder;
  });

  // Fase 1: desplazar todas las lecciones que cambian de orden a posiciones temporales (+10000).
  const TEMP_OFFSET = 10000;
  for (const l of orderChanges) {
    const tempOrder = TEMP_OFFSET + l.sequence_order;
    const tempLessonOrder = TEMP_OFFSET + (l.lesson_order ?? l.sequence_order);
    if (DRY_RUN) continue;
    const { error: tmpErr } = await supabase
      .from("lessons")
      .update({ sequence_order: tempOrder, lesson_order: tempLessonOrder })
      .eq("id", l.id);
    if (tmpErr) throw tmpErr;
  }

  // Fase 2: escribir orden definitivo y module_title actualizado.
  let updatedCount = 0;
  for (const l of existingTargets) {
    const r = remoteById.get(l.id);
    const targetOrder = l.sequence_order;
    const targetLessonOrder = l.lesson_order ?? l.sequence_order;
    const targetModuleTitle = l.module_title ?? null;
    const orderChanged = r.sequence_order !== targetOrder || r.lesson_order !== targetLessonOrder;
    const moduleChanged = (r.module_title ?? null) !== targetModuleTitle;
    if (!orderChanged && !moduleChanged) continue;

    updatedCount += 1;
    console.log(
      `↕️  ${l.slug}: orden ${r.sequence_order} → ${targetOrder} | módulo: ${targetModuleTitle ?? "—"}`,
    );
    if (DRY_RUN) continue;
    const { error: upErr } = await supabase
      .from("lessons")
      .update({
        sequence_order: targetOrder,
        lesson_order: targetLessonOrder,
        module_title: targetModuleTitle,
      })
      .eq("id", l.id);
    if (upErr) throw upErr;
  }

  if (!updatedCount) console.log("↕️  No hay lecciones que reordenar ni actualizar de módulo.");
}

async function seedMCC() {
  console.log(
    `🚀 Sincronizando curso APS MCC en Supabase...${DRY_RUN ? " (DRY RUN: no se escribe nada)" : ""}`,
  );

  if (ORDER_ONLY) {
    console.log("📌 Modo --order-only: solo se actualizan sequence_order, lesson_order y module_title.");
    await reorderExistingLessons(new Set());
    console.log("\n🎉 Orden y módulos sincronizados sin modificar el contenido ni la visibilidad.");
    return;
  }

  const lessonsToUpload = ONLY_SLUGS ? MCC_LESSONS.filter((l) => ONLY_SLUGS.includes(l.slug)) : MCC_LESSONS;

  if (ONLY_SLUGS) {
    console.log(`📌 Solo se suben: ${ONLY_SLUGS.join(", ")} (la fila del curso no se toca).`);
    await reorderExistingLessons(new Set(lessonsToUpload.map((l) => l.id)));
  } else {
    await upsertCourse();
  }

  await upsertLessons(lessonsToUpload);

  console.log(
    `\n🎉 Curso APS MCC sincronizado (sin matriculación automática masiva: matricular alumnos desde Admin/Instructor).`,
  );
}

async function upsertCourse() {
  if (DRY_RUN) {
    console.log(`📝 Se actualizaría la fila del curso ${MCC_COURSE_SLUG}.`);
    return;
  }
  const { error: courseError } = await supabase.from("courses").upsert(
    {
      id: MCC_COURSE_ID,
      title: MCC_COURSE_TITLE,
      slug: MCC_COURSE_SLUG,
      description: MCC_COURSE_DESCRIPTION,
      image_url: MCC_COURSE_IMAGE_URL,
    },
    { onConflict: "id" }
  );

  if (courseError) {
    console.error("❌ Error upserting course:", courseError);
    process.exit(1);
  }
  console.log(`✅ Curso APS MCC registrado: ${MCC_COURSE_TITLE}`);
}

async function upsertLessons(lessons) {
  for (const lesson of lessons) {
    let contentToSave = lesson.content_html;
    let existsRemotely = false;

    // Preservar visibilidad configurada desde la interfaz si ya existe en Supabase
    try {
      const { data: dbLesson } = await supabase
        .from("lessons")
        .select("content_html")
        .eq("id", lesson.id)
        .maybeSingle();

      existsRemotely = Boolean(dbLesson);
      if (dbLesson && dbLesson.content_html) {
        if (!DRY_RUN) {
          const backupDir = path.join(process.cwd(), "scratch", "backups");
          fs.mkdirSync(backupDir, { recursive: true });
          const stamp = new Date().toISOString().replace(/[:.]/g, "-");
          fs.writeFileSync(
            path.join(backupDir, `${lesson.slug}_${stamp}.html`),
            dbLesson.content_html,
            "utf8",
          );
        }

        const pagebreakRegex = /(?:<!--\s*(?:pagebreak|slidebreak|page-break|slide-break)\s*-->)/gi;
        const remoteSlides = dbLesson.content_html.split(pagebreakRegex);
        const localSlides = contentToSave.split(pagebreakRegex);

        const extractSlideKey = (slideText, index) => {
          const commentMatch = slideText.match(/<!--\s*SLIDE\s+([0-9.]+)/i);
          if (commentMatch) return commentMatch[1].trim();
          // Incluye la letra de las diapositivas intercaladas («2.1b»), para no confundirlas con la 2.1.
          const headingMatch = slideText.match(/<h[1-4][^>]*>\s*([0-9]+(?:\.[0-9]+)*[a-z]?)\b/i);
          if (headingMatch) return headingMatch[1].trim();
          return `index_${index}`;
        };

        const extractLeftPct = (slideText) => {
          const m = slideText.match(/data-left-pct=["'](\d{1,3})["']/i);
          if (!m) return null;
          const n = Number(m[1]);
          return Number.isInteger(n) && n >= 15 && n <= 85 ? n : null;
        };

        const applyLeftPct = (slideText, leftPct) => {
          const rightPct = 100 - leftPct;
          return slideText
            .replace(/data-left-pct=["']\d{1,3}["']/i, `data-left-pct="${leftPct}"`)
            .replace(/--col-left:\s*\d{1,3}fr;\s*--col-right:\s*\d{1,3}fr;/i, `--col-left: ${leftPct}fr; --col-right: ${rightPct}fr;`)
            .replace(/grid-template-columns:\s*minmax\(0px,\s*\d{1,3}fr\)\s*minmax\(0px,\s*\d{1,3}fr\)\s*!important;/i, `grid-template-columns: minmax(0px, ${leftPct}fr) minmax(0px, ${rightPct}fr) !important;`);
        };

        const extractImgVersionByFile = (slideText) => {
          const map = new Map();
          for (const m of slideText.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) {
            const raw = m[1];
            const clean = raw.split("?")[0].split("/").pop();
            const q = raw.match(/\?v=(\d+)/i);
            if (clean && q) map.set(clean, raw);
          }
          return map;
        };

        const isSlidePrivate = (slideText) => {
          return (
            /data-slide-visibility=["'](?:private|only-me)["']/i.test(slideText) ||
            /class=["'][^"']*\bslide-private\b[^"']*["']/i.test(slideText)
          );
        };

        const setSlidePrivateAttr = (slideText) => {
          if (isSlidePrivate(slideText)) return slideText;
          if (/<div[^>]*class=["'][^"']*lesson-slide-container/i.test(slideText)) {
            return slideText.replace(
              /(<div[^>]*class=["'][^"']*lesson-slide-container[^"']*)/i,
              '$1 data-slide-visibility="private"'
            );
          }
          return slideText.replace(/^(\s*<[a-zA-Z0-9\-]+)/i, '$1 data-slide-visibility="private"');
        };

        const setSlidePublicAttr = (slideText) => {
          return slideText
            .replace(/\s*data-slide-visibility=["'][^"']*["']/gi, "")
            .replace(/\b(?:slide-private)\b/gi, "");
        };

        const remoteMetaMap = new Map();
        remoteSlides.forEach((rSlide, rIdx) => {
          const key = extractSlideKey(rSlide, rIdx);
          const meta = {
            vis: isSlidePrivate(rSlide) ? "private" : "public",
            leftPct: extractLeftPct(rSlide),
            imgVersions: extractImgVersionByFile(rSlide),
          };
          remoteMetaMap.set(key, meta);
          remoteMetaMap.set(`index_${rIdx}`, meta);
        });

        const mergedSlides = localSlides.map((lSlide, lIdx) => {
          const key = extractSlideKey(lSlide, lIdx);
          // Solo se empareja por posición si la diapositiva no tiene número propio: una diapositiva numerada
          // sin equivalente remoto (p. ej. una intercalada «2.1b») es nueva y no hereda la visibilidad de otra.
          const remoteMeta = key.startsWith("index_")
            ? remoteMetaMap.get(`index_${lIdx}`)
            : remoteMetaMap.get(key);
          const remoteVis = remoteMeta?.vis;
          // Con --private, una diapositiva sin equivalente remoto (nueva) se crea privada.
          const finalVis =
            remoteVis !== undefined
              ? remoteVis
              : FORCE_PRIVATE_NEW || isSlidePrivate(lSlide)
                ? "private"
                : "public";
          let nextSlide = finalVis === "private" ? setSlidePrivateAttr(lSlide) : setSlidePublicAttr(lSlide);
          if (!FORCE_LAYOUT && remoteMeta?.leftPct !== null && remoteMeta?.leftPct !== undefined) {
            nextSlide = applyLeftPct(nextSlide, remoteMeta.leftPct);
          }
          if (remoteMeta?.imgVersions?.size) {
            nextSlide = nextSlide.replace(/(<img[^>]+src=["'])([^"']+)(["'])/gi, (full, pre, src, post) => {
              if (/\?v=\d+/i.test(src)) return full;
              const cleanFile = src.split("?")[0].split("/").pop();
              const versioned = cleanFile ? remoteMeta.imgVersions.get(cleanFile) : null;
              return versioned ? `${pre}${versioned}${post}` : full;
            });
          }
          return nextSlide;
        });

        contentToSave = mergedSlides.join("\n\n<!-- pagebreak -->\n\n");
      }
    } catch (e) {
      console.warn("No se pudo verificar visibilidad previa en Supabase:", e);
    }

    if (FORCE_PRIVATE_NEW && !existsRemotely) {
      const pagebreakRegex = /(?:<!--\s*(?:pagebreak|slidebreak|page-break|slide-break)\s*-->)/gi;
      contentToSave = contentToSave
        .split(pagebreakRegex)
        .map((slide) =>
          /data-slide-visibility=/i.test(slide)
            ? slide
            : slide.replace(
                /(<div[^>]*class=["'][^"']*lesson-slide-container[^"']*["'])/i,
                '$1 data-slide-visibility="private"',
              ),
        )
        .join("\n\n<!-- pagebreak -->\n\n");
    }

    const slides = contentToSave.split(/<!--\s*pagebreak\s*-->/gi);
    const isPrivateSlide = (s) => /data-slide-visibility=["']private["']/i.test(s);
    const privateCount = slides.filter(isPrivateSlide).length;
    // Si la lección mezcla diapositivas públicas y ocultas (p. ej. vídeos pendientes del HT), el alumno solo ve
    // las públicas: su tiempo mínimo se calcula con ellas para no repartir el de las ocultas entre las visibles.
    const publicSlides = slides.filter((s) => !isPrivateSlide(s));
    const publicVideoSeconds = publicSlides.reduce(
      (sum, s) => sum + [...s.matchAll(/data-video-seconds=["'](\d+)["']/gi)].reduce((t, m) => t + Number(m[1]), 0),
      0,
    );
    const minSecondsToSave =
      privateCount > 0 && publicSlides.length > 0
        ? mccMinSeconds(publicSlides.length, publicVideoSeconds)
        : lesson.min_seconds;
    console.log(
      `${DRY_RUN ? "📝 Se guardaría" : "💾 Guardando"}: ${lesson.slug} (orden ${lesson.sequence_order}, ${slides.length} diapositivas, ${privateCount} privadas, ${existsRemotely ? "actualización" : "nueva"}, min_seconds ${minSecondsToSave}${minSecondsToSave !== lesson.min_seconds ? ` (solo públicas; con todas: ${lesson.min_seconds})` : ""})`,
    );
    if (DRY_RUN) continue;

    const wordCount = contentToSave
      .replace(/<[^>]*>/g, " ")
      .split(/\s+/)
      .filter(Boolean).length;

    const { error: lessonError } = await supabase.from("lessons").upsert(
      {
        id: lesson.id,
        course_id: lesson.course_id,
        title: lesson.title,
        slug: lesson.slug,
        sequence_order: lesson.sequence_order,
        lesson_order: lesson.lesson_order ?? lesson.sequence_order,
        module_title: lesson.module_title ?? null,
        content_html: contentToSave,
        word_count: wordCount,
        min_seconds: minSecondsToSave,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );

    if (lessonError) {
      console.error(`❌ Error en lección ${lesson.slug}:`, lessonError);
    } else {
      console.log(`✅ Lección guardada: ${lesson.title}`);
    }
  }
}

seedMCC().catch((err) => {
  console.error(err);
  process.exit(1);
});
