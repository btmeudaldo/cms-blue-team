/**
 * SIS-08 — Mandos de vuelo.
 *
 * Reparto del 3-dic-2026: una lección por sistema (antiguas 4.1–4.6 de SIS-04). Ampliación del 3-dic-2026
 * (docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, etapa 4): 6 → 13 diapositivas con alabeo, guiñada, limitación del
 * timón y compensación, speed brakes, ground spoilers en el aterrizaje (el RTO está en SOP-12), panel FLT CTL e
 * indicación de slats/flaps en el E/WD. La prioridad de sidestick no se repite (SOP-13).
 * Fuente: FCOM 23MAR26 DSC-27 (Flight Controls).
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Sustituye a CTA-4. Fuentes: FCOM 23MAR26 DSC-27 (Flight Controls), DSC-32 (Landing Gear), DSC-52 (Doors) y
 * DSC-35 (Oxygen), solo bloques aplicables a la variante de referencia (su grupo de aplicabilidad) o ALL. La variante de cada
 * figura se ha comprobado con `scratch/fcom_fig_applic.py`.
 * Sin repetir: la filosofía fly-by-wire, las protecciones y el sidestick están en INT-01; las leyes degradadas en
 * situación anormal, en SOP-13; las máscaras de oxígeno de cabina, en SOP-13. Aquí, la arquitectura y los
 * paneles/páginas ECAM. Sin equipos opcionales (puerta de carga trasera tapada en la figura, cuarta máscara).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-08";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795636001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis4_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_08_BASE_SLIDES: MccSlideSpec[] = [
  // ── A. Mandos de vuelo (ATA 27) ──────────────────────────────────────────
  {
    comment: "SLIDE SIS-08.1: Flight controls — basic principle and control surfaces",
    eyebrow: EYEBROW,
    title: "8.1 Mandos de vuelo: principio y superficies",
    subtitle: "ATA 27 · Flight Controls",
    leftPct: 50,
    leftTitle: "GENERAL (DSC-27-10-10)",
    rightTitle: "CONTROL SURFACES",
    image: fig("fctl_general"),
    imageAlt: "Flight control surfaces: slats, flaps, ailerons, spoilers, horizontal stabilizer, elevators and rudder",
    sourceRef: src("DSC-27-10-10 Basic Principle / Control Surfaces"),
    cards: [
      {
        heading: "Basic principle",
        bullets: [
          "Flight control surfaces are all electrically-controlled, and hydraulically-actuated. The stabilizer and rudder can also be mechanically-controlled.",
          "Pilots use sidesticks to fly the aircraft in pitch and roll (and in yaw, indirectly, through turn coordination). Computers interpret pilot input and move the flight control surfaces, as necessary.",
          "In normal law the computers prevent excessive maneuvers and exceedance of the safe envelope in pitch and roll axis. However, as on conventional aircraft, the rudder has no such protection.",
        ],
      },
    ],
    table: {
      headers: ["Surface", "Control"],
      rows: [
        ["Elevator · Ailerons · Spoilers · Speed brakes", "Electrical"],
        ["Stabilizer", "Electrical for normal or alternate control. Mechanical for manual trim control"],
        ["Rudder", "Mechanical, however control for yaw damping, turn coordination and trim is electrical"],
      ],
    },
  },
  {
    comment: "SLIDE SIS-08.2: Flight control computers and cockpit controls",
    eyebrow: EYEBROW,
    title: "8.2 Ordenadores de mandos de vuelo y mandos en cabina",
    subtitle: "ATA 27 · Computers",
    leftPct: 50,
    leftTitle: "COMPUTERS · COCKPIT CONTROLS (DSC-27-10-10)",
    rightTitle: "GENERAL ARCHITECTURE",
    image: fig("fctl_computers"),
    imageAlt: "Flight control architecture: ELAC, SEC and FAC per surface with green, blue and yellow hydraulic power",
    sourceRef: src("DSC-27-10-10 Computers / Cockpit Controls / DSC-27-10-20 General Architecture"),
    cards: [],
    table: {
      headers: ["Computer", "Function"],
      rows: [
        ["2 ELACs (Elevator Aileron Computer)", "Normal elevator and stabilizer control. Aileron control."],
        ["3 SECs (Spoilers Elevator Computer)", "Spoilers control. Standby elevator and stabilizer control."],
        ["2 FACs (Flight Augmentation Computer)", "Electrical rudder control."],
        ["2 FCDC (Flight Control Data Concentrators)", "Acquire data from the ELACs and SECs and send it to the EIS and the CFDS."],
      ],
    },
    alert: {
      level: "NOTE",
      text: "The two sidesticks are not coupled mechanically. Two pairs of rigidly interconnected pedals give mechanical control of the rudder. Mechanically interconnected handwheels control the THS; a single switch sets the rudder trim. There is no manual switch for trimming the ailerons.",
    },
  },
  {
    comment: "SLIDE SIS-08.3: Pitch control architecture",
    eyebrow: EYEBROW,
    title: "8.3 Control en cabeceo: elevadores y THS",
    subtitle: "ATA 27 · Pitch Control",
    leftPct: 55,
    leftTitle: "PITCH CONTROL (DSC-27-10-20)",
    rightTitle: "PITCH CONTROL SCHEMATIC",
    image: fig("fctl_hydraulics"),
    imageAlt: "Pitch control schematic: ELAC and SEC, servoloop priorities, THS actuator and elevators",
    sourceRef: src("DSC-27-10-20 Pitch Control"),
    cards: [
      {
        heading: "Deflections",
        paragraph:
          "Two elevators and the THS control the aircraft in pitch. The maximum elevator deflection is 30 ° nose up, and 17 ° nose down. The maximum THS deflection is 13.5 ° nose up, and 4 ° nose down.",
      },
      {
        heading: "Electrical control",
        bullets: [
          "In normal operations, ELAC2 controls the elevators and the horizontal stabilizer; the green and yellow hydraulic jacks drive the left and right elevator surfaces. The THS is driven by N° 1 of three electric motors.",
          "If ELAC2 (or its hydraulic systems or jacks) fails, pitch control shifts to ELAC1 (blue hydraulic jacks, THS motor N° 2).",
          "If neither ELAC is available, pitch control shifts to SEC1 or SEC2, and to THS motor N° 2 or N° 3.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "Mechanical control of the THS is available from the pitch trim wheel at any time, if either the green or yellow hydraulic system is functioning. Mechanical control from the pitch trim wheel has priority over electrical control.",
    },
  },
  {
    comment: "SLIDE SIS-08.4: Roll control",
    eyebrow: EYEBROW,
    title: "8.4 Control en alabeo: alerones y spoilers",
    subtitle: "ATA 27 · Roll Control",
    leftPct: 55,
    leftTitle: "ROLL CONTROL (DSC-27-10-20)",
    rightTitle: "ROLL CONTROL SCHEMATIC",
    image: fig("roll_schematic"),
    imageAlt: "Roll control schematic: ELAC 1 and 2 for the ailerons, SEC 1, 2 and 3 for spoilers 2 to 5, with servoloop priorities and hydraulic systems",
    sourceRef: src("DSC-27-10-20 Roll Control"),
    cards: [
      {
        heading: "General",
        paragraph:
          "One aileron and four spoilers on each wing control the aircraft about the roll axis. The maximum deflection of the ailerons is 25 °. The ailerons extend 5 ° down when the flaps are extended (aileron droop). The maximum deflection of the spoilers is 35 °.",
      },
      {
        heading: "Electric control",
        bullets: [
          "The ELAC 1 normally controls the ailerons. If ELAC1 fails, the system automatically transfers aileron control to ELAC2. If both ELACs fail, the ailerons revert to the damping mode.",
          "SEC3 controls the N° 2 spoilers, SEC1 the N° 3 and 4 spoilers, and SEC2 the N° 5 spoilers. If a SEC fails, the spoilers it controls are automatically retracted.",
        ],
      },
      {
        heading: "Actuation",
        bullets: [
          "Each aileron has two electrically controlled hydraulic servojacks; one operates at a time. Damping mode is selected if both ELACs fail or in the event of blue and green hydraulic low pressure.",
          "If the system loses hydraulic pressure, the spoiler retains the deflection it had at the time of the loss, or a lesser deflection if aerodynamic forces push it down. When a spoiler surface on one wing fails, the symmetric one on the other wing is inhibited.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-08.5: Yaw control",
    eyebrow: EYEBROW,
    title: "8.5 Control en guiñada: timón, yaw damper y coordinación",
    subtitle: "ATA 27 · Yaw Control",
    leftPct: 50,
    leftTitle: "YAW CONTROL (DSC-27-10-20)",
    rightTitle: "YAW CONTROL — GENERAL",
    image: fig("yaw_general"),
    imageAlt: "Yaw control: ELAC yaw order to the FAC, rudder limit and rudder trim motors, yaw damper servo actuator, rudder pedals and three hydraulic jacks",
    sourceRef: src("DSC-27-10-20 Yaw Control"),
    cards: [
      {
        heading: "Electrical rudder control",
        paragraph:
          "One rudder surface controls yaw. The yaw damping and turn coordination functions are automatic. The ELACs compute yaw orders for coordinating turns and damping yaw oscillations, and transmit them to the FACs.",
      },
      {
        heading: "Mechanical rudder control",
        paragraph: "The pilots can use conventional rudder pedals to control the rudder.",
      },
      {
        heading: "Rudder actuation",
        paragraph:
          "Three independent hydraulic servojacks, operating in parallel, actuate the rudder. In automatic operation (yaw damping, turn coordination) a green servo actuator drives all three servojacks. A yellow servo actuator remains synchronized and takes over if there is a failure. There is no feedback to the rudder pedals from the yaw damping and turn coordination functions.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-08.6: Rudder travel limit and rudder trim",
    eyebrow: EYEBROW,
    title: "8.6 Limitación del recorrido del timón y compensación",
    subtitle: "ATA 27 · Yaw Control / Pedestal",
    leftPct: 55,
    leftTitle: "RUDDER TRAVEL LIMIT · RUDDER TRIM (DSC-27-10-20 · 27-20-30)",
    rightTitle: "YAW CONTROL SCHEMATIC",
    image: fig("yaw_schematic"),
    imageAlt: "Yaw control schematic: ELAC 1 and FAC 1 and 2, rudder trim motors and artificial feel, rudder travel limit motors and RUD TRIM panel with RESET",
    sourceRef: src("DSC-27-10-20 Yaw Control / DSC-27-20-30 Pedestal"),
    cards: [
      {
        heading: "Rudder travel limit",
        bullets: [
          "The maximum rudder travel deflection gradually reduces as the speed increases, to avoid structural loads.",
          "In the case of a failure that causes loss of the Rudder Travel limit system, the rudder deflection limit stops at the last value reached. At slats extension, full rudder travel authority is recovered.",
          "Regardless of the aircraft speed, full rudder pedal travel remains available. However, except at low speed, maximum rudder deflection is achieved before reaching maximum rudder pedal travel.",
        ],
      },
      {
        heading: "Rudder trim",
        bullets: [
          "The two electric motors that position the artificial feel unit also trim the rudder. In normal operation, motor N° 1 (controlled by FAC1), powers the trim, and FAC2 with motor N° 2 remains synchronized as a backup.",
          "The RUD TRIM rotary selector moves the neutral point of the artificial feel by the equivalent of one degree of rudder travel per second. By pushing the RESET pb, the zero trim position is ordered at 1.5 °/s.",
          "With the autopilot engaged, the FMGC computes the rudder trim orders; the rotary switch and the reset pushbutton are not active.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-08.7: Speed brakes",
    eyebrow: EYEBROW,
    title: "8.7 Speed brakes: mando, inhibiciones y deflexión",
    subtitle: "ATA 27 · Speed Brakes",
    leftPct: 62,
    leftTitle: "SPEED BRAKE CONTROL (DSC-27-10-20 · 27-20-30)",
    rightTitle: "SPEEDBRAKE LEVER",
    image: `${IMG_BASE}/fcom_a320_sis4_speedbrake_lever.webp?v=1795800001`,
    imageAlt: "SPEED BRAKE lever on the pedestal with RET, 1/2 and FULL positions and the GND SPLR armed position",
    sourceRef: src("DSC-27-10-20 Speed Brake Control / DSC-27-20-30 Pedestal"),
    cards: [
      {
        heading: "Speed brake control",
        paragraph:
          "The flight crew controls the speedbrakes with the speed brake lever. The speedbrakes are spoilers 2, 3 and 4. To set them to a required position, the lever has to be pushed down and set to the required position. A “hardpoint” is provided at “½” SPEEDBRAKE position.",
      },
      {
        heading: "Speedbrake extension is inhibited, if",
        paragraph:
          "SEC1 and SEC3 both are faulty · an elevator (L or R) is faulty · angle-of-attack protection is active · flaps are in configuration FULL · thrust levers are above MCT position · Alpha Floor is activated. If an inhibition occurs when the speedbrakes are extended, they retract automatically and stay retracted until the inhibition condition disappears and the flight crew resets the lever.",
      },
      {
        heading: "Deflection",
        bullets: [
          "Manual flight: 40 ° for spoilers 3 and 4 · 20 ° for spoiler 2. Autopilot engaged: 25 ° and 12.5 °, obtained by setting the lever to the half way position.",
          "The roll function has priority: when a roll order plus a speedbrake order on one surface exceeds the maximum deflection, the symmetric speedbrake on the other wing is retracted until the difference between the two surfaces is equal to the roll order.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-08.8: Ground spoilers at landing",
    eyebrow: EYEBROW,
    title: "8.8 Ground spoilers en el aterrizaje",
    subtitle: "ATA 27 · Ground Spoilers",
    leftPct: 62,
    leftTitle: "GROUND SPOILER CONTROL (DSC-27-10-20)",
    rightTitle: "WHEEL PAGE · SPOILERS",
    // 4-dic-2026: la página WHEEL entera (antes solo la tira de los spoilers, muy estrecha).
    image: `${IMG_BASE}/fcom_a320_sis8_wheel_page_spoilers.webp?v=1795700001`,
    imageAlt: "ECAM WHEEL page with the spoiler position indications (1), five per wing, below the brake and gear indications",
    sourceRef: src("DSC-27-10-20 Ground Spoiler Control / DSC-27-20-30 ECAM WHEEL Page"),
    cards: [
      {
        heading: "Full extension — landing phase",
        bullets: [
          "The ground spoiler function involves all spoilers (full extension) and ailerons. The pilot arms the ground spoilers by pulling the speedbrake control lever up into the armed position.",
          "Lever not retracted or ground spoilers armed: both main landing gears on ground, and both thrust levers at or below Idle, or reverse selected on at least one engine (the other thrust lever below MCT).",
          "Lever retracted and ground spoilers not armed: both main landing gears on ground, and reverse selected on at least one engine.",
        ],
      },
      {
        heading: "Partial extension · retraction",
        bullets: [
          "Phased Lift Dumping (PLD) deploys the ground spoilers with a reduced deflection when one main landing gear is on ground. To reduce bounce severity, they also partially deploy when armed, both main gears are on ground and both thrust levers are at or below the Climb position.",
          "The ground spoilers retract after landing or a rejected takeoff, when they are disarmed, and during a touch and go, when at least one thrust lever is advanced above 20 °.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-08.9: FLT CTL overhead panel",
    eyebrow: EYEBROW,
    title: "8.9 Panel FLT CTL: ELAC, SEC y FAC",
    subtitle: "ATA 27 · Overhead Panel",
    leftPct: 60,
    leftTitle: "FLT CTL PANELS (DSC-27-20-30)",
    rightTitle: "FLT CTL PANELS",
    image: fig("fctl_overhead"),
    imageAlt: "FLT CTL overhead panels: (1) ELAC 1 and 2, (2) SEC 1, 2 and 3, (3) FAC 1 and 2 pushbuttons with FAULT and OFF lights",
    sourceRef: src("DSC-27-20-30 Overhead Panel"),
    cards: [],
    table: {
      headers: ["Pushbutton", "Functions"],
      rows: [
        ["(1) ELAC 1(2)", "Normal pitch and roll · alternate pitch · direct pitch and roll · abnormal attitude · aileron droop · acquisition of autopilot orders."],
        ["(2) SEC 1(2)(3)", "Normal roll (by controlling the spoilers) · speed brakes and ground spoilers · alternate and direct pitch (SEC 1 and SEC 2 only) · direct roll · abnormal attitude."],
        ["(3) FAC 1(2)", "Normal roll (coordinating turns and damping dutch roll) · rudder trim · rudder travel limit · alternate yaw."],
        ["OFF", "The corresponding computer is not active. Switching it OFF, then ON, resets the computer."],
        ["FAULT", "Comes on amber, along with an ECAM caution, when a failure is detected. It goes off when the pilot selects OFF."],
      ],
    },
    alert: {
      level: "NOTE",
      text: "ELAC FAULT also comes on during the ELAC power-up test (eight seconds), when electrical power is turned on or after an electrical transient lasting longer than 25 ms.",
    },
  },
  {
    comment: "SLIDE SIS-08.10: ECAM F/CTL page",
    eyebrow: EYEBROW,
    title: "8.10 Página ECAM F/CTL",
    subtitle: "ATA 27 · Controls and Indicators",
    leftPct: 58,
    leftTitle: "ECAM F/CTL PAGE (DSC-27-20)",
    rightTitle: "ECAM F/CTL PAGE",
    image: fig("ecam_fctl"),
    imageAlt: "ECAM F/CTL page: spoilers and speed brakes, ailerons, ELAC and SEC, pitch trim, elevators and rudder",
    sourceRef: src("DSC-27-20 ECAM F/CTL Page"),
    cards: [],
    table: {
      headers: ["Indication", "Meaning"],
      rows: [
        ["(1) Spoilers / Speed brakes", "Green: deflected > 2.5 ° or retracted. Amber: fault. Amber ×: not valid."],
        ["(2) Hydraulic pressure", "Normally green. Becomes amber if hydraulic system pressure decreases."],
        ["(3) ELAC / SEC", "Normally green. Amber if computer fails, pb-sw is OFF, or both FCDCs fail."],
        ["(4) Aileron position", "White scale and green index. Amber when neither (G nor B) servojack is available."],
        ["(5) AIL / ELEV actuators", "“G” and “B” green; amber on low hydraulic press. Partial box amber if computer/actuator fails."],
        ["(6) Elevator position", "White scale and green index. Index amber when both actuators are unavailable."],
        ["(7) Pitch trim position", "Green numbers; amber if G and Y hydraulic pressure decreases. “PITCH TRIM” white; amber if jammed."],
        ["(8) Rudder & travel limiter", "Normally green. Rudder symbol amber if G, B, and Y hydraulic pressures are low."],
      ],
    },
    alert: {
      level: "NOTE",
      text: "The white boxes at each end of the primary flight control surfaces indicate acceptable range for the flight control check.",
    },
  },
  {
    comment: "SLIDE SIS-08.11: Slats and flaps description",
    eyebrow: EYEBROW,
    title: "8.11 Slats y flaps: componentes",
    subtitle: "ATA 27 · Flaps and Slats",
    leftPct: 55,
    leftTitle: "FLAPS AND SLATS (DSC-27-30-10)",
    rightTitle: "SLAT/FLAP SYSTEM",
    image: fig("flaps_slats"),
    imageAlt: "Slat and flap system: flaps lever, SFCC 1 and 2, PCUs, wing tip brakes and position pick-off units",
    sourceRef: src("DSC-27-30-10 General - Slat Flap Surfaces"),
    cards: [
      {
        heading: "Surfaces",
        paragraph:
          "Five slat surfaces and two flap surfaces per wing. These surfaces are electrically controlled and hydraulically operated. The flight crew extends the slats and flaps by moving the flaps lever on the center pedestal. It has five positions.",
      },
      {
        heading: "Main components",
        bullets: [
          "Two SFCCs, each containing one slat channel and one flap channel.",
          "A PCU made of two independent hydraulic motors coupled by a differential gearbox: green and blue hydraulic power for the slats, yellow and green power for the flaps. The POB locks the transmission when the surfaces have reached the selected position or if hydraulic power fails.",
          "The WTBs activate in the case of an uncommanded movement of the surfaces, such as runaway, asymmetry or over speed. They cannot be released in flight.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-08.12: Flaps lever and alpha/speed lock",
    eyebrow: EYEBROW,
    title: "8.12 Palanca de flaps, CONF 1+F y alpha/speed lock",
    subtitle: "ATA 27 · Flaps and Slats",
    leftPct: 55,
    leftTitle: "FLAPS LEVER · ALPHA/SPEED LOCK (DSC-27-30-10)",
    rightTitle: "FLAPS LEVER",
    image: fig("flaps_lever"),
    imageAlt: "FLAPS lever with positions 0, 1, 2, 3 and FULL",
    sourceRef: src("DSC-27-30-10 Flaps Lever / Alpha/Speed Lock Function"),
    cards: [
      {
        heading: "FLAPS lever",
        bullets: [
          "The FLAPS lever has five positions: 0, 1, 2, 3 and FULL. Two configurations correspond to position 1: Configuration 1 and Configuration 1 + F.",
          "When in Configuration 1 + F, the flaps retract to 0 ° automatically at 210 kt (before the airspeed reaches VFE).",
          "When in configuration 1, the flaps extend to 10 ° automatically at 100 kt.",
        ],
      },
      {
        heading: "Alpha/speed lock function (slats)",
        bullets: [
          "This function inhibits slat retraction at high angles-of-attack and low speeds. When the FLAPS lever is set to 0, it inhibits slats retraction if the AOA is above 8.5 °, or the speed is less than 148 kt.",
          "Once active, the slats retract to 0 when the AOA is less than 7.6 ° and the speed is above 154 kt.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-08.13: Slat and flap indication on the E/WD",
    eyebrow: EYEBROW,
    title: "8.13 Indicación de slats y flaps en el E/WD",
    subtitle: "ATA 27 · ECAM Upper Display",
    leftPct: 55,
    leftTitle: "ECAM UPPER DISPLAY (DSC-27-30-20)",
    rightTitle: "E/WD · SLATS AND FLAPS",
    image: fig("ewd_flaps"),
    imageAlt: "Slat and flap indication on the E/WD: (1) FLAP legend, (2) lever position FULL, (3) position indexes, (4) actual position, (5) selected position, (6) S and F",
    sourceRef: src("DSC-27-30-20 ECAM Upper Display / Flaps Lever"),
    cards: [],
    table: {
      headers: ["Indication", "Meaning"],
      rows: [
        ["(1) FLAP", "Appears when slats or flaps are not fully retracted. White: in the selected position. Cyan: in transit. Amber: both relevant hydraulic systems down, wingtip brakes on, or a slat/flap fault."],
        ["(2) Lever position", "“0”, “1 + F”, “1”, “2”, “3” or “FULL”. Green: in the selected position. Cyan: in transit. “S (F) LOCKED” amber with an ECAM caution when the wingtip brakes are applied. “A-LOCK” pulses cyan when the slat alpha/speed-lock function is active."],
        ["(3) Position indexes", "White points: selectable positions. Not displayed in clean configuration."],
        ["(4) Actual position", "Green triangles; amber in the same cases as the FLAP legend. (6) “S” and “F”: same colours."],
        ["(5) Selected position", "Blue triangles: the position the pilot has selected."],
      ],
    },
    alert: {
      level: "NOTE",
      text: "Balks at positions 1 and 3 prevent excessive flap/slat travel with a single action; the flight crew cannot select an intermediate lever position. After flap retraction, configuration 1 + F is no longer available until the airspeed is 100 kt or less, unless configuration 2, 3, or FULL has been selected previously.",
    },
  },
];

const SIS_08_SLIDES = insertVideoSlides(SIS_08_BASE_SLIDES, [
  { after: "8.12", suffix: "b", title: "Vídeo: flaps bloqueados", video: { youtubeId: "WfErm0rvCXA", title: "Airbus Type Rating Course - Flaps Lock", channel: "TheGlobalflight", durationSeconds: 193 } },
  { after: "8.12", suffix: "c", title: "Vídeo: slats bloqueados", video: { youtubeId: "Q74yiAStZ2o", title: "Airbus Type Rating Course - Slats Lock", channel: "TheGlobalflight", durationSeconds: 259 } },
]);

export const MCC_SIS_08: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000204",
  course_id: MCC_COURSE_ID,
  title: "SIS-08. Mandos de vuelo",
  slug: "sis-08-mandos-de-vuelo",
  sequence_order: 25,
  lesson_order: 25,
  min_seconds: mccLessonMinSeconds(SIS_08_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_08_SLIDES),
};

export const SIS_08_SLIDE_COUNT = SIS_08_SLIDES.length;
