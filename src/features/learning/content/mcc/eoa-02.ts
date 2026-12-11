/**
 * EOA-02 — FTL y Crew Control, planificación de las operaciones, mantenimiento, operaciones tierra y control de
 * operaciones. Anexo 10 §2.2.4 (EOA, Día 8) d–h.
 *
 * Fuentes (texto literal, leído el 11-dic-2026):
 * - EUR-Lex: Reg. (UE) 965/2012 consolidado a 25-may-2026 (Annex I definiciones, Part-ORO Subpart FTL —
 *   Reg. (UE) 83/2014—, ORO.GEN, ORO.AOC; Part-CAT) y Reg. (UE) 1321/2014 consolidado a 7-ago-2026 (Part-M).
 * - EASA Easy Access Rules for Air Operations, Revision 24 (marzo 2026): ORO.GEN.315 y su GM/AMC (Reg. (UE) 2025/24,
 *   aplicables desde el 27-mar-2028), AMC1/GM1 ORO.GEN.110(c) y AMC1 ORO.GEN.110(c)&(e).
 * La MEL se trató en VAAF-T5; aquí solo se enlaza con el technical log y los defectos (M.A.403).
 * Sin vídeos: no se encontró ningún vídeo oficial corto sobre FTL u OCC (los de EASA son webinars de más de 30 min).
 * 2.32–2.35: escenarios de ejemplo redactados por el curso (no son texto normativo; llevan aviso NOTE), añadidos tras la
 * auditoría del 11-dic-2026 para el enfoque operativo de EOA. Pendientes de revisión del HT.
 */
import { MCC_MODULES, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · EOA-02";
const reg965 = (sections: string) => `Source: Regulation (EU) No 965/2012 (consolidated 25.5.2026) ${sections}`;
const reg1321 = (sections: string) => `Source: Regulation (EU) No 1321/2014 (consolidated 7.8.2026) ${sections}`;
const easaAmc = (sections: string) => `Source: EASA Easy Access Rules for Air Operations (Rev. 24, March 2026) ${sections}`;

const EOA_02_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE EOA-02.1: FTL - the operator's responsibilities",
    eyebrow: EYEBROW,
    title: "2.1 Flight time limitations: the operator",
    subtitle: "Regulation (EU) No 965/2012 · Subpart FTL · ORO.FTL.110 Operator responsibilities",
    leftPct: 50,
    leftTitle: "ORO.FTL.110 AN OPERATOR SHALL:",
    rightTitle: "ORO.FTL.110 (CONTINUED)",
    sourceRef: reg965("Annex III ORO.FTL.110 (a)–(j) (Regulation (EU) No 83/2014) | EOA (d)"),
    cards: [
      {
        heading: "Rosters and planning",
        bullets: [
          "(a) publish duty rosters sufficiently in advance to provide the opportunity for crew members to plan adequate rest;",
          "(b) ensure that flight duty periods are planned in a way that enables crew members to remain sufficiently free from fatigue so that they can operate to a satisfactory level of safety under all circumstances;",
          "(c) specify reporting times that allow sufficient time for ground duties;",
          "(d) take into account the relationship between the frequency and pattern of flight duty periods and rest periods and give consideration to the cumulative effects of undertaking long duty hours combined with minimum rest periods;",
          "(e) allocate duty patterns which avoid practices that cause a serious disruption of an established sleep/work pattern, such as alternating day/night duties;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Rest and schedules",
        bullets: [
          "(f) comply with the provisions concerning disruptive schedules in accordance with ARO.OPS.230;",
          "(g) provide rest periods of sufficient time to enable crew members to overcome the effects of the previous duties and to be rested by the start of the following flight duty period;",
          "(h) plan recurrent extended recovery rest periods and notify crew members sufficiently in advance;",
          "(i) plan flight duties in order to be completed within the allowable flight duty period taking into account the time necessary for pre-flight duties, the sector and turnaround times;",
          "(j) change a schedule and/or crew arrangements if the actual operation exceeds the maximum flight duty period on more than 33 % of the flight duties in that schedule during a scheduled seasonal period.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.2: FTL definitions - acclimatisation",
    eyebrow: EYEBROW,
    title: "2.2 FTL definitions: acclimatisation and reference time",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.105 Definitions (1), (2), (9), (28)",
    leftPct: 52,
    leftTitle: "(1) ‘ACCLIMATISED’",
    rightTitle: "TABLE 1",
    sourceRef: reg965("Annex III ORO.FTL.105 (1) and Table 1, (2), (9), (28) | EOA (d)"),
    cards: [
      {
        heading: "Definition",
        paragraph:
          "‘Acclimatised’ means a state in which a crew member’s circadian biological clock is synchronised to the time zone where the crew member is. A crew member is considered to be acclimatised to a 2-hour wide time zone surrounding the local time at the point of departure. When the local time at the place where a duty commences differs by more than 2 hours from the local time at the place where the next duty starts, the crew member, for the calculation of the maximum daily flight duty period, is considered to be acclimatised in accordance with the values in the Table 1.",
      },
      {
        heading: "(2) ‘Reference time’",
        paragraph: "‘Reference time’ means the local time at the reporting point situated in a 2-hour wide time zone band around the local time where a crew member is acclimatised;",
      },
      {
        heading: "(9) ‘Night duty’ and (28) ‘WOCL’",
        bullets: [
          "‘Night duty’ means a duty period encroaching any portion of the period between 02:00 and 04:59 in the time zone to which the crew is acclimatised;",
          "‘Window of circadian low (“WOCL”)’ means the period between 02:00 and 05:59 hours in the time zone to which a crew member is acclimatised.",
        ],
      },
    ],
    rightTable: {
      headers: ["Time difference (h)", "< 48", "48–71:59", "72–95:59", "96–119:59", "≥ 120"],
      rows: [
        ["< 4", "B", "D", "D", "D", "D"],
        ["≤ 6", "B", "X", "D", "D", "D"],
        ["≤ 9", "B", "X", "X", "D", "D"],
        ["≤ 12", "B", "X", "X", "X", "D"],
      ],
    },
    rightCards: [
      {
        heading: "Reading the table",
        bullets: [
          "Rows: time difference (h) between reference time and local time where the crew member starts the next duty. Columns: time elapsed since reporting at reference time.",
          "‘B’ means acclimatised to the local time of the departure time zone,",
          "‘D’ means acclimatised to the local time where the crew member starts his/her next duty, and",
          "‘X’ means that a crew member is in an unknown state of acclimatisation;",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.3: FTL definitions - duty, FDP and rest",
    eyebrow: EYEBROW,
    title: "2.3 FTL definitions: duty, flight duty period and rest",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.105 Definitions",
    leftPct: 50,
    leftTitle: "DUTY AND FLIGHT TIME",
    rightTitle: "REST, HOME BASE AND AVAILABILITY",
    sourceRef: reg965("Annex III ORO.FTL.105 (5), (10)–(14), (20), (21), (24), (25) | EOA (d)"),
    cards: [
      {
        heading: "Definitions",
        bullets: [
          "(10) ‘duty’ means any task that a crew member performs for the operator, including flight duty, administrative work, giving or receiving training and checking, positioning, and some elements of standby;",
          "(11) ‘duty period’ means a period which starts when a crew member is required by an operator to report for or to commence a duty and ends when that person is free of all duties, including post-flight duty;",
          "(12) ‘flight duty period (“FDP”)’ means a period that commences when a crew member is required to report for duty, which includes a sector or a series of sectors, and finishes when the aircraft finally comes to rest and the engines are shut down, at the end of the last sector on which the crew member acts as an operating crew member;",
          "(13) ‘flight time’ means, for aeroplanes, the time between an aircraft first moving from its parking place for the purpose of taking off until it comes to rest on the designated parking position and all engines or propellers are shut down;",
          "(24) ‘sector’ means the segment of an FDP between an aircraft first moving for the purpose of taking off until it comes to rest after landing on the designated parking position;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Definitions",
        bullets: [
          "(14) ‘home base’ means the location, assigned by the operator to the crew member, from where the crew member normally starts and ends a duty period or a series of duty periods and where, under normal circumstances, the operator is not responsible for the accommodation of the crew member concerned;",
          "(21) ‘rest period’ means a continuous, uninterrupted and defined period of time, following duty or prior to duty, during which a crew member is free of all duties, standby and reserve;",
          "(25) ‘standby’ means a pre-notified and defined period of time during which a crew member is required by the operator to be available to receive an assignment for a flight, positioning or other duty without an intervening rest period;",
          "(20) ‘reserve’ means a period of time during which a crew member is required by the operator to be available to receive an assignment for an FDP, positioning or other duty notified at least 10 hours in advance;",
          "(5) ‘augmented flight crew’ means a flight crew which comprises more than the minimum number required to operate the aircraft, allowing each flight crew member to leave the assigned post, for the purpose of in-flight rest, and to be replaced by another appropriately qualified flight crew member;",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.4: FTL definitions - disruptive schedules",
    eyebrow: EYEBROW,
    title: "2.4 FTL definitions: disruptive schedules",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.105 Definitions (8), (16), (22), (23)",
    leftPct: 52,
    leftTitle: "(8) ‘DISRUPTIVE SCHEDULE’",
    rightTitle: "LOCAL NIGHT, ROTATION AND DAYS FREE OF DUTY",
    sourceRef: reg965("Annex III ORO.FTL.105 (8)(a)–(b), (16), (22), (23) | EOA (d)"),
    cards: [
      {
        heading: "Definition",
        paragraph:
          "‘Disruptive schedule’ means a crew member’s roster which disrupts the sleep opportunity during the optimal sleep time window by comprising an FDP or a combination of FDPs which encroach, start or finish during any portion of the day or of the night where a crew member is acclimatised. A schedule may be disruptive due to early starts, late finishes or night duties.",
      },
      {
        heading: "(a) ‘Early type’ of disruptive schedule means:",
        bullets: [
          "(i) for ‘early start’ a duty period starting in the period between 05:00 and 05:59 in the time zone to which a crew member is acclimatised; and",
          "(ii) for ‘late finish’ a duty period finishing in the period between 23:00 and 01:59 in the time zone to which a crew member is acclimatised;",
        ],
      },
      {
        heading: "(b) ‘Late type’ of disruptive schedule means:",
        bullets: [
          "(i) for ‘early start’ a duty period starting in the period between 05:00 and 06:59 in the time zone to which a crew member is acclimatised; and",
          "(ii) for ‘late finish’ a duty period finishing in the period between 00:00 and 01:59 in the time zone to which a crew member is acclimatised;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(16) ‘Local night’",
        paragraph: "‘Local night’ means a period of 8 hours falling between 22:00 and 08:00 local time;",
      },
      {
        heading: "(22) ‘Rotation’",
        paragraph:
          "‘Rotation’ is a duty or a series of duties, including at least one flight duty, and rest periods out of home base, starting at home base and ending when returning to home base for a rest period where the operator is no longer responsible for the accommodation of the crew member;",
      },
      {
        heading: "(23) ‘Single day free of duty’",
        paragraph:
          "‘Single day free of duty’ means, for the purpose of complying with the provisions of Council Directive 2000/79/EC, a time free of all duties and standby consisting of one day and two local nights, which is notified in advance. A rest period may be included as part of the single day free of duty;",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.5: FTL - the crew member and the FDP",
    eyebrow: EYEBROW,
    title: "2.5 The crew member and the flight duty period",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.115 and ORO.FTL.205 (a), (b)(2) Table 3",
    leftPct: 50,
    leftTitle: "ORO.FTL.115 CREW MEMBER RESPONSIBILITIES",
    rightTitle: "ORO.FTL.205 FLIGHT DUTY PERIOD (FDP)",
    sourceRef: reg965("Annex III ORO.FTL.115, ORO.FTL.205 (a), (b)(2) Table 3 | EOA (d)"),
    cards: [
      {
        heading: "Crew members shall:",
        bullets: [
          "(a) comply with point CAT.GEN.MPA.100(b) of Annex IV (Part-CAT); and",
          "(b) make optimum use of the opportunities and facilities for rest provided and plan and use their rest periods properly.",
        ],
      },
      {
        heading: "(b)(2) Unknown state of acclimatisation",
        paragraph: "The maximum daily FDP when crew members are in an unknown state of acclimatisation shall be in accordance with the following table:",
      },
    ],
    table: {
      headers: ["Sectors", "1–2", "3", "4", "5", "6", "7", "8"],
      rows: [["Max daily FDP", "11:00", "10:30", "10:00", "09:30", "09:00", "09:00", "09:00"]],
    },
    rightCards: [
      {
        heading: "(a) The operator shall:",
        bullets: [
          "(1) define reporting times appropriate to each individual operation taking into account ORO.FTL.110(c);",
          "(2) establish procedures specifying how the commander shall, in case of special circumstances which could lead to severe fatigue, and after consultation with the crew members concerned, reduce the actual FDP and/or increase the rest period in order to eliminate any detrimental effect on flight safety.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.6: Basic maximum daily FDP",
    eyebrow: EYEBROW,
    title: "2.6 Basic maximum daily FDP (acclimatised crew)",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.205 (b)(1) · Table 2",
    leftPct: 38,
    leftTitle: "ORO.FTL.205 (b) BASIC MAXIMUM DAILY FDP",
    rightTitle: "TABLE 2 — MAXIMUM DAILY FDP — ACCLIMATISED CREW MEMBERS (EXTRACT)",
    sourceRef: reg965("Annex III ORO.FTL.205 (b)(1) Table 2 (columns 1–2 to 6 sectors) | EOA (d)"),
    cards: [
      {
        heading: "(b)(1)",
        paragraph: "The maximum daily FDP without the use of extensions for acclimatised crew members shall be in accordance with the following table:",
      },
    ],
    alert: {
      level: "NOTE",
      text: "Table 2 continues up to 10 sectors; with 10 sectors the maximum daily FDP is 09:00 in every row.",
    },
    rightTable: {
      headers: ["Start of FDP at reference time", "1–2 sectors", "3", "4", "5", "6"],
      rows: [
        ["0600–1329", "13:00", "12:30", "12:00", "11:30", "11:00"],
        ["1330–1359", "12:45", "12:15", "11:45", "11:15", "10:45"],
        ["1400–1429", "12:30", "12:00", "11:30", "11:00", "10:30"],
        ["1430–1459", "12:15", "11:45", "11:15", "10:45", "10:15"],
        ["1500–1529", "12:00", "11:30", "11:00", "10:30", "10:00"],
        ["1530–1559", "11:45", "11:15", "10:45", "10:15", "09:45"],
        ["1600–1629", "11:30", "11:00", "10:30", "10:00", "09:30"],
        ["1630–1659", "11:15", "10:45", "10:15", "09:45", "09:15"],
        ["1700–0459", "11:00", "10:30", "10:00", "09:30", "09:00"],
        ["0500–0514", "12:00", "11:30", "11:00", "10:30", "10:00"],
        ["0515–0529", "12:15", "11:45", "11:15", "10:45", "10:15"],
        ["0530–0544", "12:30", "12:00", "11:30", "11:00", "10:30"],
        ["0545–0559", "12:45", "12:15", "11:45", "11:15", "10:45"],
      ],
    },
  },
  {
    comment: "SLIDE EOA-02.7: FDP extensions",
    eyebrow: EYEBROW,
    title: "2.7 Extensions of the maximum daily FDP",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.205 (d)–(e)",
    leftPct: 54,
    leftTitle: "(d) EXTENSIONS WITHOUT IN-FLIGHT REST (ACCLIMATISED CREW)",
    rightTitle: "(e) EXTENSIONS DUE TO IN-FLIGHT REST",
    sourceRef: reg965("Annex III ORO.FTL.205 (d)(1)–(5), (e) | EOA (d)"),
    cards: [
      {
        heading: "Conditions",
        bullets: [
          "(1) The maximum daily FDP may be extended by up to 1 hour not more than twice in any 7 consecutive days. In that case: (i) the minimum pre-flight and post-flight rest periods shall be increased by 2 hours; or (ii) the post-flight rest period shall be increased by 4 hours.",
          "(2) When extensions are used for consecutive FDPs, the additional pre- and post-flight rest between the two extended FDPs required under subparagraph 1 shall be provided consecutively.",
          "(3) The use of the extension shall be planned in advance, and shall be limited to a maximum of: (i) 5 sectors when the WOCL is not encroached; or (ii) 4 sectors, when the WOCL is encroached by 2 hours or less; or (iii) 2 sectors, when the WOCL is encroached by more than 2 hours.",
          "(4) Extension of the maximum basic daily FDP without in-flight rest shall not be combined with extensions due to in-flight rest or split duty in the same duty period.",
          "(5) Flight time specification schemes shall specify the limits for extensions of the maximum basic daily FDP in accordance with the certification specifications applicable to the type of operation, taking into account: (i) the number of sectors flown; and (ii) WOCL encroachment.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Flight time specification schemes",
        paragraph:
          "Flight time specification schemes shall specify the conditions for extensions of the maximum basic daily FDP with in-flight rest in accordance with the certification specifications applicable to the type of operation, taking into account: (i) the number of sectors flown; (ii) the minimum in-flight rest allocated to each crew member; (iii) the type of in-flight rest facilities; and (iv) the augmentation of the basic flight crew.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.8: Commander's discretion",
    eyebrow: EYEBROW,
    title: "2.8 Unforeseen circumstances: commander’s discretion",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.205 (f)",
    leftPct: 52,
    leftTitle: "(f)(1) CONDITIONS TO MODIFY THE LIMITS",
    rightTitle: "CONSULTATION, REPORT AND NON-PUNITIVE PROCESS",
    sourceRef: reg965("Annex III ORO.FTL.205 (f)(1)–(6) | EOA (d)"),
    cards: [
      {
        heading: "(1)",
        paragraph:
          "The conditions to modify the limits on flight duty, duty and rest periods by the commander in the case of unforeseen circumstances in flight operations, which start at or after the reporting time, shall comply with the following:",
      },
      {
        heading: "Limits",
        bullets: [
          "(i) the maximum daily FDP which results after applying points (b) and (e) of point ORO.FTL.205 or point ORO.FTL.220 may not be increased by more than 2 hours unless the flight crew has been augmented, in which case the maximum flight duty period may be increased by not more than 3 hours;",
          "(ii) if on the final sector within an FDP the allowed increase is exceeded because of unforeseen circumstances after take-off, the flight may continue to the planned destination or alternate aerodrome; and",
          "(iii) the rest period following the FDP may be reduced but can never be less than 10 hours.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(2)–(3) Severe fatigue and consultation",
        bullets: [
          "(2) In case of unforeseen circumstances which could lead to severe fatigue, the commander shall reduce the actual flight duty period and/or increase the rest period in order to eliminate any detrimental effect on flight safety.",
          "(3) The commander shall consult all crew members on their alertness levels before deciding the modifications under subparagraphs 1 and 2.",
        ],
      },
      {
        heading: "(4)–(6) Reporting",
        bullets: [
          "(4) The commander shall submit a report to the operator when an FDP is increased or a rest period is reduced at his or her discretion.",
          "(5) Where the increase of an FDP or reduction of a rest period exceeds 1 hour, a copy of the report, to which the operator shall add its comments, shall be sent by the operator to the competent authority not later than 28 days after the event.",
          "(6) The operator shall implement a non-punitive process for the use of the discretion described under this provision and shall describe it in the operations manual.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.9: Duty and flight time limits, rest periods",
    eyebrow: EYEBROW,
    title: "2.9 Duty and flight time limits, rest periods",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.210 and ORO.FTL.235",
    leftPct: 50,
    leftTitle: "ORO.FTL.210 FLIGHT TIMES AND DUTY PERIODS",
    rightTitle: "ORO.FTL.235 REST PERIODS",
    sourceRef: reg965("Annex III ORO.FTL.210 (a)–(c), ORO.FTL.235 (a)–(b) | EOA (d)"),
    cards: [
      {
        heading: "(a) Total duty periods shall not exceed:",
        bullets: ["(1) 60 duty hours in any 7 consecutive days;", "(2) 110 duty hours in any 14 consecutive days; and", "(3) 190 duty hours in any 28 consecutive days, spread as evenly as practicable throughout that period."],
      },
      {
        heading: "(b) Total flight time shall not exceed:",
        bullets: ["(1) 100 hours of flight time in any 28 consecutive days;", "(2) 900 hours of flight time in any calendar year; and", "(3) 1 000 hours of flight time in any 12 consecutive calendar months."],
      },
      {
        heading: "(c) Post-flight duty",
        paragraph: "Post-flight duty shall count as duty period. The operator shall specify in its operations manual the minimum time period for post-flight duties.",
      },
    ],
    rightCards: [
      {
        heading: "(a) Minimum rest period at home base",
        bullets: [
          "(1) The minimum rest period provided before undertaking an FDP starting at home base shall be at least as long as the preceding duty period, or 12 hours, whichever is greater.",
          "(2) By way of derogation from point (1), the minimum rest provided under point (b) applies if the operator provides suitable accommodation to the crew member at home base.",
        ],
      },
      {
        heading: "(b) Minimum rest period away from home base",
        paragraph:
          "The minimum rest period provided before undertaking an FDP starting away from home base shall be at least as long as the preceding duty period, or 10 hours, whichever is greater. This period shall include an 8-hour sleep opportunity in addition to the time for travelling and physiological needs.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.10: Standby and reserve",
    eyebrow: EYEBROW,
    title: "2.10 Standby and reserve",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.225 and ORO.FTL.230",
    leftPct: 50,
    leftTitle: "ORO.FTL.225 STANDBY AND DUTIES AT THE AIRPORT",
    rightTitle: "FLIGHT TIME SPECIFICATION SCHEMES AND RESERVE",
    sourceRef: reg965("Annex III ORO.FTL.225 (a)–(f), ORO.FTL.230 (a)–(b) | EOA (d)"),
    cards: [
      {
        heading: "If an operator assigns crew members to standby or to any duty at the airport:",
        bullets: [
          "(a) standby and any duty at the airport shall be in the roster and the start and end time of standby shall be defined and notified in advance to the crew members concerned to provide them with the opportunity to plan adequate rest;",
          "(b) a crew member is considered on airport standby from reporting at the reporting point until the end of the notified airport standby period;",
          "(c) airport standby shall count in full as duty period for the purpose of points ORO.FTL.210 and ORO.FTL.235;",
          "(d) any duty at the airport shall count in full as duty period and the FDP shall count in full from the airport duty reporting time;",
          "(e) the operator shall provide accommodation to the crew member on airport standby;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "ORO.FTL.225 (f) Flight time specification schemes shall specify the following elements:",
        bullets: [
          "(1) the maximum duration of any standby;",
          "(2) the impact of the time spent on standby on the maximum FDP that may be assigned, taking into account facilities provided to the crew member to rest, and other relevant factors such as: the need for immediate readiness of the crew member, the interference of standby with sleep, and sufficient notification to protect a sleep opportunity between the call for duty and the assigned FDP;",
          "(3) the minimum rest period following standby which does not lead to assignment of an FDP;",
          "(4) how time spent on standby other than airport standby shall be counted for the purpose of cumulative duty periods.",
        ],
      },
      {
        heading: "ORO.FTL.230 Reserve",
        paragraph:
          "If an operator assigns crew members to reserve, the following requirements shall apply in accordance with the certification specifications applicable to the type of operation: (a) reserve shall be in the roster; (b) flight time specification schemes shall specify the following elements: (1) the maximum duration of any single reserve period; (2) the number of consecutive reserve days that may be assigned to a crew member.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.11: Reduced rest and recovery rest",
    eyebrow: EYEBROW,
    title: "2.11 Reduced rest, recovery rest and additional rest",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.235 (c)–(e)",
    leftPct: 50,
    leftTitle: "ORO.FTL.235 (c) AND (e)",
    rightTitle: "ORO.FTL.235 (d)",
    sourceRef: reg965("Annex III ORO.FTL.235 (c)–(e) | EOA (d)"),
    cards: [
      {
        heading: "(c) Reduced rest",
        paragraph:
          "By derogation from points (a) and (b), flight time specification schemes may reduce the minimum rest periods in accordance with the certification specifications applicable to the type of operation and taking into account the following elements: (1) the minimum reduced rest period; (2) the increase of the subsequent rest period; and (3) the reduction of the FDP following the reduced rest.",
      },
      {
        heading: "(e) Additional rest",
        paragraph:
          "Flight time specification schemes shall specify additional rest periods in accordance with the applicable certification specifications to compensate for: (1) the effects of time zone differences and extensions of the FDP; (2) additional cumulative fatigue due to disruptive schedules; and (3) a change of home base.",
      },
    ],
    rightCards: [
      {
        heading: "(d) Recurrent extended recovery rest periods",
        paragraph:
          "Flight time specification schemes shall specify recurrent extended recovery rest periods to compensate for cumulative fatigue. The minimum recurrent extended recovery rest period shall be 36 hours, including 2 local nights, and in any case the time between the end of one recurrent extended recovery rest period and the start of the next extended recovery rest period shall not be more than 168 hours. The recurrent extended recovery rest period shall be increased to 2 local days twice every month.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.12: Fatigue - the crew member and fatigue management",
    eyebrow: EYEBROW,
    title: "2.12 Fatigue: crew member responsibilities and nutrition",
    subtitle: "Regulation (EU) No 965/2012 · CAT.GEN.MPA.100 Crew responsibilities · ORO.FTL.240",
    leftPct: 54,
    leftTitle: "CAT.GEN.MPA.100 (b) AND ORO.FTL.240",
    rightTitle: "CAT.GEN.MPA.100 (a) AND (c)",
    sourceRef: reg965("Annex IV CAT.GEN.MPA.100 (a), (b)(1)–(5), (c)(1)–(5); Annex III ORO.FTL.240 (a)–(b) | EOA (d)"),
    cards: [
      {
        heading: "(b) The crew member shall:",
        bullets: [
          "(1) report to the commander any fault, failure, malfunction or defect which the crew member believes may affect the airworthiness or safe operation of the aircraft including emergency systems, if not already reported by another crew member;",
          "(2) report to the commander any incident that endangered, or could have endangered, the safety of the operation, if not already reported by another crew member;",
          "(3) comply with the relevant requirements of the operator’s occurrence reporting schemes;",
          "(4) comply with all flight and duty time limitations (FTL) and rest requirements applicable to their activities;",
          "(5) when undertaking duties for more than one operator: (i) maintain his or her individual records regarding flight and duty times and rest periods [...]",
        ],
      },
      {
        heading: "ORO.FTL.240 Nutrition",
        bullets: [
          "(a) During the FDP there shall be the opportunity for a meal and drink in order to avoid any detriment to a crew member’s performance, especially when the FDP exceeds 6 hours.",
          "(b) An operator shall specify in its operations manual how the crew member’s nutrition during FDP is ensured.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(a) Proper execution of duties",
        paragraph:
          "The crew member shall be responsible for the proper execution of his or her duties that are: (1) related to the safety of the aircraft and its occupants; and (2) specified in the instructions and procedures in the operations manual.",
      },
      {
        heading: "(c) The crew member shall not perform duties on an aircraft:",
        bullets: [
          "(1) when under the influence of psychoactive substances or when unfit due to injury, fatigue, medication, sickness or other similar causes;",
          "(2) until a reasonable time period has elapsed after deep water diving or following blood donation;",
          "(3) if applicable medical requirements are not fulfilled;",
          "(4) if he or she is in any doubt of being able to accomplish his or her assigned duties; or",
          "(5) if he or she knows or suspects that he or she is suffering from fatigue as referred to in Annex V, point 7.5, to Regulation (EU) 2018/1139 or feels otherwise unfit, to the extent that the flight may be endangered.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.13: Fatigue risk management, training and nutrition",
    eyebrow: EYEBROW,
    title: "2.13 Fatigue risk management and fatigue training",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FTL.120 and ORO.FTL.250",
    leftPct: 52,
    leftTitle: "ORO.FTL.120 FATIGUE RISK MANAGEMENT (FRM)",
    rightTitle: "FRM AND FATIGUE MANAGEMENT TRAINING",
    sourceRef: reg965("Annex III ORO.FTL.120 (a)–(b), ORO.FTL.250 (a)–(b) | EOA (d)"),
    cards: [
      {
        heading: "(b) The FRM established, implemented and maintained shall provide for continuous improvement to the overall performance of the FRM and shall include:",
        bullets: [
          "(1) a description of the philosophy and principles of the operator with regard to FRM, referred to as the FRM policy;",
          "(2) documentation of the FRM processes, including a process for making personnel aware of their responsibilities and the procedure for amending this documentation;",
          "(3) scientific principles and knowledge;",
          "(4) a hazard identification and risk assessment process that allows managing the operational risk(s) of the operator arising from crew member fatigue on a continuous basis;",
          "(5) a risk mitigation process that provides for remedial actions to be implemented promptly, which are necessary to effectively mitigate the operator’s risk(s) arising from crew member fatigue and for continuous monitoring and regular assessment of the mitigation of fatigue risks achieved by such actions;",
          "(6) FRM safety assurance processes;",
          "(7) FRM promotion processes.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "ORO.FTL.120 (a) When FRM is required",
        paragraph:
          "When FRM is required by this Subpart or an applicable certification specification, the operator shall establish, implement and maintain a FRM as an integral part of its management system. The FRM shall ensure compliance with the essential requirements in points 7.f, 7.g and 8.f of Annex IV to Regulation (EC) No 216/2008. The FRM shall be described in the operations manual.",
      },
      {
        heading: "ORO.FTL.250 Fatigue management training",
        bullets: [
          "(a) The operator shall provide initial and recurrent fatigue management training to crew members, personnel responsible for preparation and maintenance of crew rosters and management personnel concerned.",
          "(b) This training shall follow a training programme established by the operator and described in the operations manual. The training syllabus shall cover the possible causes and effects of fatigue and fatigue countermeasure.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.14: Flight preparation",
    eyebrow: EYEBROW,
    title: "2.14 Operations planning: flight preparation",
    subtitle: "Regulation (EU) No 965/2012 · Annex IV (Part-CAT) · CAT.OP.MPA.175",
    leftPct: 40,
    leftTitle: "(a) OPERATIONAL FLIGHT PLAN",
    rightTitle: "(b) BEFORE THE FLIGHT IS COMMENCED",
    sourceRef: reg965("Annex IV CAT.OP.MPA.175 (a)–(b) | EOA (e); ORO.GEN.110 (i): see EOA-01.3"),
    cards: [
      {
        heading: "CAT.OP.MPA.175 (a)",
        paragraph:
          "An operational flight plan shall be completed for each intended flight based on considerations of aircraft performance, other operating limitations and relevant expected conditions on the route to be followed and at the aerodromes/operating sites concerned.",
      },
    ],
    rightCards: [
      {
        heading: "The flight shall not be commenced unless the commander is satisfied that:",
        bullets: [
          "(1) all items stipulated in 2.a.3 of Annex IV to Regulation (EC) No 216/2008 concerning the airworthiness and registration of the aircraft, instrument and equipment, mass and centre of gravity (CG) location, baggage and cargo and aircraft operating limitations can be complied with;",
          "(2) the aircraft is not operated contrary to the provisions of the configuration deviation list (CDL);",
          "(3) the parts of the operations manual that are required for the conduct of the flight are available;",
          "(4) the documents, additional information and forms required to be available by CAT.GEN.MPA.180 are on board;",
          "(5) current maps, charts and associated documentation or equivalent data are available to cover the intended operation of the aircraft including any diversion that may reasonably be expected;",
          "(6) space-based facilities, ground facilities and services that are required for the planned flight are available and adequate;",
          "(7) the provisions specified in the operations manual in respect of fuel/energy, oil, oxygen, minimum safe altitudes, aerodrome operating minima and availability of alternate aerodromes, where required, can be complied with for the planned flight;",
          "(7a) any navigational database required for performance-based navigation is suitable and current; [...]",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.15: Documents to be carried",
    eyebrow: EYEBROW,
    title: "2.15 Documents to be carried (1/2): aircraft and operator",
    subtitle: "Regulation (EU) No 965/2012 · CAT.GEN.MPA.180 Documents, manuals and information to be carried",
    leftPct: 50,
    leftTitle: "(a) CARRIED ON EACH FLIGHT",
    rightTitle: "(a) CONTINUED",
    sourceRef: reg965("Annex IV CAT.GEN.MPA.180 (a)(1)–(11), (c) | EOA (e)–(g)"),
    cards: [
      {
        heading: "The following documents, manuals and information shall be carried on each flight, as originals or copies unless otherwise specified:",
        bullets: [
          "(1) the aircraft flight manual (AFM), or equivalent document(s);",
          "(2) the original certificate of registration;",
          "(3) the original certificate of airworthiness (CofA);",
          "(4) the noise certificate, including an English translation, where one has been provided by the authority responsible for issuing the noise certificate;",
          "(5) a certified true copy of the air operator certificate (AOC), including an English translation when the AOC has been issued in another language;",
          "(6) the operations specifications relevant to the aircraft type, issued with the AOC, including an English translation when the operations specifications have been issued in another language;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Aircraft and operator documents (continued)",
        bullets: [
          "(7) the original aircraft radio licence, if applicable;",
          "(8) the third party liability insurance certificate(s);",
          "(9) the journey log, or equivalent, for the aircraft;",
          "(10) the aircraft technical log, in accordance with Annex I (Part-M) to Regulation (EU) No 1321/2014;",
          "(11) details of the filed ATS flight plan, if applicable;",
        ],
      },
      {
        heading: "(c) Loss or theft",
        paragraph:
          "Notwithstanding (a), in case of loss or theft of documents specified in (a)(2) to (a)(8), the operation may continue until the flight reaches its destination or a place where replacement documents can be provided.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.16: Documents to be carried - flight documents",
    eyebrow: EYEBROW,
    title: "2.16 Documents to be carried (2/2): flight documents",
    subtitle: "Regulation (EU) No 965/2012 · CAT.GEN.MPA.180 (a)(12)–(23)",
    leftPct: 50,
    leftTitle: "(a) CONTINUED",
    rightTitle: "(a) CONTINUED",
    sourceRef: reg965("Annex IV CAT.GEN.MPA.180 (a)(12)–(23) | EOA (e)–(g)"),
    cards: [
      {
        heading: "Charts, procedures and the operations manual",
        bullets: [
          "(12) current and suitable aeronautical charts for the route of the proposed flight and all routes along which it is reasonable to expect that the flight may be diverted;",
          "(13) procedures and visual signals information for use by intercepting and intercepted aircraft;",
          "(14) information concerning search and rescue services for the area of the intended flight, which shall be easily accessible in the flight crew compartment;",
          "(15) the current parts of the operations manual that are relevant to the duties of the crew members, which shall be easily accessible to the crew members;",
          "(16) the MEL;",
          "(17) appropriate notices to airmen (NOTAMs) and aeronautical information service (AIS) briefing documentation;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Flight preparation documents",
        bullets: [
          "(18) appropriate meteorological information;",
          "(19) cargo and/or passenger manifests, if applicable;",
          "(20) mass and balance documentation;",
          "(21) the operational flight plan, if applicable;",
          "(22) notification of special categories of passenger (SCPs) and special loads, if applicable; and",
          "(23) any other documentation that may be pertinent to the flight or is required by the States concerned with the flight.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.17: Fuel scheme",
    eyebrow: EYEBROW,
    title: "2.17 The fuel/energy scheme",
    subtitle: "Regulation (EU) No 965/2012 · CAT.OP.MPA.180 Fuel/energy scheme – aeroplanes",
    leftPct: 50,
    leftTitle: "CAT.OP.MPA.180 (a) THE OPERATOR SHALL ESTABLISH, IMPLEMENT, AND MAINTAIN A FUEL/ENERGY SCHEME THAT:",
    rightTitle: "THREE TYPES OF SCHEME",
    sourceRef: reg965("Annex IV CAT.OP.MPA.180 (a)(1)–(3) | EOA (e)"),
    cards: [
      {
        heading: "Requirements",
        bullets: [
          "(1) is appropriate for the type(s) of operation performed;",
          "(2) corresponds to the capability of the operator to support its implementation; and",
          "(3) is either: [one of the three schemes]",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(i) Basic fuel/energy scheme",
        paragraph:
          "A basic fuel/energy scheme, which shall form the basis for a basic fuel/energy scheme with variations and an individual fuel/energy scheme; the basic fuel/energy scheme derives from a large-scale analysis of safety and operational data from previous performance and experience of the industry, applying scientific principles; the basic fuel/energy scheme shall ensure, in this order, a safe, effective, and efficient operation of the aircraft;",
      },
      {
        heading: "(ii) Basic fuel/energy scheme with variations",
        paragraph:
          "A basic fuel/energy scheme with variations, which is a basic fuel/energy scheme where the analysis referred to in point (i) is used to establish a variation to the basic fuel/energy scheme that ensures, in this order, a safe, effective, and efficient operation of the aircraft;",
      },
      {
        heading: "(iii) Individual fuel/energy scheme",
        paragraph:
          "An individual fuel/energy scheme, which derives from a comparative analysis of the operator’s safety and operational data, applying scientific principles; the analysis is used to establish a fuel/energy scheme with a higher or equivalent level of safety to that of the basic fuel/energy scheme that ensures, in this order, a safe, effective, and efficient operation of the aircraft.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.18: Fuel planning policy",
    eyebrow: EYEBROW,
    title: "2.18 Fuel/energy planning and in-flight re-planning policy",
    subtitle: "Regulation (EU) No 965/2012 · CAT.OP.MPA.181 (a)–(b)",
    leftPct: 50,
    leftTitle: "(a) THE OPERATOR SHALL:",
    rightTitle: "(b) OPERATING CONDITIONS",
    sourceRef: reg965("Annex IV CAT.OP.MPA.181 (a)(1)–(4), (b)(1)–(6) | EOA (e)"),
    cards: [
      {
        heading: "Policy",
        bullets: [
          "(1) establish a fuel/energy planning and in-flight re-planning policy as part of the fuel/energy scheme;",
          "(2) ensure that the aeroplane carries a sufficient amount of usable fuel/energy to safely complete the planned flight and to allow for deviations from the planned operation;",
          "(3) develop procedures for the fuel/energy planning and in-flight re-planning policy that shall be contained in the operations manual.",
          "(4) ensure that the fuel/energy planning of the flight is based on: (i) current aircraft-specific data derived from a fuel/energy consumption monitoring system or, if not available; (ii) data provided by the aeroplane manufacturer.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "The operator shall ensure that the planning of flights includes the operating conditions under which the flight is to be conducted; the operating conditions shall include at least:",
        bullets: [
          "(1) aircraft fuel/energy consumption data;",
          "(2) anticipated masses;",
          "(3) anticipated meteorological conditions;",
          "(4) the effects of deferred maintenance items and/or of configuration deviations;",
          "(5) the expected departure and arrival routing and runways; and",
          "(6) anticipated delays.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.19: Pre-flight fuel calculation",
    eyebrow: EYEBROW,
    title: "2.19 Pre-flight calculation of usable fuel/energy",
    subtitle: "Regulation (EU) No 965/2012 · CAT.OP.MPA.181 (c)–(d)",
    leftPct: 47,
    leftTitle: "(c) THE PRE-FLIGHT CALCULATION INCLUDES:",
    rightTitle: "(c) CONTINUED",
    sourceRef: reg965("Annex IV CAT.OP.MPA.181 (c)(1)–(8), (d) | EOA (e)"),
    cards: [
      {
        heading: "Taxi, trip, contingency, alternate",
        bullets: [
          "(1) taxi fuel/energy that shall not be less than the amount expected to be used prior to take-off;",
          "(2) trip fuel/energy that shall be the amount of fuel/energy that is required to enable the aeroplane to fly from take-off, or from the point of in-flight re-planning, to landing at the destination aerodrome;",
          "(3) contingency fuel/energy that shall be the amount of fuel/energy required to compensate for unforeseen factors;",
          "(4) destination alternate fuel/energy: (i) when a flight is operated with at least one destination alternate aerodrome, it shall be the amount of fuel/energy required to fly from the destination aerodrome to the destination alternate aerodrome; or (ii) when a flight is operated with no destination alternate aerodrome, it shall be the amount of fuel/energy required to hold at the destination aerodrome [...]; as a minimum, this amount shall be 15-minute fuel/energy at holding speed at 1 500 ft (450 m) above the aerodrome elevation in standard conditions [...]",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Final reserve, additional, extra, discretionary",
        bullets: [
          "(5) final reserve fuel/energy that shall be the amount of fuel/energy that is calculated at holding speed at 1 500 ft (450 m) above the aerodrome elevation in standard conditions [...] and shall not be less than: (i) for aeroplanes with reciprocating engines, the fuel/energy to fly for 45 minutes; or (ii) for turbine-engined aeroplanes, the fuel/energy to fly for 30 minutes;",
          "(6) additional fuel/energy, if required by the type of operation; it shall be the amount of fuel/energy to enable the aeroplane to land at a fuel/energy en route alternate aerodrome (fuel/energy ERA aerodrome critical scenario) in the event of an aircraft failure that significantly increases the fuel/energy consumption at the most critical point along the route; [...]",
          "(7) extra fuel/energy to take into account anticipated delays or specific operational constraints; and",
          "(8) discretionary fuel/energy, if required by the commander.",
        ],
      },
      {
        heading: "(d) In-flight re-planning",
        paragraph:
          "The operator shall ensure that in-flight re-planning procedures for calculating the usable fuel/energy that is required when a flight proceeds along a route or to a destination aerodrome other than the ones originally planned include points (c)(2) to (c)(7).",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.20: Aerodrome selection policy",
    eyebrow: EYEBROW,
    title: "2.20 Aerodrome selection policy: the take-off alternate",
    subtitle: "Regulation (EU) No 965/2012 · CAT.OP.MPA.182 (a)–(c)",
    leftPct: 50,
    leftTitle: "PLANNING STAGE",
    rightTitle: "SELECTING THE TAKE-OFF ALTERNATE",
    sourceRef: reg965("Annex IV CAT.OP.MPA.182 (a)–(c) | EOA (e)"),
    cards: [
      {
        heading: "(a) Reasonable certainty",
        paragraph:
          "At the planning stage, the operator shall ensure that once the flight has commenced, there is reasonable certainty that an aerodrome where a safe landing can be made will be available at the estimated time of use of that aerodrome.",
      },
      {
        heading: "(b) Take-off alternate",
        paragraph:
          "At the planning stage, to allow for a safe landing in case of an abnormal or emergency situation after take-off, the operator shall select and specify in the operational flight plan a take-off alternate aerodrome if either: (1) the meteorological conditions at the aerodrome of departure are below the operator’s established aerodrome landing minima for that operation; or (2) it would be impossible to return to the aerodrome of departure for other reasons.",
      },
    ],
    rightCards: [
      {
        heading: "(c) Distance and criteria",
        paragraph:
          "The take-off alternate aerodrome shall be located within a distance from the departure aerodrome that minimises the risk of exposure to potential abnormal or emergency situations. In selecting the take-off alternate aerodrome, the operator shall consider at least the following:",
      },
      {
        heading: "Criteria",
        bullets: [
          "(1) actual and forecast meteorological conditions;",
          "(2) availability and quality of the aerodrome infrastructure;",
          "(3) navigation and landing capabilities of the aircraft in abnormal or emergency conditions, taking into account the redundancy of critical systems; and",
          "(4) approvals held (e.g. extended range operations with two-engined aeroplanes (ETOPS), low visibility operation (LVO), etc.).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.21: Aerodrome selection - IFR flights",
    eyebrow: EYEBROW,
    title: "2.21 Aerodrome selection policy: IFR flights and safety margins",
    subtitle: "Regulation (EU) No 965/2012 · CAT.OP.MPA.182 (d)–(f)",
    leftPct: 50,
    leftTitle: "TWO SAFE-LANDING OPTIONS",
    rightTitle: "MARGINS AND LOSS OF CAPABILITY",
    sourceRef: reg965("Annex IV CAT.OP.MPA.182 (d)–(f) | EOA (e)"),
    cards: [
      {
        heading: "(d) IFR flights",
        paragraph:
          "At the planning stage, for each instrument flight rules (IFR) flight, the operator shall select and specify in the operational and air traffic services (ATS) flight plans one or more aerodromes so that two safe-landing options are available during normal operation when: (1) reaching the destination aerodrome; or (2) reaching the point of no return, to any available fuel/energy ERA aerodrome during isolated aerodrome operations; a flight to an isolated aerodrome shall not be continued past the point of no return unless a current assessment of meteorological conditions, traffic, and other operational conditions indicates that a safe landing can be made at the destination aerodrome at the estimated time of use.",
      },
      {
        heading: "Isolated aerodromes",
        paragraph: "The operator shall obtain prior approval from the competent authority for the use of an isolated aerodrome as destination aerodrome.",
      },
    ],
    rightCards: [
      {
        heading: "(e) Safety margins",
        paragraph:
          "The operator shall provide appropriate safety margins to flight planning to take into account a possible deterioration of the available forecast meteorological conditions at the estimated time of landing.",
      },
      {
        heading: "(f) Loss of approach capability",
        paragraph:
          "For each IFR flight, the operator shall ensure that sufficient means are available to navigate to and land at the destination aerodrome or at any destination alternate aerodrome in the event of loss of capability for the intended approach and landing operation.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.22: In-flight fuel management",
    eyebrow: EYEBROW,
    title: "2.22 In-flight fuel management: MINIMUM FUEL and MAYDAY FUEL",
    subtitle: "Regulation (EU) No 965/2012 · CAT.OP.MPA.185",
    leftPct: 50,
    leftTitle: "(a) PROCEDURES FOR IN-FLIGHT FUEL/ENERGY MANAGEMENT",
    rightTitle: "DECLARATIONS TO ATC",
    sourceRef: reg965("Annex IV CAT.OP.MPA.185 (a)–(d) | EOA (e)"),
    cards: [
      {
        heading: "The operator shall establish procedures that ensure:",
        bullets: [
          "(1) continual validation of the assumptions made during the planning stage (pre-flight or in-flight re-planning, or both);",
          "(2) re-analysis and adjustment, if necessary;",
          "(3) that the amount of usable fuel/energy remaining on board is protected and not less than the fuel/energy that is required to proceed to an aerodrome where a safe landing can be made; and",
          "(4) relevant fuel/energy data for the purpose of points (1), (2), and (3) shall be recorded.",
        ],
      },
      {
        heading: "(b) Delay information",
        paragraph:
          "The operator shall have procedures in place to require the commander to obtain delay information from a reliable source when unforeseen circumstances may result in landing at the destination aerodrome with less than the final reserve fuel/energy plus any: (1) fuel/energy to proceed to an alternate aerodrome, if required; or (2) fuel/energy required to proceed to an isolated aerodrome.",
      },
    ],
    rightCards: [
      {
        heading: "(c) ‘MINIMUM FUEL’",
        paragraph:
          "The commander shall advise air traffic control (ATC) of a ‘minimum fuel/energy’ state by declaring ‘MINIMUM FUEL’ when the commander has: (1) committed to land at a specific aerodrome; and (2) calculated that any change to the existing clearance to that aerodrome may result in landing with less than the planned final reserve fuel/energy.",
      },
      {
        heading: "(d) ‘MAYDAY MAYDAY MAYDAY FUEL’",
        paragraph:
          "The commander shall declare a situation of ‘fuel/energy emergency’ by broadcasting ‘MAYDAY MAYDAY MAYDAY FUEL’ when the usable fuel/energy that is calculated to be available upon landing at the nearest aerodrome where a safe landing can be made is less than the planned final reserve fuel/energy.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.23: Continuing airworthiness - responsibilities",
    eyebrow: EYEBROW,
    title: "2.23 Maintenance: who is responsible",
    subtitle: "Regulation (EU) No 1321/2014 · Annex I (Part-M) · M.A.201 Responsibilities",
    leftPct: 50,
    leftTitle: "M.A.201 (a) NO FLIGHT TAKES PLACE UNLESS:",
    rightTitle: "AIR CARRIERS AND THE PRE-FLIGHT INSPECTION",
    sourceRef: reg1321("Annex I (Part-M) M.A.201 (a), (c), (d), (e)(1)–(3) | EOA (f)"),
    cards: [
      {
        heading: "(a) The owner",
        paragraph: "The owner of the aircraft shall be responsible for the continuing airworthiness of aircraft and shall ensure that no flight takes place unless all of the following requirements are met:",
      },
      {
        heading: "Requirements",
        bullets: [
          "(1) the aircraft is maintained in an airworthy condition;",
          "(2) any operational and emergency equipment fitted is correctly installed and serviceable or clearly identified as unserviceable;",
          "(3) the airworthiness certificate is valid;",
          "(4) the maintenance of the aircraft is performed in accordance with the AMP specified in point M.A.302.",
        ],
      },
      {
        heading: "(c) Maintenance",
        paragraph: "Any person or organisation performing maintenance shall be responsible for the tasks performed.",
      },
    ],
    rightCards: [
      {
        heading: "(d) Pre-flight inspection",
        paragraph:
          "The pilot-in-command or, in the case of aircraft used by air carriers licensed in accordance with Regulation (EC) No 1008/2008, the operator, shall be responsible for the satisfactory accomplishment of the pre-flight inspection. That inspection shall be carried out by the pilot or another qualified person and shall not need to be carried out by an approved maintenance organisation or by certifying staff.",
      },
      {
        heading: "(e) Air carriers",
        paragraph:
          "In the case of aircraft used by air carriers licensed in accordance with Regulation (EC) No 1008/2008 the operator shall be responsible for the continuing airworthiness of the aircraft it operates and shall: (1) ensure that no flight takes place unless the conditions set out in point (a) are met; (2) take the necessary steps to ensure its approval as a continuing airworthiness management organisation (‘CAMO’) pursuant to Annex Vc (Part-CAMO) or Subpart G of this Annex (Part-M), as part of air operator certificate for the aircraft it operates; (3) take the necessary steps to ensure its approval in accordance with Annex II (Part-145) or conclude a written contract [...] with an organisation which has been approved in accordance with Annex II (Part-145).",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.24: Continuing airworthiness tasks and the technical log",
    eyebrow: EYEBROW,
    title: "2.24 Continuing airworthiness tasks and the technical log",
    subtitle: "Regulation (EU) No 1321/2014 · M.A.301 and M.A.306",
    leftPct: 50,
    leftTitle: "M.A.301 CONTINUING AIRWORTHINESS TASKS",
    rightTitle: "M.A.306 AIRCRAFT TECHNICAL LOG SYSTEM",
    sourceRef: reg1321("Annex I (Part-M) M.A.301 (a)–(e), M.A.306 (a) | EOA (f)"),
    cards: [
      {
        heading: "Ensured by:",
        paragraph: "The aircraft continuing airworthiness and the serviceability of operational and emergency equipment shall be ensured by:",
      },
      {
        heading: "Tasks",
        bullets: [
          "(a) the accomplishment of pre-flight inspections;",
          "(b) the rectification of any defect and damage affecting safe operation in accordance with data specified in points M.A.304 and M.A.401, as applicable, while taking into account the minimum equipment list (‘MEL’) and configuration deviation list, when they exist;",
          "(c) the accomplishment of all maintenance in accordance with the AMP referred to in point M.A.302;",
          "(d) the release of all maintenance in accordance with Subpart H;",
          "(e) for all complex motor-powered aircraft or aircraft used by air carriers licensed in accordance with Regulation (EC) No 1008/2008, the analysis of the effectiveness of the approved AMP referred to in point M.A.302; [...]",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(a) Content for each aircraft",
        paragraph:
          "In addition to the requirements of point M.A.305, for CAT, commercial specialised operations and commercial ATO or commercial DTO operations, the operator shall use a technical log system containing the following information for each aircraft:",
      },
      {
        heading: "Information",
        bullets: [
          "1. information about each flight, necessary to ensure continued flight safety, and;",
          "2. the current aircraft certificate of release to service, and;",
          "3. the current maintenance statement giving the aircraft maintenance status of what scheduled and out of phase maintenance is next due [...], and;",
          "4. all outstanding deferred defects rectifications that affect the operation of the aircraft, and;",
          "5. any necessary guidance instructions on maintenance support arrangements.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.25: Defects - the commander and maintenance",
    eyebrow: EYEBROW,
    title: "2.25 Defects: the commander and maintenance",
    subtitle: "Regulation (EU) No 1321/2014 · M.A.403 · Regulation (EU) No 965/2012 · CAT.GEN.MPA.105",
    leftPct: 52,
    leftTitle: "M.A.403 AIRCRAFT DEFECTS",
    rightTitle: "CAT.GEN.MPA.105 (a) THE COMMANDER SHALL:",
    sourceRef: reg1321("Annex I (Part-M) M.A.403 (a)–(d); Regulation (EU) No 965/2012 Annex IV CAT.GEN.MPA.105 (a)(11), (12), (14) | EOA (f); MEL: see VAAF-T5"),
    cards: [
      {
        heading: "Rectification",
        bullets: [
          "(a) Any aircraft defect that hazards seriously the flight safety shall be rectified before further flight.",
          "(b) Only the certifying staff [...] can decide, using maintenance data referred to in point M.A.401 of this Annex, whether an aircraft defect hazards seriously the flight safety and therefore decide when and which rectification action shall be taken before further flight and which defect rectification can be deferred. However, this does not apply when the MEL is used by the pilot or by the certifying staff.",
          "(c) Any aircraft defect that would not hazard seriously the flight safety shall be rectified as soon as practicable, after the date the aircraft defect was first identified and within any limits specified in the maintenance data or the MEL.",
          "(d) Any defect not rectified before flight shall be recorded in the aircraft continuing airworthiness record system referred to in point M.A.305 or, if applicable in the aircraft technical log system [...]",
        ],
      },
    ],
    rightCards: [
      {
        heading: "The commander and the aircraft’s condition",
        bullets: [
          "(11) decide on acceptance of the aircraft with unserviceabilities in accordance with the configuration deviation list (CDL) or the minimum equipment list (MEL);",
          "(12) ensure that the pre-flight inspection has been carried out in accordance with the requirements of Annex I (Part-M) to Regulation (EU) No 1321/2014;",
          "(14) record, at the termination of the flight, utilisation data and all known or suspected defects of the aircraft in the aircraft technical log or journey log of the aircraft to ensure continued flight safety.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.26: Ground operations - contracted activities and refuelling",
    eyebrow: EYEBROW,
    title: "2.26 Ground operations: contracted services and special refuelling",
    subtitle: "Regulation (EU) No 965/2012 · ORO.GEN.205 and CAT.OP.MPA.200",
    leftPct: 50,
    leftTitle: "ORO.GEN.205 CONTRACTED ACTIVITIES",
    rightTitle: "CAT.OP.MPA.200 SPECIAL REFUELLING OR DEFUELLING OF THE AIRCRAFT",
    sourceRef: reg965("Annex III ORO.GEN.205 (a)–(b); Annex IV CAT.OP.MPA.200 (a)–(b) | EOA (g)"),
    cards: [
      {
        heading: "(a) The operator shall ensure all of the following:",
        paragraph:
          "When contracting or purchasing any services or products as a part of its activities, the operator shall ensure all of the following: (1) that the contracted or purchased services or products comply with the applicable requirements; (2) that any aviation safety hazards associated with contracted or purchased services or products are considered by the operator's management system.",
      },
      {
        heading: "(b) Non-certified contractors",
        paragraph:
          "When the certified operator or the SPO authorisation holder contracts any part of its activity to an organisation that is not itself certified or authorised in accordance with this Part to carry out such activity, the contracted organisation shall work under the approval of the operator. The contracting organisation shall ensure that the competent authority is given access to the contracted organisation, to determine continued compliance with the applicable requirements.",
      },
    ],
    rightCards: [
      {
        heading: "(a) Conditions",
        paragraph:
          "Special refuelling or defuelling shall only be conducted if the operator: (1) has performed a risk assessment; (2) has developed procedures; and (3) has established a training programme for its personnel involved in such operations.",
      },
      {
        heading: "(b) Special refuelling or defuelling applies to:",
        bullets: [
          "(1) refuelling with an engine running or rotors turning;",
          "(2) refuelling/defuelling with passengers embarking, on board, or disembarking; and",
          "(3) refuelling/defuelling with wide-cut fuel.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.27: Mass and balance documentation and ground de-icing",
    eyebrow: EYEBROW,
    title: "2.27 Load control and ground icing procedures",
    subtitle: "Regulation (EU) No 965/2012 · CAT.POL.MAB.105 and CAT.OP.MPA.250",
    leftPct: 54,
    leftTitle: "CAT.POL.MAB.105 MASS AND BALANCE DATA AND DOCUMENTATION",
    rightTitle: "CAT.OP.MPA.250 ICE AND OTHER CONTAMINANTS — GROUND PROCEDURES",
    sourceRef: reg965("Annex IV CAT.POL.MAB.105 (a)(1)–(9), CAT.OP.MPA.250 (a)–(b) | EOA (g)"),
    cards: [
      {
        heading: "(a)",
        paragraph:
          "The operator shall establish mass and balance data and produce mass and balance documentation prior to each flight specifying the load and its distribution. The mass and balance documentation shall enable the commander to determine that the load and its distribution is such that the mass and balance limits of the aircraft are not exceeded. The mass and balance documentation shall contain the following information:",
      },
      {
        heading: "Content (extract)",
        bullets: [
          "(1) Aircraft registration and type;",
          "(2) Flight identification, number and date;",
          "(3) Name of the commander;",
          "(4) Name of the person who prepared the document;",
          "(5) Dry operating mass and the corresponding CG of the aircraft: [...]",
          "(6) Mass of the fuel at take-off and the mass of trip fuel;",
          "(7) Mass of consumables other than fuel, if applicable;",
          "(8) Load components including passengers, baggage, freight and ballast;",
          "(9) Take-off mass, landing mass and zero fuel mass; [...]",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(a) The operator",
        paragraph:
          "The operator shall establish procedures to be followed when ground de-icing and anti-icing and related inspections of the aircraft are necessary to allow the safe operation of the aircraft.",
      },
      {
        heading: "(b) The commander",
        paragraph:
          "The commander shall only commence take-off if the aircraft is clear of any deposit that might adversely affect the performance or controllability of the aircraft, except as permitted under (a) and in accordance with the AFM.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.28: Ground handling procedures (from 2028)",
    eyebrow: EYEBROW,
    title: "2.28 Ground handling: operator’s procedures (from 27 March 2028)",
    subtitle: "Regulation (EU) No 965/2012 · ORO.GEN.315 (Regulation (EU) 2025/24) · AMC1 ORO.GEN.315(b);(c)",
    leftPct: 54,
    leftTitle: "ORO.GEN.315 OPERATIONAL PROCEDURES FOR GROUND HANDLING",
    rightTitle: "AMC1 ORO.GEN.315(b);(c) — INSTRUCTIONS AND PROCEDURES",
    sourceRef: easaAmc("ORO.GEN.315 (a)–(c) (Regulation (EU) 2025/24); GM1 ORO.GEN.315 and AMC1 ORO.GEN.315(b);(c), applicable from 27 March 2028 | EOA (g)"),
    cards: [
      {
        heading: "Self-handling or contracted",
        bullets: [
          "(a) The operator shall ensure that the ground handling services for its aircraft, passengers, mail and cargo are provided either as self-handling performed by its own personnel or as contracted services to a third-party ground handling organisation, or a combination of both.",
          "(b) The operator shall ensure that the third-party ground handling organisation provides services in accordance with the operator’s instructions and procedures.",
        ],
      },
      {
        heading: "(c) The handler’s own procedures",
        paragraph:
          "When contracting ground handling services listed in Article 2(2) of Delegated Regulation (EU) 2025/20 to an organisation operating under the terms of a declaration in accordance with that Regulation, the operator may use the operational procedures of the contracted organisation in any of the following cases: (1) the operator agrees that the ground handling organisation applies its own operational procedures [...]. This shall be documented; (2) the ground handling organisation providing the services has declared its capability to discharge the responsibilities associated with the services provided and that declaration is valid; (3) the operator cannot provide its own procedures and instructions to the ground handling organisation.",
      },
    ],
    rightCards: [
      {
        heading: "(a) Operator’s instructions to the handler",
        paragraph:
          "When contracting ground handling services to a third-party ground handling organisation, the operator should ensure either of the following: (a) The operator provides ground handling instructions and procedures to the ground handling organisation. If both the operator and the ground handling organisation apply the same industry standards or good practices, the operator should: (1) aim at reducing the differences between its own GH operating procedures and those industry standards and good practices by conducting a safety risk assessment of those differences. [...] (2) specify any safety-related exceptions or deviations from the industry standards and good practices in the instructions and procedures.",
      },
      {
        heading: "GM1 ORO.GEN.315",
        paragraph:
          "Additional guidance on ground handling operational procedures can be found in the EASA Decision containing the AMC and GM to Commission Delegated Regulation (EU) 2025/20 and in Appendix A to ICAO Doc 10121, Manual on Ground Handling.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.29: Operational control",
    eyebrow: EYEBROW,
    title: "2.29 Operations control: operational control",
    subtitle: "Regulation (EU) No 965/2012 · Annex I definitions · AMC1 and GM1 ORO.GEN.110(c)",
    leftPct: 50,
    leftTitle: "DEFINITION AND AMC",
    rightTitle: "EASA GUIDANCE MATERIAL",
    sourceRef: reg965("Annex I definition ‘operational control’; EASA AMC1 ORO.GEN.110(c), GM1 ORO.GEN.110(c) | EOA (h); ORO.GEN.110 (c): see EOA-01.2"),
    cards: [
      {
        heading: "‘Operational control’ (Annex I)",
        paragraph: "‘Operational control’ means the responsibility for the initiation, continuation, termination or diversion of a flight in the interest of safety;",
      },
      {
        heading: "AMC1 ORO.GEN.110(c) Operational control",
        paragraph:
          "The organisation and methods established to exercise operational control should be included in the operations manual and should cover at least a description of responsibilities concerning the initiation, continuation and termination or diversion of each flight.",
      },
    ],
    rightCards: [
      {
        heading: "GM1 ORO.GEN.110(c)",
        bullets: [
          "(a) Point ORO.GEN.110(c) does not imply a requirement for licensed flight operations officers/flight dispatchers.",
          "(b) If the operator uses flight operations officers (FOOs)/flight dispatchers (FDs) in conjunction with a method of operational control, training for that personnel should be based on the relevant parts of ICAO Annex 1 and ICAO Documents 10106 and 9868. This training should be described in the OM.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.30: Flight monitoring and flight watch",
    eyebrow: EYEBROW,
    title: "2.30 Flight monitoring and flight watch",
    subtitle: "EASA · AMC1 ORO.GEN.110(c)&(e) · operational control personnel",
    leftPct: 50,
    leftTitle: "FLIGHT OPERATIONS OFFICERS / FLIGHT DISPATCHERS",
    rightTitle: "INITIAL TRAINING (EXTRACT)",
    sourceRef: easaAmc("AMC1 ORO.GEN.110(c)&(e) (a)–(d) | EOA (h)"),
    cards: [
      {
        heading: "Who performs these functions",
        bullets: [
          "(a) When a CAT operator uses flight monitoring or flight watch as functions of a system for exercising operational control, FOOs/FDs should perform those functions.",
          "(b) The CAT operator should develop a training programme, based on the relevant parts of ICAO Annex 1, ICAO Documents 10106 and 9868, for FOOs/FDs that perform those functions.",
          "(c) The training programme specified above should be detailed in the OM of the CAT operator and should be delivered by an instructor for operational control personnel.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(d) The initial training should include, where relevant to the intended operation:",
        bullets: [
          "(1) air law: rules and regulations relevant to the task assignment, appropriate ATS practices and procedures;",
          "(2) aircraft general knowledge: (i) principles of operation of aeroplane engines/systems/instruments; (ii) operating limitations of aeroplanes and engines; and (iii) MEL and configuration deviation list (CDL);",
          "(3) flight performance calculation, planning procedures, and loading: (i) effects of loading and mass distribution on aircraft performance and flight characteristics; mass and balance calculations; (ii) operational flight planning; fuel consumption and endurance calculations; alternate aerodrome selection procedures; en-route cruising control; extended range operation; [...]",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.31: Responsibilities and authority of the commander",
    eyebrow: EYEBROW,
    title: "2.31 Responsibilities and authority of the commander",
    subtitle: "Regulation (EU) No 965/2012 · Annex IV (Part-CAT) · CAT.GEN.MPA.105",
    leftPct: 50,
    leftTitle: "CAT.GEN.MPA.105 (a) THE COMMANDER, IN ADDITION TO COMPLYING WITH CAT.GEN.MPA.100, SHALL:",
    rightTitle: "(a)(6)–(9) AND (b) EMERGENCY",
    sourceRef: reg965("Annex IV CAT.GEN.MPA.105 (a)(1)–(9), (b) | EOA (h)"),
    cards: [
      {
        heading: "Responsibility, authority and passengers",
        bullets: [
          "(1) be responsible for the safety of all crew members, passengers and cargo on board, as soon as the commander arrives on board the aircraft, until the commander leaves the aircraft at the end of the flight;",
          "(2) be responsible for the operation and safety of the aircraft: (i) for aeroplanes, from the moment the aeroplane is first ready to move for the purpose of taxiing prior to take-off, until the moment it finally comes to rest at the end of the flight and the engine(s) used as primary propulsion unit(s) is(are) shut down;",
          "(3) have authority to give all commands and take any appropriate actions for the purpose of securing the safety of the aircraft and of persons and/or property carried therein in accordance with 7.c of Annex IV to Regulation (EC) No 216/2008;",
          "(4) have authority to disembark any person, or any part of the cargo, that may represent a potential hazard to the safety of the aircraft or its occupants;",
          "(5) not allow a person to be carried in the aircraft who appears to be under the influence of alcohol or drugs to the extent that the safety of the aircraft or its occupants is likely to be endangered;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Passengers, procedures and critical phases",
        bullets: [
          "(6) have the right to refuse transportation of inadmissible passengers, deportees or persons in custody if their carriage increases the risk to the safety of the aircraft or its occupants;",
          "(7) ensure that all passengers are briefed on the location of emergency exits and the location and use of relevant safety and emergency equipment;",
          "(8) ensure that all operational procedures and checklists are complied with in accordance with the operations manual;",
          "(9) not permit any crew member to perform any activity during critical phases of flight, except duties required for the safe operation of the aircraft;",
        ],
      },
      {
        heading: "(b) Emergency",
        paragraph:
          "The commander, or the pilot to whom conduct of the flight has been delegated, shall, in an emergency situation that requires immediate decision and action, take any action he/she considers necessary under the circumstances in accordance with 7.d of Annex IV to Regulation (EC) No 216/2008. In such cases he/she may deviate from rules, operational procedures and methods in the interest of safety.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-02.32: Scenario - delay at an outstation and commander's discretion",
    eyebrow: EYEBROW,
    title: "2.32 Scenario 1: a delay at an outstation and the FDP",
    subtitle: "Course example for discussion · based on ORO.FTL.205 (f), ORO.FTL.110 and CAT.GEN.MPA.100",
    leftPct: 50,
    leftTitle: "SCENARIO (COURSE EXAMPLE)",
    rightTitle: "DISCUSSION POINTS AND THE RULES",
    sourceRef: reg965("Annex III ORO.FTL.110, ORO.FTL.205 (f); Annex IV CAT.GEN.MPA.100 | EOA (d), (h) · course scenario, pending HT review"),
    cards: [
      {
        heading: "The situation",
        paragraph:
          "An A320 crew is on the last sector of a four-sector day. At the outstation, a ground equipment failure delays the departure. Crew control calls the flight deck: with the new estimated off-block time, the flight will land about 1 h 30 min beyond the planned maximum daily FDP. No reserve crew is available at that station.",
      },
      {
        heading: "Questions for the crew",
        bullets: [
          "Who decides whether the flight operates, and on what basis?",
          "What must the commander do before deciding?",
          "Which reports follow, and who sends them?",
          "What should the crew do if any member feels too fatigued to continue?",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Points to discuss",
        bullets: [
          "Crew control and the OCC give information and options; under ORO.FTL.205 (f) the decision to extend the FDP is the commander’s, up to 2 h (3 h with an augmented crew).",
          "The commander consults all crew members on their alertness levels first (ORO.FTL.205 (f)(3)).",
          "The commander reports the discretion to the operator; above 1 h, the operator sends the report with its comments to the authority within 28 days (ORO.FTL.205 (f)(4)–(5)).",
          "A crew member who is unfit through fatigue does not perform duties (CAT.GEN.MPA.100); the operator’s process for discretion is non-punitive (ORO.FTL.205 (f)(6)).",
        ],
      },
    ],
    alert: { level: "NOTE", text: "Course example written for discussion; it is not regulatory text. The operations manual of each operator sets the actual procedures." },
  },
  {
    comment: "SLIDE EOA-02.33: Scenario - defect found during the pre-flight inspection",
    eyebrow: EYEBROW,
    title: "2.33 Scenario 2: a defect at the pre-flight inspection",
    subtitle: "Course example for discussion · based on M.A.403, ORO.MLR.105 and CAT.GEN.MPA.105",
    leftPct: 50,
    leftTitle: "SCENARIO (COURSE EXAMPLE)",
    rightTitle: "DISCUSSION POINTS AND THE RULES",
    sourceRef: reg1321("Annex I (Part-M) M.A.403; Regulation (EU) No 965/2012 Annex III ORO.MLR.105 (e), Annex IV CAT.GEN.MPA.105 (a)(11), (12), (14) | EOA (f) · course scenario, pending HT review"),
    cards: [
      {
        heading: "The situation",
        paragraph:
          "During the cockpit preparation, the crew finds a system fault message that was not in the technical log. Boarding has started and the slot time is in 25 minutes. The local engineer contacts the operator’s maintenance control, which checks whether the item can be deferred under the MEL.",
      },
      {
        heading: "Questions for the crew",
        bullets: [
          "Who decides whether the defect can be deferred?",
          "Who decides whether the aircraft is accepted for the flight?",
          "What has to be recorded, and where?",
          "What do the MEL operational procedures mean for this flight’s planning?",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Points to discuss",
        bullets: [
          "Certifying staff decide, with the maintenance data, whether the defect hazards seriously the flight safety; this does not apply when the MEL is used (M.A.403 (b)).",
          "The commander decides on acceptance of the aircraft with unserviceabilities in accordance with the MEL or CDL (CAT.GEN.MPA.105 (a)(11)).",
          "A deferred defect is recorded in the technical log system and rectified within the MEL rectification interval (M.A.403 (c)–(d); ORO.MLR.105 (e)).",
          "Operational restrictions from the MEL can change fuel, performance or dispatch: the OCC and the crew check them together, never under time pressure alone.",
        ],
      },
    ],
    alert: { level: "NOTE", text: "Course example written for discussion; it is not regulatory text. The operations manual of each operator sets the actual procedures." },
  },
  {
    comment: "SLIDE EOA-02.34: Scenario - last minute change to the load",
    eyebrow: EYEBROW,
    title: "2.34 Scenario 3: a last minute change to the load",
    subtitle: "Course example for discussion · based on CAT.POL.MAB.105 (c)–(d) and ORO.GEN.205",
    leftPct: 50,
    leftTitle: "SCENARIO (COURSE EXAMPLE)",
    rightTitle: "DISCUSSION POINTS AND THE RULES",
    sourceRef: reg965("Annex IV CAT.POL.MAB.105 (c)–(d); Annex III ORO.GEN.205 | EOA (g) · course scenario, pending HT review"),
    cards: [
      {
        heading: "The situation",
        paragraph:
          "The loadsheet has been signed. Just before the doors close, the dispatcher of the contracted ground handling company reports eight more passengers from a connecting flight and 300 kg of additional hold baggage. The first officer is pilot flying for this sector.",
      },
      {
        heading: "Questions for the crew",
        bullets: [
          "Where is the maximum last minute change defined?",
          "What happens if the change is within the limit? And if it is above it?",
          "Who signs what?",
          "Which figures must the crew recheck before take-off?",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Points to discuss",
        bullets: [
          "The operator specifies procedures for last minute changes, including the maximum change allowed in passenger numbers or hold load (CAT.POL.MAB.105 (d)(2)).",
          "Within that maximum, the change is brought to the attention of the commander and entered in the flight planning documents (CAT.POL.MAB.105 (d)(1)).",
          "Above it, new mass and balance documentation is prepared (CAT.POL.MAB.105 (d)(3)); the commander accepts it by hand signature or equivalent (CAT.POL.MAB.105 (c)).",
          "The handling company is a contractor: its services must meet the operator’s requirements (ORO.GEN.205). The crew rechecks take-off mass, CG and take-off data.",
        ],
      },
    ],
    alert: { level: "NOTE", text: "Course example written for discussion; it is not regulatory text. The operations manual of each operator sets the actual procedures." },
  },
  {
    comment: "SLIDE EOA-02.35: Scenario - weather at destination and the OCC",
    eyebrow: EYEBROW,
    title: "2.35 Scenario 4: destination weather, fuel and the OCC",
    subtitle: "Course example for discussion · based on CAT.OP.MPA.185, AMC1 ORO.GEN.110(c) and CAT.GEN.MPA.105",
    leftPct: 50,
    leftTitle: "SCENARIO (COURSE EXAMPLE)",
    rightTitle: "DISCUSSION POINTS AND THE RULES",
    sourceRef: reg965("Annex IV CAT.OP.MPA.185, CAT.GEN.MPA.105; EASA AMC1 ORO.GEN.110(c) | EOA (e), (h) · course scenario, pending HT review"),
    cards: [
      {
        heading: "The situation",
        paragraph:
          "In cruise, the OCC sends a message: thunderstorms are forecast over the destination at the estimated time of arrival, with holding delays of 30 to 40 minutes. The planned alternate is reporting good weather. The fuel on board is as planned, with no extra fuel.",
      },
      {
        heading: "Questions for the crew",
        bullets: [
          "Who has the final decision to continue, hold or divert?",
          "What information does the crew need, and from whom?",
          "When does the commander declare ‘MINIMUM FUEL’?",
          "How does the crew share the workload while planning a possible diversion?",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Points to discuss",
        bullets: [
          "Operational control is the responsibility for the initiation, continuation, termination or diversion of a flight; the operations manual describes who does what (AMC1 ORO.GEN.110(c)).",
          "The commander obtains delay information from a reliable source and keeps the fuel on board protected (CAT.OP.MPA.185 (a)–(b)).",
          "‘MINIMUM FUEL’ is declared when the commander has committed to land at a specific aerodrome and any change to the clearance may result in landing below final reserve fuel (CAT.OP.MPA.185 (c)).",
          "The OCC supports; the commander decides (CAT.GEN.MPA.105). The crew agrees a decision point early, with PF flying and PM managing the communication.",
        ],
      },
    ],
    alert: { level: "NOTE", text: "Course example written for discussion; it is not regulatory text. The operations manual of each operator sets the actual procedures." },
  },
  {
    comment: "SLIDE EOA-02.36: Summary",
    eyebrow: EYEBROW,
    title: "2.36 Summary: the airline around the flight deck",
    subtitle: "EOA (d)–(h) · Annex 10 §2.2.4",
    leftPct: 42,
    leftTitle: "DEPARTMENTS AND THE RULES THAT LINK THEM TO FLIGHT OPERATIONS",
    rightTitle: "KEY NUMBERS",
    sourceRef: reg965("ORO.FTL.110–235, CAT.OP.MPA.175–185, ORO.GEN.205/315, ORO.GEN.110(c), CAT.GEN.MPA.105; Regulation (EU) No 1321/2014 M.A.201–403 | EOA (d)–(h) summary"),
    cards: [],
    table: {
      headers: ["Area", "Rules"],
      rows: [
        ["FTL and crew control", "ORO.FTL.110, .115, .205, .210, .235"],
        ["Operations planning", "ORO.GEN.110(i), CAT.OP.MPA.175, .180, .181, .182, .185, CAT.GEN.MPA.180"],
        ["Maintenance", "M.A.201, M.A.301, M.A.306, M.A.403 (Part-M)"],
        ["Ground operations", "ORO.GEN.205, CAT.OP.MPA.200, .250, CAT.POL.MAB.105, ORO.GEN.315 (2028)"],
        ["Operations control", "ORO.GEN.110(c), AMC1/GM1 ORO.GEN.110(c)"],
        ["Commander", "CAT.GEN.MPA.105"],
      ],
    },
    rightTable: {
      headers: ["Item", "Value"],
      rows: [
        ["Duty hours", "60 h / any 7 consecutive days · 110 h / 14 consecutive days · 190 h / 28 consecutive days"],
        ["Flight time", "100 h / any 28 consecutive days · 900 h / calendar year · 1 000 h / 12 consecutive calendar months"],
        ["Minimum rest at home base", "preceding duty period or 12 h, whichever is greater"],
        ["Minimum rest away from base", "preceding duty period or 10 h, whichever is greater (incl. 8 h sleep opportunity)"],
        ["Recurrent extended recovery rest", "at least 36 h incl. 2 local nights; not more than 168 h between the end of one and the start of the next; 2 local days twice every month"],
        ["Commander’s discretion", "+2 h FDP (+3 h augmented); rest never below 10 h"],
        ["Report to the authority", "discretion above 1 h: within 28 days"],
        ["Final reserve fuel (turbine)", "30 minutes at holding speed, 1 500 ft above aerodrome elevation, standard conditions"],
      ],
    },
  },
];

export const MCC_EOA_02: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000602",
  course_id: MCC_COURSE_ID,
  title: "EOA-02. Flight time limitations, operations planning, maintenance, ground operations and operations control",
  slug: "eoa-02-ftl-planificacion-mantenimiento-occ",
  sequence_order: 52,
  lesson_order: 52,
  min_seconds: mccLessonMinSeconds(EOA_02_SLIDES),
  module_title: MCC_MODULES.EOA,
  content_html: joinSlides(EOA_02_SLIDES),
};

export const EOA_02_SLIDE_COUNT = EOA_02_SLIDES.length;
