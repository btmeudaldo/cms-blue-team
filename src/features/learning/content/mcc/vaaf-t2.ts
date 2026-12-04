/**
 * VAAF-T2 — Performance y planificación del vuelo: cartas IFR y CFP (50 min · 0,83 h).
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Fuentes: Performance Manual B4 REV69 (secciones 2 Take-off, 3 Engine Failure Procedure, 4 Cruise, 5 Landing,
 * 6 Contaminated Runway y 7 LVO; solo bloques "Applicable to: ALL" o A320) y Airbus Tutorial PDP Jan 2024 (IFR Charts,
 * p. 42–116; Computerized Flight Plan, p. 117–136). Se omiten nombres del operador, del proveedor de procedimientos
 * y referencias a su manual de operaciones. No se usan las capturas de la EFB del Performance Manual porque muestran
 * matrículas. Los límites del avión están en VAAF-T1; las páginas del MCDU, en SIS-06.
 *
 * Etapa 8 (3-dic-2026): +10 diapositivas de performance (franqueamiento de obstáculos, optimización de velocidades y
 * V2 mínima, método FLEX y prohibiciones, correcciones de la carta, virajes con un motor, nivelación y aceleración,
 * NADP, EOSID estándar y en línea recta, EOSID especial y EFADP, despresurización). Bloques ALL o A320-214; figuras
 * del Performance Manual sin capturas de la EFB y NADP 1/2 del FCTM (PR-NP-SOP-120, ALL). No se repite de VAAF-T1
 * el límite de TFLEX (TMAXFLEX/TREF/OAT) ni de SOP-13 la técnica del descenso de emergencia.
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · VAAF-T2";

/** Versión común de caché de las figuras nuevas del Performance Manual. */
const IMG_VERSION = 1795640002;
const pmFig = (name: string) => `${IMG_BASE}/fcom_a320_vaaf2_${name}.webp?v=${IMG_VERSION}`;
/** Figuras ya publicadas en SIS-04 y SIS-06 (misma URL y versión que en su lección). */
const sisFig = (name: string, version: number) => `${IMG_BASE}/fcom_a320_${name}.webp?v=${version}`;
const SIS4 = 1795636001;
const SIS5 = 1795637001;
const SIS6 = 1795638001;
const chart = (page: number) => `${IMG_BASE}/p${String(page).padStart(3, "0")}_ifr_charts.webp?v=${IMG_VERSION}`;
const cfp = (page: number) => `${IMG_BASE}/p${String(page).padStart(3, "0")}_computerized_flight_plan.webp?v=${IMG_VERSION}`;
const pm = (sections: string) => `Source: Performance Manual ${sections}`;
const pdp = (sections: string) => `Source: PDP Jan 2024 ${sections}`;

const VAAF_T2_BASE_SLIDES: MccSlideSpec[] = [
  // ── A. Performance ──────────────────────────────────────────────────────
  {
    comment: "SLIDE VAAF-T2.1: Declared distances and RTOW",
    eyebrow: EYEBROW,
    title: "2.1 Distancias declaradas y peso máximo de despegue (RTOW)",
    subtitle: "Performance Manual · Section 2 Take-off",
    leftPct: 52,
    leftTitle: "DEFINITIONS · RTOW",
    rightTitle: "TAKEOFF FLIGHT PATH",
    image: pmFig("tof_path"),
    imageAlt: "Takeoff flight path: first, second, acceleration and final segments, gross and net paths above obstacles",
    sourceRef: pm("Section 2 Take-off - Definitions, RTOW"),
    cards: [
      {
        heading: "Declared distances",
        bullets: [
          "TORA: the length of runway that is declared available by the State of the aerodrome and suitable for the ground run of an aeroplane taking off.",
          "TODA: the length of the take-off run available plus the length of the clearway available, if provided.",
          "ASDA: the length of the take-off run available plus the length of stop way, if such stop way is declared available and is capable of bearing the mass of the aeroplane.",
        ],
      },
      {
        heading: "The Regulatory Take-Off Weight (RTOW) is the most limiting of",
        bullets: [
          "Climb Limited Weight: the required minimum climb gradients in second segment and final segment.",
          "Runway Limited Weight: function of runway length, slope, airport elevation, temperature and wind.",
          "Obstacle Limited Weight: function of obstacle height and distance, temperature, airport elevation, runway slope and wind.",
          "Tyre speed and brake energy.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.2: Take-off regulation",
    eyebrow: EYEBROW,
    title: "2.2 Requisitos del cálculo de despegue",
    subtitle: "Performance Manual · Section 2 · CAT.POL.A.205",
    leftPct: 55,
    leftTitle: "REGULATION (CAT.POL.A.205)",
    rightTitle: "TAKEOFF FLIGHT PATH",
    image: pmFig("tof_path"),
    imageAlt: "Takeoff flight path with gross and net paths and required margins",
    sourceRef: pm("Section 2 Take-off - General, Regulation"),
    cards: [
      {
        heading: "Determining the maximum permitted take-off mass",
        bullets: [
          "The ASD must not exceed the ASDA; the TOD must not exceed the TODA, with a clearway distance not exceeding half of the TORA; the TOR must not exceed the TORA.",
          "A single value of V1 shall be used for the rejected and continued take-off.",
          "On a wet or contaminated runway, the take-off weight shall not exceed that permitted for a take-off on a dry runway under the same conditions.",
          "Not more than 50% of the reported head-wind component or not less than 150% of the reported tailwind component.",
        ],
      },
      {
        heading: "Climb gradients",
        bullets: [
          "Required gross climb gradient capability for two engine aircraft: second segment 2.4%; final segment 1.2%.",
          "The flight crew shall check that SID climb gradients are complied with, and that all altitude constraints in the F-PLN are met.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.3: Take-off obstacle clearance",
    eyebrow: EYEBROW,
    title: "2.3 Franqueamiento de obstáculos en el despegue",
    subtitle: "Performance Manual · Section 2 Take-off · CAT.POL.A.210",
    leftPct: 52,
    leftTitle: "OBSTACLE CLEARANCE (CAT.POL.A.210)",
    rightTitle: "NET TAKEOFF FLIGHT PATH",
    image: pmFig("obstacle_clearance"),
    imageAlt: "Actual and calculated net flight path clearing the obstacle by 35 ft after the takeoff distance",
    sourceRef: pm("Section 2 Take-off - Obstacle Clearance, RTOW"),
    cards: [
      {
        heading: "Net take-off flight path",
        bullets: [
          "The net take-off flight path clears all obstacles by a vertical distance of at least 35 ft or by a horizontal distance of at least 90 m, plus 0.125 x D, where D is the horizontal distance the aeroplane has travelled from the end of the TODA or the end of the TOD if a turn is scheduled before the end of the TODA.",
          "For aeroplanes with a wingspan of less than 60 m, a horizontal obstacle clearance of half the aeroplane wingspan plus 60 m, plus 0.125 × D may be used.",
        ],
      },
      {
        heading: "Obstacles considered (if the required navigational accuracy cannot be maintained)",
        bullets: [
          "Track changes of not more than 15°: obstacles that have a lateral distance shorter than 600 m.",
          "Track changes of more than 15°: obstacles that have a lateral distance shorter than 900 m.",
          "When the intended flight path requires track changes, adequate allowance shall be made for the effect of bank angle on operating speeds and flight path.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "Unless otherwise specified, a straight out flight path along the extended runway centreline is assumed for obstacle clearance.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.4: Take-off speeds optimization and V2 limited by VMU/VMCA",
    eyebrow: EYEBROW,
    title: "2.4 Optimización de velocidades y V2 mínima (VMU/VMCA)",
    subtitle: "Performance Manual · Section 2 Take-off · Take-off Charts",
    leftPct: 55,
    leftTitle: "TAKE-OFF SPEEDS",
    rightTitle: "MINIMUM V2 LIMITED BY VMU/VMCA · CONF 1+F",
    image: pmFig("v2_vmu_vmca"),
    imageAlt: "Table of minimum V2 limited by VMU/VMCA in CONF 1+F as a function of pressure altitude and takeoff weight",
    sourceRef: pm("Section 2 Take-off - Take-off Charts General, Take-off Calculation Method, V2 limited by VMU/VMCA"),
    cards: [
      {
        heading: "Full take-off speeds optimization",
        bullets: [
          "The optimization process calculates the take-off speeds which will produce the maximum take-off weight for given conditions. It takes into account all the different take-off limitations such as TOD, ASD, TOR, obstacle clearance, etc.",
          "It uses the full range of take-off speeds as per aircraft certification: the V1/VR ratio may vary from 0.84 to 1; the V2/VS1g ratio may vary from 1.13 to 1.4.",
        ],
      },
      {
        heading: "V2 and weights lower than those on the chart",
        bullets: [
          "The tables, one per configuration, provide the V2 limited by minimum unstick speed and minimum control speed in the air.",
          "In case of V2 < VR the following rule must be applied: V2 = max(VR, V2). As a result, if V2 < VR, set V2 = VR.",
          "For an ATOW lower than those displayed on the chart, retain the speeds associated with the lowest weight and reduce them by 1 kt per 1000 kg. The resulting values have to be checked against the minimum speeds provided at the bottom of the chart.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.5: Flexible temperature determination",
    eyebrow: EYEBROW,
    title: "2.5 Temperatura flexible: método y prohibiciones",
    subtitle: "Performance Manual · Section 2 Take-off · Flexible Temperature Determination",
    leftPct: 56,
    leftTitle: "FLEXIBLE TEMPERATURE DETERMINATION",
    rightTitle: "E/WD · FLX",
    image: sisFig("sis5_ewd_rating", SIS5),
    imageAlt: "Upper right corner of the E/WD: thrust rating mode FLX, thrust limit and FLEX temperature",
    sourceRef: pm("Section 2 Take-off - Flexible Temperature Determination"),
    cards: [
      {
        heading: "Method",
        bullets: [
          "Perform a Flex take-off whenever possible. Before determining the TFLEX, calculate the maximum permissible take-off weight and ensure that the actual take-off weight is lower.",
          "For a given configuration, enter the RTOW chart with the wind condition to interpolate for the actual take-off weight. Read the TFLEX in the temperature column corresponding to the actual weight. Retain the associated speeds.",
          "If the final TFLEX is lower than OAT or TREF, no flexible take-off is possible. Use of TOGA thrust is mandatory.",
        ],
      },
      {
        heading: "Flex temperature take-off is prohibited when",
        bullets: [
          "The runway is contaminated or slippery (Flex temperature take-off is allowed on a wet runway).",
          "Dispatch is planned with the landing gear extended, or the take-off chart or MEL/CDL procedure is so annotated.",
          "Significant windshear.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "The Flex temperature method contains two additional safety factors: the take-off is conducted in denser, colder air than assumed, and in the event of an engine failure, full thrust is available on the live engine.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.6: Corrections for different take-off conditions",
    eyebrow: EYEBROW,
    title: "2.6 Correcciones: QNH, purgas, CG y peso",
    subtitle: "Performance Manual · Section 2 Take-off · Corrections for Different T.O Conditions",
    leftPct: 52,
    leftTitle: "CORRECTIONS FOR DIFFERENT T.O CONDITIONS",
    rightTitle: "CONSERVATIVE CORRECTIONS · QNH AND BLEEDS",
    image: pmFig("tof_corrections"),
    imageAlt: "Conservative corrections on temperature for flex takeoff and on weight for full thrust takeoff: QNH, engine and total anti-ice, air conditioning",
    sourceRef: pm("Section 2 Take-off - Corrections for different T.O conditions, QNH Correction, Conservative Corrections"),
    cards: [
      {
        heading: "Two types of corrections",
        paragraph:
          "Each take-off chart is computed for a given set of conditions (QNH, air conditioning, anti-icing). If the actual conditions are different, the flight crew shall apply corrections: conservative corrections not provided on the take-off chart, or the less restrictive corrections listed at the bottom of the chart for wet runway and non-standard QNH.",
      },
      {
        heading: "QNH and CG",
        bullets: [
          "No correction for QNH above 1013 hPa. The chart correction applies for Δp = –10 hPa and it is allowed to extrapolate linearly for greater QNH deviation (QNH 993 hPa: double the correction).",
          "If Δp is lower than –10 hPa (e.g. QNH 1008 hPa), do not interpolate and retain the correction for –10 hPa.",
          "25% CG is the basic certified limit. If the CG is forward 27%, decrease the Flex by 2 ºC, increase the V speeds by 1 kt and decrease MTOW by 1000 kg.",
        ],
      },
    ],
    alert: { level: "NOTE", text: "(1) Corrections are valid only for an OAT &lt; 10 °C. Aircraft defects may also require corrections as indicated in the MEL/CDL." },
  },
  {
    comment: "SLIDE VAAF-T2.7: Standard take-off flight path",
    eyebrow: EYEBROW,
    title: "2.7 Segmentos de la trayectoria de despegue",
    subtitle: "Performance Manual · Section 3 Engine Failure Procedure",
    leftPct: 50,
    leftTitle: "STANDARD TAKE-OFF FLIGHT PATH",
    rightTitle: "TAKEOFF SEGMENTS",
    image: pmFig("tof_segments"),
    imageAlt: "One engine takeoff segments: first segment, second segment at V2, third segment acceleration, final takeoff segment at MCT",
    sourceRef: pm("Section 3 Engine Failure Procedure - Standard take-off flight path"),
    cards: [
      {
        heading: "The standard takeoff flight path is divided into several segments",
        bullets: [
          "First segment starts at a height above runway of 35 ft for dry runways and 15 ft for wet or contaminated runways, and it ends with the gear fully retracted. This segment is flown at V2 and TOGA.",
          "Second segment starts as soon as gear is fully retracted and ends at the acceleration height. This segment is flown at V2 and TOGA.",
          "Third segment is an acceleration segment from V2 speed to GD. This segment is flown at TOGA.",
          "Final segment is a climb phase starting at GD and MCT.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "TOGA is certified for a maximum of 10 minutes in case of an engine failure at take-off. The end of the third segment must be achieved within a maximum of 10 minutes after take-off.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.8: Turns with one engine inoperative",
    eyebrow: EYEBROW,
    title: "2.8 Virajes con un motor inoperativo",
    subtitle: "Performance Manual · Section 3 Engine Failure Procedure · CAT.POL.A.210",
    leftPct: 52,
    leftTitle: "BANK ANGLE AND LOSS OF GRADIENT",
    rightTitle: "TAKEOFF PERFORMANCE DURING A TURN",
    image: pmFig("turn_gradient"),
    imageAlt: "Loss of climb gradient versus bank angle during a takeoff turn",
    sourceRef: pm("Section 3 Engine Failure Procedure - Regulation, Take-off Obstacle Clearance; Section 2 Loss of Gradient vs Bank Angle"),
    cards: [
      {
        heading: "Bank angle (CAT.POL.A.210)",
        bullets: [
          "Engine failure procedures do not require track changes before the net take-off flight path has achieved a height equal to one half the wingspan but not less than 50 ft above the elevation of the end of the TORA.",
          "Thereafter, up to a height of 400 ft, the aeroplane is banked by no more than 15°. Above 400 ft height, bank angles greater than 15°, but not more than 25° may be scheduled.",
          "If obstacle clearance considerations require a turn before reaching clean manoeuvre speed a bank angle of 15° is assumed. Thereafter a bank angle of 25° is assumed.",
        ],
      },
      {
        heading: "Loss of gradient",
        bullets: [
          "All turns induce a loss of gradient depending on the bank angle. For a 15º turn, the loss of gradient is 0,7%.",
          "Any part of the net take-off flight path in which the aeroplane is banked by more than 15° shall clear all obstacles by a vertical distance of at least 50 ft.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "The minimum turn height is 56 ft AGL according to CAT.POL.A.210. It is established as general policy a minimum turn height of 100 ft AGL.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.9: Level-off, acceleration altitude and MCT",
    eyebrow: EYEBROW,
    title: "2.9 Nivelación, altitud de aceleración y MCT",
    subtitle: "Performance Manual · Section 3 Engine Failure Procedure",
    leftPct: 54,
    leftTitle: "ACCELERATION WITH ONE ENGINE INOPERATIVE",
    rightTitle: "ACCELERATION SEGMENT AT THE MINIMUM LEVEL-OFF HEIGHT",
    image: pmFig("level_off"),
    imageAlt: "Gross and net takeoff flight paths with the acceleration segment flown at the minimum level-off height above the obstacles",
    sourceRef: pm("Section 3 Engine Failure Procedure - Take-off Obstacle Clearance, Flight Path in case of Engine Failure"),
    cards: [
      {
        heading: "Level-off and acceleration",
        bullets: [
          "Level-off between 400 ft and maximum level-off height.",
          "The minimum acceleration altitude for one engine inoperative is given in the main output display of the T.O PERF module and at the bottom of the Take-off charts.",
          "For standardization of operating procedures, the acceleration height used for one engine inoperative is 1500 ft when this value is higher than the acceleration height obtained for obstacle clearance.",
        ],
      },
      {
        heading: "Assumptions",
        bullets: [
          "Engine failure procedures are based on an engine failure one second before V1.",
          "The take-off thrust time limit used for obstacle analysis is five or ten minutes as specified in the AFM.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "MCT must be set 10 minutes after take-off thrust application. However, it may be used earlier but never before flap retraction is completed unless extended second segment procedure is used.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.10: Noise abatement departure procedure",
    eyebrow: EYEBROW,
    title: "2.10 Procedimientos de atenuación de ruido (NADP)",
    subtitle: "Performance Manual · Section 2 Take-off · FCTM PR-NP-SOP-120 · CAT.OP.MPA.130",
    leftPct: 50,
    leftTitle: "NOISE ABATEMENT DEPARTURE PROCEDURE",
    rightTitle: "NADP 1 · NADP 2",
    image: pmFig("nadp"),
    imageAlt: "NADP 1 profile (power reduction at or above 800 ft, acceleration at 3000 ft) and NADP 2 profile (acceleration towards green dot at or above 800 ft)",
    sourceRef: pm("Section 2 Take-off - Noise Abatement Departure Procedure; FCTM PR-NP-SOP-120 Noise Abatement Departure Procedure"),
    cards: [
      {
        heading: "Two methods",
        bullets: [
          "NADP 1 intends to reduce noise levels close to the airport. NADP 2 intends to reduce noise levels in areas distant from the airport.",
          "For both methods, the flight crew must initiate the thrust reduction after the required minimum altitude. The flight crew should not apply NADP during significant turbulence or windshear.",
        ],
      },
      {
        heading: "Thrust reduction and acceleration altitudes",
        bullets: [
          "Thrust reduction altitude is always higher than the minimum acceleration altitude in case of engine failure.",
          "If the AIP does not specify NADP type, NADP2 shall be performed and the minimum 1EO acceleration altitude will be the applicable thrust reduction and acceleration altitude.",
          "If the AIP establishes the NADP without the altitudes: NADP1, thrust reduction at the minimum 1EO acceleration altitude and acceleration at airport elevation plus 3000 ft; NADP2, both equal to the minimum 1EO acceleration altitude.",
        ],
      },
    ],
    alert: {
      level: "WARNING",
      text: "In case of a one engine out event, EOSID procedures and minimum altitudes prevail over any noise abatement procedure.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.11: Engine failure during take-off and EOSID",
    eyebrow: EYEBROW,
    title: "2.11 Fallo de motor en el despegue: EOSID",
    subtitle: "Performance Manual · Section 3 Engine Failure Procedure",
    leftPct: 55,
    leftTitle: "FLIGHT PATH IN CASE OF ENGINE FAILURE DURING T.O",
    rightTitle: "DEPARTURE PAGE · EOSID",
    image: sisFig("sis6_departure", SIS6),
    imageAlt: "MCDU DEPARTURE pages: runway and SID selection with the EOSID field",
    sourceRef: pm("Section 3 Engine Failure Procedure - General, Take-off Obstacle Clearance, Flight Path in case of Engine Failure"),
    cards: [
      {
        heading: "Engine failure procedures",
        bullets: [
          "When an engine failure occurs during take-off the obstacle clearance is based on the ‘Engine Out Standard Instrument Departure (EOSID)’ unless a ‘Special EOSID’ is provided.",
          "Provided terrain clearance is not in doubt and airplane weight and climb performance are adequate, the flight crew may request ATC and accept radar vectors, follow the departure route, or remain in the vicinity of the airport. If unable, the published ‘EOSID’ or ‘Special EOSID’ must be followed.",
          "If an engine fails after reaching V1: at or below V2, maintain V2; between V2 and V2+10, maintain current speed.",
          "It is prohibited to use calculated weights without the ENG FAIL procedure and vice versa.",
        ],
      },
    ],
    alert: {
      level: "WARNING",
      text: "In the event of an engine failure report the ENG FAIL procedure to ATC. ENG FAIL procedures are not officially published by the States. ATC does not know the ENG FAIL procedures.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.12: Standard and straight out EOSID",
    eyebrow: EYEBROW,
    title: "2.12 EOSID estándar y en línea recta",
    subtitle: "Performance Manual · Section 3 Engine Failure Procedure",
    leftPct: 55,
    leftTitle: "STANDARD EOSID · STRAIGHT OUT EOSID",
    rightTitle: "STANDARD EOSID",
    image: pmFig("eosid_standard"),
    imageAlt: "Standard EOSID: straight climb to the acceleration altitude, level-off with a turn to the navaid and climb with MCT in the holding pattern; shaded obstacle clearance area",
    sourceRef: pm("Section 3 Engine Failure Procedure - Standard EOSID, Straight Out EOSID"),
    cards: [
      {
        heading: "Standard EOSID",
        bullets: [
          "Climb straight ahead at V2 until the engine out acceleration altitude (ENG OUT ACC) is reached.",
          "Level off for flap retraction and, at the same time, start a 15° bank turn to the navigation aid specified on the chart.",
          "Accelerate in level flight to GD, which may be achieved prior to or after reaching the navigation aid. After flap retraction climb with MCT to the altitude required for further action (approach, diversion or holding).",
          "A bank angle of 25° is assumed only after reaching clean manoeuvre speed. Obstacle clearance is ensured within the shaded area.",
        ],
      },
      {
        heading: "Straight out EOSID",
        paragraph:
          "Climb straight ahead to a point defined by the pilot via FMS at the given distance (always related to the physical begin of the runway) or to the specified holding fix. At the acceleration altitude level off for flap retraction and accelerate to GD. Then resume climb with MCT at least until completion of one cycle in the holding pattern or reaching the MSA or the minimum Holding Altitude, whichever is achieved earlier.",
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.13: Special EOSID and engine failure after diversion point",
    eyebrow: EYEBROW,
    title: "2.13 EOSID especial y fallo tras el punto de desvío (EFADP)",
    subtitle: "Performance Manual · Section 3 Engine Failure Procedure",
    leftPct: 55,
    leftTitle: "SPECIAL EOSID · EFADP",
    rightTitle: "SPECIAL EOSID",
    image: pmFig("eosid_special"),
    imageAlt: "Special EOSID: turn at a DME distance towards a holding, with the low and maximum takeoff weight flight paths",
    sourceRef: pm("Section 3 Engine Failure Procedure - Special EOSID, FMS Navigation Database, EFADP"),
    cards: [
      {
        heading: "Special EOSID",
        bullets: [
          "If in case of an engine failure a straight climb out to the level off altitude does not provide required obstacle clearance a Special EOSID will be specified.",
          "If obstacle clearance considerations require a turn before reaching GD a bank angle of 15° is assumed. Thereafter, a bank angle of 25° is assumed.",
          "The minimum levels or altitudes of the standard holding patterns as shown on IAC charts are valid only for all engines operating.",
        ],
      },
      {
        heading: "Engine failure after diversion point (EFADP)",
        bullets: [
          "The last point common to both the SID and EOSID is called the Diversion Point (DP). After the DP, the instructions for each SID shall be followed to guarantee obstacle clearance, either by returning to the EOSID or by following a specific route.",
          "When ATC provides radar vectors, the flight crew may accept them regardless of the instructions. If no instructions are given, the flight crew shall contact ATC and request radar vectors.",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "If the procedure published in the T.O PERF application (or take-off chart) differs from the FMS database, the T.O PERF application / take-off chart remains the reference.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.14: En-route one engine inoperative",
    eyebrow: EYEBROW,
    title: "2.14 Crucero con un motor inoperativo: drift down",
    subtitle: "Performance Manual · Section 4 Cruise · CAT.POL.A.215",
    leftPct: 55,
    leftTitle: "ONE ENGINE INOPERATIVE (CAT.POL.A.215)",
    rightTitle: "PERF CRZ · DRIFT DOWN",
    image: sisFig("sis6_perf_crz", SIS6),
    imageAlt: "MCDU PERF CRZ page",
    sourceRef: pm("Section 4 Cruise - One Engine Inoperative"),
    cards: [
      {
        heading: "Drift down flight path",
        bullets: [
          "Gross Drift Down Flight Path is the flight path actually flown by the aircraft after engine failure.",
          "Net Drift Down Flight Path is the gross path minus a mandatory reduction.",
        ],
      },
      {
        heading: "Requirements",
        bullets: [
          "The gradient of the net flight path is positive at least 1000 ft above all terrain and obstructions along the route within 9,3 km (5 NM) on either side of the intended track.",
          "The net flight path allows the aeroplane to continue flight from the cruising altitude to an aerodrome where a landing can be made, clearing vertically, by at least 2000 ft, all terrain and obstructions along the route.",
          "The net flight path has a positive gradient at 1500 ft above the aerodrome where the landing is assumed to be made after engine failure.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.15: Depressurization and emergency profile",
    eyebrow: EYEBROW,
    title: "2.15 Despresurización: perfil de emergencia y oxígeno",
    subtitle: "Performance Manual · Section 4 Cruise · CAT.IDE.A.235",
    leftPct: 52,
    leftTitle: "DEPRESSURIZATION (CAT.IDE.A.235)",
    rightTitle: "EMERGENCY PROFILE",
    image: pmFig("emer_profile"),
    imageAlt: "Emergency descent profile: from FL390 to FL180, then FL140, FL100 and FL80 against time of depressurization",
    sourceRef: pm("Section 4 Cruise - Depressurization, Emergency Profile"),
    cards: [
      {
        heading: "Supplemental oxygen",
        paragraph:
          "In case of a depressurization the minimum requirements for supplemental oxygen for pressurised aeroplanes during and following an emergency descent are met for all the routes. The aircraft must descend and remain below the profile to comply with the regulatory requirements.",
      },
      {
        heading: "Assumptions",
        bullets: [
          "ISA temperature, no wind. In case of in-flight turn back 2.5 minutes are lost for the turn.",
          "Maximum descent time is 5 minutes from initial FL to FL180 at MMO/VMO, 0.5 minutes from FL180 to FL140 at VMO and 0.5 minutes from FL140 to FL100 at VMO.",
          "The critical sector of a route is the sector where MORA is greater than 10000 ft.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "Minimum off-route altitude (MORA) is the minimum obstacle clearance altitude, as provided in the Enroute map, for each airway including a 10 NM width corridor.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.16: Landing performance",
    eyebrow: EYEBROW,
    title: "2.16 Performance de aterrizaje: RLD y distancia en vuelo",
    subtitle: "Performance Manual · Section 5 Landing",
    leftPct: 55,
    leftTitle: "LANDING (SECTION 5)",
    rightTitle: "AUTOBRAKE",
    image: sisFig("sis4_autobrake", SIS4),
    imageAlt: "Autobrake panel and modes",
    sourceRef: pm("Section 5 Landing - Definitions, Required Landing Distance, In-Flight Landing Distance"),
    cards: [
      {
        heading: "Definitions",
        bullets: [
          "Approach climb gradient (two-engine aeroplane): not less than 2.1%, one engine inoperative, TOGA thrust, landing gear retracted, CONF 2 or 3.",
          "Landing climb gradient: not less than 3.2%, two engines operative, landing gear extended, CONF 3 or FULL.",
        ],
      },
      {
        heading: "Required and in-flight landing distance",
        bullets: [
          "The RLD is the regulatory reference to be used for dispatch landing performance computation: the factored certified landing distance.",
          "The In-Flight Landing Distances reflect the performance achievable in a typical operational landing without margin.",
          "The flight crew should apply an appropriate margin to the In-Flight Landing Distances to account for operational variability and flying technique.",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "The factored in-flight landing distance may in some cases, and in particular on contaminated runway, exceed the RLD considered at dispatch.",
    },
  },
  // 4-dic-2026: normativa de aterrizaje (quedó fuera en la etapa 8 por falta de figura). Figura del FCTM
  // PR-NP-SP-10-10-1 «Typical Landing Distance Factors Versus Runway Condition» (Applicable to: ALL).
  {
    comment: "SLIDE VAAF-T2.17: Landing regulation",
    eyebrow: EYEBROW,
    title: "2.17 Normativa de aterrizaje: RLD en pista seca, mojada y contaminada",
    subtitle: "Performance Manual · Section 5 Landing · Regulation",
    leftPct: 55,
    leftTitle: "REGULATION (CAT.POL.A.230 / 235)",
    rightTitle: "LANDING DISTANCE FACTORS",
    image: `${IMG_BASE}/fcom_a320_vaaf2_landing_factors.webp?v=1795700001`,
    imageAlt: "Typical landing distance factors versus runway condition: dry 1.0, wet 1.5, compacted snow 1.6, water and slush 2.0, icy 3.5; required landing distance wet 1.92",
    sourceRef: `${pm("Section 5 Landing - Regulation")} · Source: FCTM PR-NP-SP-10-10-1 Braking Action`,
    cards: [
      {
        heading: "RLD – dry runway (CAT.POL.A.230)",
        bullets: [
          "The landing mass of the aeroplane for the estimated time of landing at the destination aerodrome and at any alternate aerodrome shall allow a full stop landing from 50 ft above the threshold within 60% of the LDA.",
          "When determining the landing mass, the operator shall take into account the altitude at the aerodrome, not more than 50% of the headwind component or not less than 150% of the tailwind component, and the runway slope in the direction of landing if greater than ±2%.",
          "The RLD for automatic landing is defined as the RLD in manual landing corrected with the increment given in AFM.",
        ],
      },
      {
        heading: "RLD – wet and contaminated runway (CAT.POL.A.235)",
        bullets: [
          "Wet runway: the LDA shall be at least 115% of the RLDDRY.",
          "Contaminated runway: the LDA shall be the greatest between RLDWET and 115% of the ALD determined in accordance with approved contaminated landing distance data or equivalent.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.18: Contaminated runway",
    eyebrow: EYEBROW,
    title: "2.18 Pista contaminada",
    subtitle: "Performance Manual · Section 6 Contaminated Runway",
    leftPct: 58,
    leftTitle: "CONTAMINATED RUNWAY (SECTION 6)",
    rightTitle: "WHEEL PAGE",
    image: sisFig("sis4_ecam_wheel", SIS4),
    imageAlt: "ECAM WHEEL page with brake temperatures",
    sourceRef: pm("Section 6 Contaminated Runway - Definitions, Take-off from Contaminated Runway"),
    cards: [
      {
        heading: "Definitions",
        bullets: [
          "Contaminated runway: more than 25% of the runway surface area within the required length and width being used is covered by surface water more than 3 mm deep, or by slush, or loose snow, equivalent to more than 3 mm of water; compacted snow; or ice, including wet ice.",
          "Wet runway: the surface is covered with water, or equivalent, less than specified by the contaminated runway definition, or appears reflective, without significant areas of standing water.",
        ],
      },
      {
        heading: "Flight crews shall observe the following limitations",
        bullets: [
          "On wet and contaminated runways the screen height is measured at 15 ft rather than 35 ft on dry runways.",
          "FLEX take-off is not permitted on contaminated runways.",
          "Take-off is not recommended on wet ice, water on top of compacted snow, or dry snow or wet snow over ice.",
          "If the runway is contaminated with slush or snow, do not retract the flaps and slats until after engine shutdown and after the ground crew has confirmed that they are clear of obstructing ice.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.19: Low visibility operations",
    eyebrow: EYEBROW,
    title: "2.19 Operaciones con baja visibilidad (LVO)",
    subtitle: "Performance Manual · Section 7 Low Visibility Operations",
    leftPct: 55,
    leftTitle: "LVO APPROVAL · RVR LANDING MINIMA",
    rightTitle: "PERF APPR · DH",
    image: sisFig("sis6_perf_appr", SIS6),
    imageAlt: "MCDU PERF APPR page with DH field",
    sourceRef: pm("Section 7 Low Visibility Operations - LVO Approval, RVR Landing Minima"),
    cards: [
      {
        heading: "RVR landing minima",
        bullets: [
          "Where the DH and RVR do not fall within the same category, the RVR should determine in which category the operation is to be considered.",
          "The touchdown zone RVR shall always be controlling. If reported and relevant, the midpoint and stop end RVR shall also be controlling.",
          "On runways equipped with two or more RVR assessment units, one may be inoperative.",
        ],
      },
    ],
    table: {
      headers: ["Operation", "DH", "Minimum RVR (touchdown)"],
      rows: [
        ["CAT II", "100 ft", "300 m"],
        ["CAT IIIA (fail passive)", "50 ft", "200 m"],
        ["CAT IIIB (fail operational)", "20 ft", "75 m"],
        ["LVTO", "—", "≥ 125 m"],
      ],
    },
  },

  // ── B. Cartas IFR ───────────────────────────────────────────────────────
  {
    comment: "SLIDE VAAF-T2.20: IFR charts general information",
    eyebrow: EYEBROW,
    title: "2.20 Cartas IFR: información general",
    subtitle: "PDP · IFR Charts · General Information",
    leftPct: 46,
    leftTitle: "IFR CHARTS SUMMARY",
    rightTitle: "GENERAL INFORMATION",
    image: chart(44),
    imageAlt: "Airport briefing page: ATIS frequency and other general information",
    sourceRef: pdp("IFR Charts p. 42–44; FCOM PRO-NOR-SOP-04 Preliminary Cockpit Preparation (ALL)"),
    cards: [
      {
        heading: "Summary of IFR chart pages",
        bullets: ["I. General", "II. Arrival", "III. Departure", "IV. STAR", "V. SID", "VI. Airport", "VII. Initial Approaches", "VIII. Final Approaches"],
      },
      {
        heading: "General information",
        bullets: ["ATIS frequency.", "Other general information (speed restrictions, noise abatement procedures, night restrictions)."],
      },
      {
        heading: "Navigation charts ……… PREPARE (BOTH)",
        paragraph: "Prepare the necessary charts and verify that both flight crewmembers refer to the same chart reference.",
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.21: Radar minimum altitude chart",
    eyebrow: EYEBROW,
    title: "2.21 Carta de altitudes mínimas radar",
    subtitle: "PDP · IFR Charts · Radar Minimum Altitude",
    leftPct: 46,
    leftTitle: "RADAR MINIMUM ALTITUDE · ARRIVAL AND DEPARTURE INFORMATION",
    rightTitle: "ALTITUDE CHART",
    image: chart(49),
    imageAlt: "Radar minimum altitude chart: minimum altitude on the red and orange areas and highest terrain on the chart",
    sourceRef: pdp("IFR Charts p. 45–52; FCOM PRO-NOR-SOP-16 Landing Information (ALL)"),
    cards: [
      {
        heading: "Altitude chart",
        bullets: [
          "Header: airport elevation, transition altitude and chart title.",
          "Minimum altitude on the red area.",
          "Minimum altitude on the orange area.",
          "Highest terrain on the chart.",
        ],
      },
      {
        heading: "Arrivals and departures information",
        bullets: [
          "Arrivals information page: specific information for arrival operations.",
          "Departure information page: noise abatement departure procedure and other departure information.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "When the aircraft operates in low OAT conditions, consider altitude corrections for low temperature.",
    },
  },
  {
    comment: "SLIDE VAAF-T2.22: RNAV STAR chart",
    eyebrow: EYEBROW,
    title: "2.22 Llegadas: carta STAR RNAV",
    subtitle: "PDP · IFR Charts · STAR",
    leftPct: 46,
    leftTitle: "STAR = STANDARD ARRIVAL",
    rightTitle: "RNAV STAR CHART",
    image: chart(57),
    imageAlt: "RNAV STAR chart: arrival trajectory, waypoints with constraints, fly-over and fly-by waypoints",
    sourceRef: pdp("IFR Charts p. 53–66; FCOM PRO-NOR-SOP-16 Landing Information (ALL)"),
    cards: [
      {
        heading: "STAR charts",
        bullets: [
          "RNAV STAR charts and standard STAR charts.",
          "STAR information: arrival, runway concerned, additional information.",
          "Waypoints with constraints; FLY-OVER WPT and FLY-BY WPT.",
          "Holding pattern.",
          "Standard STAR charts show the Minimum Sector Altitude (MSA). Example: MSA 3000 ft, with 2500 ft for the 10 first inner nautical miles, in a 25 nm circle centered around the VOR.",
        ],
      },
      {
        heading: "Descent preparation (PM / BOTH)",
        bullets: [
          "Weather and landing information: check the weather reports and runway conditions at destination and alternate airports. Airfield data, if any, should include the runway to be used for arrival.",
          "Navigation charts: prepare the charts for arrival navigation and for the expected approach procedure and verify that both flight crewmembers refer to the same chart reference.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.23: SID chart",
    eyebrow: EYEBROW,
    title: "2.23 Salidas: carta SID y gradiente mínimo",
    subtitle: "PDP · IFR Charts · SID",
    leftPct: 46,
    leftTitle: "SID = STANDARD INSTRUMENT DEPARTURE",
    rightTitle: "STANDARD SID CHART",
    image: chart(72),
    imageAlt: "Standard SID chart: departure description and minimum climb gradients required for these departures",
    sourceRef: pdp("IFR Charts p. 67–72; FCOM PRO-NOR-SOP-06 Active F-PLN Check (ALL)"),
    cards: [
      {
        heading: "SID charts",
        bullets: [
          "RNAV SID charts and standard SID charts.",
          "Altitude/speed constraints and departure trajectory.",
          "Climb gradient constraints.",
          "Initial level clearance.",
          "Minimum performances required for these departures.",
        ],
      },
      {
        heading: "Active F-PLN check (PF)",
        paragraph: "The flight crew must check, modify, or insert (as applicable) the F-PLN in the following order according to the data given by ATIS, ATC, or MET:",
        bullets: [
          "Lateral revision at departure airport. Select RWY, then SID, then TRANS using scroll keys.",
          "Vertical revision. Check or enter climb speed limit and speed constraints according to ATC clearance.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.24: Airport chart",
    eyebrow: EYEBROW,
    title: "2.24 Carta de aeropuerto",
    subtitle: "PDP · IFR Charts · Airport Charts",
    leftPct: 46,
    leftTitle: "AIRPORT CHARTS",
    rightTitle: "AIRPORT PLAN",
    image: chart(77),
    imageAlt: "Airport plan: runway elevation, runway length, taxiway names and runway QFU",
    sourceRef: pdp("IFR Charts p. 73–79; FCOM PRO-NOR-SOP-04 Preliminary Cockpit Preparation (ALL)"),
    cards: [
      {
        heading: "Airport plan",
        bullets: ["Gates coordinates.", "Communication frequencies.", "Runway elevation, runway length, taxiway name, runway QFU."],
      },
      {
        heading: "Additional runway information",
        bullets: [
          "PAPI information; runway length/width.",
          "Low visibility procedure information; Runway Visual Range (RVR).",
          "HIRL: High Intensity Runway Light. CL: Center Light. Distances between two lights: HIRL 60 m; CL 15 m.",
        ],
      },
      {
        heading: "Airfield data ……… OBTAIN (CM1-CM2)",
        paragraph: "Obtain data needed for initializing the system, preparing the cockpit and for preliminary takeoff performance computation. The airfield data should include: RUNWAY IN USE, ALTIMETER SETTING, and WEATHER DATA.",
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.25: ILS final approach chart",
    eyebrow: EYEBROW,
    title: "2.25 Aproximación ILS: perfil vertical y mínimos",
    subtitle: "PDP · IFR Charts · ILS or LOC Final Approach",
    leftPct: 38,
    leftTitle: "ILS OR LOC – FINAL APPROACH",
    rightTitle: "VERTICAL PROFILE",
    image: chart(96),
    imageAlt: "ILS final approach vertical profile: glide slope, minima and RVR by aircraft category, circle-to-land minima",
    sourceRef: pdp("IFR Charts p. 81–96"),
    cards: [
      {
        heading: "Approach chart",
        bullets: [
          "Instrument required for this approach; highest terrain on the chart.",
          "ILS/LOC information, communication frequencies, missed approach procedure.",
          "Go-around immediate trajectory reminder.",
          "ILS glide-slope or descent angle.",
          "Minima and RVR related to aircraft category and approach type.",
          "Circle-to-land minima.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.26: RNAV (GNSS) approach chart",
    eyebrow: EYEBROW,
    title: "2.26 Aproximación RNAV (GNSS)",
    subtitle: "PDP · IFR Charts · RNAV (GNSS)",
    leftPct: 46,
    leftTitle: "RNAV (GNSS) – INITIAL AND FINAL APPROACH",
    rightTitle: "INITIAL APPROACH CHART",
    image: chart(100),
    imageAlt: "RNAV (GNSS) initial approach chart: IAF, initial approach trajectory, IF and waypoints with constraints",
    sourceRef: pdp("IFR Charts p. 97–108; FCOM PRO-NOR-SOP-18-C Initial/Intermediate/Final Approach (ALL)"),
    cards: [
      {
        heading: "RNAV (GNSS) chart",
        bullets: [
          "Approach information to compare with PFD information.",
          "IAF, initial approach trajectory, IF; waypoints with constraints.",
          "Final approach from the IF at the platform altitude.",
          "Minima depending on type of approach and aircraft category.",
          "Missed approach procedure.",
        ],
      },
      {
        heading: "Flight parameters ……… MONITOR (PM)",
        bullets: [
          "Monitor XTK error on ND and V/DEV on PFD.",
          "Check altitude crossing at FAF and waypoints of the final approach, as published on the chart.",
          "The PM calls out if excessive deviation occurs: XTK > 0.1 NM; V/DEV > ½ dot.",
        ],
      },
    ],
  },

  // ── C. Computerized Flight Plan ────────────────────────────────────────
  {
    comment: "SLIDE VAAF-T2.27: Computerized flight plan structure",
    eyebrow: EYEBROW,
    title: "2.27 Plan de vuelo computarizado (CFP)",
    subtitle: "PDP · Computerized Flight Plan",
    leftPct: 46,
    leftTitle: "COMPUTERIZED FLIGHT PLAN",
    rightTitle: "CFP BLOCKS",
    image: cfp(117),
    imageAlt: "Computerized flight plan with its blocks: operational data, alternate airport, fuel calculation, estimated weights, route, navigation log",
    sourceRef: pdp("Computerized Flight Plan p. 117–119; FCOM PRO-NOR-SOP-06 Active F-PLN Check (ALL)"),
    alert: {
      level: "NOTE",
      text: "F-PLN ……… CHECK (PF): check the F-PLN using F-PLN page and ND PLAN mode versus the computer (paper) flight plan or navigation chart. Check DIST TO DEST along the F-PLN. Compare it with the total distance computed for the flight with the computer (paper) flight plan.",
    },
    cards: [
      {
        heading: "CFP blocks",
        bullets: [
          "Operational data: aircraft type, Mach number, route, call sign, average wind component and temperature for route.",
          "Alternate airport.",
          "Fuel calculation: calculations, time and cruise FL to destination.",
          "A/C estimated weights.",
          "Flight plan route, time & fuel records.",
          "Navigation log.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.28: Fuel planning",
    eyebrow: EYEBROW,
    title: "2.28 Planificación del combustible",
    subtitle: "PDP · Computerized Flight Plan · Fuel Planning",
    leftPct: 45,
    leftTitle: "HOW TO CALCULATE TOTAL FUEL (Q) FOR THE FLIGHT?",
    rightTitle: "FUEL TIME & DATA",
    image: cfp(119),
    imageAlt: "CFP fuel block: DEST, RESV, ALT, HOLD, XTR, TOF, TAXI and BLOCK",
    sourceRef: pdp("Computerized Flight Plan p. 119–125"),
    cards: [
      {
        heading: "Q = Taxi Fuel + TF + CF + AF + FR + Extra Fuel + ETPX",
        bullets: [
          "DEST = Trip Fuel (TF): the amount of fuel needed from takeoff to landing.",
          "RESV = Contingency Fuel (CF). ALT = Alternate Fuel (AF). HOLD = Final Reserve Fuel (FR). XTR = Extra Fuel.",
          "TOF = Take Off Fuel = TF + CF + AF + FR + Extra Fuel + ETPX.",
          "BLOCK = Total Fuel (Q) = TOF + TAXI.",
        ],
      },
    ],
    alert: { level: "NOTE", text: "Compare the CFP fuel figures with the MCDU INIT B / FUEL PRED page." },
  },
  {
    comment: "SLIDE VAAF-T2.29: Ground miles and air miles",
    eyebrow: EYEBROW,
    title: "2.29 Millas terrestres y millas aire (NAM)",
    subtitle: "PDP · Computerized Flight Plan · Ground Miles & Air Miles",
    leftPct: 38,
    leftTitle: "GROUND MILES & AIR MILES",
    rightTitle: "AIR DISTANCE TABLE",
    image: cfp(121),
    imageAlt: "Air distance conversion table from ground distance and wind component",
    sourceRef: pdp("Computerized Flight Plan p. 121"),
    cards: [
      {
        heading: "Nautical Air Miles",
        bullets: [
          "Trip distance to be compared with the MCDU F-PLN page.",
          "Nautical Air Miles (NAM) is the ground distance (NM) corrected by the wind effect.",
          "In the example: GROUND distance = 200 NM, wind -100 KT, AIR distance = 257 NM.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE VAAF-T2.30: Estimated weights",
    eyebrow: EYEBROW,
    title: "2.30 Pesos estimados",
    subtitle: "PDP · Computerized Flight Plan · A/C Estimated Weights",
    leftPct: 40,
    leftTitle: "A/C ESTIMATED WEIGHTS",
    rightTitle: "CALCULATE WEIGHTS",
    image: cfp(130),
    imageAlt: "CFP estimated weights: BASIC WT + EPLD = EZFW, + TOF = ETOW, - EB/O = ELAW",
    sourceRef: pdp("Computerized Flight Plan p. 126–131"),
    cards: [
      {
        heading: "Calculate weights",
        bullets: [
          "BASIC WT = Basic Weight of aircraft. EPLD = Estimated payload.",
          "EZFW = Estimated Zero Fuel Weight = BASIC WT + EPLD.",
          "ETOW = Estimated Take Off Weight = EZFW + TOF.",
          "ELAW = Estimated Landing Weight = ETOW - EB/O (Estimated Burn Off).",
        ],
      },
    ],
    alert: { level: "NOTE", text: "Compare with the MCDU page (INIT B: ZFW, TOW and LW)." },
  },
  {
    comment: "SLIDE VAAF-T2.31: Navigation log",
    eyebrow: EYEBROW,
    title: "2.31 Navigation log y registro en vuelo",
    subtitle: "PDP · Computerized Flight Plan · Navigation Log",
    leftPct: 38,
    leftTitle: "NAVIGATION LOG",
    rightTitle: "NAVIGATION LOG",
    image: cfp(133),
    imageAlt: "CFP navigation log columns: waypoints, airways, flight level, MORA, wind, temperature, distances, times and fuel",
    sourceRef: pdp("Computerized Flight Plan p. 133–135"),
    cards: [
      {
        heading: "Navigation log",
        bullets: [
          "Waypoints and airways; flight level; MORA: Minimum Off Route Altitude.",
          "Wind, outside air temperature and shear.",
          "True air speed, ground speed; in/out true and magnetic track.",
          "Ground/air distance from previous waypoint and remaining to destination.",
          "Estimated time to reach the waypoint and cumulated time from departure.",
          "Records: estimated time to be filled after takeoff; actual time and fuel data to be filled when passing the waypoint.",
        ],
      },
    ],
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const VAAF_T2_SLIDES = insertVideoSlides(VAAF_T2_BASE_SLIDES, [
  { after: "2.4", suffix: "b", title: "Vídeo: velocidades límite del despegue", video: { youtubeId: "i-zX1QnT6yM", title: "A320 Takeoff Performance - Limiting Speeds (Part 2)", channel: "MindSpaceX Aviation", durationSeconds: 389 } },
  { after: "2.5", suffix: "b", title: "Vídeo: despegue con temperatura flexible", video: { youtubeId: "cxXVjOF9dRM", title: "A320 Takeoff Performance - FLEX Temperature Takeoff", channel: "MindSpaceX Aviation", durationSeconds: 581 } },
]);

export const MCC_VAAF_T2: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000402",
  course_id: MCC_COURSE_ID,
  title: "VAAF-T2. Performance y planificación del vuelo (cartas IFR y CFP)",
  slug: "vaaf-t2-performance-planificacion",
  sequence_order: 32,
  lesson_order: 32,
  min_seconds: mccLessonMinSeconds(VAAF_T2_SLIDES),
  module_title: MCC_MODULES.VAAF,
  content_html: joinSlides(VAAF_T2_SLIDES),
};

export const VAAF_T2_SLIDE_COUNT = VAAF_T2_SLIDES.length;
