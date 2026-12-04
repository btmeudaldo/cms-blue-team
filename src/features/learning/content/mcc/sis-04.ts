/**
 * SIS-04 — Sistema hidráulico.
 *
 * Reparto del 3-dic-2026: una lección por sistema (antiguas 2.7–2.10 de SIS-02). Ampliación del
 * 3-dic-2026 (docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, etapa 2): 4 → 9 diapositivas con depósitos y
 * filtros, indicaciones, los pulsadores del panel HYD por sistema y el panel de mantenimiento.
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Fuente: FCOM 23MAR26 DSC-29 (Hydraulic), solo bloques «Applicable to: ALL» o del grupo de la variante de
 * referencia.
 *
 * Criterio de redacción: a la derecha, la figura del propio FCOM (imagen incrustada, sin cabecera ni
 * marcas); a la izquierda, el texto FCOM literal en inglés que la explica.
 * No se repite lo que ya está en otras lecciones: la generación de emergencia (RAT, EMER GEN) en SOP-12,
 * el PTU FAULT tras la operación de las puertas de carga en el arranque (SOP-04).
 * Arquitectura: docs/mcc/08_ARQUITECTURA_PDP.md.
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-04";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795631001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_04_BASE_SLIDES: MccSlideSpec[] = [
  // ── B. Hidráulico (ATA 29) ───────────────────────────────────────────────
  {
    comment: "SLIDE SIS-04.1: Hydraulic system general and generation",
    eyebrow: EYEBROW,
    title: "4.1 Sistema hidráulico: generalidades y generación",
    subtitle: "ATA 29 · Hydraulic",
    leftPct: 45,
    leftTitle: "GENERAL / GENERATION (DSC-29-10)",
    rightTitle: "HYDRAULIC GENERATION",
    image: fig("hyd_generation"),
    imageAlt: "Green, blue and yellow hydraulic systems with reservoirs, pumps, PTU, RAT and accumulators",
    sourceRef: src("DSC-29-10-10 General / DSC-29-10-20 Generation"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The aircraft has three continuously operating hydraulic systems : blue, green, and yellow. Each system has its own hydraulic reservoir. Normal system operating pressure is 3 000 PSI (2 500 PSI when powered by the RAT). Hydraulic fluid cannot be transferred from one system to another.",
      },
      {
        heading: "Pumps",
        bullets: [
          "Green: a pump driven by engine 1 pressurizes the green system.",
          "Blue: an electric pump pressurizes the blue system. A pump driven by a ram air turbine (RAT) pressurizes this system in an emergency.",
          "Yellow: a pump driven by engine 2. An electric pump can also pressurize the yellow system on the ground when the engines are stopped. A hand pump operates the cargo doors when no electrical power is available.",
        ],
      },
      {
        heading: "Reservoir pressurization",
        paragraph:
          "Normally, HP bleed air from engine 1 pressurizes the hydraulic reservoirs automatically. If the bleed air pressure is too low, the system takes bleed air pressure from the crossbleed duct.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-04.2: PTU, RAT and HYD overhead panel",
    eyebrow: EYEBROW,
    title: "4.2 PTU, RAT y panel HYD",
    subtitle: "ATA 29 · Generation / Controls",
    leftPct: 55,
    leftTitle: "PTU / RAT / OVERHEAD PANEL (DSC-29)",
    rightTitle: "HYD PANEL (40VU)",
    image: fig("hyd_overhead"),
    imageAlt: "HYD overhead panel: ENG 1 and ENG 2 PUMP, BLUE and YELLOW ELEC PUMP, PTU and RAT MAN ON",
    sourceRef: src("DSC-29-10-20 PTU / RAT / DSC-29-20 Overhead Panel"),
    cards: [
      {
        heading: "Power transfer unit (PTU)",
        paragraph:
          "A bidirectional power transfer unit enables the yellow system to pressurize the green system and vice versa. The power transfer unit comes into action automatically when the differential pressure between the green and the yellow systems is greater than 500 PSI.",
      },
      {
        heading: "Ram air turbine (RAT)",
        paragraph:
          "The RAT deploys automatically if AC BUS 1 and AC BUS 2 are both lost. It can be deployed manually from the overhead panel. It can be stowed only when the aircraft is on the ground.",
      },
      {
        heading: "Overhead panel",
        bullets: [
          "(1) ENG 1(2) PUMP pb: FAULT if reservoir level, overheat, air pressure or pump pressure is low.",
          "(2) BLUE ELEC PUMP pb (guarded): in AUTO, the pump operates in flight, or on the ground if one engine is running.",
          "(3) YELLOW ELEC PUMP pb sw: the electric pump is ON.",
          "(4) PTU pb sw: inhibited during the first engine start and automatically tested during the second engine start.",
          "(5) RAT MAN ON pb: manual RAT extension.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-04.3: Reservoir pressurization and filters",
    eyebrow: EYEBROW,
    title: "4.3 Depósitos: presurización y filtros",
    subtitle: "ATA 29 · Generation",
    leftPct: 45,
    leftTitle: "RESERVOIRS / FILTERS (DSC-29-10-20)",
    rightTitle: "RESERVOIR PRESSURIZATION",
    image: fig("hyd_reservoirs"),
    imageAlt:
      "Hydraulic reservoir pressurization: HP bleed air from engine 1 and the crossbleed duct, pressure reducing valve and filters",
    sourceRef: src("DSC-29-10-20 Reservoir Pressurization / Filters"),
    cards: [
      {
        heading: "Reservoir pressurization",
        paragraph: "The systems maintain a high enough pressure to prevent their pumps from cavitating.",
      },
      {
        heading: "Filters",
        paragraph: "Filters clean the hydraulic fluid as follows :",
        bullets: [
          "HP filters on each system and on the reservoir filling system and the normal braking system",
          "return line filters on each line",
          "case drain filters on engine pumps and the blue electric pump (which permit maintenance crew to monitor pump wear by inspecting the filters for the presence of metallic particles).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-04.4: Generation indications and ENG PUMP pushbutton",
    eyebrow: EYEBROW,
    title: "4.4 Indicaciones de la generación y pulsador ENG PUMP",
    subtitle: "ATA 29 · Generation / Controls",
    leftPct: 45,
    leftTitle: "ENG 1(2) PUMP PB (DSC-29-20)",
    rightTitle: "GENERATION INDICATIONS",
    image: fig("hyd_indications"),
    imageAlt:
      "Hydraulic generation sensors (pressure, reservoir level, air pressure, temperature) and the related FAULT lights and ECAM cautions",
    sourceRef: src("DSC-29-10-20 Indications / DSC-29-20 Overhead Panel"),
    cards: [
      {
        heading: "ENG 1(2) PUMP pb",
        bullets: [
          "On: The pump pressurizes the system when the engine is running.",
          "OFF: The pump is depressurized. The generation of hydraulic power stops.",
        ],
      },
      {
        heading: "FAULT lt",
        paragraph:
          "This amber light comes on, and the ECAM caution appears. The pump pressure low condition is inhibited on the ground, when the engine is stopped. This light goes out, when the crew selects OFF, except during an overheat. (The light stays on as long as the overheat lasts).",
      },
    ],
  },
  {
    comment: "SLIDE SIS-04.5: Blue electric pump and RAT MAN ON",
    eyebrow: EYEBROW,
    title: "4.5 Bomba eléctrica azul y RAT MAN ON",
    subtitle: "ATA 29 · Controls",
    leftPct: 50,
    leftTitle: "BLUE SYSTEM CONTROLS (DSC-29-20)",
    rightTitle: "HYD PANEL · BLUE",
    image: fig("hyd_overhead_blue"),
    imageAlt: "Left part of the HYD overhead panel: ENG 1 PUMP, RAT MAN ON and BLUE ELEC PUMP pushbuttons",
    sourceRef: src("DSC-29-20 Overhead Panel / Memo Display"),
    cards: [
      {
        heading: "(2) BLUE ELEC PUMP pb (guarded)",
        bullets: [
          "AUTO: If AC power is available, the electric pump operates in flight, and on the ground if one engine is running or if the crew has pressed the BLUE PUMP OVRD pushbutton on the maintenance panel.",
          "OFF: The pump is de-energized.",
          "FAULT lt: in addition to the reservoir conditions, it comes on if the pump overheats.",
        ],
      },
      {
        heading: "(5) RAT MAN ON pb",
        paragraph: "The flight crew may extend the RAT at any time by pressing the RAT MAN ON pushbutton.",
      },
      {
        heading: "RAT OUT memo",
        paragraph:
          "This memo appears in green, if the Ram Air Turbine is not fully stowed. The color changes to amber during flight phases 1 and 2.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-04.6: Yellow electric pump and PTU pushbutton",
    eyebrow: EYEBROW,
    title: "4.6 Bomba eléctrica amarilla y pulsador PTU",
    subtitle: "ATA 29 · Controls",
    leftPct: 50,
    leftTitle: "YELLOW SYSTEM / PTU CONTROLS (DSC-29)",
    rightTitle: "HYD PANEL · PTU / YELLOW",
    image: fig("hyd_overhead_yellow"),
    imageAlt: "Right part of the HYD overhead panel: PTU, ENG 2 PUMP and YELLOW ELEC PUMP pushbuttons",
    sourceRef: src("DSC-29-10-20 PTU / DSC-29-20 Overhead Panel / Memo Display"),
    cards: [
      {
        heading: "(3) YELLOW ELEC PUMP pb sw (springloaded)",
        bullets: [
          "If the electrical power supply is removed, the pump will remain off when electrical power is applied again.",
          "Off: It comes on automatically when a crewman sets the lever of the cargo door manual selector valve to OPEN or CLOSE. This inhibits the operation of other yellow system functions (except alternate braking and engine 2 reverse).",
        ],
      },
      {
        heading: "(4) PTU pb sw",
        bullets: [
          "AUTO: The bidirectional power transfer unit is armed and both the yellow and the green electrohydraulic valves are open.",
          "OFF: Both the green and the yellow PTU electrohydraulic valves close. Power transfer stops.",
        ],
      },
      {
        heading: "Ground operation / HYD PTU memo",
        paragraph:
          "The PTU therefore allows the green system to be pressurized on the ground when the engines are stopped. The HYD PTU memo appears in green, when the power transfer unit is running.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-04.7: Hydraulic distribution and valves",
    eyebrow: EYEBROW,
    title: "4.7 Distribución hidráulica y válvulas",
    subtitle: "ATA 29 · Distribution",
    leftPct: 45,
    leftTitle: "SYSTEM COMPONENTS (DSC-29-10-20)",
    rightTitle: "HYDRAULIC DISTRIBUTION",
    image: fig("hyd_distribution"),
    imageAlt: "Users of the green, blue and yellow hydraulic systems with priority valves and leak measurement valves",
    sourceRef: src("DSC-29-10-20 Generation / DSC-29-10-30 Distribution"),
    cards: [
      {
        heading: "System accumulators",
        paragraph:
          "An accumulator in each system helps to maintain a constant pressure by covering transient demands during normal operation.",
      },
      {
        heading: "Priority valves",
        paragraph: "Priority valves cut off hydraulic power to heavy load users if hydraulic pressure in a system gets low.",
      },
      {
        heading: "Fire shutoff valves",
        paragraph:
          "Each of the green and yellow systems has a fire shutoff valve in its line upstream of its engine-driven pump. The flight crew can close it by pushing the ENG 1(2) FIRE pushbutton.",
      },
      {
        heading: "Leak measurement valves",
        paragraph:
          "Each system has a leak measurement valve upstream of the primary flight controls, closed by operation of the LEAK MEASUREMENT VALVES pushbutton switch on the maintenance panel.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-04.8: HYD maintenance panel",
    eyebrow: EYEBROW,
    title: "4.8 Panel de mantenimiento HYD",
    subtitle: "ATA 29 · Controls",
    leftPct: 50,
    leftTitle: "MAINTENANCE PANEL (DSC-29-20)",
    rightTitle: "HYD MAINTENANCE PANEL",
    image: fig("hyd_maint_panel"),
    imageAlt: "HYD maintenance panel: BLUE PUMP OVRD and the blue, green and yellow LEAK MEASUREMENT VALVES pushbuttons",
    sourceRef: src("DSC-29-20 Maintenance Panel"),
    cards: [
      {
        heading: "(1) BLUE PUMP OVRD pb sw (guarded)",
        bullets: [
          "ON: The blue electric pump is on if the ELEC PUMP pushbutton switch on the HYD panel is at AUTO.",
          "Off: The blue electric pump is off.",
        ],
      },
      {
        heading: "(2) LEAK MEASUREMENT VALVES pb sw (guarded)",
        bullets: [
          "OFF: The corresponding electrohydraulic valve closes and shuts off hydraulic supply to the primary flight controls.",
          "On: The corresponding electrohydraulic valve opens to go back to normal hydraulic supply.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-04.9: ECAM HYD page",
    eyebrow: EYEBROW,
    title: "4.9 Página ECAM HYD",
    subtitle: "ATA 29 · ECAM HYD Page",
    leftPct: 55,
    leftTitle: "ECAM HYD PAGE (DSC-29-20)",
    rightTitle: "ECAM HYD PAGE",
    image: fig("ecam_hyd"),
    imageAlt: "ECAM HYD page with the green, blue and yellow systems, PTU, RAT, pumps and reservoirs",
    sourceRef: src("DSC-29-20 ECAM HYD Page"),
    cards: [],
    table: {
      headers: ["Callout · Indication", "Meaning"],
      rows: [
        ["(1) Reservoir quantity", "Green; amber below warning level."],
        ["(2)-(3) LO AIR PRESS / OVHT", "Amber (with ECAM caution): reservoir air press low, or return fluid temp high."],
        ["(4) FIRE VALVE", "Cross line amber: fully closed (in line green: not fully closed)."],
        ["(5)-(7) ELEC & OVHT", "ELEC amber: power supply fails; OVHT amber: B/Y electric pump overheats."],
        ["(6) RAT", "White: stowed. Green: not stowed. Amber: stowing press or pump not available."],
        ["(8) YELLOW ELEC PUMP", "White: OFF. Green: ON. Amber: ON with yellow low pressure."],
        ["(9) PTU", "Green: AUTO (idle or supplying G/Y). Amber: PTU pb-sw OFF."],
        ["(10)-(13) ENG PUMP & ID", "Cross line amber: OFF. \"LO\" amber: ON, low press. ID amber if N2 < idle."],
        ["(11)-(12) System label & press", "Amber when system pressure < 1 450 PSI."],
      ],
    },
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const SIS_04_SLIDES = insertVideoSlides(SIS_04_BASE_SLIDES, [
  { after: "4.2", suffix: "b", title: "Vídeo: el sistema hidráulico", video: { youtubeId: "O5DFo8ehd_w", title: "The A320 Hydraulics Made Easy", channel: "FSclips", durationSeconds: 861 } },
  { after: "4.6", suffix: "b", title: "Vídeo: la PTU", video: { youtubeId: "kTxnvI_RtHo", title: "A320 Hydraulic Power Transfer Unit (PTU)", channel: "MindSpaceX Aviation", durationSeconds: 224 } },
]);

export const MCC_SIS_04: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000208",
  course_id: MCC_COURSE_ID,
  title: "SIS-04. Sistema hidráulico",
  slug: "sis-04-hidraulico",
  sequence_order: 21,
  lesson_order: 21,
  min_seconds: mccLessonMinSeconds(SIS_04_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_04_SLIDES),
};

export const SIS_04_SLIDE_COUNT = SIS_04_SLIDES.length;
