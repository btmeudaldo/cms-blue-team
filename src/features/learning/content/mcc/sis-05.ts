/**
 * SIS-05 — Sistema de combustible.
 *
 * Reparto del 3-dic-2026: una lección por sistema (antiguas 2.11–2.15 de SIS-02). Ampliación del
 * 3-dic-2026 (docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, etapa 2): 5 → 11 diapositivas con las cantidades
 * y temperaturas de la página FUEL, el FOB y los memos, el FQI/FLSCU, el repostaje y los dos paneles de
 * repostaje.
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Fuente: FCOM 23MAR26 DSC-28 (Fuel), solo bloques «Applicable to: ALL» o del grupo de la variante de
 * referencia. Depósitos con las cantidades usables del grupo (DSC-28-10-20, densidad 0.785 kg/l).
 * Sin ACT (opcional): tapado en las figuras (scratch/mk_sis05_mask_act.py) y fuera del texto.
 *
 * Criterio de redacción: a la derecha, la figura del propio FCOM (imagen incrustada, sin cabecera ni
 * marcas); a la izquierda, el texto FCOM literal en inglés que la explica.
 * No se repite lo que ya está en otras lecciones: la comprobación FOB + fuel used (SOP-06/08) y el
 * combustible mínimo y el desequilibrio (VAAF-T1).
 * Arquitectura: docs/mcc/08_ARQUITECTURA_PDP.md.
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-05";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795631001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_05_BASE_SLIDES: MccSlideSpec[] = [
  // ── C. Combustible (ATA 28) ──────────────────────────────────────────────
  {
    comment: "SLIDE SIS-05.1: Fuel system general and tanks",
    eyebrow: EYEBROW,
    title: "5.1 Sistema de combustible: depósitos",
    subtitle: "ATA 28 · Fuel",
    leftPct: 50,
    leftTitle: "GENERAL / TANKS (DSC-28-10)",
    rightTitle: "FUEL TANKS",
    image: fig("fuel_tanks"),
    imageAlt: "Fuel tanks: vent, outer and inner tanks in each wing and the center tank",
    sourceRef: src("DSC-28-10-10 General / DSC-28-10-20 Tanks"),
    cards: [
      {
        heading: "General",
        bullets: [
          "Supplies fuel to the engines and the Auxiliary Power Unit (APU).",
          "Circulates fuel to cool the Integrated Drive Generator (IDG).",
          "Keeps fuel in the outer tanks for wing bending and flutter relief.",
        ],
      },
      {
        heading: "Tanks",
        paragraph:
          "The wings have inner and outer tanks. There is a vent surge tank outboard of the outer tank in each wing. When the aircraft has been refueled to maximum capacity, the fuel can expand by 2 % (20 °C temperature rise) without spilling.",
      },
    ],
    table: {
      headers: ["Usable fuel", "Liters", "KG"],
      rows: [
        ["Outer tanks", "880 x 2", "691 x 2"],
        ["Inner tanks", "6 924 x 2", "5 435 x 2"],
        ["Center tank", "8 250", "6 476"],
        ["Total", "23 859", "18 729"],
      ],
    },
    alert: {
      level: "NOTE",
      text: "Fuel density : 0.785 kg/l or 6.551 lb/US Gal.",
    },
  },
  {
    comment: "SLIDE SIS-05.2: Engine feed",
    eyebrow: EYEBROW,
    title: "5.2 Alimentación de los motores",
    subtitle: "ATA 28 · Engine Feed",
    leftPct: 45,
    leftTitle: "ENGINE FEED (DSC-28-10-30)",
    rightTitle: "ENGINE FEED",
    image: fig("fuel_engine_feed"),
    imageAlt: "Engine feed schematic with inner and outer tanks, pumps, sequence valves, crossfeed valve and LP valves",
    sourceRef: src("DSC-28-10-30 Engine Feed"),
    cards: [
      {
        heading: "Tank pumps",
        paragraph:
          "The system has six main fuel pumps. In normal operation each engine is supplied by one pump in the center tank or two pumps in its own side inner tank. All wing tank pumps remain on throughout the flight. They are fitted with pressure relief sequence valves which ensure that, when all pumps are running, the center tank pumps will deliver fuel preferentially.",
      },
      {
        heading: "Valves",
        bullets: [
          "Intertank transfer valves: two electrical transfer valves in each wing permit fuel transfer from outer to inner tank.",
          "Cross feed valve: allows both engines to be fed from one side or one engine to be fed from both sides.",
          "Engine LP valves: closed by either the engine master switch, or the ENG FIRE PUSH pushbutton.",
          "Suction valves: allow engines to be fed by gravity if the inner tank pumps fail.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "Center tank pumps are not fitted with suction valves. Therefore, gravity feeding is not possible from the center tank.",
    },
  },
  {
    comment: "SLIDE SIS-05.3: Fuel feed sequence and recirculation",
    eyebrow: EYEBROW,
    title: "5.3 Secuencia de alimentación y recirculación",
    subtitle: "ATA 28 · Feed Sequence",
    leftPct: 55,
    leftTitle: "FUEL FEED SEQUENCE / RECIRCULATION (DSC-28-10)",
    rightTitle: "FUEL RECIRCULATION",
    image: fig("fuel_recirculation"),
    imageAlt: "Fuel recirculation through the IDG cooler and the fuel return valve back to the outer tank",
    sourceRef: src("DSC-28-10-30 Fuel Feed Sequence / DSC-28-10-60 Fuel Recirculation System"),
    cards: [
      {
        heading: "Feed sequence",
        bullets: [
          "The center tank feeds the engines, when the center tank pumps are not stopped by the control logic. The inner tanks feed the engines when the center tank pumps are stopped.",
          "When an inner tank reaches full level (overflow), each center tank pump stops until approximately 500 kg (1 100 lb) of the fuel in its associated inner tank has been used (when the fuel level reaches the underfull sensors).",
          "Each inner tank empties down to 750 kg (1 650 lb). The transfer valves then open and the outer tanks drain into the inner tanks. When open, the valves are latched open; they close at the next refueling.",
        ],
      },
      {
        heading: "Recirculation",
        paragraph:
          "Some of the fuel supplied to each engine goes from the high-pressure fuel line, through the IDG heat exchanger, to the fuel return valve and back to the outer fuel tank. The FADEC controls the fuel return valve.",
      },
    ],
    alert: {
      level: "NOTE",
      text: "With the MODE SEL in the MAN position, the center tank pumps will run. In manual mode, the CTR TK PUMP pb-sw must be selected OFF, when the center tank is empty.",
    },
  },
  // 4-dic-2026 (pendiente de la etapa 2): la precisión del FQI degradado (DSC-28-20 Total Fuel Indication, grupo de
  // referencia) se añade en 5.7. La lógica de recirculación con MODE SEL y la alimentación del APU no caben en 5.2/5.3.
  {
    comment: "SLIDE SIS-05.4: FUEL overhead panel",
    eyebrow: EYEBROW,
    title: "5.4 Panel FUEL del techo",
    subtitle: "ATA 28 · Controls and Indicators",
    leftPct: 50,
    leftTitle: "OVERHEAD PANEL (DSC-28-20)",
    rightTitle: "FUEL PANEL",
    image: fig("fuel_overhead"),
    imageAlt: "FUEL overhead panel with L and R TK PUMPS, CTR TK PUMP 1 and 2, MODE SEL and X FEED pushbuttons",
    sourceRef: src("DSC-28-20 Overhead Panel"),
    cards: [],
    table: {
      headers: ["Control", "Function"],
      rows: [
        ["L(R) TK PUMPS 1(2) pb-sw", "Pump is on (but only fuel feeds) when the delivery pressure of the center tank pumps drops below the threshold. FAULT: delivery pressure drops."],
        ["CTR TK PUMP 1(2) pb-sw", "Pump is automatically controlled when AUTO mode is selected. FAULT: the pump is in operation and the delivery pressure drops."],
        ["MODE SEL pb-sw · AUTO", "Center tank pumps run at engine start for 2 min; run if the slats are retracted; stop 5 min after center tank low level is reached."],
        ["MODE SEL pb-sw · MAN", "Flight crew manually controls the center tank pumps."],
        ["MODE SEL FAULT", "Center tank has more than 250 kg (550 lb) and the left or right wing tank has less than 5 000 kg (11 000 lb)."],
        ["X FEED pb-sw", "ON: the valve opens. OPEN light (green): the valve is fully open."],
      ],
    },
  },
  {
    comment: "SLIDE SIS-05.5: ECAM FUEL page",
    eyebrow: EYEBROW,
    title: "5.5 Página ECAM FUEL",
    subtitle: "ATA 28 · ECAM FUEL Page",
    leftPct: 45,
    leftTitle: "ECAM FUEL PAGE (DSC-28-20)",
    rightTitle: "ECAM FUEL PAGE",
    image: fig("ecam_fuel"),
    imageAlt: "ECAM FUEL page with fuel used, FOB, LP valves, crossfeed, pumps, transfer valves, quantities and temperatures",
    sourceRef: src("DSC-28-20 ECAM FUEL Page"),
    cards: [],
    table: {
      headers: ["Indication", "Meaning"],
      rows: [
        ["Wing pump · \"LO\" amber", "Pump pressure is low (pump contactor on)."],
        ["Wing pump · crossline amber", "Pump contactor is off."],
        ["CTR pump · crossline green", "Pump contactor is off, and auto shut-off is required."],
        ["CTR pump · crossline amber", "Pump contactor is off, and auto shut-off is not required."],
        ["LP valve · inline amber", "The valve is open when the associated ENG MASTER lever (APU MASTER SW pb-sw) is set to OFF, or the ENG FIRE pb-sw (APU FIRE pb-sw) is released."],
        ["LP valve · crossline amber", "The ENG valve is fully closed, or the APU valve is closed with the APU MASTER SW pb-sw set to ON."],
        ["LP valve · transit amber", "The valve is in transit."],
      ],
    },
  },
  {
    comment: "SLIDE SIS-05.6: ECAM FUEL page quantities and temperatures",
    eyebrow: EYEBROW,
    title: "5.6 Página FUEL: cantidades y temperaturas",
    subtitle: "ATA 28 · ECAM FUEL Page",
    leftPct: 50,
    leftTitle: "QUANTITY / TEMPERATURE (DSC-28-20)",
    rightTitle: "ECAM FUEL PAGE · TANKS",
    image: fig("ecam_fuel_quantities"),
    imageAlt: "Lower part of the ECAM FUEL page: wing and center tank pumps, transfer valves, fuel quantity and fuel temperature of each tank",
    sourceRef: src("DSC-28-20 ECAM FUEL Page"),
    cards: [
      {
        heading: "Fuel quantity indication",
        bullets: [
          "It is normally in green. Two dashes appear across the last two digits when the FQI is inaccurate.",
          "The outer indication is boxed amber, if both transfer valves fail to open when the inner is at low level.",
          "The center tank indication is boxed amber, if both center tank pumps are failed, or are switched OFF.",
          "An advisory appears in flight phases 2 and 6, when the difference between the fuel quantities in the two wings is greater than 1 500 kg (3 300 lb). The wing inner and outer tank indications pulse with the highest fuel level.",
        ],
      },
      {
        heading: "Fuel temperature indication",
        paragraph:
          "This appears when its associated temperature sensor is wet. It is normally in green. An advisory only appears in phases 2 and 6, when the fuel temperature is above 45 °C for the inner cell, or 55 °C for the outer cell, or below -40 °C. It becomes amber, and the ECAM displays a caution, if the temperature goes above the high limit or below the low limit.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-05.7: Total fuel indication and fuel memos",
    eyebrow: EYEBROW,
    title: "5.7 FOB en la pantalla superior y memos de combustible",
    subtitle: "ATA 28 · ECAM Upper Display",
    leftPct: 50,
    leftTitle: "TOTAL FUEL / MEMO DISPLAY (DSC-28-20)",
    rightTitle: "ECAM UPPER DISPLAY",
    image: fig("fuel_ewd_fob"),
    imageAlt: "ECAM upper display with the FOB total fuel indication and the CTR TK FEEDG, FUEL X FEED, OUTER TK FUEL XFRD and REFUELG memos",
    sourceRef: src("DSC-28-20 ECAM Upper Display / Memo Display"),
    cards: [
      {
        heading: "Total fuel indication",
        paragraph:
          "An amber half box appears around FOB, when the displayed quantity is not all usable (intercell transfer valve failure or loss of center tank pumps). If the FOB indication is displayed with two dashes across the two least significant digits, the FQI is in degraded mode. In this case, the ECAM FUEL page can be called on ECAM lower display to determine which tank is affected.",
        bullets: [
          "Loss of accuracy in degraded mode — wing outer tank: +20 kg, –200 kg; wing inner tank: ±110 kg; center tank: ±130 kg; all tanks: +390 kg, –750 kg.",
        ],
      },
      {
        heading: "Memos",
        bullets: [
          "CTR TK FEEDG: This memo appears in green, if at least one center tank pump is energized.",
          "FUEL X FEED: This memo appears in green, if the fuel X FEED pb-sw is ON, and the X FEED valve is not fully closed. It appears in amber in flight phases 3, 4, or 5.",
          "OUTR TK FUEL XFRD: This memo appears in green, if at least one transfer valve is open in one wing tank.",
          "REFUELG: This memo appears in green, when the door of the refuel control panel is open, or the PWR pb-sw of the refuel control panel in the cockpit is ON.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-05.8: Fuel quantity indication and level sensing",
    eyebrow: EYEBROW,
    title: "5.8 Medición de combustible: FQI y FLSCU",
    subtitle: "ATA 28 · Fuel Quantity Indication and Level Sensing",
    leftPct: 55,
    leftTitle: "FQI / FLSCU (DSC-28-10-80)",
    rightTitle: "FUEL SYSTEM ARCHITECTURE",
    image: fig("fuel_architecture"),
    imageAlt: "Fuel system architecture: FQI computer, fuel level sensing control unit, fuel probes and sensors, refuel valves, refuelling control panel, FMGS, ADIRS and ECAM",
    sourceRef: src("DSC-28-10-80 Fuel Quantity Indication and Level Sensing"),
    cards: [
      {
        heading: "Fuel quantity indication (FQI) system",
        paragraph:
          "The FQI is a computerized system that transmits the actual total fuel mass, as well as the quantity and temperature of fuel in the tanks, to the ECAM, and controls automatic refueling. Two channels perform fuel computations : channel 2 activates automatically if channel 1 fails.",
        bullets: [
          "a set of capacitance probes in each tank to measure fuel level and temperature.",
          "one densitometer (cadensicon) sensor in each wing inner tank permitting the calculation of the fuel quantity.",
          "one Capacitance Index Compensator (CIC) in each inner tank giving the dielectric constant of the fuel in case of cadensicon failure.",
        ],
      },
      {
        heading: "Fuel level sensing control unit (FLSCU)",
        paragraph:
          "The fuel level system generates fuel-level and fuel-temperature signals in order to operate the appropriate switching functions for refueling and defueling and control the IDG cooling recirculation system. When fuel quantity in one wing tank goes below 750 kg (1 650 lb), the low-level sensor triggers the LO LVL warning on ECAM. The LO LVL warning is totally independent from the displayed fuel quantity indication of the tank.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-05.9: Refueling and defueling",
    eyebrow: EYEBROW,
    title: "5.9 Repostaje y vaciado",
    subtitle: "ATA 28 · Refueling and Defueling",
    leftPct: 50,
    leftTitle: "REFUELING - DEFUELING (DSC-28-10-70)",
    rightTitle: "REFUEL SYSTEM",
    image: fig("fuel_refuel_system"),
    imageAlt: "Refuel system: refuel coupling, refuel valves, refueling gallery, spill pipe, high level sensors and transfer valve",
    sourceRef: src("DSC-28-10-70 Refueling and Defueling"),
    cards: [
      {
        heading: "Automatic refueling",
        paragraph:
          "A gallery connects the refuel coupling to each tank's refuel valve. Refueling is normally automatic, the required fuel load being set on the preselector. Automatic refueling starts with the outer tanks. If the selected fuel load exceeds the wing tank capacity, the center tank is simultaneously refueled. When an outer tank is full, the fuel overflows into the inner tank through a spill pipe. Refuel valves close automatically, when the tanks contain the preselected load, or when sensors detect a high fuel level.",
      },
      {
        heading: "Notes",
        bullets: [
          "Electrical transients (caused by switching among the APU, the external and the engine electrical supply) during automatic refueling may stop the process. If the automatic refueling process is stopped, it is necessary to re-enter the Preselected Fuel Quantity.",
          "The aircraft can be refueled, when only battery power is available. The wing tanks can be refueled by gravity, through refueling points on top of the wings.",
          "A transfer valve, between the engine feed system and the refueling gallery, allows the tank pumps to transfer fuel from one tank to another, and defueling through the refuel coupling.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-05.10: External refuel panel",
    eyebrow: EYEBROW,
    title: "5.10 Panel exterior de repostaje",
    subtitle: "ATA 28 · Controls and Indicators",
    leftPct: 55,
    leftTitle: "EXTERNAL REFUEL PANEL (DSC-28-20)",
    rightTitle: "EXTERNAL REFUEL PANEL",
    image: fig("fuel_refuel_panel_ext"),
    imageAlt: "External refuel panel: fuel quantity indicator, HI LVL lights, REFUEL VALVES selectors, MODE SELECT, TEST and BATT POWER switches, preselector and END light",
    sourceRef: src("DSC-28-20 External Refuel Panel"),
    cards: [],
    table: {
      headers: ["Control · Indication", "Function"],
      rows: [
        ["HI LVL light", "This blue light comes on, when the system detects a high fuel level. The corresponding refuel valve closes automatically."],
        ["REFUEL VALVES selector", "NORM: Automatic refueling logic controls the refuel valves. OPEN: each refuel valve closes, when the system detects a high level in the associated tank. SHUT: Valves close."],
        ["MODE SELECT sw", "OFF: Refuel system is de-energized. REFUEL: automatic or manual mode depending on the REFUEL VALVES sw. DEFUEL XFR: Refuel/Defuel transfer valve opens."],
        ["OPEN light", "This amber light comes on when the defuel transfer valve is open."],
        ["TEST sw", "HI LVL: The HI LVL lights come on if high level sensors and associated circuits are serviceable. LTS: Lights on panel and all 8's on FQI and preselector come on."],
        ["END light", "This green light comes on steady when automatic refueling is completed. It flashes green if refueling is aborted."],
        ["BATT POWER toggle switch", "ON: HOT BUS 1 supplies the FQI. The electrical supply is automatically cut off after 10 min, if no refuel operation is selected, or at the end of refueling."],
      ],
    },
  },
  {
    comment: "SLIDE SIS-05.11: Cockpit refuel panel",
    eyebrow: EYEBROW,
    title: "5.11 Panel de repostaje en cabina",
    subtitle: "ATA 28 · Controls and Indicators",
    leftPct: 50,
    leftTitle: "REFUEL PANEL (DSC-28-20)",
    rightTitle: "COCKPIT REFUEL PANEL",
    image: fig("fuel_refuel_panel_ckpt"),
    imageAlt: "Cockpit refuel panel: PRESELECTED and ACTUAL displays, preselector switch, CKPT and END lights, PWR and CTL pushbutton switches",
    sourceRef: src("DSC-28-10-70 Refueling and Defueling / DSC-28-20 Refuel Panel"),
    cards: [
      {
        heading: "PWR pb-sw",
        bullets: [
          "ON: Refuel system is energized. Cockpit refuel control/preselector panels takes priority (cockpit lights illuminate on cockpit and external refuel control panels). Automatic high level test. REFUEL caption is displayed on ECAM.",
          "OFF: Refuel system is deenergized. ECAM “REFUEL” caption is cleared. Priority is cleared.",
          "FAULT: This amber light comes on when auto high level test not satisfied.",
        ],
      },
      {
        heading: "CTL pb-sw",
        bullets: [
          "ON: Start of refuel, (associated with refuel green light illumination on wing). Auto shut off occurs when the fuel quantity reaches the preselected quantity or in the case of HI level detection.",
          "OFF: Refuel stops. The selected load can be reset.",
        ],
      },
      {
        heading: "Lights",
        paragraph:
          "The END light comes on steady when automatic refueling is complete (associated with the green refuel light on wing extinguishing). The CKPT light comes on when PWR pb-sw switch is ON associated with the CKPT light on the external refuel control panel.",
      },
    ],
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const SIS_05_SLIDES = insertVideoSlides(SIS_05_BASE_SLIDES, [
  { after: "5.3", suffix: "b", title: "Vídeo: secuencia de alimentación de combustible", video: { youtubeId: "DFNzGxa3lAA", title: "A320 Fuel Feeding Sequence", channel: "MindSpaceX Aviation", durationSeconds: 398 } },
]);

export const MCC_SIS_05: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000209",
  course_id: MCC_COURSE_ID,
  title: "SIS-05. Sistema de combustible",
  slug: "sis-05-combustible",
  sequence_order: 22,
  lesson_order: 22,
  min_seconds: mccLessonMinSeconds(SIS_05_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_05_SLIDES),
};

export const SIS_05_SLIDE_COUNT = SIS_05_SLIDES.length;
