import type { CourseDocumentationItem } from "@/features/learning/content/c172-course-data";
import type { MccLesson } from "./mcc/slide-builder.ts";
import { applyBlockPacing, mccBlockTargetSeconds } from "./mcc/slide-builder.ts";
import { MCC_INT_01 } from "./mcc/int-01.ts";
import { MCC_INT_02 } from "./mcc/int-02.ts";
import { MCC_INT_03 } from "./mcc/int-03.ts";
import { MCC_SOP_01 } from "./mcc/sop-01.ts";
import { MCC_SOP_02 } from "./mcc/sop-02.ts";
import { MCC_SOP_03 } from "./mcc/sop-03.ts";
import { MCC_SOP_04 } from "./mcc/sop-04.ts";
import { MCC_SOP_05 } from "./mcc/sop-05.ts";
import { MCC_SOP_06 } from "./mcc/sop-06.ts";
import { MCC_SOP_07 } from "./mcc/sop-07.ts";
import { MCC_SOP_08 } from "./mcc/sop-08.ts";
import { MCC_SOP_09 } from "./mcc/sop-09.ts";
import { MCC_SOP_10 } from "./mcc/sop-10.ts";
import { MCC_SOP_11 } from "./mcc/sop-11.ts";
import { MCC_SOP_12 } from "./mcc/sop-12.ts";
import { MCC_SOP_13 } from "./mcc/sop-13.ts";
import { MCC_SOP_14 } from "./mcc/sop-14.ts";
import { MCC_SIS_01 } from "./mcc/sis-01.ts";
import { MCC_SIS_02 } from "./mcc/sis-02.ts";
import { MCC_SIS_03 } from "./mcc/sis-03.ts";
import { MCC_SIS_04 } from "./mcc/sis-04.ts";
import { MCC_SIS_05 } from "./mcc/sis-05.ts";
import { MCC_SIS_06 } from "./mcc/sis-06.ts";
import { MCC_SIS_07 } from "./mcc/sis-07.ts";
import { MCC_SIS_08 } from "./mcc/sis-08.ts";
import { MCC_SIS_09 } from "./mcc/sis-09.ts";
import { MCC_SIS_10 } from "./mcc/sis-10.ts";
import { MCC_SIS_11 } from "./mcc/sis-11.ts";
import { MCC_SIS_12 } from "./mcc/sis-12.ts";
import { MCC_SIS_13 } from "./mcc/sis-13.ts";
import { MCC_VAAF_T1 } from "./mcc/vaaf-t1.ts";
import { MCC_VAAF_T2 } from "./mcc/vaaf-t2.ts";
import { MCC_VAAF_T3 } from "./mcc/vaaf-t3.ts";
import { MCC_VAAF_T4 } from "./mcc/vaaf-t4.ts";
import { MCC_VAAF_T5 } from "./mcc/vaaf-t5.ts";
import { MCC_VAAF_T6 } from "./mcc/vaaf-t6.ts";
import { MCC_CRM_01 } from "./mcc/crm-01.ts";
import { MCC_CRM_02 } from "./mcc/crm-02.ts";
import { MCC_CRM_03 } from "./mcc/crm-03.ts";
import { MCC_CRM_04 } from "./mcc/crm-04.ts";
import { MCC_CRM_05 } from "./mcc/crm-05.ts";
import { MCC_CRM_06 } from "./mcc/crm-06.ts";
import { MCC_CRM_07 } from "./mcc/crm-07.ts";
import { MCC_CRM_08 } from "./mcc/crm-08.ts";
import { MCC_CRM_09 } from "./mcc/crm-09.ts";
import { MCC_CRM_10 } from "./mcc/crm-10.ts";
import { MCC_CRM_11 } from "./mcc/crm-11.ts";
import { MCC_CRM_12 } from "./mcc/crm-12.ts";
import { MCC_CRM_13 } from "./mcc/crm-13.ts";
import { MCC_CRM_14 } from "./mcc/crm-14.ts";
import { MCC_EOA_01 } from "./mcc/eoa-01.ts";
import { MCC_EOA_02 } from "./mcc/eoa-02.ts";

export const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
export const MCC_COURSE_SLUG = "aps-mcc-a320";
export const MCC_COURSE_TITLE = "APS MCC Course — Airbus A320";
export const MCC_COURSE_DESCRIPTION =
  "APS MCC theoretical course (30 hours online + 5 hours in the classroom) based strictly on Annex 10 of the Training Manual, the A320 FCOM, APS MCC Procedures, Standard Callouts and the Performance Manual.";
export const MCC_COURSE_IMAGE_URL =
  "https://wkxylgsauhruoopclfwm.supabase.co/storage/v1/object/public/course-covers/fleet/mcc/entrol-a32-cover.webp?v=1795616500";
export const MCC_COURSE_REQUIRES_EXAM = false;

export const MCC_DOCUMENTATION: CourseDocumentationItem[] = [
  {
    category: "Training Manual",
    title: "Annex 10 — APS MCC Course (Syllabus and Progress Tests)",
    url: "#anexo-10-aps-mcc",
    badge: "Annex 10",
  },
  {
    category: "A320 Technical Documentation",
    title: "FCOM A320 — Systems, Procedures & Limitations",
    url: "#fcom-a320",
    badge: "FCOM",
  },
  {
    category: "Multi-Crew Operations",
    title: "PROCEDURES APS MCC & Standard Callouts",
    url: "#procedures-callouts",
    badge: "SOP",
  },
];

export { clampLeftPct } from "./mcc/slide-builder.ts";

/** Bloque de introducción (FCTM, filosofía Airbus): va antes de las SOP. */
export const MCC_INT_LESSONS: MccLesson[] = [MCC_INT_01, MCC_INT_02, MCC_INT_03];

/** Bloque de sistemas (SIS-01…13, una lección por sistema), basado en figuras y texto literal del FCOM. */
export const MCC_SIS_LESSONS: MccLesson[] = [
  MCC_SIS_01,
  MCC_SIS_02,
  MCC_SIS_03,
  MCC_SIS_04,
  MCC_SIS_05,
  MCC_SIS_06,
  MCC_SIS_07,
  MCC_SIS_08,
  MCC_SIS_09,
  MCC_SIS_10,
  MCC_SIS_11,
  MCC_SIS_12,
  MCC_SIS_13,
];

/** Bloque VAAF teórico (limitaciones, performance, planificación y UPRT). */
export const MCC_VAAF_LESSONS: MccLesson[] = [
  MCC_VAAF_T1,
  MCC_VAAF_T2,
  MCC_VAAF_T3,
  MCC_VAAF_T4,
  MCC_VAAF_T5,
  MCC_VAAF_T6,
];

/** Estructura vigente basada en el PDP Jan 2024, FCTM, FCOM y Performance Manual. */
export const MCC_PDP_LESSONS: MccLesson[] = [
  ...MCC_INT_LESSONS,
  MCC_SOP_01,
  MCC_SOP_02,
  MCC_SOP_03,
  MCC_SOP_04,
  MCC_SOP_05,
  MCC_SOP_06,
  MCC_SOP_07,
  MCC_SOP_08,
  MCC_SOP_09,
  MCC_SOP_10,
  MCC_SOP_11,
  MCC_SOP_12,
  MCC_SOP_13,
  MCC_SOP_14,
  ...MCC_SIS_LESSONS,
  ...MCC_VAAF_LESSONS,
];

/**
 * Bloque CRM y factores humanos (Anexo 10, 12 h de CRM; 10 h 17 min online, su parte proporcional de las 30 h).
 * Texto literal del CAA CAP 737 (2023) y objetivos EASA Part-FCL 100 KSA.
 */
export const MCC_CRM_LESSONS: MccLesson[] = [
  MCC_CRM_01,
  MCC_CRM_02,
  MCC_CRM_03,
  MCC_CRM_04,
  MCC_CRM_05,
  MCC_CRM_06,
  MCC_CRM_07,
  MCC_CRM_08,
  MCC_CRM_09,
  MCC_CRM_10,
  MCC_CRM_11,
  MCC_CRM_12,
  MCC_CRM_13,
  MCC_CRM_14,
];

/**
 * Bloque EOA (Anexo 10 §2.2.4, escenarios de operación de aerolínea): normativa oficial pública (EUR-Lex y EASA Easy
 * Access Rules), texto literal. Privado hasta la revisión del HT.
 */
export const MCC_EOA_LESSONS: MccLesson[] = [MCC_EOA_01, MCC_EOA_02];

/**
 * Lecciones que se siembran. Cada bloque del Anexo 10 se ajusta a su parte online (horas × 30/35):
 * CTA (INT + SOP + SIS) 15 h 26 min, VAAF 2 h 34 min, CRM 10 h 17 min y EOA 1 h 43 min (30 h en total).
 * Las constantes de cada lección conservan el tiempo «bruto» calculado por contenido.
 */
export const MCC_LESSONS: MccLesson[] = [
  ...applyBlockPacing(
    MCC_PDP_LESSONS.filter((l) => !MCC_VAAF_LESSONS.includes(l)),
    mccBlockTargetSeconds("CTA"),
  ),
  ...applyBlockPacing(MCC_VAAF_LESSONS, mccBlockTargetSeconds("VAAF")),
  ...applyBlockPacing(MCC_CRM_LESSONS, mccBlockTargetSeconds("CRM")),
  ...applyBlockPacing(MCC_EOA_LESSONS, mccBlockTargetSeconds("EOA")),
];
