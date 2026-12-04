/**
 * SIS-12 — Navegación: ADIRS, GPS y radioayudas.
 *
 * Reparto del 3-dic-2026: una lección por sistema. Diapositivas 5.12–5.15 de la antigua SIS-05,
 * sin cambios de texto. Fuente: FCOM 23MAR26 DSC-34-NAV.
 * Etapa 5 (3-dic-2026): 4 → 7 diapositivas (luces IR, IR MODE y ADR; RMP en modo NAV de reserva; instrumentos de
 * reserva convencionales del grupo de referencia). En el RMP se han atenuado GLS, MLS y LOAD (opcionales).
 * Criterio 4-dic (curso general, no de flota): los opcionales relevantes para el MCC se incluyen marcados
 * «opcional, si está instalado». Añadidos ADF/BFO en el RMP (12.6) e ISIS (12.8), que lleva el simulador Entrol A32.
 * No se repite: alineación del IRS (SOP-03, SIS-13), conmutación ATT HDG/AIR DATA (SIS-02), panel ATC/TCAS (SOP-14),
 * RETARD (SOP-08). Excluido por opcional: DDRMI.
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
const EYEBROW = "APS MCC · A320 · SIS-12";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795637001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis5_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_12_BASE_SLIDES: MccSlideSpec[] = [
  // ── C. Navegación (ATA 34) ───────────────────────────────────────────────
  {
    comment: "SLIDE SIS-12.1: ADIRS",
    eyebrow: EYEBROW,
    title: "12.1 ADIRS: datos de aire e inerciales",
    subtitle: "ATA 34 · ADIRS",
    leftPct: 52,
    leftTitle: "ADIRS (DSC-34-NAV-10-10)",
    rightTitle: "PROBES SCHEMATIC",
    image: fig("adirs"),
    imageAlt: "ADIRS probes schematic: pitot, static, AOA and TAT probes connected to ADIRU 1, 2 and 3",
    sourceRef: src("DSC-34-NAV-10-10 Description / Probes Schematic"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The ADIRS supplies temperature, anemometric, barometric and inertial parameters to the EFIS (PFD and ND) and to other user systems (FMGC, FADEC, ELAC, SEC, FAC, FWC, SFCC, ATC, GPWS, CFDIU, CPC).",
      },
      {
        heading: "Three identical ADIRUs, each divided in two parts",
        bullets: [
          "The ADR part (Air Data Reference): barometric altitude, airspeed, Mach, angle of attack, temperature and overspeed warnings.",
          "The IR part (Inertial Reference): attitude, flight path vector, track, heading, accelerations, angular rates, ground speed and aircraft position.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "ADIRU (1) is supplied by CAPT probes, ADIRU (2) is supplied by F/O probes, ADIRU (3) is supplied by STBY probes and CAPT TAT.",
    },
  },
  {
    comment: "SLIDE SIS-12.2: ADIRS control panel",
    eyebrow: EYEBROW,
    title: "12.2 Panel ADIRS",
    subtitle: "ATA 34 · ADIRS Controls",
    leftPct: 50,
    leftTitle: "ADIRS CONTROL PANEL (DSC-34-NAV-10)",
    rightTitle: "ADIRS PANEL",
    image: fig("adirs_panel"),
    imageAlt: "ADIRS control panel: display, DATA and SYS selectors, IR and ADR pushbuttons, IR MODE selectors and ON BAT light",
    sourceRef: src("DSC-34-NAV-10-10 General / DSC-34-NAV-10-20 Overhead Panel"),
    cards: [
      {
        heading: "ADIRS control panel",
        paragraph:
          "The ADIRS CDU on the overhead panel permits selection of power supplies, selection and display of navigation data, status and fault indication, and backup manual IRS initialization.",
        bullets: [
          "IR MODE selector (one per ADIRU): NAV, ATT or OFF.",
          "IR and ADR pushbuttons with FAULT lights.",
          "DATA and SYS selectors and display.",
          "ON BAT light: batteries supply at least one ADIRU. Also comes on for a few seconds at the beginning of a complete IRS alignment (not during a fast alignment).",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "In flight, the PF and PM must crosscheck before any action on the IR MODE selector (INT-03).",
    },
  },
  {
    comment: "SLIDE SIS-12.3: IR lights, IR MODE selectors and ADR pb sw",
    eyebrow: EYEBROW,
    title: "12.3 Luces IR, selector IR MODE y pulsadores ADR",
    subtitle: "ATA 34 · ADIRS Controls",
    leftPct: 52,
    leftTitle: "IR · IR MODE · ADR (DSC-34-NAV-10-20)",
    rightTitle: "ADIRS PANEL — IR, IR MODE, ADR",
    image: fig("ir_mode"),
    imageAlt: "Lower part of the ADIRS panel: IR 1, 3, 2 FAULT/ALIGN lights, the three IR MODE selectors (OFF, NAV, ATT) and the ADR 1, 3, 2 FAULT/OFF pushbutton switches",
    sourceRef: src("DSC-34-NAV-10-20 Overhead Panel / Memo Display"),
    cards: [
      {
        heading: "IR 1(2)(3) light",
        bullets: [
          "FAULT flashing: the attitude and heading information may be recovered in ATT mode. FAULT steady: the IR is lost (ECAM NAV IR FAULT).",
          "ALIGN steady: the IR is operating normally in align mode. ALIGN flashing: IR alignment fault, or no present position entry after 10 min, or the difference between the position at shutdown and the entered position exceeds 1 ° of latitude or longitude.",
        ],
      },
      {
        heading: "IR MODE selector",
        bullets: [
          "OFF: the ADIRU is not energized; IR and ADR data are not available. NAV: full inertial data to the aircraft systems.",
          "ATT: attitude and heading data only (heading entered on the CDU keyboard or the MCDU, reset about every 10 min). In flight, from NAV to ATT or OFF, the NAV mode is lost for the remainder of the flight.",
        ],
      },
      {
        heading: "ADR pb sw and E/WD memo",
        paragraph:
          "ADR OFF: the ADR is off. FAULT: the ADR is failed (ECAM NAV ADR FAULT); when pressed, turns off the ADR and the FAULT light goes off. IRS IN ALIGN (X MN): green with both engines stopped, amber if one engine is running.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-12.4: GPS",
    eyebrow: EYEBROW,
    title: "12.4 GPS y posición híbrida GPIRS",
    subtitle: "ATA 34 · GPS",
    leftPct: 50,
    leftTitle: "GPS (DSC-34-NAV-15-10)",
    rightTitle: "GPS ARCHITECTURE",
    image: fig("gps"),
    imageAlt: "GPS architecture: MMR or GPSSU 1 and 2 feeding ADIRU 1, 2 and 3",
    sourceRef: src("DSC-34-NAV-15-10 Description"),
    cards: [
      {
        heading: "Description",
        bullets: [
          "The Global Positioning System (GPS) is a satellite-based radio navigation aid. Worldwide, 24 satellites broadcast accurate navigation data that the aircraft use for precise determination of its position.",
          "The aircraft has two independent GPS receivers (GPS Sensor Unit, or integrated in the Multi Mode Receiver).",
          "The GPSSU or the MMR processes the received data, and transfers them to the ADIRUs. Then each ADIRU performs the GP-IRS hybrid position calculation. FMGCs use this hybrid position.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-12.5: Radio navigation tuning",
    eyebrow: EYEBROW,
    title: "12.5 Sintonía de radioayudas",
    subtitle: "ATA 34 · Radio Nav",
    leftPct: 52,
    leftTitle: "RADIO NAV - TUNING (DSC-34-NAV-30-10)",
    rightTitle: "RADIO NAV TUNING",
    image: fig("radio_nav"),
    imageAlt: "Radio navigation tuning: FMGC 1 and 2, RMP 1 and 2, VOR, DME and ILS receivers, normal and alternate flow",
    sourceRef: src("DSC-34-NAV-30-10 Radio Nav - Tuning"),
    cards: [
      {
        heading: "Three modes of tuning",
        bullets: [
          "Automatic tuning: the basic means for tuning navaids. In normal operation, the FMGC tunes navaids automatically, with each FMGC controlling its own receivers. If one FMGC fails, the remaining FMGC controls both sides receivers.",
          "Manual tuning: the flight crew can use the MCDU to override the automatic tuning of navaids by FMGC in order to select a specific navaid for visual display. This does not affect the automatic function of the FMGC.",
          "Back up tuning: if both FMGCs fail, the flight crew can use the RMPs (Radio Management Panels 1 and 2) on the pedestal. The CAPT RMP controls VOR1; the F/O RMP controls VOR2. Either RMP controls the ILS, provided “STBY NAV” is selected on RMP1 and RMP2.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-12.6: RMP radio navigation back-up mode",
    eyebrow: EYEBROW,
    title: "12.6 RMP: modo de reserva de radionavegación",
    subtitle: "ATA 34 · Radio Management Panel",
    leftPct: 52,
    leftTitle: "RADIO MANAGEMENT PANEL (DSC-34-NAV-30-30)",
    rightTitle: "RMP — NAV BACK-UP",
    image: `${IMG_BASE}/fcom_a320_sis5_rmp.webp?v=1795800002`,
    imageAlt: "Radio management panel: ACTIVE and STBY/CRS windows, transfer key, frequency selector knobs, NAV back-up key, VOR, ILS, ADF and BFO STBY NAV keys and ON/OFF switch",
    sourceRef: src("DSC-34-NAV-30-30 Radio Management Panel"),
    cards: [
      {
        heading: "NAV key (radio navigation back-up mode)",
        bullets: [
          "Pressing this key takes control of the VOR and ILS receivers away from the FMGC and gives it to the RMP; the green monitor light comes on. Pressing it a second time returns control to the FMGC.",
          "Select it on both RMP 1 and RMP 2 if both FMGCs or both MCDUs fail. In the emergency electrical configuration, only RMP 1 receives power.",
          "Setting one RMP to NAV back-up mode removes navaids tuning from both FMGCs. When an RMP tunes an ILS/DME, the PFDs do not display the DME distance.",
        ],
      },
      {
        heading: "Keys, knobs and windows",
        bullets: [
          "VOR or ILS STBY NAV key (back-up mode on): the ACTIVE window displays the frequency to which that receiver is tuned.",
          "ADF key · BFO key (opcional, si está instalado; lo tiene el simulador del curso): the ADF STBY NAV key works in the same way. If the ADF is selected, pressing BFO activates the BFO.",
          "Two concentric knobs set the STBY/CRS window: outer knob for units, inner knob for decimals; only the outer knob can set a course. The transfer key interchanges ACTIVE and STBY frequencies.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-12.7: Standby instruments",
    eyebrow: EYEBROW,
    title: "12.7 Instrumentos de reserva convencionales (según el avión)",
    subtitle: "ATA 34 · Standby Instruments · el simulador del curso lleva ISIS (12.8)",
    leftPct: 50,
    leftTitle: "STANDBY INSTRUMENTS (DSC-34-NAV-20)",
    rightTitle: "STANDBY HORIZON · AIRSPEED · ALTIMETER",
    image: fig("stby_instruments"),
    imageAlt: "Standby horizon (two part numbers) with roll scale, flag, pitch scale, aircraft reference and caging knob; standby airspeed indicator with pointer and bugs; standby altimeter with pointer, counter, setting, setting knob and bugs",
    sourceRef: src("DSC-34-NAV-20 Compass / Attitude / Airspeed / Altimeter"),
    cards: [
      {
        heading: "Standby horizon",
        bullets: [
          "(1) Roll scale: bank angle graduations up to 60 °, no rotation limit. (2) Flag: the instrument or its power supply fails. (3) Pitch scale. (4) Aircraft reference: fixed symbol.",
          "(5) Caging knob: pull it out to reinitialize the gyro, and to level and center the horizon, with the aircraft level. After low-rate turns, the standby horizon may not give accurate indications.",
        ],
      },
      {
        heading: "Standby airspeed and altimeter",
        bullets: [
          "Airspeed: (1) pointer · (2) four bugs for marking airspeed references.",
          "Altimeter: (1) pointer · (2) counter · (3) altimeter setting · (4) setting knob · (5) four bugs for marking altitude references.",
        ],
      },
      {
        heading: "Compass",
        paragraph:
          "A compass is located on top of the windshield center post, with the deviation card above it. The APU start sequence may disturb the compass reading.",
      },
    ],
  },
  {
    // Criterio 4-dic: equipo opcional relevante para el MCC. El simulador Entrol A32 lleva ISIS (folleto de Entrol,
    // panel central), así que se explica junto a los instrumentos convencionales. Fuente: bloques ISIS del FCOM.
    comment: "SLIDE SIS-12.8: ISIS",
    eyebrow: EYEBROW,
    title: "12.8 ISIS: instrumento integrado de reserva",
    subtitle: "ATA 34 · Standby Instruments · opcional, si está instalado (lo lleva el simulador del curso)",
    leftPct: 52,
    leftTitle: "INTEGRATED STANDBY INSTRUMENT SYSTEM (DSC-34-NAV-20)",
    rightTitle: "ISIS",
    image: `${IMG_BASE}/fcom_a320_sis5_isis.webp?v=1795800002`,
    imageAlt: "ISIS display: aircraft attitude, airspeed and altitude scales, ILS, Mach, reference barometric pressure, BUGS, LS and ATT RST pushbuttons, BARO knob and + / – pushbuttons",
    sourceRef: src("DSC-34-NAV-20 Description of the ISIS / Attitude"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The ISIS system displays the following information: attitude, airspeed and mach, altitude, barometric pressure, LS function, bugs.",
      },
      {
        heading: "Pushbuttons",
        bullets: [
          "(1) “+” / “–”: adjust the level of brightness. The brightness of the screen automatically adjusts after power-up tests.",
          "ATT RST: the attitude indication can be reset by pressing this pushbutton for at least 2 s. The aircraft must be level during this procedure. During the reset time (approximately 10 s), the “ATT 10 s” message is displayed on the screen.",
          "When leveling the wings after performing a small turn of a small bank angle, the displayed roll attitude may temporarily be incorrect by a few degrees.",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "Do not use the ISIS LS for takeoff using the localizer of the opposite runway, or for a back-course localizer approach. The LOC deviations are given in the wrong sense.",
    },
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const SIS_12_SLIDES = insertVideoSlides(SIS_12_BASE_SLIDES, [
  { after: "12.3", suffix: "b", title: "Vídeo: el ADIRS", video: { youtubeId: "p7SDU_kVJkA", title: "A320 Air Data Inertial Reference System (ADIRS)", channel: "MindSpaceX Aviation", durationSeconds: 564 } },
]);

export const MCC_SIS_12: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000213",
  course_id: MCC_COURSE_ID,
  title: "SIS-12. Navegación: ADIRS, GPS y radioayudas",
  slug: "sis-12-navegacion",
  sequence_order: 29,
  lesson_order: 29,
  min_seconds: mccLessonMinSeconds(SIS_12_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_12_SLIDES),
};

export const SIS_12_SLIDE_COUNT = SIS_12_SLIDES.length;
