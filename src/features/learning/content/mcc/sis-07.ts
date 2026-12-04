/**
 * SIS-07 — APU, protección contra el fuego, hielo y lluvia.
 *
 * Reparto del 3-dic-2026: una lección por sistema (antiguas 3.9–3.15 de SIS-03). Ampliación del
 * 3-dic-2026 (docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, etapa 3): 7 → 11 diapositivas con la página
 * ECAM APU, la parada automática y de emergencia del APU, la protección contra el fuego del APU y los
 * pulsadores ANTI ICE. Fuente: FCOM 23MAR26 DSC-49 (APU), DSC-26 (Fire Protection) y DSC-30 (Ice and Rain Protection).
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Sustituye a CTA-3. Fuentes: FCOM 23MAR26 DSC-36 (Pneumatic), DSC-21 (Air Cond/Press), DSC-49 (APU),
 * DSC-26 (Fire Protection) y DSC-30 (Ice and Rain Protection), solo bloques aplicables a la variante de
 * referencia (su grupo de aplicabilidad) o ALL. La variante de cada figura se ha comprobado con `scratch/fcom_fig_applic.py`.
 * Sin equipos opcionales en el texto (calefacción de bodegas, FTIS, ACSC, RPCU, rain repellent, barrido
 * intermitente, aislamiento de ventilación de bodega).
 * Sin repetir: el arranque del APU en las SOP y los procedimientos de fuego/humo de SOP-12/13.
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-07";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795635001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis3_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_07_BASE_SLIDES: MccSlideSpec[] = [
  // ── C. APU (ATA 49) ──────────────────────────────────────────────────────
  {
    comment: "SLIDE SIS-07.1: APU general",
    eyebrow: EYEBROW,
    title: "7.1 APU: qué aporta y cómo está construido",
    subtitle: "ATA 49 · APU",
    leftPct: 50,
    leftTitle: "APU — GENERAL (DSC-49-10)",
    rightTitle: "APU",
    image: fig("apu_general"),
    imageAlt: "APU: load compressor, turbine, gearbox, starter, generator and APU bleed valve",
    sourceRef: src("DSC-49-10-10 General / DSC-49-10-20 Main Components"),
    cards: [
      {
        heading: "General",
        bullets: [
          "On the ground: bleed air for starting the engines and for the air conditioning system; electrical power to the electrical system.",
          "During takeoff: bleed air for air conditioning (for example, when optimum aircraft performance is required).",
          "In flight: backs up the electrical system and the air conditioning; can be used to start the engines.",
        ],
      },
      {
        heading: "Main components",
        bullets: [
          "A single-shaft gas turbine that drives the accessory gearbox (electrical generator, starter, etc.) and produces bleed air.",
          "The Electronic Control Box (ECB) sequences and monitors the start, monitors speed, temperature and bleed air, and controls the shutdown.",
          "The left fuel feed line supplies the APU. If pressure is not available (batteries only or pumps off) the APU FUEL PUMP starts automatically.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-07.2: APU overhead panel controls",
    eyebrow: EYEBROW,
    title: "7.2 APU: panel de techo (MASTER SW y START)",
    subtitle: "ATA 49 · Controls and Indicators",
    leftPct: 55,
    leftTitle: "APU PANEL (DSC-49-20)",
    rightTitle: "APU OVERHEAD PANEL",
    image: fig("ecam_apu"),
    imageAlt: "APU overhead panel with MASTER SW pb-sw and START pb-sw pushbuttons",
    sourceRef: src("DSC-49-20 Overhead Panel"),
    cards: [
      {
        heading: "MASTER SW pb-sw",
        paragraph:
          "Controls the power supply for the operation of the APU and its protective features, and the starting and shutdown sequences. When pressed: the APU air intake flap opens, the fuel isolation valve opens and the APU page appears on the ECAM. In shutdown, if the aircraft was using APU bleed air, the APU keeps running for a cooling period of 60 s up to 120 s.",
      },
      {
        heading: "START pb-sw",
        bullets: [
          "When the flap is completely open, the APU starter is energized; 1.5 s later the ignition turns ON.",
          "At N = 60 %, the starter is de-energized and the ignition turns OFF.",
          "The AVAIL light comes on when N is above 95 %: the APU can supply bleed air and electrical power.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-07.3: ECAM APU page",
    eyebrow: EYEBROW,
    title: "7.3 Página ECAM APU",
    subtitle: "ATA 49 · ECAM APU Page",
    leftPct: 52,
    leftTitle: "ECAM APU PAGE (DSC-49-20)",
    rightTitle: "ECAM APU PAGE",
    image: fig("apu_ecam_page"),
    imageAlt: "ECAM APU page with callouts (1) AVAIL to (10) LOW OIL LEVEL: APU GEN, bleed valve and pressure, N, EGT, FUEL LO PR and FLAP OPEN",
    sourceRef: src("DSC-49-20 ECAM APU Page / Memo Display"),
    cards: [],
    table: {
      headers: ["Callout · Indication", "Meaning"],
      rows: [
        ["(1) AVAIL", "Displayed in green when APU N is above 95 %."],
        ["(2) APU bleed air valve", "Inline green: not closed. Crossline green: closed. Crossline amber: closed and the APU bleed is ON."],
        ["(3) Bleed air pressure", "Relative bleed air pressure in green."],
        ["(4)-(5) APU GEN", "Line contactor closed: green. Parameters as on the ELEC page."],
        ["(6) FUEL LO PR", "Displayed in amber if APU fuel pressure gets low."],
        ["(7) FLAP OPEN", "Displayed in green when APU air intake flap is fully open."],
        ["(8) APU N", "Amber when N ≥ 102 %. Red when N ≥ 107 %."],
        ["(9) APU EGT", "Amber when EGT ≥ EGT MAX -33 °C. Red when EGT ≥ EGT MAX (automatic shutdown begins)."],
        ["(10) LOW OIL LEVEL", "Advisory on the ground, APU not running, when the ECB detects a low APU oil level."],
      ],
    },
  },
  {
    comment: "SLIDE SIS-07.4: APU automatic and emergency shutdown",
    eyebrow: EYEBROW,
    title: "7.4 Parada automática y de emergencia del APU",
    subtitle: "ATA 49 · Abnormal Operations",
    leftPct: 58,
    leftTitle: "APU SHUTDOWN (DSC-49-30 · DSC-26-20-20)",
    rightTitle: "EXTERNAL POWER PANEL",
    image: fig("apu_ext_panel"),
    imageAlt: "Location of the external power panel under the nose, with the APU FIRE light and the APU SHUT OFF pushbutton",
    sourceRef: src("DSC-49-30 Abnormal Operations / DSC-26-20-20 External Power Panel"),
    cards: [
      {
        heading: "APU automatic shutdown",
        paragraph:
          "In the case of an APU failure or misbehavior, the APU may automatically shut down, without a cooling period, in order to avoid subsequent damage. After more than three consecutive APU start attempts, the flight crew should wait 60 min before a new start attempt.",
        bullets: [
          "On ground with engines not running only: ECB failure, N overspeed (N is greater than 107 %), no speed.",
          "APU fire: on ground only.",
          "On ground and in flight, e.g. air inlet flap closed, loss of DC power, EGT more than approx. 700 °C, low oil pressure, no flame.",
        ],
      },
      {
        heading: "APU emergency shutdown · external power panel",
        paragraph:
          "An immediate APU emergency shutdown, without a cooling period, can occur when the APU FIRE pb of the overhead panel is pressed, or the APU SHUT OFF sw of the external power panel is pressed.",
        bullets: [
          "APU FIRE light: The red APU FIRE light comes on and an external warning horn sounds when the system detects an APU fire. The APU fire extinguisher discharges automatically 3 s after the appearance of the fire warning.",
          "APU SHUT OFF pb: used by the ground crew. The APU low pressure fuel shutoff valve closes and the shutdown sequence starts, with no cool down cycle. It also silences the external warning horn.",
        ],
      },
    ],
  },
  // ── D. Protección contra el fuego (ATA 26) ───────────────────────────────
  {
    comment: "SLIDE SIS-07.5: Engine and APU fire detection",
    eyebrow: EYEBROW,
    title: "7.5 Detección de fuego en motores y APU",
    subtitle: "ATA 26 · Fire Protection",
    leftPct: 52,
    leftTitle: "FIRE DETECTION (DSC-26-10 · 26-20-10)",
    rightTitle: "ENGINE FIRE DETECTION",
    image: fig("fire_engine"),
    imageAlt: "Engine fire detection: loops A and B, FDU with AND logic, CRC, ECAM and MASTER WARNING",
    sourceRef: src("DSC-26-10 General / DSC-26-20-10 Fire Detection and Detection Fault Logic"),
    cards: [
      {
        heading: "General",
        paragraph:
          "Fire and overheat detection for the engines and APU · smoke detection for the cargo compartments, the lavatories, and the avionics bay · fire extinguishing for the cargo compartments, the engines, the APU, and the lavatories.",
      },
      {
        heading: "Detection",
        bullets: [
          "Each engine and the APU have two identical detection loops (A and B) mounted in parallel and a Fire Detection Unit (FDU).",
          "A fire warning appears if both loops A and B send a fire signal, or one loop sends a fire signal and the other one is failed, or breaks occur in both loops within 5 s of each other (flame effect), or a test is performed on the FIRE panel.",
          "A fault in one loop does not affect the warning system: the unaffected loop still protects the aircraft. A loop-fault caution appears.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-07.6: FIRE panel and extinguishing",
    eyebrow: EYEBROW,
    title: "7.6 Panel FIRE y extinción",
    subtitle: "ATA 26 · Controls and Indicators",
    leftPct: 55,
    leftTitle: "EXTINGUISHING · FIRE PANEL (DSC-26-20)",
    rightTitle: "FIRE PANEL",
    image: fig("fire_panel"),
    imageAlt: "FIRE panel: ENG 1 and ENG 2 FIRE pb-sw, AGENT pushbuttons, APU FIRE pb-sw and TEST pushbuttons",
    sourceRef: src("DSC-26-20-10 Extinguishing / DSC-26-20-20 FIRE Panel"),
    cards: [
      {
        heading: "Extinguishing",
        paragraph:
          "Each engine has two fire extinguisher bottles; the APU has one. When an APU fire is detected on the ground, the APU automatically shuts down, and the extinguisher bottle discharges automatically.",
      },
      {
        heading: "ENG 1(2) FIRE pb-sw — when pushed (released)",
        paragraph:
          "Silences the aural fire warning · arms the fire extinguisher squibs · closes the low-pressure fuel valve, the hydraulic fire shut off valve, the engine bleed valve and the pack flow control valve · cuts off the FADEC power supply · deactivates the IDG.",
      },
      {
        heading: "AGENT pb · TEST pb",
        bullets: [
          "The AGENT pbs become active when the flight crew releases the FIRE pb-sw. A brief push discharges the agent. “SQUIB” comes on white; “DISCH” comes on amber when the bottle has lost pressure.",
          "The FIRE TEST pb tests the detection and extinguishing system: CRC, MASTER WARNING, ECAM warning and panel lights.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-07.7: APU FIRE pushbutton, agent and test",
    eyebrow: EYEBROW,
    title: "7.7 Fuego del APU: pulsador APU FIRE, agente y prueba",
    subtitle: "ATA 26 · FIRE Panel",
    leftPct: 60,
    leftTitle: "APU FIRE PROTECTION (DSC-26-20-20)",
    rightTitle: "FIRE PANEL · APU",
    image: fig("fire_panel_apu"),
    imageAlt: "APU part of the FIRE panel: APU FIRE pb-sw, AGENT pb with SQUIB and DISCH, and APU FIRE TEST pb",
    sourceRef: src("DSC-26-20-20 FIRE Panel"),
    cards: [
      {
        heading: "APU FIRE pb-sw — when pushed (released)",
        paragraph:
          "Shuts down the APU · silences the aural warning · arms the squib on the APU fire extinguisher · closes the low-pressure fuel valve · shuts off the APU fuel pump · closes the APU bleed valve and X bleed valve and deactivates the APU generator. The red lights come on, regardless of the PB-SW position, whenever an APU fire warning is activated.",
      },
      {
        heading: "APU AGENT pb — red disk",
        paragraph:
          "A red disk, which is outside at the rear of the fuselage, signals that the agent is not discharged overboard due to bottle overpressure.",
      },
      {
        heading: "APU FIRE TEST pb",
        paragraph:
          "This PB tests the operation of the APU fire detection and extinguishing system. If the fire test is performed on ground with only batteries to supply the electrical network: the SQUIB light and DISCH light come on, without ECAM warnings, and the red APU FIRE pb-sw light partially comes on, as one of the sets of bulbs is not electrically available.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-07.8: Cargo smoke detection and extinguishing",
    eyebrow: EYEBROW,
    title: "7.8 Humo en bodegas: detección y extinción",
    subtitle: "ATA 26 · Cargo Compartments",
    leftPct: 52,
    leftTitle: "CARGO COMPARTMENTS (DSC-26-50)",
    rightTitle: "CARGO SMOKE DETECTION",
    image: fig("cargo_smoke"),
    imageAlt: "Cargo smoke detection: forward and aft detectors, AND/OR logic, CARGO SMOKE panel and ECAM",
    sourceRef: src("DSC-26-50-10 Smoke Detection / Fire Extinguishing / DSC-26-50-20 CARGO SMOKE Panel"),
    cards: [
      {
        heading: "Smoke detection",
        bullets: [
          "Two smoke detectors in the forward and four in the aft cargo compartment ceiling panel cavities, each linked to one of two detection loops (dual loop principle).",
          "Smoke in one cavity activates the cargo smoke warning if both smoke detectors detect smoke, or one smoke detector detects smoke and the other is inoperative.",
        ],
      },
      {
        heading: "Fire extinguishing",
        paragraph:
          "One fire bottle with two discharge heads supplies one nozzle in the forward and two nozzles in the aft cargo compartment. The FWD(AFT) DISCH pb discharges the agent in approximately 60 s, ensuring a sufficient agent concentration for 60 min. When the bottle is empty, the DISCH light comes on amber.",
      },
    ],
    alert: {
      level: "NOTE",
      text: "The TEST pb, pressed for at least 3 s, tests the smoke detectors in sequence, turns on the red SMOKE lights twice and displays the ECAM warning.",
    },
  },
  // ── E. Hielo y lluvia (ATA 30) ───────────────────────────────────────────
  {
    comment: "SLIDE SIS-07.9: Wing and engine anti-ice",
    eyebrow: EYEBROW,
    title: "7.9 Antihielo de ala y de motor",
    subtitle: "ATA 30 · Ice and Rain Protection",
    leftPct: 55,
    leftTitle: "WING / ENGINE ANTI-ICE (DSC-30-20 · 30-30)",
    rightTitle: "WING ANTI-ICE",
    image: fig("wing_aice"),
    imageAlt: "Wing anti-ice: WING pushbutton, wing valves and heated outboard slats 3, 4 and 5",
    sourceRef: src("DSC-30-10 General / DSC-30-20 Wing Anti-Ice / DSC-30-30 Engine Anti-Ice"),
    cards: [
      {
        heading: "Wing anti-ice",
        bullets: [
          "In flight, hot air from the pneumatic system heats the three outboard slats (3-4-5) of each wing, through one valve in each wing controlled by the WING pushbutton.",
          "On ground, the flight crew can initiate a 30 s test sequence by turning the system ON. If a leak is detected, the affected side's valve automatically closes.",
          "When wing anti-ice is selected, the N1 limit is automatically reduced, and the idle N1 is automatically increased. If the electrical power supply fails, the valves close.",
        ],
      },
      {
        heading: "Engine anti-ice",
        bullets: [
          "An independent air bleed from the high pressure compressor protects each engine nacelle from ice, through a two-position valve controlled by one pushbutton per engine.",
          "The valve automatically closes, if air is unavailable (engine not running). In the case of an ELEC EMER CONFIG alert, the valves automatically open.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-07.10: WING and ENG ANTI ICE pushbuttons",
    eyebrow: EYEBROW,
    title: "7.10 Pulsadores ANTI ICE: WING y ENG",
    subtitle: "ATA 30 · Overhead Panel",
    leftPct: 52,
    leftTitle: "ANTI ICE PANEL (DSC-30-20-20 · 30-30-20)",
    rightTitle: "ANTI ICE PANEL",
    image: fig("anti_ice_overhead"),
    imageAlt: "ANTI ICE overhead panel: WING, ENG 1 and ENG 2 pushbuttons with FAULT and ON, and PROBE/WINDOW HEAT",
    sourceRef: src("DSC-30-20-20 / DSC-30-30-20 Overhead Panel and Memo Display / DSC-30-30-10 Description"),
    cards: [
      {
        heading: "WING ANTI ICE pb sw",
        bullets: [
          "This switch controls the wing anti ice system on the left and right sides simultaneously.",
          "ON: Light comes on blue. WING A. ICE appears on the ECAM MEMO page. Wing anti ice control valves open if a pneumatic supply is available.",
          "FAULT: if the position of the anti-icing control valve is not the required position, or low pressure is detected. The amber FAULT light comes on briefly as the valves transit.",
        ],
      },
      {
        heading: "ENG 1 (2) ANTI ICE pb-sw",
        bullets: [
          "ON: Light comes on blue. ECAM MEMO displays “ENG A. ICE”. Engine anti-icing valve opens if bleed air is available from the engine.",
          "FAULT: if the position of the anti-ice valve disagrees with the ENG 1 (2) pushbutton selection. The amber FAULT light comes on briefly as valve transits.",
          "When an engine anti-ice valve is open, the N1 or EPR limit is automatically reduced and, if necessary, the idle N1 or EPR is automatically increased for both engines in order to provide the required pressure.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-07.11: Window heat, probes heat and wipers",
    eyebrow: EYEBROW,
    title: "7.11 Calefacción de ventanas y sondas, y limpiaparabrisas",
    subtitle: "ATA 30 · Window Heat / Probes Heat / Rain Removal",
    leftPct: 58,
    leftTitle: "WINDOW · PROBES HEAT · WIPERS (DSC-30-40 · 50 · 60)",
    rightTitle: "PROBE/WINDOW HEAT pb",
    image: fig("probes"),
    imageAlt: "PROBE/WINDOW HEAT pushbutton in AUTO",
    sourceRef: src("DSC-30-40 Window Heat / DSC-30-50 Probes Heat / DSC-30-60 Rain Removal"),
    cards: [
      {
        heading: "Window heat",
        paragraph:
          "Electrical heating anti-ices each windshield and defogs the cockpit side windows. Two independent WHC regulate the system. The windshield heating operates at low power on ground and at normal power in flight.",
      },
      {
        heading: "Probes heat",
        bullets: [
          "Electrical heating protects pitot probes, static ports, AOA probes and TAT probes. Three independent PHCs control and monitor the Captain, F/O and STBY probes.",
          "Probes and windows are heated automatically in flight, or on the ground (except TAT probes) provided one engine is running. ON: heated permanently.",
        ],
      },
      {
        heading: "Wipers",
        paragraph: "Each front windshield has an electrical wiper with two speeds, controlled by a rotary selector. When turned off, the wiper stops out of view.",
      },
    ],
    alert: {
      level: "CAUTION",
      text: "Ensure that the probe covers are removed before setting the PROBE/WINDOW HEAT pb-sw to ON.",
    },
  },
];

// Etapa 10 (4-dic-2026): vídeos propuestos en docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, privados hasta la aprobación del HT.
const SIS_07_SLIDES = insertVideoSlides(SIS_07_BASE_SLIDES, [
  { after: "7.2", suffix: "b", title: "Vídeo: arranque y parada del APU", video: { youtubeId: "aKDvslsRcAE", title: "Airbus A320 APU System - How to START & Turn Off APU", channel: "Commercial Aviation Training", durationSeconds: 578 } },
  { after: "7.7", suffix: "b", title: "Vídeo: protección e indicaciones de fuego del APU", video: { youtubeId: "ouxBfnEdHnI", title: "A320 APU Fire Protection and Indication", channel: "AME Tech Talk", durationSeconds: 595 } },
  { after: "7.10", suffix: "b", title: "Vídeo: protección contra hielo y lluvia", video: { youtubeId: "kNs9eKRpWOc", title: "Airbus A320 ICE & RAIN Protection System", channel: "Commercial Aviation Training", durationSeconds: 684 } },
  { after: "7.10", suffix: "c", title: "Vídeo: técnica de ice shedding de los motores", video: { youtubeId: "kI5HRLX6kC0", title: "A320 Ice Shedding Technique (Real Pilot Explanation)", channel: "Airbus Cockpit Coach", durationSeconds: 467 } },
]);

export const MCC_SIS_07: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000210",
  course_id: MCC_COURSE_ID,
  title: "SIS-07. APU, protección contra el fuego, hielo y lluvia",
  slug: "sis-07-apu-fuego-hielo-lluvia",
  sequence_order: 24,
  lesson_order: 24,
  min_seconds: mccLessonMinSeconds(SIS_07_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_07_SLIDES),
};

export const SIS_07_SLIDE_COUNT = SIS_07_SLIDES.length;
