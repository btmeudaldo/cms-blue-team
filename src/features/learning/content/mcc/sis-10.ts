/**
 * SIS-10 — Motores CFM56-5B.
 *
 * Reparto del 3-dic-2026: una lección por sistema (antiguas 5.1–5.7 de SIS-05). Ampliación del 3-dic-2026
 * (docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, etapa 5): 7 → 14 diapositivas con componentes del motor, FADEC,
 * reversas, modo de empuje/FLEX e indicaciones IDLE-AVAIL-REV, indicadores de N1, EGT y N2, y página ENG.
 * Los valores límite de EGT, N1 y N2 no se repiten (SOP-12, VAAF-T1); en la figura de N1 se ha tapado el
 * thrust bump (opcional). Fuente: FCOM 23MAR26 DSC-70 (Engines, bloques CFM56-5B o ALL).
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
const EYEBROW = "APS MCC · A320 · SIS-10";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795637001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis5_${name}.webp?v=${IMG_VERSION}`;
const pubFig = (name: string) => `${IMG_BASE}/fcom_a320_${name}.webp`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_10_BASE_SLIDES: MccSlideSpec[] = [
  // ── A. Motores (ATA 70) ──────────────────────────────────────────────────
  {
    comment: "SLIDE SIS-10.1: Engines overview",
    eyebrow: EYEBROW,
    title: "10.1 Motores CFM56-5B: visión general",
    subtitle: "ATA 70 · Engines",
    leftPct: 50,
    leftTitle: "OVERVIEW / SYSTEM DESCRIPTION (DSC-70-05 · 70-10)",
    rightTitle: "ENGINE SYSTEMS",
    image: fig("eng_overview"),
    imageAlt: "Engine overview: engine, FADEC, fuel, oil, air, thrust reverser, ignition and start systems",
    sourceRef: src("DSC-70-05 Overview / DSC-70-10 System Description"),
    cards: [
      {
        heading: "Overview",
        paragraph:
          "The aircraft has two CFM International CFM56-5B engines. The engines are turbofan engines that have: a high bypass ratio, a Full Authority Digital Engine Control (FADEC), a fuel system, an oil system, an air system, a thrust reverser system, an ignition system and a start system.",
      },
      {
        heading: "How the engine operates",
        bullets: [
          "The LP compressor compresses the air. Most of the air flows out of the core engine, and provides most of the engine thrust; the remaining air enters the core engine.",
          "The HP compressor compresses the air that enters the core engine. Fuel is mixed with it and ignited in the combustion chamber; the gas drives the HP and the LP turbines.",
          "The rotation speed of the fan provides the N1 engine parameter; the rotation speed of the HP rotor provides N2. Both appear on the E/WD in percentage.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.2: Engine components",
    eyebrow: EYEBROW,
    title: "10.2 Componentes del motor: rotores, cámara y caja de accesorios",
    subtitle: "ATA 70 · System Description",
    leftPct: 52,
    leftTitle: "SYSTEM DESCRIPTION (DSC-70-10)",
    rightTitle: "ENGINE",
    image: fig("eng_components"),
    imageAlt: "CFM56-5B cross-section: fan, LP compressor, variable bleed valve, variable stator vane, HP compressor, combustion chamber, HP and LP turbines and accessory gearbox",
    sourceRef: src("DSC-70-10 System Description"),
    cards: [
      {
        heading: "Compressor turbine assemblies",
        bullets: [
          "LP: one LP compressor, one LP shaft and one LP turbine. The LP compressor has a fan and 4 stages, and the LP turbine has 4 stages.",
          "HP: one HP compressor, one HP shaft and one HP turbine. The HP compressor has 9 stages, and the HP turbine has a single stage.",
          "The combustion chamber is an annular assembly with fuel nozzles and two igniters, between the HP compressor and the HP turbine.",
        ],
      },
      {
        heading: "Accessory gearbox",
        paragraph:
          "Driven via the HP shaft, it operates: the oil feed pump · the main engine fuel pump · the engine-driven hydraulic pumps (GREEN and YELLOW) · the engine-driven generators, primary source of electrical power · the FADEC alternator · the pneumatic starter.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.3: FADEC",
    eyebrow: EYEBROW,
    title: "10.3 FADEC: arquitectura y funciones",
    subtitle: "ATA 70 · FADEC",
    leftPct: 55,
    leftTitle: "FADEC (DSC-70-20)",
    rightTitle: "FADEC ARCHITECTURE",
    image: fig("fadec_arch"),
    imageAlt: "FADEC architecture: EIU interface with the cockpit controls, ADIRS, LGCIU and FMGS, and FADEC outputs to ignition, fuel return valve, start valve, thrust reverser and ECAM",
    sourceRef: src("DSC-70-20 General / Architecture / Functions"),
    cards: [
      {
        heading: "General",
        paragraph:
          "FADEC is a digital control system that performs complete engine management. It has two-channel redundancy, with one channel active and one in standby; if one channel fails, the other automatically takes control. It has a magnetic alternator for an internal power source and is mounted on the fan case. The Engine Interface Unit (EIU) transmits to FADEC the data it uses for engine management.",
      },
      {
        heading: "Functions",
        bullets: [
          "Control of gas generator: fuel flow, acceleration and deceleration schedules, variable bleed valve and variable stator vane schedules, turbine clearance, idle setting.",
          "Protection against N1 and N2 overspeed · power management: thrust rating, thrust parameter limits, manual and A/THR power.",
          "Thrust reverser control · fuel recirculation control, depending on the engine oil temperature, the fuel system configuration, and the flight phase.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.4: Thrust control and idle modes",
    eyebrow: EYEBROW,
    title: "10.4 Control de empuje y modos de ralentí",
    subtitle: "ATA 70 · Thrust Control System",
    leftPct: 55,
    leftTitle: "THRUST CONTROL · IDLE (DSC-70-20 · 70-30)",
    rightTitle: "THRUST VS THRUST LEVER POSITION",
    image: fig("thrust_control"),
    imageAlt: "Thrust as a function of thrust lever position: N1 rating limit computed by the FADEC",
    sourceRef: src("DSC-70-20 FADEC Idle Modes / DSC-70-30-10 Thrust Control System - General / DSC-70-30-40 Thrust Control"),
    cards: [
      {
        heading: "Thrust control",
        bullets: [
          "A FADEC dedicated to each engine controls the thrust. The pilot uses the thrust levers to set the thrust in manual mode, and the FMGS sets the thrust in automatic mode (A/THR function).",
          "The FADEC prevents the thrust from exceeding the limit for the thrust lever position in both manual and automatic modes.",
          "In manual mode, each FADEC computes the engine thrust based on the position of the thrust lever; the position corresponds to a specific percent of maximum thrust.",
        ],
      },
      {
        heading: "Idle modes",
        bullets: [
          "Modulated idle: according to bleed demand and ambient conditions; in flight with FLAPS lever at zero, or on ground.",
          "Approach idle: according to aircraft altitude; in flight with flaps extended. Allows the engine to accelerate rapidly from idle to go-around thrust.",
          "Reverse idle: on ground, thrust lever in REV IDLE; slightly higher than forward idle thrust.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.5: Thrust levers and detents",
    eyebrow: EYEBROW,
    title: "10.5 Palancas de empuje y posiciones",
    subtitle: "ATA 70 · Thrust Levers",
    leftPct: 50,
    leftTitle: "THRUST LEVERS (DSC-70-30-20)",
    rightTitle: "THRUST LEVERS",
    image: fig("thrust_levers"),
    imageAlt: "Thrust lever sector: TO/GA, FLX/MCT, CL, IDLE, REV IDLE and MAX REVERSE, with A/THR operating range",
    sourceRef: src("DSC-70-30-20 Thrust Levers"),
    cards: [
      {
        heading: "Thrust levers",
        bullets: [
          "The thrust levers are only manually moved.",
          "The thrust levers move over a sector divided into four operating segments. The sector has six positions defined by detents or stops.",
          "The FADEC receives the thrust lever position, then computes and displays the thrust rating limit and the N1 for the TLA.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "To select reverse idle, the flight crew pulls up the reverse lever. The thrust lever can no longer remain in the idle position.",
    },
  },
  {
    comment: "SLIDE SIS-10.6: Thrust rating limit and flexible takeoff",
    eyebrow: EYEBROW,
    title: "10.6 Límites de empuje y despegue flexible",
    subtitle: "ATA 70 · Thrust Rating Limit",
    leftPct: 52,
    leftTitle: "THRUST RATING LIMIT · FLEX (DSC-70-30)",
    rightTitle: "RATING LIMITS",
    image: fig("thrust_ratings"),
    imageAlt: "Rating limits for each thrust lever position on ground and in flight",
    sourceRef: src("DSC-70-30-30 Thrust Rating Limit / DSC-70-30-40 Thrust Control"),
    cards: [
      {
        heading: "Thrust rating limit",
        bullets: [
          "The FADEC computes the thrust rating limit for each thrust lever position.",
          "If the thrust lever is set in a detent, the FADEC selects the rating limit corresponding to this detent.",
          "If the thrust lever is set between two detents, the FADEC selects the rating limit corresponding to the higher detent.",
        ],
      },
      {
        heading: "Flexible takeoff",
        paragraph:
          "If the flight crew enters a valid flexible takeoff temperature on the PERF TAKEOFF page and sets the thrust levers to the FLX/MCT detent, the engine will run at the FLEX takeoff thrust rating mode if the flexible takeoff temperature is more than the current OAT.",
      },
    ],
    alert: {
      level: "NOTE",
      text: "In the autothrust mode (A/THR function active), the FMGC computes the thrust which is limited to the value corresponding to the thrust lever position (unless the alpha-floor mode is activated).",
    },
  },
  {
    comment: "SLIDE SIS-10.7: Engine fuel system",
    eyebrow: EYEBROW,
    title: "10.7 Sistema de combustible del motor",
    subtitle: "ATA 70 · Fuel System (CFM56)",
    leftPct: 52,
    leftTitle: "FUEL SYSTEM (DSC-70-40)",
    rightTitle: "ENGINE FUEL SYSTEM",
    image: fig("eng_fuel"),
    imageAlt: "Engine fuel system: LP and HP pumps, fuel/oil heat exchanger, HMU, fuel nozzles and IDG oil cooling",
    sourceRef: src("DSC-70-40 Fuel System (CFM56)"),
    cards: [
      {
        heading: "Fuel flow",
        bullets: [
          "The fuel flows from the tank, via the fuel pump unit and the fuel/oil heat exchanger, to the Hydromechanical Unit (HMU) and to the fuel nozzles.",
          "The HP compressor shaft drives the HP fuel pump assembly.",
          "Moving the ENG MASTER lever to OFF directly commands the closing of the LP and HP fuel shut off valves for that engine's fuel system.",
        ],
      },
      {
        heading: "Hydromechanical unit",
        bullets: [
          "The FADEC controls the HMU, which controls fuel flow to the engine combustion chamber, controls fuel hydraulic signals to actuators, and protects against overspeeding.",
          "The FADEC computes the fuel flow that will maintain the target N1, allowing N2 to vary between N2 minimum and N2 maximum.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.8: Engine oil system",
    eyebrow: EYEBROW,
    title: "10.8 Sistema de aceite del motor",
    subtitle: "ATA 70 · Oil System",
    leftPct: 52,
    leftTitle: "OIL SYSTEM (DSC-70-50 · 70-90-40)",
    rightTitle: "OIL SYSTEM",
    image: fig("eng_oil"),
    imageAlt: "Engine oil system: tank, supply and scavenge pumps, filters, fuel/oil heat exchanger and ECAM indications",
    sourceRef: src("DSC-70-50 Oil System / DSC-70-90-40 Engine Display"),
    cards: [
      {
        heading: "Oil system",
        paragraph: "The oil system lubricates the engine components. It contains:",
        bullets: [
          "The oil tank",
          "The lube and scavenge pump modules",
          "The fuel/oil heat exchanger",
          "The filters, chip detectors, pressure relief and bypass valves.",
        ],
      },
      {
        heading: "ECAM ENG oil indications",
        bullets: [
          "Oil quantity: green in normal range (scale 0 to 22 QT); pulses green below the oil advisory level.",
          "Oil pressure: green in normal range (scale 0 to 100 PSI); pulses green above 90 PSI or between 13 and 16 PSI when N2 is above 75 %; red between 0 and 13 PSI.",
          "Oil temperature: green in normal range; pulses green between 140 °C and 155 °C for less than 15 min; amber for more than 15 min or above 155 °C.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.9: Thrust reverser",
    eyebrow: EYEBROW,
    title: "10.9 Reversas: sistema, lógica y protecciones",
    subtitle: "ATA 70 · Thrust Reverser System",
    leftPct: 58,
    leftTitle: "THRUST REVERSER (DSC-70-70)",
    rightTitle: "THRUST REVERSER SCHEMATIC",
    image: fig("reverser"),
    imageAlt: "Thrust reverser schematic: TLA signals from SEC, FADEC channels, LGCIU, hydraulic shut off valve, HCU with pressurizing and directional solenoid valves, and blocker door actuators",
    sourceRef: src("DSC-70-70 Thrust Reverser System - General / Actuation Logic / Protection / Schematic"),
    cards: [
      {
        heading: "General",
        paragraph:
          "Four pivoting blocker doors on each engine deflect the fan airstream; a hydraulic door jack positions each door (green circuit for ENG 1, yellow for ENG 2). The FADEC controls the system through a Hydraulic Control Unit (HCU). Each door moves independently; the total actuation time is less than two seconds.",
      },
      {
        heading: "Deployment requires",
        paragraph:
          "One FADEC channel, operating with its associated throttle reverse signal · right and left main gear compressed signal from the LGCIUs · a TLA reverse signal from at least one SEC. Before deployment is completed, the FADEC sets reverse idle thrust.",
      },
      {
        heading: "Protections",
        bullets: [
          "Auto restow: the FADEC commands the reverse to stow, if at least one door is unstowed and reverse thrust is not selected while the engine is running. Inhibited in flight, and on ground with N1 greater than 70 %.",
          "Idle protection: the FADEC selects idle thrust if reverse is not selected and the doors are detected unstowed, or their position is indefinite, with hydraulic pressure in the HCU.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.10: Engine indications on the E/WD",
    eyebrow: EYEBROW,
    title: "10.10 Indicaciones de motor en el E/WD",
    subtitle: "ATA 70 · Engine/Warning Display",
    leftPct: 45,
    leftTitle: "ENGINE/WARNING DISPLAY (DSC-70-90-40)",
    rightTitle: "E/WD — CFM56-5B",
    image: pubFig("ewd_cfm"),
    imageAlt: "Engine/Warning Display with N1, EGT, N2 and FF for the CFM56-5B",
    sourceRef: src("DSC-70-10 System Description / DSC-70-90-40 Engine/Warning Display"),
    cards: [
      {
        heading: "Primary engine parameters",
        bullets: [
          "N1 and N2 are current rotation speeds displayed in percentage.",
          "The FADEC uses the N1 engine parameter to compute the applicable engine thrust, and the N1 and N2 engine parameters for engine control.",
          "The FADEC monitors the positions of the thrust levers, and triggers appropriate indications on the FMA.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "If the system detects a discrepancy between the N1, N2, EGT and fuel flow values on the FADEC-DMC bus and the corresponding displayed values, an amber CHECK appears underneath the affected parameter.",
    },
  },
  {
    comment: "SLIDE SIS-10.11: Thrust rating mode, FLEX temperature and E/WD memos",
    eyebrow: EYEBROW,
    title: "10.11 Modo de empuje, temperatura FLEX e indicaciones IDLE, AVAIL y REV",
    subtitle: "ATA 70 · Engine/Warning Display",
    leftPct: 58,
    leftTitle: "THRUST RATING MODE · INDICATIONS (DSC-70-90-40)",
    rightTitle: "THRUST RATING ON THE E/WD",
    image: fig("ewd_rating"),
    imageAlt: "Upper right corner of the E/WD: thrust rating mode FLX, thrust limit value 87.9 % and FLEX temperature 58 °C",
    sourceRef: src("DSC-70-90-40 Engine Display - Thrust Rating Mode / FLEX Temperature / IDLE / AVAIL / REV"),
    cards: [
      {
        heading: "Thrust rating mode and thrust limit value",
        paragraph:
          "Based on the position of the thrust levers, aircraft on ground or in flight, the engine status, and the data entered in the T.O and CLB panels of the FMS PERF page. Modes: TOGA · MCT · CL · FLX · MREV. The N1 limit value disappears when the thrust reversers are selected. FLEX temperature in cyan when FLX is selected; dashes in cyan if the Static Air Temperature is above it.",
      },
      {
        heading: "Indications",
        bullets: [
          "IDLE: both engines are at idle speed, and the aircraft is in flight. Pulses during 10 s, and then remains steady.",
          "AVAIL: the engine is started, and at or above idle. On ground, appears steady during 10 s after a successful start; in flight, pulses during 1 min after a successful relight.",
          "REV green: on ground, the thrust reverser system is fully deployed. REV amber: the thrust reverser system is unlocked.",
          "A FLOOR: the alpha floor protection is active.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.12: N1 indicator",
    eyebrow: EYEBROW,
    title: "10.12 Indicador de N1",
    subtitle: "ATA 70 · Engine/Warning Display",
    leftPct: 55,
    leftTitle: "N1 INDICATOR (DSC-70-90-40)",
    rightTitle: "N1 INDICATOR",
    image: fig("ewd_fan_speed"),
    imageAlt: "N1 indicator: current N1, transient N1, N1 command, N1 trend, thrust lever position, N1 limit, N1 red limit, exceedance and red line",
    sourceRef: src("DSC-70-90-40 Engine Display - N1"),
    cards: [],
    table: {
      headers: ["Element", "Meaning"],
      rows: [
        ["Current N1", "Green: normal range. Amber: exceeds the N1 limit. Red: exceeds the N1 red limit. Two amber dashes over the last digit: degraded accuracy."],
        ["N1 command · trend", "With A/THR active, the N1 target appears; the four green arcs show the difference between the N1 command and the current N1, and the triangle the N1 trend."],
        ["Thrust lever position", "Blue circle: in manual mode, the N1 after the engine stabilization; in automatic mode, the N1 that corresponds to the thrust lever position."],
        ["N1 limit", "Amber mark: the maximum N1 value when the thrust levers are in TO/GA detent."],
        ["N1 exceedance", "The highest N1 reached above the red limit. It remains until the next engine start on ground, or a maintenance action."],
      ],
    },
  },
  {
    comment: "SLIDE SIS-10.13: EGT and N2 indicators",
    eyebrow: EYEBROW,
    title: "10.13 Indicadores de EGT y N2",
    subtitle: "ATA 70 · Engine/Warning Display",
    leftPct: 55,
    leftTitle: "EGT · N2 (DSC-70-90-40)",
    rightTitle: "EGT INDICATOR",
    image: fig("ewd_egt"),
    imageAlt: "EGT indicator: current EGT, EGT limit, EGT red limit, EGT exceedance and EGT red line",
    sourceRef: src("DSC-70-90-40 Engine Display - EGT / N2"),
    cards: [
      {
        heading: "EGT",
        bullets: [
          "Green: normal range (scale 0 °C to 1 000 °C). Amber: exceeds the EGT amber limit. Red: exceeds the EGT red limit.",
          "The amber line indicates the maximum EGT (i.e. the EGT limit). It does not appear when a takeoff or a go-around mode is selected, when the thrust reversers are selected, or if the alpha floor protection is activated.",
          "EGT exceedance: the highest value that the EGT reached above the red limit. The red mark no longer appears at the next engine start sequence on ground, or after a maintenance action.",
        ],
      },
      {
        heading: "N2",
        bullets: [
          "In a grey box: the engine start sequence or the crank process is in progress.",
          "Green: normal range. Red: N2 exceeds the N2 red limit, and a red cross appears until the next engine start on ground or a maintenance action.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-10.14: ECAM ENG page",
    eyebrow: EYEBROW,
    title: "10.14 Página ECAM ENG",
    subtitle: "ATA 70 · ENG SD Page",
    leftPct: 55,
    leftTitle: "ENG SD PAGE (DSC-70-90-40)",
    rightTitle: "ECAM ENG PAGE",
    image: fig("ecam_eng"),
    imageAlt: "ECAM ENG page: fuel used, oil quantity, pressure and temperature, starting sequence, N1 and N2 vibrations, oil and fuel filter clog, nacelle temperature",
    sourceRef: src("DSC-70-90-40 ENG SD Page"),
    cards: [],
    table: {
      headers: ["Indication", "Meaning"],
      rows: [
        ["F.USED", "Fuel used by each engine; resets on ground at the next engine start. Amber dashes if fuel flow is not valid in flight for more than 1 min."],
        ["OIL QT", "Pulses green when oil quantity goes below 3.25 QT (advisory limit 3 QT, amber mark), until it is above 4.75 QT."],
        ["OIL / F.FILTER CLOG", "The pressure loss across the oil filter or the fuel filter is excessive."],
        ["VIB (N1) (N2)", "Green: rotor vibration in normal range. Pulses green: the level of LP (HP) rotor vibration is excessive."],
        ["Start · IGN", "Igniter A, B or both, start valve position and starter inlet pressure (amber if abnormally high, or below 21 PSI with N2 above 10 % and the starter valve not closed)."],
        ["NAC", "Appears when the nacelle temperature goes above the advisory limit (240 °C), except during the start sequence; then pulses green."],
      ],
    },
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const SIS_10_SLIDES = insertVideoSlides(SIS_10_BASE_SLIDES, [
  { after: "10.3", suffix: "b", title: "Vídeo: control del motor por el FADEC", video: { youtubeId: "U5eJ7gSmwno", title: "A320, CFM56-5B, Session 3, Engine control", channel: "Aviation Nuggets", durationSeconds: 304 } },
  { after: "10.9", suffix: "b", title: "Vídeo: las reversas", video: { youtubeId: "c6TyW240O8s", title: "A320 Engines - Thrust Reversers", channel: "MindSpaceX Aviation", durationSeconds: 286 } },
]);

export const MCC_SIS_10: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000205",
  course_id: MCC_COURSE_ID,
  title: "SIS-10. Motores CFM56-5B",
  slug: "sis-10-motores-cfm56",
  sequence_order: 27,
  lesson_order: 27,
  min_seconds: mccLessonMinSeconds(SIS_10_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_10_SLIDES),
};

export const SIS_10_SLIDE_COUNT = SIS_10_SLIDES.length;
