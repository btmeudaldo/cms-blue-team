/**
 * SIS-06 — Neumático, aire acondicionado y presurización.
 *
 * Reparto del 3-dic-2026: una lección por sistema (antiguas 3.1–3.8 de SIS-03). Ampliación del
 * 3-dic-2026 (docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, etapa 3): 8 → 16 diapositivas con la detección
 * de fugas y el fallo de BMC, el panel AIR COND, los modos de presurización, el modo manual, la página
 * CAB PRESS y la ventilación. Sin RPCU, FSC ni ventilación/aislamiento de bodegas (opcionales).
 * Fuente: FCOM 23MAR26 DSC-36 (Pneumatic) y DSC-21 (Air Cond/Press/Vent).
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
const EYEBROW = "APS MCC · A320 · SIS-06";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795635001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis3_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_06_BASE_SLIDES: MccSlideSpec[] = [
  // ── A. Neumático (ATA 36) ────────────────────────────────────────────────
  {
    comment: "SLIDE SIS-06.1: Pneumatic system general",
    eyebrow: EYEBROW,
    title: "6.1 Sistema neumático: fuentes y usuarios",
    subtitle: "ATA 36 · Pneumatic",
    leftPct: 50,
    leftTitle: "GENERAL (DSC-36-10-10)",
    rightTitle: "ENGINE BLEED SYSTEM ARCHITECTURE",
    image: fig("bleed_general"),
    imageAlt: "Engine bleed system: IP and HP ports, bleed valve, precooler, crossbleed valve, APU bleed valve and users",
    sourceRef: src("DSC-36-10-10 General / DSC-36-10-20 Engine Bleed System"),
    cards: [
      {
        heading: "The pneumatic system supplies high-pressure air for",
        paragraph: "Air conditioning · Engine starting · Wing anti-icing · Water pressurization · Hydraulic reservoir pressurization.",
      },
      {
        heading: "High-pressure air has three sources",
        bullets: [
          "Engine bleed systems · APU load compressor · HP ground connection",
          "A crossbleed duct interconnects the engine bleed systems and receives air from the APU and ground sources when appropriate.",
          "Two Bleed Monitoring Computers (BMC1 and BMC2), the overhead control panel, and the ECAM control and monitor the operation of the pneumatic system.",
          "If one BMC fails, the other one takes over most of the monitoring functions.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.2: Engine bleed — air selection, pressure and temperature",
    eyebrow: EYEBROW,
    title: "6.2 Sangrado de motor: IP/HP, presión y temperatura",
    subtitle: "ATA 36 · Engine Bleed System",
    leftPct: 52,
    leftTitle: "ENGINE BLEED SYSTEM (DSC-36-10-20)",
    rightTitle: "ECAM BLEED PAGE",
    image: fig("ecam_bleed"),
    imageAlt: "ECAM BLEED page: engine bleed indications, HP and bleed valves, crossbleed, APU bleed and GND HP",
    sourceRef: src("DSC-36-10-20 Air Bleed Selection / Pressure and Temperature Regulation / DSC-36-20 ECAM Bleed Page"),
    cards: [
      {
        heading: "Air bleed selection",
        paragraph:
          "Air is normally bled from the intermediate pressure stage (IP) of engine's high-pressure (HP) compressor to minimize fuel penalty. At low engine speed, when the pressure and temperature of the IP air are too low, the system bleeds air from the HP stage and maintains it at 36 ± 4 PSI.",
      },
      {
        heading: "Pressure and temperature regulation",
        bullets: [
          "The bleed valve acts as a shut-off and pressure regulating valve. It maintains delivery pressure at 45 ± 5 PSI. If pressure regulation fails, the overpressure valve closes when the pressure goes over 75 PSI.",
          "A precooler (air-to-air heat exchanger using fan air) regulates the temperature to approximately 200 °C.",
          "The bleed valve closes electrically: BLEED pb sw OFF, ENG FIRE pb pushed, or by the BMC (overtemperature, overpressure, leak, open starter valve, APU bleed ON).",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "If APU Bleed is ON and the crossbleed valve is SHUT, the Engine bleed valve 2, remains open.",
    },
  },
  {
    comment: "SLIDE SIS-06.3: APU bleed, crossbleed and leak detection",
    eyebrow: EYEBROW,
    title: "6.3 Sangrado del APU, crossbleed y detección de fugas",
    subtitle: "ATA 36 · APU Bleed / Crossbleed / Leak Detection",
    leftPct: 55,
    leftTitle: "APU BLEED · CROSSBLEED · LEAK (DSC-36-10)",
    rightTitle: "AIR COND PANEL — BLEED CONTROLS",
    image: fig("bleed_overhead"),
    imageAlt: "AIR COND overhead panel: ENG 1 and ENG 2 BLEED, APU BLEED and X BLEED selector",
    sourceRef: src("DSC-36-10-30 APU Bleed Air Supply / DSC-36-10-40 Crossbleed / DSC-36-10-50 Leak Detection / DSC-36-20 Overhead Panel"),
    cards: [
      {
        heading: "(2) APU bleed",
        paragraph:
          "When the flight crew selects ON the APU BLEED pb-sw, APU bleed air supplies the pneumatic system, if the APU speed is above 95 %. This opens the crossbleed valve and closes the engine bleed automatically.",
      },
      {
        heading: "(3) Crossbleed",
        paragraph:
          "The X-BLEED rotary selector controls the crossbleed valve. In AUTO, the valve opens when the system uses APU bleed air and closes if the system detects an air leak (except during engine start). OPEN / SHUT select the valve manually.",
      },
      {
        heading: "Leak detection · (1) ENG 1(2) BLEED",
        bullets: [
          "Leak detection loops detect any overheating near the hot air ducts in the fuselage, pylons, and wings (single loop for pylon and APU, double loop for the wing).",
          "A wing or pylon leak closes the bleed valve on the related side and the x-bleed valve (except during an engine start), and the associated FAULT light comes on.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.4: Leak detection logic and BMC failure",
    eyebrow: EYEBROW,
    title: "6.4 Detección de fugas y fallo de un BMC",
    subtitle: "ATA 36 · Leak Detection / Operation Following Failures",
    leftPct: 58,
    leftTitle: "LEAK DETECTION / BMC FAILURE (DSC-36-10)",
    rightTitle: "LEAK DETECTION LOOPS",
    image: fig("bleed_leak_detection"),
    imageAlt: "Leak detection loops of the pylons, wings and APU connected to BMC 1 and BMC 2",
    sourceRef: src("DSC-36-10-50 Leak Detection / DSC-36-10-60 BMC Failure"),
    cards: [
      {
        heading: "Leak signals",
        paragraph:
          "When the two wing loops detect a leak, or when one loop detects the leak and the other one is inoperative, they activate a wing leak signal. BMC1 and BMC2 each contain identical control logic for the system.",
        bullets: [
          "A wing or pylon leak signal also causes the APU bleed valve to close automatically if the APU bleed valve is open and if the leak concerns the left wing or the pylon 1 (except during engine start).",
          "An APU leak signal causes the APU bleed valve to close automatically (except during engine start), the FAULT light of the APU BLEED pushbutton switch to come on, and the x-bleed valve to close automatically (except during an engine start).",
        ],
      },
      {
        heading: "BMC failure",
        paragraph:
          "If one BMC fails, the adjacent BMC takes over the monitoring of the bleed system to issue the following ECAM warnings if necessary : overpressure, overtemperature, wing leak. Nevertheless, the associated FAULT light on the AIR COND panel is lost, and the associated bleed valve does not close automatically. ENG BLEED LEAK warning is lost for the associated engine, as is also the APU BLEED LEAK warning if BMC1 has failed.",
      },
    ],
  },
  // ── B. Aire acondicionado y presurización (ATA 21) ───────────────────────
  {
    comment: "SLIDE SIS-06.5: Air conditioning general",
    eyebrow: EYEBROW,
    title: "6.5 Aire acondicionado: tres zonas, dos packs",
    subtitle: "ATA 21 · Air Conditioning",
    leftPct: 50,
    leftTitle: "AIR CONDITIONING - GENERAL (DSC-21-10-10)",
    rightTitle: "AIR CONDITIONING ARCHITECTURE",
    image: fig("aircond_general"),
    imageAlt: "Air conditioning architecture: pack flow control valves, packs, mixer unit, trim air valves and zones",
    sourceRef: src("DSC-21-10-10 General"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The air conditioning system is fully automatic. It provides continuous air renewal and maintains a constant, selected temperature in three zones: COCKPIT, FWD CABIN, AFT CABIN. These three zones are independently controlled.",
      },
      {
        heading: "Air is supplied by the pneumatic system, via",
        bullets: [
          "Two pack flow control valves",
          "Two packs",
          "The mixing unit, which mixes the air that comes from the cabin and the packs.",
          "In an emergency, a ram air inlet can provide ambient air to the mixing unit.",
        ],
      },
      {
        heading: "Temperature",
        paragraph:
          "Temperature regulation is ensured by a zone controller and two pack controllers, and optimized via the hot air pressure regulating valve and the trim air valves that add hot air, tapped upstream of the packs, to the air coming from the mixing unit.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.6: Pack and main components",
    eyebrow: EYEBROW,
    title: "6.6 El pack y los componentes principales",
    subtitle: "ATA 21 · Main Components",
    leftPct: 55,
    leftTitle: "MAIN COMPONENTS (DSC-21-10-20 · 30)",
    rightTitle: "PACK SCHEMATIC (SIMPLIFIED)",
    image: fig("aircond_components"),
    imageAlt: "Simplified pack schematic: pack flow control valve, heat exchangers, air cycle machine and controllers",
    sourceRef: src("DSC-21-10-20 Main Components / DSC-21-10-30 Pack Controller"),
    cards: [
      {
        heading: "Air conditioning pack",
        paragraph:
          "The two packs operate automatically and independently of each other. Bleed air goes through the primary heat exchanger, the compressor of the air-cycle machine, the main heat exchanger and the turbine, where it expands; this results in very low air temperature at turbine discharge.",
      },
      {
        heading: "Valves and emergency ram air",
        bullets: [
          "Pack flow control valve: closes automatically in case of pack overheat (on ground only), engine start, or operation of the fire or ditching pushbutton.",
          "Emergency ram air: ventilates the cockpit and cabin to remove smoke, or if both packs fail (RAM AIR pushbutton). If ΔP is greater than 1 PSI, no airflow will be supplied.",
          "Hot-air pressure-regulating valve: closes automatically if the duct overheats, the cockpit trim air valve fails, or the zone controller fails.",
        ],
      },
      {
        heading: "Pack controller",
        paragraph:
          "Each pack controller regulates the temperature of its pack by modulating the bypass valve and the ram air inlet flaps (closed during takeoff and landing to avoid ingestion of foreign matter), and regulates flow via the pack flow control valve.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.7: Zone controller and ECAM COND page",
    eyebrow: EYEBROW,
    title: "6.7 Controlador de zona y página ECAM COND",
    subtitle: "ATA 21 · Temperature and Flow Regulation",
    leftPct: 52,
    leftTitle: "ZONE CONTROLLER (DSC-21-10-30)",
    rightTitle: "ECAM COND PAGE",
    image: fig("ecam_cond_b"),
    imageAlt: "ECAM COND page: zone temperatures, duct temperatures, trim air valves and hot air valve",
    sourceRef: src("DSC-21-10-30 Zone Controller / DSC-21-10-50 ECAM COND Page"),
    cards: [
      {
        heading: "Pack flow control",
        paragraph:
          "The crew can use the PACK FLOW selector to adjust the pack flow for the number of passengers and for external conditions. Whatever the crew selects, the system delivers higher flow in single-pack operation and when the APU is supplying bleed air.",
      },
      {
        heading: "Engine pressure demand · APU flow demand",
        bullets: [
          "When the cooling demand in one zone cannot be satisfied and the bleed pressure is too low, the zone controller sends a pressure demand signal to both EIUs to increase the minimum idle.",
          "When the APU bleed valve is open, the zone controller signals the APU's Electronic Control Box (ECB) to increase the APU flow output when any zone temperature demand cannot be satisfied.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.8: Zone temperature selectors and HOT AIR pushbutton",
    eyebrow: EYEBROW,
    title: "6.8 Temperatura de las zonas y pulsador HOT AIR",
    subtitle: "ATA 21 · Temperature Regulation / Controls",
    leftPct: 52,
    leftTitle: "TEMPERATURE / HOT AIR (DSC-21-10)",
    rightTitle: "AIR COND PANEL (30VU)",
    image: fig("aircond_overhead_temp"),
    imageAlt: "Upper part of the AIR COND overhead panel: (1) COCKPIT, FWD CABIN and AFT CABIN temperature selectors, (2) HOT AIR and (4) PACK FLOW",
    sourceRef: src("DSC-21-10-30 Temperature Regulation / DSC-21-10-40 Failure Conditions / DSC-21-10-50 Controls on Overhead Panel"),
    cards: [
      {
        heading: "(1) Zone temperature selector",
        paragraph:
          "12 o'clock position: 24 °C (76 °F) · COLD position: 18 °C (64 °F) · HOT position: 30 °C (86 °F). A signal corresponding to the lowest demanded zone temperature goes to the pack controller, which then make both packs supply the required outlet temperature.",
      },
      {
        heading: "(2) HOT AIR pb",
        bullets: [
          "ON: The valve regulates hot air pressure. OFF: The valve closes, and the trim air valves close. The FAULT circuit is reset.",
          "FAULT: The FAULT light comes on amber, along with an associated ECAM caution, when duct overheat is detected (duct temperature reaches 88 °C (190 °F) once). The valve and trim air valves close automatically. The FAULT light goes off when the temperature drops below 70 °C (158 °F), and the flight crew selects OFF.",
        ],
      },
      {
        heading: "Valve failures",
        paragraph:
          "Hot air pressure regulating valve failed closed: optimized regulation is lost. Trim air valves are driven to the fully closed position. Pack 1 controls the cockpit temperature to the selected value and pack 2 controls the cabin temperature (FWD and AFT) to the mean value of the selected temperatures. Trim air valve failure: optimized temperature regulation of the corresponding zone is lost.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.9: PACK, PACK FLOW and RAM AIR controls",
    eyebrow: EYEBROW,
    title: "6.9 Pulsadores PACK, selector PACK FLOW y RAM AIR",
    subtitle: "ATA 21 · Controls on Overhead Panel",
    leftPct: 58,
    leftTitle: "PACK / PACK FLOW / RAM AIR (DSC-21-10-50)",
    rightTitle: "AIR COND PANEL (30VU)",
    image: fig("aircond_overhead"),
    imageAlt: "AIR COND overhead panel: (3) PACK 1 and 2, (4) PACK FLOW and (5) RAM AIR",
    sourceRef: src("DSC-21-10-50 Controls on Overhead Panel"),
    cards: [
      {
        heading: "(3) PACK pb-sw",
        bullets: [
          "ON: The pack flow control valve is automatically-controlled. It opens, except in the following cases: upstream pressure below minimum, compressor outlet overheat, engine start sequence, FIRE pb of the engine on the related side is pressed, ditching is selected.",
          "Engine start: if the crossbleed valve is closed, the valve located on the starting engine side immediately closes, when the ENG MODE selector is set to IGN (or CRK). If the crossbleed valve is open at engine start, both pack flow control valves close. On ground, reopening of the valves is delayed for 30 s.",
          "FAULT: if the pack flow control valve position disagrees with the selected position, or in the case of compressor outlet overheat or pack outlet overheat.",
        ],
      },
      {
        heading: "(4) PACK FLOW selector",
        paragraph:
          "LO (80 %) – NORM (100 %) – HI (120 %). Manual selection is irrelevant in single pack operation, or with APU bleed supply. In these cases, HI is automatically selected. If LO is selected, the pack flow can be automatically selected up to 100 % when the cooling demand cannot be satisfied.",
      },
      {
        heading: "(5) RAM AIR pb (guarded)",
        paragraph:
          "ON: If Δp < 1 PSI: The outflow valve opens to about 50 % when under automatic control. It does not automatically open when it is under manual control. Emergency ram airflow is directly supplied to the mixer unit.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.10: Pressurization general and main components",
    eyebrow: EYEBROW,
    title: "6.10 Presurización: funciones y componentes",
    subtitle: "ATA 21 · Pressurization",
    leftPct: 55,
    leftTitle: "PRESSURIZATION (DSC-21-20-10 · 20)",
    rightTitle: "PRESSURIZATION SCHEMATIC",
    image: fig("press_general"),
    imageAlt: "Pressurization schematic: CPC 1 and CPC 2, outflow valve motors and safety valves",
    sourceRef: src("DSC-21-20-10 General / DSC-21-20-20 Main Components"),
    cards: [
      {
        heading: "Four general functions",
        bullets: [
          "Ground function: fully opens the outflow valve on ground",
          "Prepressurization: during takeoff, increases cabin pressure to avoid a surge in cabin pressure during rotation",
          "Pressurization in flight: adjusts cabin altitude, and rate of change to provide passengers with a comfortable flight",
          "Depressurization: after touchdown, gradually releases residual cabin overpressure.",
        ],
      },
      {
        heading: "Components",
        bullets: [
          "Two Cabin Pressure Controllers (CPC): when the system is in automatic mode, one controller is active, the other is on standby.",
          "One outflow valve with three motors (two for automatic operation, one for manual operation).",
          "Two safety valves prevent cabin pressure from going too high (8.6 PSI above ambient) or too low (1 PSI below ambient).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.11: Automatic pressure control mode",
    eyebrow: EYEBROW,
    title: "6.11 Presurización automática",
    subtitle: "ATA 21 · System Operation",
    leftPct: 55,
    leftTitle: "AUTOMATIC PRESSURE CONTROL MODE (DSC-21-20-30)",
    rightTitle: "CABIN PRESS PANEL (25VU)",
    image: fig("press_overhead"),
    imageAlt: "CABIN PRESS overhead panel (25VU): (1) LDG ELEV, (2) MODE SEL, (3) MAN V/S CTL and (4) DITCHING",
    sourceRef: src("DSC-21-20-10 Automatic Operation / DSC-21-20-30 Automatic Pressure Control Mode / DSC-21-20-40 Overhead Panel"),
    cards: [
      {
        heading: "Automatic operation",
        paragraph:
          "The flight crew monitors the operation of the system, but does nothing to control it. Air pressure in the cabin follows external schedules that the system receives from the FMGS. When FMGS data is not available, the crew only needs to select the landing field elevation using (1) LDG ELEV.",
      },
      {
        heading: "Automatic pressure control mode",
        bullets: [
          "Only one controller operates at a time. An automatic transfer occurs 70 s after each landing, or if the operating system fails.",
          "The controller limits the cabin pressure to approximately 8 000 ft maximum during CRUISE mode.",
          "GROUND: before takeoff, and 55 s after landing, the outflow valve fully opens. TAKEOFF: the controller pre-pressurizes the aircraft at a rate of 400 ft/min, until the ΔP reaches 0.1 PSI.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "In manual mode ((2) MODE SEL MAN), the flight crew controls cabin altitude via the outflow valve manual motor using (3) MAN V/S CTL; (4) DITCHING closes valves below waterline.",
    },
  },
  {
    comment: "SLIDE SIS-06.12: Pressurization modes in climb, cruise, descent and abort",
    eyebrow: EYEBROW,
    title: "6.12 Modos de presurización: subida, crucero, descenso y abort",
    subtitle: "ATA 21 · System Operation",
    leftPct: 52,
    leftTitle: "AUTOMATIC PRESSURE CONTROL MODE (DSC-21-20-30)",
    rightTitle: "PRESSURIZATION FLIGHT PROFILE",
    image: fig("press_profile"),
    imageAlt: "Pressurization flight profile: aircraft and cabin altitude with the ground, pre-press, pressurization, depress and ground phases",
    sourceRef: src("DSC-21-20-30 Automatic Pressure Control Mode / Pressurization Flight Profile"),
    cards: [
      {
        heading: "Data used by the controller",
        paragraph:
          "The controller normally uses the landing elevation and the QNH from the FMGC, and the pressure altitude from ADIRS. If FMGC data are not available, the controller uses the captain BARO Reference from the ADIRS and the LDG ELEV selection.",
      },
      {
        heading: "Modes",
        bullets: [
          "GROUND (GN): At touchdown, any remaining cabin pressure is released at a cabin vertical speed of 500 ft/min.",
          "CLIMB (CL): During climb, the cabin altitude varies according to a fixed pre-programmed law that takes into account the aircraft’s actual rate of climb.",
          "CRUISE (CR): During cruise, the controller maintains cabin altitude at the level-off value, or at the landing field elevation, whichever is higher.",
          "DESCENT (DE): During descent, the controller maintains a cabin rate of descent, such that the cabin pressure is equal to the landing field pressure +0.1 PSI, shortly before landing. The maximum descent rate is 750 ft/min.",
          "ABORT (AB): The ABORT mode controls the cabin altitude back to the altitude pressure of the takeoff airport +0.1 PSI. It activates if the aircraft descends and does not climb more than 5 000 ft AAL, or does not reach an altitude of 8 000 ft MSL.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.13: Manual pressure control mode",
    eyebrow: EYEBROW,
    title: "6.13 Presurización manual: MODE SEL y MAN V/S CTL",
    subtitle: "ATA 21 · Manual Pressure Control Mode",
    leftPct: 52,
    leftTitle: "MANUAL PRESSURE CONTROL MODE (DSC-21-20)",
    rightTitle: "CABIN PRESS PANEL · MANUAL CONTROLS",
    image: fig("press_overhead_man"),
    imageAlt: "Left part of the CABIN PRESS panel: (3) MAN V/S CTL switch and (2) MODE SEL pushbutton with FAULT and MAN",
    sourceRef: src("DSC-21-20-30 Manual Pressure Control Mode / DSC-21-20-40 Overhead Panel"),
    cards: [
      {
        heading: "Manual pressure control mode",
        paragraph:
          "If both automatic systems fail, the flight crew may use the CABIN PRESS control panel to take over manual control of cabin pressurization: release the MODE SEL pushbutton to select MAN, and push the MAN V/S CTL switch UP or DN to increase or decrease cabin altitude. The first of these actions cuts off power to the AUTO motors, and enables the MAN motor to control the outflow valve.",
      },
      {
        heading: "Controls",
        bullets: [
          "MODE SEL FAULT: This legend appears in amber and the ECAM caution light comes on only when both automatic systems are faulty. Switching the MODE SEL pb to MAN, for at least 10 s, then returning it to AUTO will select the other system.",
          "MAN V/S CTL: UP: The valve moves towards the open position. DN: The valve moves towards the closed position. To target precise cabin vertical speed rate, only short inputs should be applied on the selector.",
          "As the pressurization system is manually-controlled, the outflow valve does not open automatically at touchdown.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.14: ECAM CAB PRESS page",
    eyebrow: EYEBROW,
    title: "6.14 Página ECAM CAB PRESS",
    subtitle: "ATA 21 · ECAM CAB PRESS Page",
    leftPct: 52,
    leftTitle: "ECAM CAB PRESS PAGE (DSC-21-20-40)",
    rightTitle: "ECAM CAB PRESS PAGE",
    image: fig("ecam_cab_press"),
    imageAlt: "ECAM CAB PRESS page with (1) LDG ELEV AUTO/MAN, (2) landing elevation, (3) V/S, (4) ΔP, (5) CAB ALT, (6) SYS 1, SYS 2 or MAN, (7) safety valve and (8) outflow valve",
    sourceRef: src("DSC-21-20-40 ECAM CAB PRESS Page"),
    cards: [],
    table: {
      headers: ["Callout · Indication", "Meaning"],
      rows: [
        ["(1) LDG ELEV AUTO / MAN", "Green: selector in AUTO / not in AUTO. Neither appears when the MODE SEL pb-sw is in MAN."],
        ["(3) V/S FT/MIN", "Amber when V/S ≥ 2 000 ft/min. Pulses when V/S > 1 800 ft/min (resets at 1 600 ft/min)."],
        ["(4) ΔP PSI", "Amber when ΔP ≤ –0.4 PSI or ≥ 8.5 PSI. Pulses if Δp > 1.5 PSI (resets at 1 PSI) during flight phase 7."],
        ["(5) CAB ALT FT", "Red if the cabin altitude goes above 9 550 ft. Pulses at or above 8 800 ft (resets at 8 600 ft)."],
        ["(6) SYS 1 / SYS 2 / MAN", "SYS green when active, amber when faulty. MAN green when the MODE SEL switch is in MAN."],
        ["(7) Safety valve", "Amber when either valve is not closed. It opens when ΔP is between 8.2 and 8.9 PSI."],
        ["(8) Outflow valve", "Amber when the valve opens more than 95 % during flight."],
      ],
    },
  },
  // ── C. Ventilación (ATA 21) ─────────────────────────────────────────────
  {
    comment: "SLIDE SIS-06.15: Avionics ventilation",
    eyebrow: EYEBROW,
    title: "6.15 Ventilación de aviónica: componentes y configuraciones",
    subtitle: "ATA 21 · Avionics Ventilation",
    leftPct: 52,
    leftTitle: "AVIONICS VENTILATION (DSC-21-30-20)",
    rightTitle: "CLOSED-CIRCUIT CONFIGURATION",
    image: fig("vent_avionics"),
    imageAlt: "Avionics ventilation in closed-circuit configuration: blower and extract fans, skin air inlet and outlet valves, skin heat exchanger and controller logic",
    sourceRef: src("DSC-21-30-20 Avionics Ventilation"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The avionics ventilation system is fully automatic. It cools the electrical and electronic components in the avionics compartment and on the flight deck, including the instrument and circuit breaker panels. Two electric fans continuously circulate air around the avionics equipment, when the aircraft is electrically supplied. The Avionics Equipment Ventilation Computer (AEVC) controls the operation of all fans and valves.",
      },
      {
        heading: "Configurations",
        bullets: [
          "Open-circuit (ground): skin temperature above the on-ground threshold (+12 °C (53 °F), temperature increasing, or +9 °C (48 °F), temperature decreasing).",
          "Close-circuit: in flight, skin temperature beneath the in-flight threshold (+35 °C (95 °F), temperature increasing, or +32 °C (90 °F), temperature decreasing); on ground, beneath the on-ground threshold.",
          "Intermediate (flight): skin temperature above the in-flight threshold.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-06.16: VENTILATION panel, battery, lavatory and galley ventilation",
    eyebrow: EYEBROW,
    title: "6.16 Panel VENTILATION, baterías, lavabos y galleys",
    subtitle: "ATA 21 · Ventilation Controls",
    leftPct: 55,
    leftTitle: "VENTILATION (DSC-21-30)",
    rightTitle: "VENTILATION PANEL",
    image: fig("vent_overhead"),
    imageAlt: "VENTILATION overhead panel: (1) BLOWER and EXTRACT pushbutton switches and (2) CAB FANS",
    sourceRef: src("DSC-21-30-40 Battery Ventilation / DSC-21-30-50 Lavatory and Galley / DSC-21-30-60 Overhead Panel"),
    cards: [
      {
        heading: "(1) BLOWER and EXTRACT pb-sw",
        bullets: [
          "AUTO: On the ground before the application of TO power, the ventilation system is in open circuit configuration (closed configuration when the skin temperature is below the ground threshold). On the ground after the application of TO power, and in flight, the ventilation system is in closed circuit configuration.",
          "OVRD (either): The system goes to closed circuit configuration. Air from the air conditioning system is added to ventilation air. (The blower fan stops if the BLOWER pushbutton switch is in the OVRD position).",
          "FAULT (blower): blowing pressure is low, duct overheats, computer power supply fails. FAULT (extract): extract pressure is low, computer power supply fails. If the warning occurs on the ground when the engines are stopped, the external horn sounds.",
        ],
      },
      {
        heading: "Batteries, lavatories and galleys",
        paragraph:
          "A venturi in the skin of the aircraft draws air from the space around the batteries and vents it overboard. An extraction fan draws ambient cabin air through the lavatories and galleys and exhausts it near the outflow valve. The extraction fan runs continually when electric power is available.",
      },
    ],
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const SIS_06_SLIDES = insertVideoSlides(SIS_06_BASE_SLIDES, [
  { after: "6.3", suffix: "b", title: "Vídeo: el sistema neumático", video: { youtubeId: "Z1SuXW88qLI", title: "A320 Pneumatics Made Easy", channel: "FSclips", durationSeconds: 1002 } },
  { after: "6.12", suffix: "b", title: "Vídeo: el sistema de presurización", video: { youtubeId: "QwSbiScmxQ8", title: "Airbus A320 Pressurisation System Explained", channel: "ASK Aviation School", durationSeconds: 877 } },
]);

export const MCC_SIS_06: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000203",
  course_id: MCC_COURSE_ID,
  title: "SIS-06. Neumático, aire acondicionado y presurización",
  slug: "sis-06-neumatico-aire-presurizacion",
  sequence_order: 23,
  lesson_order: 23,
  min_seconds: mccLessonMinSeconds(SIS_06_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_06_SLIDES),
};

export const SIS_06_SLIDE_COUNT = SIS_06_SLIDES.length;
