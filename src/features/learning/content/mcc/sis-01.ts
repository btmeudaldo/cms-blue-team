/**
 * SIS-01 — Generalidades del avión.
 *
 * Reparto del 3-dic-2026: una lección por sistema. Diapositivas 1.1–1.4 de la antigua SIS-01,
 * sin cambios de texto. Fuente: FCOM 23MAR26 DSC-20 (Aircraft General).
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Sustituye a CTA-1. Fuentes: FCOM A320 DSC-20 (Aircraft General) y DSC-31 (Indicating/Recording
 * Systems), solo bloques aplicables a la variante de referencia (su grupo de aplicabilidad).
 *
 * Criterio de redacción: a la derecha, la figura del propio FCOM (imagen incrustada, sin cabecera ni
 * marcas); a la izquierda, el texto FCOM literal en inglés que la explica.
 * Correcciones respecto a CTA-1: altura 11.755 m y envergadura 34.1 m de la figura del FCOM; DUs de tubo
 * de rayos catódicos y DMC con canal EFIS y canal ECAM en esta variante; sin Golden Rules (ya en INT-03),
 * sin contenedores LD3 ni otros datos sin fuente. La clasificación de avisos, los botones del ECP y la
 * página STATUS están en SOP-11 y no se repiten.
 * Arquitectura: docs/mcc/08_ARQUITECTURA_PDP.md.
 */
import { MCC_MODULES, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-01";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795630001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_01_SLIDES: MccSlideSpec[] = [
  // ── A. Generalidades (ATA 20) ────────────────────────────────────────────
  {
    comment: "SLIDE SIS-01.1: Aircraft general and principal dimensions",
    eyebrow: EYEBROW,
    title: "1.1 Generalidades y dimensiones principales",
    subtitle: "ATA 20 · Aircraft General",
    leftPct: 45,
    leftTitle: "OVERVIEW (DSC-20-10)",
    rightTitle: "PRINCIPAL DIMENSIONS",
    image: fig("dimensions"),
    imageAlt: "Principal dimensions of the aircraft in top, side and front views",
    sourceRef: src("DSC-20-10 Overview / DSC-20-20 Principal Dimensions"),
    cards: [
      {
        heading: "Overview",
        bullets: [
          "The A320 is a subsonic, medium-range, civil transport aircraft.",
          "The aircraft has two high bypass turbofan engines mounted under the wings.",
          "The cockpit is designed for a two-member crew. It also has a place for 2 observers.",
          "The passenger seating layout may vary, depending on operating requirements.",
          "Two cargo compartments are under the cabin floor.",
        ],
      },
    ],
    table: {
      headers: ["Dimension (figure)", "Value"],
      rows: [
        ["Length", "37.57 m (123 ft 3 in)"],
        ["Wing span", "34.1 m (111 ft 10 in)"],
        ["Height", "11.755 m (38 ft 7 in)"],
        ["Wheel base", "12.64 m (41 ft 6 in)"],
        ["Wheel track", "7.59 m (24 ft 11 in)"],
      ],
    },
  },
  {
    comment: "SLIDE SIS-01.2: Ground service connections and panels",
    eyebrow: EYEBROW,
    title: "1.2 Conexiones de servicio en tierra",
    subtitle: "ATA 20 · Ground Service Connections",
    leftPct: 40,
    leftTitle: "GROUND SERVICE CONNECTIONS AND PANELS (DSC-20-20)",
    rightTitle: "GROUND SERVICE CONNECTIONS",
    image: fig("ground_service"),
    imageAlt: "Location of the ground service connections and panels",
    sourceRef: src("DSC-20-20 Ground Service Connections and Panels"),
    cards: [],
    table: {
      headers: ["#", "Connection / panel"],
      rows: [
        ["1", "Toilet servicing"],
        ["2", "Water filling and/or draining"],
        ["3", "Electrical ground power receptacle"],
        ["4", "LP ground air supply connector"],
        ["5", "HP ground air supply connector"],
        ["6", "Hydraulic"],
        ["7", "IDG oil filling"],
        ["8", "Engine oil filling"],
        ["9", "Refueling/defueling"],
        ["10", "Gravity filling panels"],
        ["11", "Refueling/defueling panel"],
        ["12", "APU oil filling"],
      ],
    },
  },
  {
    comment: "SLIDE SIS-01.3: Unpressurized compartments",
    eyebrow: EYEBROW,
    title: "1.3 Compartimentos no presurizados",
    subtitle: "ATA 20 · Unpressurized Compartments",
    leftPct: 40,
    leftTitle: "GENERAL ARRANGEMENT (DSC-20-20)",
    rightTitle: "UNPRESSURIZED AREAS",
    image: fig("unpressurized"),
    imageAlt: "Unpressurized areas: nose gear bay, air conditioning compartment, main gear bay and tail cone",
    sourceRef: src("DSC-20-20 General Arrangement / Unpressurized Compartments"),
    cards: [
      {
        heading: "General arrangement",
        paragraph:
          "This subchapter gives the principal aircraft dimensions, location of unpressurized areas, antennas, ground service connections, and ground maneuvering characteristics.",
      },
      {
        heading: "Unpressurized areas (figure)",
        bullets: ["Nose gear bay", "Air conditioning compartment", "Main gear bay", "Tail cone"],
      },
    ],
  },
  {
    comment: "SLIDE SIS-01.4: Taxiing and minimum turning radius",
    eyebrow: EYEBROW,
    title: "1.4 Rodaje: radio de giro mínimo",
    subtitle: "ATA 20 · Ground Handling",
    leftPct: 40,
    leftTitle: "TAXIING · 180° TURN (DSC-20-30)",
    rightTitle: "MINIMUM TURNING RADIUS",
    image: fig("taxiing"),
    imageAlt: "Minimum turning radius with steering angle 75 degrees and effective turn 70.2 degrees",
    sourceRef: src("DSC-20-30 Taxiing / 180 Degrees Turn on Runway"),
    cards: [
      {
        heading: "Theoretical center of turn for minimum turning radius",
        bullets: ["Slow continuous turning", "Symmetrical thrust", "No differential braking", "Dry surface."],
      },
      {
        heading: "180° turn on runway",
        paragraph:
          "With the recommended 180 ° turn technique, on dry runway, the approximate turn width is 24 m (79 ft) without margin. The flight crew should consider additional margin when the runway is wet or contaminated.",
      },
    ],
    table: {
      headers: ["", "Y", "A", "R3", "R4", "R5", "R6"],
      rows: [
        ["M", "4.5", "22.8", "13.6", "22.0", "18.3", "21.8"],
        ["FT", "15", "75", "44", "72", "60", "72"],
      ],
    },
  },
];

export const MCC_SIS_01: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000201",
  course_id: MCC_COURSE_ID,
  title: "SIS-01. Generalidades del avión",
  slug: "sis-01-generalidades-avion",
  sequence_order: 18,
  lesson_order: 18,
  min_seconds: mccLessonMinSeconds(SIS_01_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_01_SLIDES),
};

export const SIS_01_SLIDE_COUNT = SIS_01_SLIDES.length;
