/**
 * VAAF-T6 — Introducción al reactor y al vuelo con ala en flecha (0,5 h aprox.). Anexo 10 §2.2.3 e, f.
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Fuente: FCTM 23MAR26 — PR-NP-SOP-140/150/170 (climb, cruise, descent), PR-NP-SP-10-10-3 (Weather
 * Turbulence), PR-AEP-ENG (Engine Stall), PR-AEP-MISC (Overspeed, Stall Recovery) y AS-RUD (Rudder).
 * Solo bloques «Applicable to: ALL» o del grupo de la variante de referencia (Speed Considerations
 * 00018862.0001001, Stall Recognition 00016362.0001001 y Rudder Operational Recommendations 00018205.0004001).
 * Sin repetir VAAF-T3 (AoA, la pérdida como problema de AoA, REC MAX, curva potencia-resistencia, uso del timón).
 * Figuras: tres nuevas del FCTM (CL–AOA, efecto de speed brakes y hielo, estrategias de step climb) y figuras
 * FCOM ya publicadas.
 *
 * Etapa 8 (3-dic-2026): +6 diapositivas del FCTM (bloques ALL) — temperatura del combustible en crucero (SOP-150),
 * aceleración de los motores en el motor y al aire (SOP-260, figura nueva de pérdida de altitud), ceniza volcánica,
 * técnica de recuperación de sobrevelocidad y acciones posteriores (PR-AEP-MISC Overspeed) y retracción de slats/flaps a
 * peso elevado (ARS, alpha lock; SOP-120). No se repite: VMO/MMO y aviso de SOP-13, protección de alta velocidad en
 * detalle (SOP-09), prevención de sobrevelocidad (6.4 y 6.9), límites de temperatura del combustible (VAAF-T1, SIS-05).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · VAAF-T6";

/** Versión común de caché de las figuras del FCTM de esta lección. */
const IMG_VERSION = 1795642000;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_vaaf6_${name}.webp?v=${IMG_VERSION}`;
/** Figuras FCOM ya publicadas (misma URL y versión que en su lección). */
const sisFig = (name: string, version: number) => `${IMG_BASE}/fcom_a320_${name}.webp?v=${version}`;
const SIS1 = 1795630001;
/** Versión de las figuras de combustible de SIS-05 (fcom_a320_sis_*, 1795631001). */
const SIS5F = 1795631001;
const SIS4 = 1795636001;
const SIS5 = 1795637001;
const SIS6 = 1795638001;
const INT1 = 1795633000;
const src = (sections: string) => `Source: FCTM ${sections}`;

const VAAF_T6_BASE_SLIDES: MccSlideSpec[] = [
  // ── A. Crucero a gran altitud ───────────────────────────────────────────
  {
    comment: "SLIDE VAAF-T6.1: Thrust margin at high altitude",
    eyebrow: EYEBROW,
    title: "6.1 Margen de empuje a gran altitud",
    subtitle: "FCTM · Standard Operating Procedures - Cruise · Speed Decay During Cruise",
    leftPct: 55,
    leftTitle: "THRUST MARGIN AND EXTERNAL PARAMETERS",
    rightTitle: "THRUST LEVERS",
    image: sisFig("sis5_thrust_levers", SIS5),
    imageAlt: "Thrust levers and detents: IDLE, CL, FLX/MCT and TOGA",
    sourceRef: src("PR-NP-SOP-150 Speed Decay During Cruise (p. 244)"),
    cards: [
      {
        heading: "Thrust margin",
        bullets: [
          "The flight crew must be aware that at high altitude, the thrust margin (difference between the thrust in use and the maximum available thrust) is limited.",
          "The maximum available thrust decreases when there is an increase in altitude and/or outside temperature.",
          "The REC MAX FL indicated in the PROG page of the MCDU decreases when the OAT increases. The nearer the aircraft is to the REC MAX FL, the smaller the thrust margin.",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "In some conditions, MCT may be the maximum available thrust. In such a situation, it is useless to put the thrust levers in the TOGA detent to try to increase the thrust.",
    },
  },
  {
    comment: "SLIDE VAAF-T6.2: Factors that cause a speed decay during cruise",
    eyebrow: EYEBROW,
    title: "6.2 Causas de pérdida de velocidad en crucero",
    subtitle: "FCTM · Standard Operating Procedures - Cruise · Speed Decay During Cruise",
    leftPct: 55,
    leftTitle: "FACTORS THAT CAUSE A SPEED DECAY DURING CRUISE",
    rightTitle: "PROG PAGE · REC MAX",
    image: sisFig("sis6_prog", SIS6),
    imageAlt: "MCDU PROG page with CRZ, OPT and REC MAX flight levels",
    sourceRef: src("PR-NP-SOP-150 Speed Decay During Cruise (p. 244)"),
    cards: [
      {
        heading: "Speed decay during cruise",
        paragraph: "On aircraft with no failure, and the A/THR engaged or the MAX CLB thrust applied in manual mode, a continuous speed decay during cruise phase may be due to:",
        bullets: [
          "A large and continuous increase in tailwind or decrease in headwind, in addition to an increase in the OAT, that results in a decrease of the REC MAX FL, or",
          "A large downdraft, when the flight crew flies (parallel and) downwind in a mountainous area, due to orographic waves. The downdraft may have a negative vertical speed of more than 500 ft/min.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "If the aircraft is in a downdraft, the flight crew must climb in order to maintain altitude, and the pitch angle and the thrust value increase. Without sufficient thrust margin, the flight crew may notice that aircraft speed decays, but the REC MAX FL is not modified.",
    },
  },
  {
    comment: "SLIDE VAAF-T6.3: Green Dot speed as a reference",
    eyebrow: EYEBROW,
    title: "6.3 GREEN DOT como referencia",
    subtitle: "FCTM · Standard Operating Procedures - Cruise · Speed Decay During Cruise",
    leftPct: 55,
    leftTitle: "GREEN DOT SPEED AS A REFERENCE",
    rightTitle: "PFD SPEED SCALE",
    image: sisFig("sis_pfd_airspeed", SIS1),
    imageAlt: "PFD airspeed scale with speed target, speed trend and characteristic speeds",
    sourceRef: src("PR-NP-SOP-150 Speed Decay During Cruise (p. 244–245)"),
    cards: [
      {
        heading: "Green Dot speed",
        bullets: [
          "The optimum lift/drag speed is the GD speed. The GD speed uses the lowest quantity of thrust necessary to maintain the required/desired altitude.",
          "When the aircraft speed is below GD speed, any decrease in speed requires an increase in thrust in order to maintain the required/desired altitude.",
          "Therefore, if aircraft speed is below GD speed and continues to decrease, even with the maximum available thrust in use, if the flight crew maintains the current altitude, the angle of attack will further increase.",
        ],
      },
      {
        heading: "Operational recommendation",
        bullets: [
          "If the aircraft speed goes below GD speed, with the maximum available thrust in use, the only way for the flight crew to avoid an increase in the angle of attack is to descend.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "With the A/THR on, the selection of the OP DES mode reduces the thrust to idle, and therefore increases the time to recover the energy.",
    },
  },
  {
    comment: "SLIDE VAAF-T6.4: Do not fly below Green Dot at high altitude",
    eyebrow: EYEBROW,
    title: "6.4 No volar por debajo de GREEN DOT a gran altitud",
    subtitle: "FCTM · Climb · Cruise · Overspeed Prevention",
    leftPct: 55,
    leftTitle: "SPEED CONSIDERATIONS",
    rightTitle: "PERF CRZ PAGE",
    image: sisFig("sis6_perf_crz", SIS6),
    imageAlt: "MCDU PERF CRZ page with cruise Mach and speed",
    sourceRef: src("PR-NP-SOP-140 Speed Considerations (p. 235); PR-NP-SOP-150 Speed Considerations (p. 243); PR-AEP-MISC Overspeed Prevention (p. 476)"),
    cards: [
      {
        heading: "Climb",
        bullets: [
          "Avoid reducing to green dot at high altitude, particularly at heavy weight, as it can take a long time to accelerate to ECON mach.",
          "Pilots should be aware that it is possible to select and fly a speed below green dot but there would be no operational benefit in doing this.",
        ],
      },
      {
        heading: "Cruise",
        bullets: [
          "Should ATC require a specific cruise speed or turbulence penetration is required, the pilot must select the cruise speed on the FCU.",
          "At high altitude, the speed should not be reduced below GREEN DOT as this may create a situation where it is impossible to maintain speed and/or altitude as the increased drag may exceed the available thrust.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "Overspeed prevention: the flight crew selects a lower target speed in order to increase the margin to VMO/MMO. However, the flight crew should not reduce the target speed below Green Dot, which is the minimum recommended speed during the flight.",
    },
  },
  {
    comment: "SLIDE VAAF-T6.5: REC MAX FL, buffet margin and step climb",
    eyebrow: EYEBROW,
    title: "6.5 REC MAX, margen de buffet y step climb",
    subtitle: "FCTM · Standard Operating Procedures - Cruise · Altitude Considerations · Step Climb",
    leftPct: 55,
    leftTitle: "ALTITUDE CONSIDERATIONS · STEP CLIMB",
    rightTitle: "STEP CLIMB STRATEGIES",
    image: fig("step_climb"),
    imageAlt: "Step climb strategies 1 and 2 relative to the OPT FL and REC MAX FL",
    sourceRef: src("PR-NP-SOP-150 Altitude Considerations, Step Climb (p. 245–247)"),
    cards: [
      {
        heading: "REC MAX FL",
        bullets: [
          "REC MAX FL reflects the present engine and wing performance and does not take into account the cost aspect.",
          "If the crew inserts a FL higher than REC MAX into the MCDU, it will be accepted only if it provides a buffet margin greater than 0.2 g. Otherwise, it will be rejected and the message \"CRZ ABOVE MAX FL\" will appear on the MCDU scratchpad.",
          "This message may also be triggered in case of temperature increase leading the aircraft to fly above the REC MAX FL.",
        ],
      },
      {
        heading: "Step climb",
        paragraph: "The flight crew should compare the requested/cleared cruise altitude to the REC MAX FL. Before the flight crew accepts an altitude above the OPT FL, they should determine if this FL will remain acceptable considering the projected flight conditions such as turbulence, standing waves or temperature changes.",
      },
    ],
    alert: {
      level: "NOTE",
      text: "Unless there are overriding operational considerations, REC MAX should be considered as the upper cruise limit. Strategy 1 provides the best trip cost.",
    },
  },
  {
    comment: "SLIDE VAAF-T6.6: Fuel temperature in cruise",
    eyebrow: EYEBROW,
    title: "6.6 Temperatura del combustible en crucero",
    subtitle: "FCTM · Standard Operating Procedures - Cruise · Fuel Temperature",
    leftPct: 52,
    leftTitle: "FUEL TEMPERATURE",
    rightTitle: "ECAM FUEL PAGE · TANKS",
    image: sisFig("sis_ecam_fuel_quantities", SIS5F),
    imageAlt: "Lower part of the ECAM FUEL page with the fuel quantity and fuel temperature of each tank",
    sourceRef: src("PR-NP-SOP-150 Fuel Temperature (p. 247–248)"),
    cards: [
      {
        heading: "Fuel freeze",
        bullets: [
          "Fuel freeze refers to the formation of wax crystals suspended in the fuel, which can accumulate when fuel temperature is below the freeze point (-47 °C for jet A1) and can prevent proper fuel feed to the engines.",
          "Extended cruise operations increase the potential for fuel temperatures to reach the freeze point. Fuel temperature will slowly reduce towards TAT: in the order of 3 °C per hour, with a maximum of 12 °C per hour in the most extreme conditions.",
        ],
      },
      {
        heading: "If fuel temperature approaches the minimum allowed (ECAM caution)",
        bullets: [
          "Descending or diverting to a warmer air mass may be considered. Below the tropopause, a 4 000 ft descent gives a 7 °C increase in TAT. In severe cases, a descent to as low as 25 000 ft may be required.",
          "Increasing Mach number will also increase TAT. An increase of M 0.01 produces approximately 0.7 °C increase in TAT.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "In either case, up to 1 h may be required for fuel temperature to stabilise. The crew should consider the fuel penalty associated with either of these actions.",
    },
  },
  // ── B. El motor a gran altitud ──────────────────────────────────────────
  {
    comment: "SLIDE VAAF-T6.7: Engine response at high altitude",
    eyebrow: EYEBROW,
    title: "6.7 El motor a gran altitud: stall y respuesta lenta",
    subtitle: "FCTM · Abnormal and Emergency Procedures · ENG · Engine Stall",
    leftPct: 56,
    leftTitle: "ENGINE STALL",
    rightTitle: "ENGINE INDICATIONS",
    image: sisFig("ewd_cfm", SIS1),
    imageAlt: "Engine primary parameters on the E/WD",
    sourceRef: src("PR-AEP-ENG Engine Stall (p. 434–436)"),
    cards: [
      {
        heading: "During cruise, and at low power settings",
        bullets: [
          "Symptoms: one or more muffled bangs, slow or no thrust lever response, fluctuations of the engine parameters, an increase of the EGT, engine vibrations, acrid smell in the cockpit.",
          "The Engine Stall procedure is not a memory item. If a stall occurs during the cruise phase, the flight crew shall take the time to assess the situation before applying the procedure, as most of the times the FADEC will self-recover from the stall.",
        ],
      },
      {
        heading: "Transient stall",
        bullets: [
          "A transient stall is a temporary engine compressor surge. It can occur for example in the case of temporary icing conditions or when operating the engine at high altitudes with low engine compressor surge margin.",
          "The flight crew slowly advances the thrust levers, as long as the engine stall does not occur again. The engine response may be slow at high altitude.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T6.8: Engines acceleration at go-around",
    eyebrow: EYEBROW,
    title: "6.8 Aceleración de los motores: pérdida de altitud en el motor y al aire",
    subtitle: "FCTM · Standard Operating Procedures - Go-Around · Engines Acceleration",
    leftPct: 50,
    leftTitle: "ENGINES ACCELERATION",
    rightTitle: "ALTITUDE LOSS FOLLOWING A GO-AROUND",
    image: fig("ga_altloss"),
    imageAlt: "Altitude loss versus time after go-around at VAPP: with stabilized thrust about 10 ft recovered after 2.5 s; from idle thrust about 35 ft recovered after 6 s",
    sourceRef: src("PR-NP-SOP-260 Engines Acceleration (p. 338)"),
    cards: [
      {
        heading: "High by-pass ratio engines",
        bullets: [
          "When the pilot sets TOGA thrust for go-around, it takes some time for the engines to spool up due to the acceleration capability of the high by pass ratio engines.",
          "Therefore, the pilot must be aware that the aircraft will initially lose some altitude.",
          "This altitude loss will be greater if initial thrust is close to idle and/or the aircraft speed is lower than VAPP.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T6.9: Volcanic ash encounter",
    eyebrow: EYEBROW,
    title: "6.9 Ceniza volcánica: avisos en el motor y en cabina",
    subtitle: "FCTM · Abnormal and Emergency Procedures · MISC · Volcanic Ash Encounter",
    leftPct: 56,
    leftTitle: "VOLCANIC ASH ENCOUNTER",
    rightTitle: "ENGINE INDICATIONS",
    image: sisFig("ewd_cfm", SIS1),
    imageAlt: "Engine primary parameters on the E/WD: N1, EGT, N2 and fuel flow",
    sourceRef: src("PR-AEP-MISC Volcanic Ash Encounter (p. 491–492)"),
    cards: [
      {
        heading: "Avoidance",
        bullets: [
          "Avoid flight into areas of known volcanic activity. If a volcanic eruption is reported while the aircraft is in flight, reroute the flight to remain well clear of the affected area (volcanic dust may spread over several hundred miles).",
          "If possible, stay on the upwind side of the volcano (at least 20 NM upwind of it if it is erupting).",
        ],
      },
      {
        heading: "Phenomena that indicate that the aircraft may be flying into ash cloud",
        bullets: [
          "Smoke or dust in the cockpit; acrid odor similar to electrical smoke.",
          "At night, the appearance of St. Elmo's fire and static discharges around the windshield; bright white or orange glow appearing in the engine inlets; sharp, distinct beams from the landing lights.",
          "Multiple engine malfunctions, such as rising EGT, decreasing power, stall, or flame out.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "If the aircraft encounters a volcanic ash cloud, the flight crew should report the location, altitude, and direction of drift for the ash cloud to ATC, flight conditions and crew duties permitting.",
    },
  },
  // ── C. Turbulencia ──────────────────────────────────────────────────────
  {
    comment: "SLIDE VAAF-T6.10: Weather turbulence in flight",
    eyebrow: EYEBROW,
    title: "6.10 Turbulencia: no luchar contra ella",
    subtitle: "FCTM · Supplementary Procedures - Adverse Weather · Weather Turbulence",
    leftPct: 56,
    leftTitle: "WEATHER TURBULENCE · IN FLIGHT",
    rightTitle: "NORMAL LAW",
    image: sisFig("int_fctl_normal_law", INT1),
    imageAlt: "Normal law: load factor demand and protections",
    sourceRef: src("PR-NP-SP-10-10-3 Weather Turbulence (p. 375–377)"),
    cards: [
      {
        heading: "Use of AP and A/THR",
        bullets: [
          "In cruise, if moderate turbulence is encountered, the flight crew should set the AP and A/THR to ON. If severe turbulence is encountered: refer to QRH/severe turbulence.",
          "If the aircraft is flown manually, the flight crew should be aware of the fact that flight control laws are designed to cope with turbulence. Therefore, they should avoid the temptation to fight turbulence, and should not over-control the sidestick.",
        ],
      },
      {
        heading: "Thrust, airspeed and altitude",
        bullets: [
          "Only change thrust in case of an extreme variation in airspeed, and do not chase your Mach or airspeed.",
          "The flight crew may expect large variations in altitude, but should not chase altitude.",
          "The flight crew should consider descending to or below OPT FL, in order to increase the margin to buffet.",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "A transient increase is preferable to a loss of speed, that decreases buffet margins and is difficult to recover.",
    },
  },
  {
    comment: "SLIDE VAAF-T6.11: Clear air turbulence",
    eyebrow: EYEBROW,
    title: "6.11 Turbulencia severa y turbulencia en aire claro (CAT)",
    subtitle: "FCTM · Supplementary Procedures - Adverse Weather · Weather Turbulence",
    leftPct: 56,
    leftTitle: "INTRODUCTION · CLEAR AIR TURBULENCE (CAT)",
    rightTitle: "PFD",
    image: sisFig("sis_pfd_attitude", SIS1),
    imageAlt: "PFD attitude indication",
    sourceRef: src("PR-NP-SP-10-10-3 Weather Turbulence (p. 375–377)"),
    cards: [
      {
        heading: "Severe turbulence",
        bullets: [
          "Severe turbulence is defined as turbulence that causes large, abrupt changes in altitude and/or attitude. It usually causes large variations in airspeed.",
          "If turbulence is expected, the flight crew must set the SEAT BELTS sw to ON, and all loose equipment must be secured in the cockpit and in the cabin.",
          "If severe turbulence occurs during a flight, the flight crew must make a logbook entry in order to initiate maintenance action.",
        ],
      },
      {
        heading: "Clear Air Turbulence",
        bullets: [
          "CAT can be expected by referring to weather charts and pilot reports. However, the radar cannot detect CAT, because it is \"dry turbulence\".",
          "If CAT is encountered, the flight crew may consider avoiding it vertically, keeping in mind that the buffet margin reduces as the altitude increases.",
        ],
      },
    ],
    alert: { level: "NOTE", text: "Turbulence speeds are indicated in the QRH." },
  },
  // ── D. Descenso y energía ───────────────────────────────────────────────
  {
    comment: "SLIDE VAAF-T6.12: Descent and energy - speed brakes at high altitude",
    eyebrow: EYEBROW,
    title: "6.12 Descenso y energía: speed brakes a gran altitud",
    subtitle: "FCTM · Standard Operating Procedures - Descent · Overspeed Prevention",
    leftPct: 52,
    leftTitle: "DESCENT · USE OF SPEED BRAKES",
    rightTitle: "SPEED BRAKES AND ICING ON CL VERSUS AOA",
    image: fig("cl_speedbrakes"),
    imageAlt: "Lift coefficient versus angle of attack: speed brakes and icing reduce the maximum lift coefficient",
    sourceRef: src("PR-NP-SOP-170 Descent (p. 260–264); PR-AEP-MISC Overspeed Prevention (p. 477), Stall Recovery (p. 488)"),
    cards: [
      {
        heading: "Descent",
        bullets: [
          "The managed descent profile from high altitude is approximately 2.5°.",
          "If the descent is delayed, speed should be reduced towards green dot. The speed reduction prior to descent will enable the aircraft to recover the computed profile more quickly as it accelerates to the managed descent speed.",
          "Speedbrake is very effective in increasing descent rate but should be used with caution at high altitude due to the associated increase in VLS.",
        ],
      },
      {
        heading: "Speed brakes",
        bullets: [
          "The use of speed brakes results in a reduction of the speed envelope. The use of speed brakes increases VLS and reduces the buffet margin at high altitude.",
          "The use of speed brakes results in a pitch up effect, but the AP and the normal law compensate for it.",
          "Speed brake extension and ice accretion reduce the maximum lift coefficient.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T6.13: Overspeed recovery technique",
    eyebrow: EYEBROW,
    title: "6.13 Sobrevelocidad: técnica de recuperación",
    subtitle: "FCTM · Abnormal and Emergency Procedures · MISC · Overspeed",
    leftPct: 56,
    leftTitle: "OVERSPEED · OVERSPEED RECOVERY",
    rightTitle: "PFD · SPEED SCALE",
    image: sisFig("sis_pfd_airspeed", SIS1),
    imageAlt: "PFD speed scale with the VMAX red and black strip and the speed trend arrow",
    sourceRef: src("PR-AEP-MISC Overspeed - General, Overspeed Recovery (p. 475–478)"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The flight crew must not intentionally exceed VMO/MMO (350 kt/M 0.82). However, the aircraft may temporarily exceed VMO/MMO due to wind gradients. In the case of overspeed, the aircraft may encounter vertical load factors that may exceed the aircraft limits: exceeding VMO/MMO requires maintenance inspection.",
      },
      {
        heading: "Overspeed recovery technique",
        bullets: [
          "Keep the AP engaged. Extend the speed brakes to the most appropriate lever position, depending on the overspeed situation.",
          "If the A/THR is ON, keep it engaged and check that the thrust is reducing to idle. If the A/THR is OFF, set all thrust levers to idle.",
          "In the case of severe overspeed, the AP automatically disengages and the high speed protection activates in normal law: the aircraft encounters an automatic pitch up. Smoothly adjust the pitch attitude to avoid excessive load factors, and keep the speed brakes.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "The flight crew must disregard the FD orders while the high speed protection is active. The FD orders do not take into account the high speed protection.",
    },
  },
  {
    comment: "SLIDE VAAF-T6.14: After the overspeed",
    eyebrow: EYEBROW,
    title: "6.14 Tras la sobrevelocidad: speed brakes, informe y turbulencia",
    subtitle: "FCTM · Abnormal and Emergency Procedures · MISC · Overspeed",
    leftPct: 55,
    leftTitle: "WHEN THE SPEED IS BELOW VMO/MMO",
    rightTitle: "SPEED BRAKE LEVER",
    image: sisFig("sis4_speedbrake_lever", SIS4),
    imageAlt: "Speed brake control lever",
    sourceRef: src("PR-AEP-MISC Overspeed - When the Speed is below VMO/MMO, Reporting, Link between VMO/MMO and Turbulence (p. 478)"),
    cards: [
      {
        heading: "When the speed is below VMO/MMO",
        bullets: [
          "With a sufficient speed margin, the flight crew should retract the speed brakes and should select a new speed target. If the speed brakes are retracted when the speed is close to VMO/MMO, the speed may exceed VMO/MMO again.",
          "If the A/THR is OFF, the flight crew should manually adjust the thrust levers.",
          "After severe overspeed, the flight crew should recover the flight path smoothly, and then should engage the AP in accordance with the recommended procedure for AP engagement.",
        ],
      },
      {
        heading: "Reporting and turbulence",
        bullets: [
          "The flight crew must report any type of overspeed event (i.e. if the OVERSPEED warning is triggered) to the maintenance.",
          "The significant speed variations near VMO/MMO and above VMO/MMO may be one of the first indications of possible severe turbulence.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T6.15: Slats/flaps retraction at heavy weight",
    eyebrow: EYEBROW,
    title: "6.15 Slats y flaps a peso elevado: ARS y alpha lock",
    subtitle: "FCTM · Standard Operating Procedures - Takeoff · Slats/Flaps Retraction at Heavy Weight",
    leftPct: 56,
    leftTitle: "SLATS/FLAPS RETRACTION AT HEAVY WEIGHT",
    rightTitle: "SLATS/FLAPS ON THE E/WD",
    image: sisFig("sis4_ewd_flaps", SIS4),
    imageAlt: "Slats and flaps indication on the E/WD",
    sourceRef: src("PR-NP-SOP-120 Slats/Flaps Retraction at Heavy Weight, Overspeed Warning during Slats/Flaps Transition (p. 228–229)"),
    cards: [
      {
        heading: "The Automatic Retraction System (ARS)",
        paragraph:
          "While in CONF 1+F and IAS reaches 210 kt (VFE CONF 1+F is 215 kt), the ARS automatically retracts flaps to 0 °. The VFE displayed on the PFD changes from VFE CONF 1+F to VFE CONF 1. As the aircraft accelerates above S speed, the flap lever can be selected to 0. If IAS decreases below VFE CONF 1+F, the flaps will not extend back to 1+F.",
      },
      {
        heading: "The Alpha Lock function",
        paragraph:
          "The slats alpha/speed lock function will prevent slat retraction at high AOA or low speed at the moment the flap lever is moved from Flaps 1 to Flaps 0. A LOCK pulses above the E/WD Slat indication. This is a normal situation for take-off at heavy weight: the crew will continue the scheduled acceleration, allowing further slats retraction.",
      },
    ],
    alert: {
      level: "NOTE",
      text: "The VMAX on the PFD is based on the Slats/Flaps lever position, the OVERSPEED WARNING on the actual surface position: during the transition a temporary OVERSPEED WARNING may occur without operational consequences. Report any overspeed event.",
    },
  },
  // ── E. Ala en flecha ────────────────────────────────────────────────────
  {
    comment: "SLIDE VAAF-T6.16: Stall characteristics of a swept wing",
    eyebrow: EYEBROW,
    title: "6.16 La pérdida en un ala en flecha",
    subtitle: "FCTM · Abnormal and Emergency Procedures · MISC · Stall Recovery",
    leftPct: 52,
    leftTitle: "DEFINITION OF THE STALL",
    rightTitle: "LIFT COEFFICIENT VERSUS ANGLE OF ATTACK",
    image: fig("cl_aoa"),
    imageAlt: "Lift coefficient versus angle of attack up to CL MAX at AOAstall",
    sourceRef: src("PR-AEP-MISC Stall Recovery - Definition of the Stall (p. 486–488)"),
    cards: [
      {
        heading: "Definition of the stall",
        bullets: [
          "The lift coefficient (CL) increases linearly with the AOA up to a point where the airflow starts to separate from the upper surface of the wing. At and beyond this point, the flight crew may observe:",
          "Buffeting, which depends on the slats/flaps configuration and increases at high altitude due to the high Mach number.",
          "Pitch up effect, mainly for swept wings and aft CG. This effect further increases the AOA.",
        ],
      },
      {
        heading: "AOAstall",
        paragraph: "The stall will always occur at the same AOA for a given configuration, Mach number and altitude. The AOAstall depends on: aircraft configuration (slats, flaps, speed brakes); Mach and altitude; wing contamination.",
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T6.17: Mach number, buffet and stall warning",
    eyebrow: EYEBROW,
    title: "6.17 El Mach, el buffet y el aviso de pérdida",
    subtitle: "FCTM · Abnormal and Emergency Procedures · MISC · Stall Recognition · Stall Recovery",
    leftPct: 56,
    leftTitle: "STALL RECOGNITION · STALL RECOVERY",
    rightTitle: "FLIGHT ENVELOPE PROTECTIONS",
    image: sisFig("int_fctl_protections", INT1),
    imageAlt: "Normal law flight envelope protections",
    sourceRef: src("PR-AEP-MISC Stall Recognition, Stall Recovery (p. 489–490)"),
    cards: [
      {
        heading: "Stall buffet",
        bullets: [
          "Buffet is recognized by airframe vibrations that are caused by the non-stationary airflow separation from the wing surface when approaching AOAstall.",
          "When the Mach number increases, both the AOAstall and CL MAX will decrease.",
          "The aural stall warning is set close to AOA at which the buffet starts. For some Mach numbers the buffet may appear just before the aural stall warning.",
        ],
      },
      {
        heading: "Thrust during the recovery",
        bullets: [
          "Immediate maximum thrust application upon stall recognition is not appropriate. Due to the engine spool up time, the aircraft speed increase that results from thrust increase, is slow and does not enable to reduce the AOA instantaneously.",
          "Furthermore, for under wing mounted engines, the thrust increase generates a pitch up that may prevent the required reduction of AOA.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T6.18: Rudder at high speed and Dutch roll",
    eyebrow: EYEBROW,
    title: "6.18 El timón a alta velocidad y el Dutch roll",
    subtitle: "FCTM · Aircraft Systems · Rudder · Operational Recommendations",
    leftPct: 56,
    leftTitle: "RUDDER · OPERATIONAL RECOMMENDATIONS",
    rightTitle: "FLIGHT CONTROLS",
    image: sisFig("sis4_fctl_general", SIS4),
    imageAlt: "Flight control surfaces",
    sourceRef: src("AS-RUD General, Operational Recommendations (p. 147–150)"),
    cards: [
      {
        heading: "High speed",
        bullets: [
          "In flight, the rudder controls the yaw, and the vertical stabilizer ensures directional stability. FACs computers provide yaw damping and rudder travel limitation.",
          "At high speed (i.e. slats retracted), thrust asymmetry (e.g. due to an engine failure) does not have a significant effect on the yaw control of the aircraft. The rudder deflection required to counter an engine failure and center the sideslip is small.",
        ],
      },
      {
        heading: "Structural loads and Dutch roll",
        bullets: [
          "Regardless of the airborne flight condition, aggressive, full or nearly full, opposite rudder pedal inputs must not be applied. Such inputs can lead to loads higher than the limit, and can result in structural damage or failure.",
          "For dutch roll, the flight control laws combined with the natural aircraft damping are sufficient to correctly damp the dutch roll oscillations.",
        ],
      },
    ],
    alert: { level: "CAUTION", text: "Avoid large and rapid rudder inputs." },
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const VAAF_T6_SLIDES = insertVideoSlides(VAAF_T6_BASE_SLIDES, [
  { after: "6.13", suffix: "b", title: "Vídeo: protección de alta velocidad, prevención y recuperación", video: { youtubeId: "HuD7r3T7Eac", title: "Heads Up! High Speed Protection, Prevention, Recovery", channel: "Airbus 'Whats it doing now?'", durationSeconds: 430 } },
  { after: "6.17", suffix: "b", title: "Vídeo: pérdida a gran altitud", video: { youtubeId: "Tyg_qFbnnUU", title: "A320 High Altitude Stall", channel: "Olivier Rouchard", durationSeconds: 224 } },
]);

export const MCC_VAAF_T6: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000406",
  course_id: MCC_COURSE_ID,
  title: "VAAF-T6. Introducción al reactor y al vuelo con ala en flecha",
  slug: "vaaf-t6-reactores-ala-flecha",
  sequence_order: 36,
  lesson_order: 36,
  min_seconds: mccLessonMinSeconds(VAAF_T6_SLIDES),
  module_title: MCC_MODULES.VAAF,
  content_html: joinSlides(VAAF_T6_SLIDES),
};

export const VAAF_T6_SLIDE_COUNT = VAAF_T6_SLIDES.length;
