/**
 * SIS-11 — Auto flight: FMGS, FCU y autothrust.
 *
 * Reparto del 3-dic-2026: una lección por sistema. Diapositivas 5.8–5.11 de la antigua SIS-05,
 * sin cambios de texto. Fuente: FCOM 23MAR26 DSC-22_10 (Auto Flight - General).
 * Etapa 5 (3-dic-2026): 4 → 8 diapositivas (áreas SPD/MACH y vertical del FCU, FMA, flight director). No se repite:
 * llamadas MANAGE/PULL y los 10 s/45 s de las ventanas (SOP-01), EXPEDITE (SOP-06), enganche y desconexión del AP y del
 * A/THR, protecciones, FPD/bird (SOP-09), FMA como regla de oro (INT-03), escala de velocidad (SIS-02).
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Sustituye a CTA-5. Fuentes: FCOM 23MAR26 DSC-70 (Engines, solo bloques CFM56-5B / grupo de la variante de referencia o ALL),
 * DSC-22_10 (Auto Flight - General) y DSC-34-NAV (ADIRS, GPS, Radio Nav). La variante de cada figura se ha
 * comprobado con `scratch/fcom_fig_applic.py`; en la figura del sistema de combustible del motor se ha tapado la
 * nota de tipo de avión y en la de sintonía de radioayudas se han eliminado GLS, MLS y ADF.
 * Sin repetir: arranque, ignición y FADEC en el arranque están en SOP-04; EGPWS y TCAS, en SOP-14; las palancas
 * de empuje desde la filosofía, en INT-01. Sin equipos opcionales (tercera MCDU, ADF, GLS/MLS, RMP3).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-11";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795637001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis5_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_11_BASE_SLIDES: MccSlideSpec[] = [
  // ── B. Auto flight (ATA 22) ──────────────────────────────────────────────
  {
    comment: "SLIDE SIS-11.1: FMGS architecture",
    eyebrow: EYEBROW,
    title: "11.1 FMGS: componentes y funciones",
    subtitle: "ATA 22 · Auto Flight - General",
    leftPct: 50,
    leftTitle: "FMGS (DSC-22_10-10)",
    rightTitle: "SYSTEM INTERFACE DIAGRAM",
    image: fig("afs_architecture"),
    imageAlt: "FMGS system interface diagram: FMGC with FM and FG parts, FAC, FCU, MCDU and peripherals",
    sourceRef: src("DSC-22_10-10 Description / DSC-22_10-20 System Interface Diagram"),
    cards: [
      {
        heading: "Components",
        paragraph:
          "Two Flight Management Guidance Computers (FMGC), two Multipurpose Control and Display Units (MCDU), one Flight Control Unit (FCU) and two Flight Augmentation Computers (FAC).",
      },
      {
        heading: "Each FMGC is divided into two main parts",
        bullets: [
          "Flight Management (FM): navigation and management of navigation radios · management of flight planning · prediction and optimization of performance · display management.",
          "Flight Guidance (FG): Autopilot (AP) command · Flight Director (FD) command · Autothrust (A/THR) command.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-11.2: FMGS modes of operation",
    eyebrow: EYEBROW,
    title: "11.2 Modos del FMGS: dual, independiente y single",
    subtitle: "ATA 22 · FMGS Modes of Operation",
    leftPct: 55,
    leftTitle: "FMGS MODES OF OPERATION (DSC-22_10-30)",
    rightTitle: "FMGC 1 / FMGC 2",
    image: fig("fmgc_master"),
    imageAlt: "FMGC 1 and FMGC 2 linked by a crosstalk bus, each with its MCDU",
    sourceRef: src("DSC-22_10-30 FMGS Modes of Operation"),
    cards: [
      {
        heading: "Three modes",
        bullets: [
          "Dual mode (the normal mode): the two FMGCs are synchronized; each performs its own computations and exchanges data with the other through a crosstalk bus. All data inserted into any MCDU is transferred to both FMGCs.",
          "Independent mode: degraded mode selected automatically under specific abnormal conditions (e.g. different database validity on both FMGCs). Each FMGC is controlled by its associated MCDU.",
          "Single mode: using one FMGC only.",
        ],
      },
      {
        heading: "Master FMGC logic",
        bullets: [
          "If one autopilot (AP) is engaged, the related FMGC is master: it uses the onside FD for guidance, it controls the A/THR and it controls the FMA 1 and 2.",
          "If two APs are engaged, FMGC1 is master.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-11.3: FCU",
    eyebrow: EYEBROW,
    title: "11.3 FCU: guiado seleccionado y gestionado",
    subtitle: "ATA 22 · Flight Control Unit",
    leftPct: 52,
    leftTitle: "FCU — GUIDANCE & LATERAL CONTROL (DSC-22_10-40-20)",
    rightTitle: "FCU — LATERAL CONTROL AREA",
    image: fig("fcu_lateral"),
    imageAlt: "FCU lateral control area: HDG/TRK window, managed lateral dot, HDG/TRK selector knob and LOC pushbutton",
    sourceRef: src("DSC-22_10-40-20 FCU"),
    cards: [
      {
        heading: "Managed vs selected guidance",
        bullets: [
          "Managed guidance (target quantities from the FMGS): the FCU windows display dashes and the white dots next to those windows light up.",
          "Selected guidance (target quantities entered by the flight crew): the windows display the selected numbers and the white dots do not light up.",
        ],
      },
      {
        heading: "Lateral control area",
        bullets: [
          "HDG/TRK knob: display range between 0 ° and 359 ° (1 ° per click).",
          "HDG V/S – TRK FPA pb: selects HDG (associated with V/S) or TRK (associated with FPA); displays or deletes the Flight Path Vector (FPV) on the PFD.",
          "LOC pb: pushing this pushbutton arms, engages, or disengages the LOC mode.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-11.4: FCU description and SPD/MACH control area",
    eyebrow: EYEBROW,
    title: "11.4 FCU: mandos y área de velocidad",
    subtitle: "ATA 22 · Flight Control Unit",
    leftPct: 50,
    leftTitle: "FCU — SPEED/MACH CONTROL AREA (DSC-22_10-40-20)",
    rightTitle: "FCU — SPEED/MACH CONTROL AREA",
    image: fig("fcu_speed"),
    imageAlt: "FCU speed/Mach control area: SPD/MACH window, managed speed dot, SPD/MACH pushbutton and selector knob",
    sourceRef: src("DSC-22_10-40-20 FCU"),
    cards: [
      {
        heading: "Flight Control Unit",
        paragraph:
          "The FCU is located on the glareshield and is constituted of three control panels: one for the automatic flight controls and two for the Electronic Flight Instrument System (EFIS). The FCU has two channels, each of which can independently command the central control panel. If one channel fails, the other channel can control all the functions.",
      },
      {
        heading: "Four knobs",
        bullets: [
          "SPD-MACH · HDG-TRK · ALT · V/S-FPA: the knobs can be rotated, pushed in, and pulled out.",
          "The altitude window always displays an altitude selected by the flight crew (never dashes).",
        ],
      },
      {
        heading: "SPD/MACH knob and pb",
        bullets: [
          "Display range: between 100 and 399 kt for speed, between 0.01 and 0.99 for Mach number. One rotation of the knob corresponds to approximately 32 kt or M 0.32.",
          "SPD/MACH pb: pushing this pushbutton changes the SPD target to the corresponding MACH target and vice versa.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-11.5: FCU vertical control area",
    eyebrow: EYEBROW,
    title: "11.5 FCU: área vertical",
    subtitle: "ATA 22 · Flight Control Unit",
    leftPct: 52,
    leftTitle: "FCU — VERTICAL CONTROL AREA (DSC-22_10-40-20)",
    rightTitle: "FCU — VERTICAL CONTROL AREA",
    // Auditoría 4-dic: METRIC ALT no instalado (GEN-IFIT «No»): rótulo y flecha quitados, pulsador atenuado.
    image: `${IMG_BASE}/fcom_a320_sis5_fcu_vertical.webp?v=1795800001`,
    imageAlt: "FCU vertical control area: altitude window, altitude selector knob, EXPED and APPR pushbuttons, V/S or FPA window and knob",
    sourceRef: src("DSC-22_10-40-20 FCU"),
    cards: [
      {
        heading: "Altitude knob (inner and outer)",
        paragraph:
          "Display range: 100 to 49 000 ft. The outer knob has two positions, 100 and 1000; the inner knob sets the altitude in the FCU window in increments of 100 or 1 000 ft, depending upon the position of the outer knob.",
      },
      {
        heading: "V/S or FPA knob",
        bullets: [
          "Range (V/S): –6 000 to +6 000 ft/min, 2 clicks = 100 ft/min. Range (FPA): –9.9 ° to +9.9 °, 1 click = 0.1 °.",
          "If not in V/S or FPA mode (window dashed), turning the knob preselects a target; if the mode is not engaged within 45 s, the preselected value is cancelled and the dashes reappear.",
          "Pushing the knob commands an immediate level-off: V/S or FPA mode engages with a target of zero; when the aircraft V/S or FPA becomes zero, the FMA displays V/S = 0.",
        ],
      },
      {
        heading: "APPR pb",
        paragraph:
          "Arms, disarms, engages, or disengages the approach modes: LOC and G/S modes, if an ILS approach is selected in the active F-PLN; APP NAV-FINAL modes, if a non precision approach is selected in the active F-PLN.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-11.6: Autothrust and thrust levers",
    eyebrow: EYEBROW,
    title: "11.6 Autothrust y palancas de empuje",
    subtitle: "ATA 22 · Autothrust",
    leftPct: 45,
    leftTitle: "MANUAL / AUTOTHRUST MODE (DSC-70-30-40)",
    rightTitle: "A/THR AND THRUST LEVERS",
    image: fig("athr_levers"),
    imageAlt: "A/THR active range on the thrust lever sector, A/THR pushbutton on the FCU and FMA indication",
    sourceRef: src("DSC-70-30-40 Thrust Control / DSC-22_10-40 Thrust Levers"),
    cards: [
      {
        heading: "Manual mode",
        paragraph:
          "The engines are in the manual mode provided the A/THR function is not armed, or armed and not active (thrust lever not in the A/THR operating range and no alpha floor).",
      },
      {
        heading: "Autothrust mode",
        paragraph:
          "In the autothrust mode (A/THR function active), the FMGC computes the thrust which is limited to the value corresponding to the thrust lever position (unless the alpha-floor mode is activated).",
      },
    ],
    alert: {
      level: "NOTE",
      text: "A/THR active range: from IDLE (0) up to CL with both engines operating, or up to MCT with one engine inoperative. FMA displays A/THR in blue when armed and in white when active.",
    },
  },
  {
    comment: "SLIDE SIS-11.7: FMA layout",
    eyebrow: EYEBROW,
    title: "11.7 FMA: columnas y estado de enganche",
    subtitle: "ATA 22 · Flight Mode Annunciator",
    leftPct: 50,
    leftTitle: "FMA DISPLAY (DSC-22_30-80-20)",
    rightTitle: "FMA — COLUMNS AND LINES",
    image: fig("fma_layout"),
    imageAlt: "FMA on the upper part of the PFD: A/THR modes, vertical and lateral modes, approach capability and minimums, AP/FD/A/THR engagement status and special messages",
    sourceRef: src("DSC-22_30-80-20 FMA Display / DSC-22_30-20-50 FD Disengagement Annunciation"),
    cards: [
      {
        heading: "The FMA is located on the upper part of the PFD and displays",
        bullets: [
          "A/THR messages and modes · AP/FD modes (vertical, lateral, common) · approach and landing capability · AP, FD, and A/THR engagement status · special messages.",
          "A white box appears for 10 s around the annunciation of an A/THR or AP/FD mode engagement, of the approach and landing capability (or its change), and of an AP, FD, or A/THR engagement status change.",
          "Special messages priority: F/CTL messages first, then vertical FMS messages, then EFIS reconfiguration messages.",
        ],
      },
      {
        heading: "FD status (column 5, line 2)",
        bullets: [
          "1 FD 2: FD1 and FD2 engaged. 1FD- if FD2 is disengaged, -FD2 if FD1 is disengaged (the FD pb goes off and the FD symbol no longer appears on the associated PFD).",
          "If one FD fails, all FD pb remain on and both PFDs display the guidance orders from the remaining FD: 1FD1 if FD2 fails, or 2FD2 if FD1 fails.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-11.8: Flight director symbology",
    eyebrow: EYEBROW,
    title: "11.8 Flight director: barras y desconexión",
    subtitle: "ATA 22 · Flight Director",
    leftPct: 52,
    leftTitle: "FD SYMBOLOGY · FD DISENGAGEMENT (DSC-22_30-20)",
    rightTitle: "PFD — FD BARS AND YAW BAR",
    image: fig("fd_bars"),
    imageAlt: "PFD with the green FD crossed bars and, close to the ground, the green yaw bar",
    sourceRef: src("DSC-22_30-20 Flight Director / DSC-31-40 Guidance"),
    cards: [
      {
        heading: "Display (FDs engaged, HDG V/S reference)",
        bullets: [
          "Roll bar: when a lateral mode is engaged. Pitch bar: after liftoff, when a vertical mode is engaged. Both bars are green.",
          "Yaw bar (green) replaces the roll bar below 30 ft radio height if a localizer signal is available: takeoff in RWY mode, landing in FLARE and ROLL OUT modes.",
          "In TRK-FPA mode, the FPD replaces both FD bars. The pitch bar disappears in ROLL OUT.",
        ],
      },
      {
        heading: "Flashing and disengagement",
        bullets: [
          "The pitch (roll) bar flashes for 10 s and remains steady after an automatic reversion to V/S or FPA (HDG or TRACK) mode, or when the crew engages the FD with all APs and FDs previously disengaged.",
          "If all FDs disengage while no AP is engaged, the lateral and vertical modes disengage and the A/THR reverts to (or remains in) SPEED or MACH mode.",
          "If the guidance orders are not available while the FD is engaged, a FD flag appears on the PFD and the FD bars disappear.",
        ],
      },
    ],
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const SIS_11_SLIDES = insertVideoSlides(SIS_11_BASE_SLIDES, [
  { after: "11.7", suffix: "b", title: "Vídeo: lectura del FMA", video: { youtubeId: "dPE9pgZ1dEY", title: "A320 Flight Mode Annunciator MADE EASY", channel: "Captain SQ", durationSeconds: 862 } },
]);

export const MCC_SIS_11: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000212",
  course_id: MCC_COURSE_ID,
  title: "SIS-11. Auto flight: FMGS, FCU y autothrust",
  slug: "sis-11-auto-flight",
  sequence_order: 28,
  lesson_order: 28,
  min_seconds: mccLessonMinSeconds(SIS_11_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_11_SLIDES),
};

export const SIS_11_SLIDE_COUNT = SIS_11_SLIDES.length;
