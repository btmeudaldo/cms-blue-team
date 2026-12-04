/**
 * SIS-01 — Generalidades del avión.
 *
 * Reparto del 3-dic-2026: una lección por sistema. Diapositivas 1.1–1.4 de la antigua SIS-01,
 * sin cambios de texto. Fuente: FCOM 23MAR26 DSC-20 (Aircraft General).
 * Etapa 6 (3-dic-2026): 1.5–1.10 nuevas (DSC-20-40/50, DSC-25-10-30, DSC-33). Figuras con lo opcional
 * tapado: GLS/MLS en la geometría de aproximación. Auditoría 4-dic: NAV & LOGO restaurado en EXT LT (luces
 * de logo y de navegación dobles instaladas según GEN-IFIT; solo se tapa la marca de opcional).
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
  // ── Etapa 6 (3-dic-2026): geometría, equipo de cabina y luces (ATA 20/25/33) ──
  {
    comment: "SLIDE SIS-01.5: Ground clearance diagram",
    eyebrow: EYEBROW,
    title: "1.5 Distancia al suelo: alabeo y cabeceo de contacto",
    subtitle: "ATA 20 · Ground Clearance",
    leftPct: 42,
    leftTitle: "GROUND CLEARANCE DIAGRAM (DSC-20-40)",
    rightTitle: "GROUND CLEARANCE DIAGRAM",
    image: fig("ground_clearance"),
    imageAlt: "Body pitch up angle versus body roll angle at which the aircraft contacts the ground, with shock absorbers fully extended and fully compressed",
    sourceRef: src("DSC-20-40 Ground Clearance Diagram"),
    cards: [
      {
        heading: "Contact points (figure)",
        bullets: [
          "A — Landing gear and rear fuselage",
          "B — Landing gear and stabilizer",
          "C — Landing gear and wing tip",
          "D — Landing gear and nacelle",
        ],
      },
    ],
    table: {
      headers: ["Body roll / pitch (figure)", "Shock absorber fully extended", "Shock absorber fully compressed"],
      rows: [
        ["Wings level (roll 0°)", "Pitch 13.5°", "Pitch 11.7°"],
        ["Rear fuselage / stabilizer", "Roll 6.3° · pitch 16°", "Roll 8.6° · pitch 13.6°"],
        ["Stabilizer / wing tip", "Roll 14.8° · pitch 14.5°", "Roll 12° · pitch 13.1°"],
        ["Wing tip / nacelle", "Roll 20° · pitch 0°", "Roll 16° · pitch 2.9° / 0°"],
      ],
    },
    alert: {
      level: "NOTE",
      text: "Con alas niveladas y los amortiguadores comprimidos, la cola toca el suelo a 11,7° de cabeceo. El indicador de límite de cabeceo por tailstrike del PFD (SIS-02) usa un valor fijo correspondiente al tren principal comprimido.",
    },
  },
  {
    comment: "SLIDE SIS-01.6: ILS final approach and landing geometry, minimum visual ground segments",
    eyebrow: EYEBROW,
    title: "1.6 Geometría de aproximación ILS y segmento visual mínimo",
    subtitle: "ATA 20 · Landing Geometry",
    leftPct: 47,
    leftTitle: "LANDING GEOMETRY (DSC-20-50)",
    rightTitle: "FINAL APPROACH GEOMETRY · VISUAL GROUND SEGMENTS",
    image: fig("approach_geometry"),
    imageAlt: "ILS final approach and landing geometry with main gear heights at threshold, and minimum visual ground segments in the flare for CAT II and CAT III",
    sourceRef: src("DSC-20-50 ILS Final Approach and Landing Geometry / Minimum Visual Ground Segments (Flare Phase)"),
    cards: [
      {
        heading: "Final approach and landing geometry (figure)",
        bullets: [
          "Conditions: flaps FULL · ILS antenna at 50 ft at threshold · no flare · pitch angle 4°.",
          "Pilot 56 ft · main gear when antenna at threshold 37 ft · main gear at threshold 34 ft (RA indication).",
          "Glide path 2°5: A 348 m (1 145 ft), B 112 m (366 ft), touchdown point C 236 m (779 ft).",
          "Glide path 3°: A 291 m (954 ft), B 93 m (306 ft), touchdown point C 198 m (648 ft).",
        ],
      },
    ],
    table: {
      headers: ["Visual ground segment (figure)", "CAT III · H 15 ft (θ = 5.4°)", "CAT III · H 50 ft (θ = 4.7°)", "CAT II · H 100 ft (θ = 4.7°)"],
      rows: [
        ["Visual segment", "60 m (197 ft)", "60 m (197 ft)", "120 m (394 ft)"],
        ["Obscured (B)", "43 m (140 ft)", "79 m (259 ft)", "134 m (442 ft)"],
        ["Minimum RVR", "103 m (337 ft)", "139 m (456 ft)", "254 m (836 ft)"],
      ],
    },
    alert: {
      level: "NOTE",
      text: "This drawing illustrates that, for a CAT III landing (60 m minimum visual segment), the minimum Runway Visual Range (RVR) is 103 m at 15 ft.",
    },
  },
  {
    comment: "SLIDE SIS-01.7: Pilot seats and observer seat",
    eyebrow: EYEBROW,
    title: "1.7 Asientos de los pilotos y del observador",
    subtitle: "ATA 25 · Flight Deck Seats",
    leftPct: 50,
    leftTitle: "PILOT SEATS · OBSERVER SEAT (DSC-25-10-30)",
    rightTitle: "PILOT SEAT — CIRCUIT BREAKER",
    image: fig("pilot_seat"),
    imageAlt: "Pilot seat with the seat circuit breaker under the seat",
    sourceRef: src("DSC-25-10-30 Pilot Seat Mechanical/Electrical Adjustment / Head Rest / Observer Seat Adjustment"),
    cards: [
      {
        heading: "Pilot seat adjustment",
        bullets: [
          "To electrically adjust a seat, the occupant must press the appropriate control switch in the desired direction. When the seat reaches the desired position, the occupant must release the control switch.",
          "To mechanically adjust a seat, the occupant must lift the appropriate control handle. On electrically-powered seats, the mechanical adjustment is a backup: Electrically adjust the seat.",
          "Carefully select the applicable control handle, and place the hand on that handle only. Keep the other hand away from any other areas under the seat.",
          "A circuit breaker is under the seat. When this circuit breaker is pulled, it stops the electrical power to the seat.",
        ],
      },
      {
        heading: "Observer seat — three positions",
        bullets: [
          "Normal: centered on aircraft axis.",
          "Intermediate: clear of the cockpit entrance.",
          "Stowed: seat vertical and headrest folded back. The seat is not usable in this position.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-01.8: Cockpit lighting",
    eyebrow: EYEBROW,
    title: "1.8 Iluminación de la cabina de vuelo",
    subtitle: "ATA 33 · Cockpit Lighting",
    leftPct: 60,
    leftTitle: "COCKPIT LIGHTING (DSC-33-10)",
    rightTitle: "COCKPIT LIGHTING — SCHEMATIC",
    image: fig("cockpit_lighting"),
    imageAlt: "Cockpit lighting schematic: dome lights, standby compass light, map lights, instrument panel lights, console and briefcase lights, map holder light and pedestal light, with their control knobs",
    sourceRef: src("DSC-33-10 Cockpit Lighting - General / Description / Controls and Indicators"),
    cards: [
      {
        heading: "General",
        paragraph:
          "Two dimmable dome lights provide lighting for the overall cockpit. When the batteries are supplying electrical power, only the right-hand dome light is on line.",
      },
    ],
    table: {
      headers: ["Control", "Function"],
      rows: [
        ["ANN LT sw", "TEST: turns on the lights of all the annunciators pb, pb-sw, and selectors; the number 8 is displayed on all LCD of the FCU · BRT: maximum brightness · DIM"],
        ["DOME sw", "BRT / DIM / OFF — both dome lights"],
        ["OVHD INTEG LT knob", "Overhead panel's integral lighting"],
        ["INTEG LT MAIN PNL &amp; PED knob", "Integral lights of the main instrument panel and the center pedestal"],
        ["FLOOD LT MAIN PNL / FLOOD LT PED knobs", "Main instrument panel / pedestal lights"],
        ["CONSOLE/FLOOR sw", "Side console, briefcase and floor lights: bright, dim, or off"],
      ],
    },
    alert: {
      level: "CAUTION",
      text: "When the ANN LT sw is set to TEST, do not reconfigure the DU (ECAM/ND transfer) or the DMC (DMC switching).",
    },
  },
  {
    comment: "SLIDE SIS-01.9: Exterior lighting",
    eyebrow: EYEBROW,
    title: "1.9 Luces exteriores",
    subtitle: "ATA 33 · Exterior Lighting",
    leftPct: 62,
    leftTitle: "EXTERIOR LIGHTING (DSC-33-20)",
    rightTitle: "EXT LT — OVERHEAD PANEL",
    image: `${IMG_BASE}/fcom_a320_sis_ext_lights.webp?v=1795800001`,
    imageAlt: "EXT LT overhead panel: strobe, beacon, wing, NAV & LOGO (2 / 1 / OFF), runway turn off, landing and nose switches",
    sourceRef: src("DSC-33-20 Exterior Lighting - Controls and Indicators / Memo Display"),
    cards: [],
    table: {
      headers: ["Switch", "Function"],
      rows: [
        ["(1) BEACON", "Turns on and off the two flashing red lights, one on top and one on the bottom of the fuselage."],
        ["(2) WING", "Two beam lights on each side of the fuselage: lighting on the wing leading edge and on the engine air intake to detect ice accretion."],
        ["(3) NAV & LOGO", "Dual navigation lights (wings, APU tail cone) and logo lights. 2: NAV 2 + LOGO · 1: NAV 1 + LOGO · OFF."],
        ["(4) NOSE", "T.O: both taxi and takeoff lights · TAXI: only taxi light · OFF. These two lights, attached to the nose gear strut, go off automatically when landing gear is retracted."],
        ["(5) LAND", "ON: extends the landing lights, which come on automatically when fully extended · OFF: shuts off the landing lights · RETRACT: shuts off and retracts the landing lights."],
        ["(6) RWY TURN OFF", "Turns the runway turn-off lights on and off. These lights go off automatically when landing gear is retracted."],
        ["(7) STROBE", "Three synchronized strobe lights, one on each wing and one below the tail cone. ON: flash white · AUTO: come on automatically when the main landing gear is not compressed · OFF."],
      ],
    },
    alert: {
      level: "NOTE",
      text: "Memo display: LDG LT in green, if one landing light is extended · STROBE LT OFF in green, if the STROBE sw is OFF in flight.",
    },
  },
  {
    comment: "SLIDE SIS-01.10: Emergency lighting and signs",
    eyebrow: EYEBROW,
    title: "1.10 Iluminación de emergencia y letreros de cabina",
    subtitle: "ATA 33 · Emergency Lighting · Signs",
    leftPct: 52,
    leftTitle: "EMERGENCY LIGHTING · SIGNS (DSC-33-30 · DSC-33-40)",
    rightTitle: "SIGNS PANEL — PURSER PANEL",
    image: fig("emer_lights"),
    imageAlt: "SIGNS overhead panel with EMER EXIT LT switch and EMER EXIT LT-OFF light, and LIGHT EMER pushbutton on the purser panel",
    sourceRef: src("DSC-33-30 Emergency Lighting / DSC-33-40 Signs"),
    cards: [
      {
        heading: "EMER EXIT LT sw",
        bullets: [
          "ON: overhead emergency lights, EXIT signs and proximity marking system come on. OFF: above lights are off.",
          "ARM: the proximity emergency escape path marking system comes on when the normal aircraft electrical power or DC SHED ESS BUS is lost. The overhead emergency lights come on if normal aircraft electrical power system fails, or DC SHED ESS BUS fails, or AC BUS 1 fails.",
          "The amber EMER EXIT LT-OFF lt comes on when the EMER EXIT LT sw is set to OFF. The LIGHT EMER pb on the Purser panel can turn on the emergency lighting regardless of the position of the EMER EXIT LT sw.",
          "Internal batteries supply electrical power for at least 12 min.",
        ],
      },
      {
        heading: "SEAT BELTS sw (ON / OFF) · NO SMOKING sw (ON / AUTO / OFF)",
        bullets: [
          "AUTO: signs are on in the cabin when either landing gear is extended or flaps/slats are extended.",
          "If the cabin altitude goes above 11 300 ft (± 350 ft), the cabin lights (depending on CIDS/CAM programming) and all the cabin signs … come on regardless of switches position.",
        ],
      },
    ],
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
