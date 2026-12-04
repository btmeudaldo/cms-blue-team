/**
 * SIS-09 — Tren de aterrizaje, puertas y oxígeno.
 *
 * Reparto del 3-dic-2026: una lección por sistema (antiguas 4.7–4.15 de SIS-04). Ampliación del 3-dic-2026
 * (docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, etapa 4): 9 → 16 diapositivas con extensión por gravedad,
 * límites de dirección y remolque, modos de frenado alterno, freno de aparcamiento, interruptor A/SKID & N/W STRG,
 * CREW SUPPLY y página DOOR/OXY, y oxígeno fijo de cabina (MASK MAN ON y PASSENGER SYS ON están en SOP-13).
 * En el esquema de oxígeno de cabina se ha tapado el anuncio grabado (opcional). Sin CDLS, HIGH ALT LANDING,
 * escalera ni puerta de carga bulk (opcionales).
 * Fuente: FCOM 23MAR26 DSC-32 (Landing Gear), DSC-52 (Doors) y DSC-35 (Oxygen).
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
const EYEBROW = "APS MCC · A320 · SIS-09";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795636001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis4_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_09_BASE_SLIDES: MccSlideSpec[] = [
  // ── B. Tren de aterrizaje (ATA 32) ───────────────────────────────────────
  {
    comment: "SLIDE SIS-09.1: Landing gear general and operation",
    eyebrow: EYEBROW,
    title: "9.1 Tren de aterrizaje: descripción y funcionamiento",
    subtitle: "ATA 32 · Landing Gear",
    leftPct: 55,
    leftTitle: "GEARS AND DOORS (DSC-32-10-10)",
    rightTitle: "GEAR EXTENSION AND RETRACTION",
    image: fig("lg_general"),
    imageAlt: "Landing gear control: LGCIU, safety valve, cut off valve, door and gear selector valves",
    sourceRef: src("DSC-32-10-10 Description / Landing Gears and Doors Operation"),
    cards: [
      {
        heading: "Description",
        paragraph:
          "Two main landing gears that retract inboard and one nose landing gear that retracts forward. Gear and doors are electrically controlled and hydraulically operated. Each main gear has twin wheels, an oleopneumatic shock absorber and an antiskid brake on each wheel.",
      },
      {
        heading: "Normal operation",
        bullets: [
          "The LGCIUs control the sequencing of gear and doors electrically. One LGCIU controls one complete gear cycle, then switches over automatically to the other at the completion of the retraction cycle. It also switches over in case of failure.",
          "The green hydraulic system actuates all gear and doors. When the aircraft speed is above 264 kt, a safety valve automatically cuts off hydraulic supply to the landing gear system. Below 260 kt, the supply remains cut off as long as the landing gear lever is up.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "Gravity extension: turning the crank isolates the landing gear hydraulics from the green system, unlocks the doors and the gears, and allows gravity to drop the gear into the extended position. The gear doors remain open.",
    },
  },
  {
    comment: "SLIDE SIS-09.2: LGCIU",
    eyebrow: EYEBROW,
    title: "9.2 LGCIU: posición del tren y señal aire/tierra",
    subtitle: "ATA 32 · Landing Gear System/Interface",
    leftPct: 50,
    leftTitle: "LGCIU (DSC-32-10-20)",
    rightTitle: "LGCIU PROXIMITY DETECTORS",
    image: fig("lg_interface"),
    imageAlt: "LGCIU inputs: shock absorbers, downlock, uplock, doors and flap attachments",
    sourceRef: src("DSC-32-10-10 General / DSC-32-10-20 Landing Gear Control Interface Unit"),
    cards: [
      {
        heading: "Landing Gear Control and Interface Units",
        paragraph:
          "Two LGCIUs control the extension and retraction of the gear and the operation of the doors. They also supply information about the landing gear to ECAM for display, and send signals indicating whether the aircraft is in flight or on the ground to other aircraft systems.",
      },
      {
        heading: "Landing gear information",
        bullets: [
          "The LGCIUs receive landing gear position information from proximity detectors when the landing gears are locked down or up, the shock absorbers are compressed or extended, or the landing gear doors are open or closed.",
          "They also receive position information from the cargo door and landing flap systems.",
          "In case of a LGCIU failure, the landing gear is controlled by the remaining healthy LGCIU.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-09.3: Landing gear lever and indicator panel",
    eyebrow: EYEBROW,
    title: "9.3 Palanca del tren y panel indicador",
    subtitle: "ATA 32 · Controls and Indicators",
    leftPct: 55,
    leftTitle: "L/G LEVER · INDICATOR PANEL (DSC-32-10-40)",
    rightTitle: "LANDING GEAR LEVER",
    image: fig("lg_panel"),
    imageAlt: "Landing gear selector lever with UP and DOWN positions",
    sourceRef: src("DSC-32-10-40 Landing Gear Indicator Panel / Landing Gear Selector Lever"),
    cards: [
      {
        heading: "(1) Landing gear selector lever · (2) Red arrow",
        bullets: [
          "(1) Two-position selector lever sends electrical signals to the two LGCIUs, which control the green hydraulic supply to the landing gear system by means of selector valves.",
          "The flight crew must always move the L/G lever in one continuous movement (i.e. with no stop between both positions).",
          "When UP or DOWN is selected (< 260 kt): all doors open, each gear moves to the selected position, all doors close. (2) Red arrow lights up if gear is not locked down in landing configuration.",
        ],
      },
      {
        heading: "Landing gear indicator panel (LGCIU1)",
        bullets: [
          "Green triangle: the gear is locked down. Red UNLK: the gear is not locked in the selected position.",
          "If one UNLK indication remains on, the landing gear position can be confirmed using the WHEEL SD page (information from LGCIU 1 & 2). Only one green triangle on each landing gear is sufficient to confirm that the landing gear is downlocked.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-09.4: ECAM WHEEL page",
    eyebrow: EYEBROW,
    title: "9.4 Página ECAM WHEEL",
    subtitle: "ATA 32 · WHEEL SD Page",
    leftPct: 50,
    leftTitle: "WHEEL SD PAGE (DSC-32)",
    rightTitle: "ECAM WHEEL PAGE",
    image: fig("ecam_wheel"),
    imageAlt: "ECAM WHEEL page: gear and door position, brake temperatures, released brakes, steering, anti-skid and autobrake",
    sourceRef: src("DSC-32-10-40 WHEEL SD Page / DSC-32-30 Brakes and Antiskid"),
    cards: [
      {
        heading: "(1) Landing gear position indication — 2 triangles for each gear",
        bullets: [
          "Green triangle indicates that one LGCIU detects a landing gear downlocked",
          "Red triangle indicates that one LGCIU detects a landing gear in transit",
          "No triangle indicates that one LGCIU detects a landing gear uplocked",
          "Amber crosses indicate that one LGCIU is failed.",
        ],
      },
      {
        heading: "(2) Doors · (3) UP LOCK · (4) L/G CTL",
        bullets: [
          "(2) Landing gear door position: green line when doors fully closed; amber when not fully closed; amber crosses if position not valid.",
          "(3) UP LOCK appears amber along with an ECAM caution if the landing gear uplock is engaged when the landing gear is down locked.",
          "(4) L/G CTL appears amber along with an ECAM caution if the landing gear lever and the landing gear position do not agree.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "Only one green triangle on each landing gear strut is sufficient to confirm that the landing gear is downlocked.",
    },
  },
  {
    comment: "SLIDE SIS-09.5: Landing gear gravity extension",
    eyebrow: EYEBROW,
    title: "9.5 Extensión del tren por gravedad",
    subtitle: "ATA 32 · Gravity Extension",
    leftPct: 58,
    leftTitle: "GRAVITY EXTENSION (DSC-32-10-10 · 32-10-40)",
    rightTitle: "GRAVITY GEAR EXTN",
    image: fig("gravity_crank"),
    imageAlt: "GRAVITY GEAR EXTN hand crank on the center pedestal: PULL & TURN",
    sourceRef: src("DSC-32-10-10 Landing Gear Gravity Extension / DSC-32-10-40 Landing Gear Gravity Extension / Memo Display"),
    cards: [
      {
        heading: "When",
        paragraph:
          "A hand crank on the center pedestal allows the flight crew to extend the landing gear if the aircraft loses hydraulic systems or electrical power, or if the normal system fails to extend the landing gear hydraulically.",
      },
      {
        heading: "How",
        bullets: [
          "To put the landing gear down by gravity, the flight crew must pull the gear crank out, then turn it clockwise for 3 turns.",
          "When the flight crew operates the crank handle, the cutout valve shuts off hydraulic pressure to the landing gear system and depressurizes it.",
          "Locking springs help the crew to crank the main gear into the locked condition, and aerodynamic forces assist in the locking of the nose gear.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "FLT L/G DOWN: this memo appears in green if the aircraft is operated in “flight with landing gear down” configuration.",
    },
  },
  {
    comment: "SLIDE SIS-09.6: Nose wheel steering",
    eyebrow: EYEBROW,
    title: "9.6 Dirección de la rueda de morro",
    subtitle: "ATA 32 · Nose Wheel Steering",
    leftPct: 55,
    leftTitle: "NOSE WHEEL STEERING (DSC-32-20-10)",
    rightTitle: "NOSE WHEEL STEERING",
    image: fig("nws"),
    imageAlt: "Nose wheel steering: hand wheels, rudder pedals, autopilot, BSCU and steering servo valve",
    sourceRef: src("DSC-32-20-10 Nose Wheel Steering - Description"),
    cards: [
      {
        heading: "Description",
        paragraph:
          "A hydraulic actuating cylinder steers the nose wheel. The green hydraulic system supplies pressure to the cylinder, and electric signals from the Brake and Steering Control Unit (BSCU) control it.",
      },
      {
        heading: "The BSCU receives orders from",
        bullets: [
          "Captain's, and the First Officer's steering hand wheels (orders added algebraically), or",
          "Rudder pedals, or",
          "Autopilot.",
        ],
      },
      {
        heading: "The steering system receives actuating hydraulic pressure when",
        paragraph: "A/SKID & N/W STRG switch is ON · Towing control lever is in normal position · At least one engine is running · Aircraft is on ground.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-09.7: Nose wheel steering angle limits, handwheels and towing",
    eyebrow: EYEBROW,
    title: "9.7 Dirección: límites de ángulo, volantes y remolque",
    subtitle: "ATA 32 · Nose Wheel Steering",
    leftPct: 52,
    leftTitle: "STEERING LIMITS (DSC-32-20-10 · 32-20-20)",
    rightTitle: "NWS ANGLE VS GROUND SPEED",
    image: fig("nws_angles"),
    imageAlt: "Nose wheel steering angle versus aircraft ground speed: ±6 ° from the rudder pedals up to 40 kt, decreasing to zero at 130 kt; ±75 ° from the hand wheels up to 20 kt, decreasing to zero at 70 kt",
    sourceRef: src("DSC-32-20-10 Nose Wheel Steering - Description / DSC-32-20-20 Side Consoles"),
    cards: [
      {
        heading: "Steering angle",
        bullets: [
          "The BSCU transforms the orders into nose wheel steering angle. That angle has limits, which depend on ground speed and the origin of the orders.",
          "The steering handwheels, that are interconnected, can steer the nose wheel up to 75 ° in either direction.",
          "The pilots can use a pushbutton on either steering handwheel to prevent rudder pedal orders or autopilot orders from going to the BSCU.",
        ],
      },
      {
        heading: "Towing · after takeoff",
        bullets: [
          "The nose landing gear doors must be closed in order for the green hydraulic system to apply pressure to the actuating cylinder.",
          "A lever on the towing electrical box (on nose landing gear) allows ground crew to deactivate the steering system for towing. This then allows the wheel to be turned 95 ° in either direction.",
          "An internal cam mechanism returns the nose wheel to the centered position after takeoff.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-09.8: Brakes and antiskid",
    eyebrow: EYEBROW,
    title: "9.8 Frenos y antiskid",
    subtitle: "ATA 32 · Brakes and Antiskid",
    leftPct: 55,
    leftTitle: "BRAKES AND ANTISKID (DSC-32-30-10)",
    rightTitle: "BRAKING SYSTEM",
    image: fig("brakes"),
    imageAlt: "Braking system: BSCU, normal and alternate servo valves, accumulator and parking brake",
    sourceRef: src("DSC-32-30-10 Brakes and Antiskid - Description"),
    cards: [
      {
        heading: "Brakes",
        bullets: [
          "The main wheels are equipped with carbon multidisc brakes, which can be actuated by either of two independent brake systems.",
          "The normal system uses green hydraulic pressure, whereas the alternate system uses the yellow hydraulic system backed up by the hydraulic accumulator.",
          "All braking functions are controlled by a two-channel Brake and Steering Control Unit (BSCU). The main gear wheels are fitted with fusible plugs which protect against tire burst, in the event of overheat.",
        ],
      },
      {
        heading: "Antiskid",
        bullets: [
          "The antiskid system provides maximum braking efficiency by maintaining the wheels at the limit of an impending skid. It is deactivated below 20 kt (ground speed).",
          "Without using autobrake, full braking performance is achieved only with brake pedals at full deflection.",
          "Four modes of operation: normal braking · alternate braking with antiskid · alternate braking without antiskid · parking brake.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-09.9: Normal and alternate braking modes",
    eyebrow: EYEBROW,
    title: "9.9 Modos de frenado: normal y alterno",
    subtitle: "ATA 32 · Braking Modes",
    leftPct: 58,
    leftTitle: "BRAKING MODES (DSC-32-30-10)",
    rightTitle: "BRAKING SCHEMATIC",
    image: fig("braking_schematic"),
    imageAlt: "Braking schematic: BSCU, normal selector valve, automatic selector, dual shuttle valves, normal and alternate servo valves, parking brake, accumulator and triple indicator",
    sourceRef: src("DSC-32-30-10 Braking Modes / Braking Schematic"),
    cards: [
      {
        heading: "Normal braking",
        paragraph:
          "Operative when green hydraulic pressure is available and the A/SKID & N/W STRG switch is ON. Antiskid is operative and autobrake is available. Braking is electrically-controlled through the BSCU via the normal servo valves. There is no brake pressure indication in the cockpit.",
      },
      {
        heading: "Alternate braking with anti-skid",
        paragraph:
          "Green hydraulic pressure insufficient, yellow available, A/SKID & N/W STRG ON, parking brake not ON. An automatic hydraulic selector changes from the green to the yellow system. The pedals brake through the dual valves; the BSCU controls the anti-skid via the alternate servo valves. Autobrake is inoperative.",
      },
      {
        heading: "Alternate braking without anti-skid",
        paragraph:
          "Anti-skid deactivated electrically (switch OFF, power or BSCU failure) or hydraulically (green and yellow low pressure, accumulator only). The pilot must modulate brake pressure at, or below, 1 000 PSI in order to avoid wheel locking. The accumulator can supply at least 7 full brake applications.",
      },
    ],
    alert: {
      level: "NOTE",
      text: "Initial pedal force or displacement produces more braking action in alternate mode than in normal mode.",
    },
  },
  {
    comment: "SLIDE SIS-09.10: Parking brake",
    eyebrow: EYEBROW,
    title: "9.10 Freno de aparcamiento",
    subtitle: "ATA 32 · Parking Brake",
    leftPct: 55,
    leftTitle: "PARKING BRAKE (DSC-32-30-10 · 32-30-20)",
    rightTitle: "PARKING BRK HANDLE",
    image: fig("park_brk"),
    imageAlt: "PARKING BRK handle on the pedestal: PULL & TURN, OFF and ON",
    sourceRef: src("DSC-32-30-10 Braking Modes - Parking Brake / DSC-32-30-20 Pedestal"),
    cards: [
      {
        heading: "(1) PARKING BRK handle",
        paragraph:
          "Flight crew pulls this handle, then turns it clockwise, to apply the parking brake. The ECAM memo page displays “PARK BRK”. If the pointer is not at ON, the parking brake is not on.",
      },
      {
        heading: "Parking brake mode",
        bullets: [
          "Brakes are supplied by the yellow hydraulic system, or by accumulator via the dual shuttle valves. Alternate servo valves open allowing full pressure application.",
          "The accumulator maintains the parking pressure for at least 12 h.",
          "If the parking brake is activated and no yellow hydraulic or accumulator brake pressure is available, then the normal braking system can be applied via the brake pedals.",
          "A triple indicator on the center instrument panel indicates the pressure delivered to the left and right brakes, as well as the accumulator pressure.",
        ],
      },
    ],
  },
  {
    // Criterio 4-dic: BRK FAN es opcional (GEN-IFIT: Yes en el grupo de referencia) y relevante para el MCC (SOP-02/05/08).
    comment: "SLIDE SIS-09.11: A/SKID & N/W STRG switch and BRK FAN pb-sw",
    eyebrow: EYEBROW,
    title: "9.11 Interruptor A/SKID & N/W STRG y pulsador BRK FAN",
    subtitle: "ATA 32 · Center Instrument Panel",
    leftPct: 60,
    leftTitle: "A/SKID & N/W STRG SW · BRK FAN (DSC-32-30-20)",
    rightTitle: "A/SKID & N/W STRG · BRK FAN",
    image: `${IMG_BASE}/fcom_a320_sis4_askid_brkfan.webp?v=1795800003`,
    imageAlt: "A/SKID & N/W STRG switch (1) with ON and OFF positions, and BRK FAN pushbutton (4) with HOT and ON lights, on the center instrument panel",
    sourceRef: src("DSC-32-30-20 Center Instrument Panel"),
    cards: [
      {
        heading: "ON",
        bullets: [
          "If green hydraulic pressure is available: antiskid is available · nosewheel steering is available.",
          "If green hydraulic pressure is lost: yellow hydraulic pressure automatically takes over to supply the brakes · antiskid remains available · nosewheel steering is lost · triple indicator displays yellow system brake pressure.",
        ],
      },
      {
        heading: "OFF",
        bullets: [
          "The yellow hydraulic system supplies pressure to the brakes.",
          "Antiskid is deactivated. The pilot must refer to the triple indicator to limit brake pressure and avoid locking a wheel.",
          "Nosewheel steering is lost. Differential braking remains available through the pedals.",
        ],
      },
      {
        heading: "(4) BRK FAN pb-sw (opcional, si está instalado)",
        bullets: [
          "ON light: the brake fans run if the lefthand main landing gear is down and locked. Off: the brake fans stop.",
          "HOT light: this amber light comes on when the brakes get too hot (a caution appears on ECAM, also).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-09.12: Autobrake",
    eyebrow: EYEBROW,
    title: "9.12 Autobrake: armado, activación y desarme",
    subtitle: "ATA 32 · Auto Brake",
    leftPct: 58,
    leftTitle: "AUTO BRAKE (DSC-32-30-10)",
    rightTitle: "AUTO/BRK PANEL",
    image: fig("autobrake"),
    imageAlt: "AUTO/BRK panel (3) with LO, MED and MAX pushbuttons (DECEL and ON)",
    sourceRef: src("DSC-32-30-10 Auto Brake - System Arming / Activation / Disarming / DSC-32-30-20 Panel"),
    cards: [
      {
        heading: "Purpose",
        paragraph:
          "Reduce the braking distance in case of an aborted takeoff, and establish and maintain a selected deceleration rate during landing, thereby improving passenger comfort and reducing crew workload.",
      },
      {
        heading: "Arming · Activation · Disarming",
        bullets: [
          "Arming ((3) LO, MED or MAX): green pressure available · anti-skid electrically-powered · no failure in the braking system · at least one ADIRU available. MAX autobrake mode cannot be armed in flight.",
          "Activation: when ground spoilers extension is detected (LO and MED), and with wheel speed > 40 kt (MAX); at least two SECs must be operative. In an acceleration stop below 72 kt, automatic braking will not activate because ground spoilers will not extend.",
          "Disarming: pushbutton pressed · arming condition lost · after take-off/touch and go · enough deflection of at least one brake pedal.",
        ],
      },
    ],
  },
  // ── C. Puertas y oxígeno (ATA 52 · 35) ───────────────────────────────────
  {
    comment: "SLIDE SIS-09.13: Doors and emergency exits",
    eyebrow: EYEBROW,
    title: "9.13 Puertas y salidas de emergencia",
    subtitle: "ATA 52 · Doors",
    leftPct: 45,
    leftTitle: "DOORS (DSC-52-10-10)",
    rightTitle: "DOORS AND EXITS",
    image: fig("doors"),
    imageAlt: "Doors and exits: passenger doors, cabin emergency exits, cockpit emergency exits, cargo and avionics doors",
    sourceRef: src("DSC-52-10-10 Description / DSC-52-10-20 Passenger Doors"),
    cards: [
      {
        heading: "The A320's fuselage has",
        bullets: [
          "Four passenger doors",
          "Four emergency exits in the cabin",
          "Cockpit emergency exits (two sliding windows)",
          "Cargo compartment doors",
          "Four avionic compartment access doors.",
        ],
      },
      {
        heading: "Passenger doors (DSC-52-10-20)",
        bullets: [
          "Four plug-type doors that open outward and forward (two on each side: FWD and AFT).",
          "Operated from inside or outside; normal operation is manual, with hydraulic damping.",
          "Each door has a slide stowed in a container attached to the inboard lower side of the door, and a cabin pressure warning light.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-09.14: Oxygen — system and cockpit fixed oxygen",
    eyebrow: EYEBROW,
    title: "9.14 Oxígeno: sistema y máscaras de la tripulación",
    subtitle: "ATA 35 · Oxygen",
    leftPct: 55,
    leftTitle: "OXYGEN (DSC-35-10 · 35-20-10)",
    rightTitle: "CREW OXYGEN MASK",
    image: fig("oxygen"),
    imageAlt: "Donning the full-face quick-donning mask: squeeze the red grips, harness inflates, release to deflate",
    sourceRef: src("DSC-35-10 General / DSC-35-20-10 Fixed Oxygen System for Cockpit"),
    cards: [
      {
        heading: "The oxygen system consists of",
        bullets: [
          "A cockpit-fixed oxygen system, which supplies adequate breathing oxygen to the cockpit occupants in case of depressurization, or emission of smoke and noxious gases.",
          "A cabin-fixed oxygen system, which supplies oxygen for cabin occupants in case of depressurization.",
          "A portable oxygen system, in both the cockpit and cabin.",
        ],
      },
      {
        heading: "Cockpit fixed oxygen",
        bullets: [
          "A high-pressure cylinder in the left-hand lower fuselage, a pressure regulator, overpressure safety systems, and a supply solenoid valve that allows the crew to shut off the distribution system.",
          "The crewmember squeezes the red grips to pull the mask out of its box, and this action causes the mask harness to inflate.",
          "With the regulator set to NORMAL, the user breathes a mixture of cabin air and oxygen. 100 % supplies pure oxygen at all cabin altitudes. The emergency overpressure knob gives pure oxygen at positive pressure.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-09.15: Crew oxygen supply and ECAM DOOR/OXY page",
    eyebrow: EYEBROW,
    title: "9.15 CREW SUPPLY y página ECAM DOOR/OXY",
    subtitle: "ATA 35 · ATA 52 · Controls and Indicators",
    leftPct: 52,
    leftTitle: "CREW OXYGEN · DOOR/OXY (DSC-35-20-20 · 52-10-80)",
    rightTitle: "ECAM DOOR/OXY PAGE",
    image: fig("door_oxy_oxygen"),
    imageAlt: "ECAM DOOR/OXY page: (1) OXY pressure, (2) REGUL LO PR, (3) OXY legend, and avionics, cabin, slide and cargo door indications",
    sourceRef: src("DSC-35-20-20 Overhead Panel / Pressure Regulator / ECAM DOOR/OXY Page · DSC-52-10-80 Escape Slides"),
    cards: [],
    table: {
      headers: ["Item", "Meaning"],
      rows: [
        ["CREW SUPPLY pb", "Controls the solenoid valve. On: supplies low pressure oxygen to the masks (normal position in flight). OFF: the valve is closed, and the white light comes on."],
        ["(1) OXY pressure", "Green ≥ 400 PSI · amber < 400 PSI. On ground, an amber half frame appears when oxygen pressure is < 1 500 PSI: check the minimum (LIM-OXY)."],
        ["(2) REGUL LO PR", "Amber, if oxygen pressure on the low-pressure circuit is low (50 PSI)."],
        ["(3) OXY", "Normally green. Amber when pressure goes below 400 PSI, low oxygen pressure is detected, or the CREW SUPPLY pushbutton switch is OFF."],
        ["Mask overpressure", "Automatically started when cabin altitude exceeds 30 000 ft; available only with the N/100% selector at 100 %."],
      ],
    },
    alert: {
      level: "NOTE",
      text: "Escape slides: each passenger door either has a single-lane or a dual-lane escape slide/slideraft, and each emergency exit has a dual-lane escape slide.",
    },
  },
  {
    comment: "SLIDE SIS-09.16: Cabin fixed oxygen",
    eyebrow: EYEBROW,
    title: "9.16 Oxígeno fijo de cabina",
    subtitle: "ATA 35 · Fixed Oxygen System for Cabin",
    leftPct: 55,
    leftTitle: "CABIN OXYGEN (DSC-35-30-10)",
    rightTitle: "CABIN OXYGEN SCHEMATIC",
    image: fig("pax_oxygen"),
    imageAlt: "Cabin oxygen: automatic release above 14 000 ft cabin altitude or MASK MAN ON, PASSENGER SYS ON light, door latches, chemical generator and 2, 3 or 4 masks per container",
    sourceRef: src("DSC-35-30-10 Description / Schematic"),
    cards: [
      {
        heading: "Description",
        bullets: [
          "In the case of depressurization, the fixed oxygen system in the cabin supplies oxygen to the cabin occupants. Chemical generators produce the oxygen. Each generator feeds a group of 2, 3, or 4 masks.",
          "Each container has an electrical latching mechanism that opens automatically to allow the masks to drop, if the cabin pressure altitude exceeds 14 000 ft (+250, -750 ft). Members of the flight crew can override the automatic control.",
        ],
      },
      {
        heading: "Operation",
        bullets: [
          "The generation of oxygen begins when the passenger pulls the mask towards the passenger seat.",
          "The chemical reaction used for oxygen generation creates heat. Therefore, the smell of burning, smokes and cabin temperature increase may be associated with the normal operation of the oxygen generators.",
          "A reset is available for the rearming of the system after the masks are restowed. A manual release tool allows crew members to open the doors manually in case of electrical failure.",
        ],
      },
    ],
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const SIS_09_SLIDES = insertVideoSlides(SIS_09_BASE_SLIDES, [
  { after: "9.5", suffix: "b", title: "Vídeo: el tren de aterrizaje", video: { youtubeId: "g33BzOeUcns", title: "A320 Landing Gear Systems MADE EASY", channel: "Captain SQ", durationSeconds: 744 } },
  { after: "9.7", suffix: "b", title: "Vídeo: dirección de la rueda de morro", video: { youtubeId: "uaFIWayORO8", title: "A320 Nose Wheel Steering Explained", channel: "A320 Knowledge", durationSeconds: 248 } },
]);

export const MCC_SIS_09: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000211",
  course_id: MCC_COURSE_ID,
  title: "SIS-09. Tren de aterrizaje, puertas y oxígeno",
  slug: "sis-09-tren-puertas-oxigeno",
  sequence_order: 26,
  lesson_order: 26,
  min_seconds: mccLessonMinSeconds(SIS_09_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_09_SLIDES),
};

export const SIS_09_SLIDE_COUNT = SIS_09_SLIDES.length;
