/**
 * EOA-01 — Marco normativo, SMS, notificación de sucesos y FDM. Anexo 10 §2.2.4 (EOA, Día 8) a–c:
 * a. Normativa FCL y ORO; b. SMS, obligación de reportar y cultura justa; c. Flight Data Monitoring, obligación de la
 * aerolínea y del piloto.
 *
 * Fuentes (texto literal, leído el 11-dic-2026):
 * - EUR-Lex: Reg. (UE) 965/2012 consolidado a 25-may-2026 (Part-ORO, Part-CAT), Reg. (UE) 1178/2011 consolidado a
 *   30-abr-2026 (Part-FCL) y Reg. (UE) 376/2014 (texto original).
 * - EASA Easy Access Rules for Air Operations, Revision 24 (marzo 2026): AMC1 ORO.AOC.135(a), AMC3 ORO.MLR.100,
 *   AMC1 y GM3 ORO.AOC.130 (versión aplicable hasta el 31-dic-2027, ED Decision 2021/005/R).
 * La cultura justa (Reg. 376/2014 art. 16(9)–(10)) y el sistema de gestión (ORO.GEN.200) ya están en CRM-14.13–14.14:
 * aquí se tratan la notificación obligatoria y voluntaria, la confidencialidad y la protección de la fuente.
 * Vídeo: EASA Together4Safety «The Importance of Occurrence Reporting», pendiente de aprobación del HT. El de UK CAA
 * sobre el MOR se quitó tras la auditoría del 11-dic-2026 (sistema británico); no hay uno oficial UE corto equivalente.
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · EOA-01";
const reg965 = (sections: string) => `Source: Regulation (EU) No 965/2012 (consolidated 25.5.2026) ${sections}`;
const reg1178 = (sections: string) => `Source: Regulation (EU) No 1178/2011 (consolidated 30.4.2026) ${sections}`;
const reg376 = (sections: string) => `Source: Regulation (EU) No 376/2014 ${sections}`;
const easaAmc = (sections: string) => `Source: EASA Easy Access Rules for Air Operations (Rev. 24, March 2026) ${sections}`;

const EOA_01_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE EOA-01.1: MCC and the EU rules for air operations",
    eyebrow: EYEBROW,
    title: "1.1 MCC and the EU rules for air operations",
    subtitle: "Part-FCL · FCL.735.A and Regulation (EU) No 965/2012",
    leftPct: 50,
    leftTitle: "FCL.735.A MULTI-CREW COOPERATION TRAINING COURSE — AEROPLANES",
    rightTitle: "REGULATION (EU) No 965/2012 — ANNEXES",
    sourceRef: reg1178("Annex I FCL.010 (definition of MCC), FCL.735.A (a)–(c); Regulation (EU) No 965/2012 Annexes I–IX | EOA (a)"),
    cards: [
      {
        heading: "Definition (FCL.010)",
        paragraph: "‘Multi-crew cooperation’ (MCC) means the functioning of the flight crew as a team of cooperating members led by the pilot-in-command.",
      },
      {
        heading: "FCL.735.A",
        bullets: [
          "(a) The MCC training course shall comprise at least: (1) 25 hours of theoretical knowledge instruction and exercises; and (2) 20 hours of practical MCC training, or 15 hours in the case of student pilots attending an ATP integrated course.",
          "An FNPT II MCC or an FFS shall be used. When the MCC training is combined with initial type rating training, the practical MCC training may be reduced to no less than 10 hours if the same FFS is used for both the MCC and type rating training.",
          "(b) The MCC training course shall be completed within 6 months at an ATO.",
          "(c) Unless the MCC course has been combined with a type rating course, on completion of the MCC training course the applicant shall be given a certificate of completion.",
        ],
      },
    ],
    rightTable: {
      headers: ["Annex", "Title"],
      rows: [
        ["I", "Definitions"],
        ["II (Part-ARO)", "Authority requirements for air operations"],
        ["III (Part-ORO)", "Organisation requirements for air operations"],
        ["IV (Part-CAT)", "Commercial air transport operations"],
        ["V (Part-SPA)", "Specific approvals"],
        ["VI (Part-NCC)", "Non-commercial air operations with complex motor-powered aircraft"],
        ["VII (Part-NCO)", "Non-commercial air operations with other-than-complex motor-powered aircraft"],
        ["VIII (Part-SPO)", "Specialised operations"],
        ["IX (Part-IAM)", "Innovative air mobility operations"],
      ],
    },
  },
  {
    comment: "SLIDE EOA-01.2: Part-ORO and the operator's responsibilities",
    eyebrow: EYEBROW,
    title: "1.2 Part-ORO and the operator's responsibilities",
    subtitle: "Regulation (EU) No 965/2012 · Annex III (Part-ORO) · ORO.GEN.110",
    leftPct: 46,
    leftTitle: "ANNEX III (PART-ORO) — SUBPARTS",
    rightTitle: "ORO.GEN.110 OPERATOR RESPONSIBILITIES",
    sourceRef: reg965("Annex III (Part-ORO) subparts; ORO.GEN.110 (a)–(c) | EOA (a)"),
    cards: [],
    table: {
      headers: ["Subpart", "Title"],
      rows: [
        ["GEN", "General requirements"],
        ["AOC", "Air operator certification"],
        ["DEC", "Declaration"],
        ["SPO", "Commercial specialised operations"],
        ["MLR", "Manuals, logs and records"],
        ["SEC", "Security"],
        ["FC", "Flight crew"],
        ["CC", "Cabin crew"],
        ["TC", "Technical crew in HEMS, HHO or NVIS operations"],
        ["FTL", "Flight and duty time limitations and rest requirements"],
      ],
    },
    rightCards: [
      {
        heading: "(a) Responsibility for the operation",
        paragraph:
          "The operator is responsible for the operation of the aircraft in accordance with Annex IV to Regulation (EC) No 216/2008, as applicable, the relevant requirements of this Annex and its air operator certificate (AOC) or specialised operation authorisation (SPO authorisation) or declaration.",
      },
      {
        heading: "(b) The operations manual",
        paragraph: "Every flight shall be conducted in accordance with the provisions of the operations manual.",
      },
      {
        heading: "(c) Operational control",
        paragraph:
          "The operator shall establish and maintain a system for exercising operational control over any flight operated under the terms of its certificate, SPO authorisation or declaration.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.3: Equipment, personnel, procedures and checklists",
    eyebrow: EYEBROW,
    title: "1.3 Equipment, personnel, procedures and checklists",
    subtitle: "Regulation (EU) No 965/2012 · ORO.GEN.110 (d)–(i)",
    leftPct: 50,
    leftTitle: "AIRCRAFT, CREWS, PERSONNEL AND FLIGHT PLANNING",
    rightTitle: "PROCEDURES, CHECKLISTS AND LAWS OF OTHER STATES",
    sourceRef: reg965("Annex III ORO.GEN.110 (d)–(i) | EOA (a)"),
    cards: [
      {
        heading: "(d) Equipment and qualification",
        paragraph: "The operator shall ensure that its aircraft are equipped and its crews are qualified as required for the area and type of operation.",
      },
      {
        heading: "(e) Personnel",
        paragraph:
          "The operator shall ensure that all personnel assigned to, or directly involved in, ground and flight operations are properly instructed, have demonstrated their abilities in their particular duties and are aware of their responsibilities and the relationship of such duties to the operation as a whole.",
      },
      {
        heading: "(i) Flight planning",
        paragraph:
          "The operator shall specify flight planning procedures to provide for the safe conduct of the flight based on considerations of aircraft performance, other operating limitations and relevant expected conditions on the route to be followed and at the aerodromes or operating sites concerned. These procedures shall be included in the operations manual.",
      },
    ],
    rightCards: [
      {
        heading: "(f) Procedures and the sterile flight crew compartment",
        paragraph:
          "The operator shall establish procedures and instructions for the safe operation of each aircraft type, containing ground staff and crew member duties and responsibilities, for all types of operation on the ground and in flight. Those procedures and instructions shall not require crew members to perform any activities during critical phases of flight other than those required for the safe operation of the aircraft. Procedures and instructions for a sterile flight crew compartment shall also be included.",
      },
      {
        heading: "(h) Checklists",
        paragraph:
          "The operator shall establish a checklist for each aircraft type to be used by crew members in all phases of flight under normal, abnormal and emergency conditions in order to ensure that the operating procedures in the operations manual are followed. The design and the usage of checklists shall observe human factors principles and take into account the latest relevant documentation from the design approval holder.",
      },
      {
        heading: "(g) Laws of other States",
        paragraph:
          "The operator shall ensure that all personnel are made aware that they shall comply with the laws, regulations and procedures of those States in which operations are conducted and that are pertinent to the performance of their duties.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.4: Nominated persons",
    eyebrow: EYEBROW,
    title: "1.4 Nominated persons",
    subtitle: "Regulation (EU) No 965/2012 · ORO.AOC.135 and AMC1 ORO.AOC.135(a)",
    leftPct: 50,
    leftTitle: "ORO.AOC.135 PERSONNEL REQUIREMENTS",
    rightTitle: "AMC1 ORO.AOC.135(a) NOMINATED PERSONS",
    sourceRef: reg965("Annex III ORO.AOC.135 (a)–(c); EASA AMC1 ORO.AOC.135(a) | EOA (a), (f)–(h)"),
    cards: [
      {
        heading: "(a) Areas with a nominated person",
        paragraph:
          "In accordance with point ORO.GEN.210(b), the operator shall nominate persons responsible for the management and supervision of the following areas: (1) flight operations; (2) crew member training; (3) ground operations; (4) continuing airworthiness or for the continuing airworthiness management contract in accordance with Regulation (EU) No 1321/2014, as the case may be.",
      },
      {
        heading: "(b) Adequacy and competency of personnel",
        bullets: [
          "(1) The operator shall employ sufficient personnel for the planned ground and flight operations.",
          "(2) All personnel assigned to, or directly involved in, ground and flight operations shall: (i) be properly trained; (ii) demonstrate their capabilities in the performance of their assigned duties; and (iii) be aware of their responsibilities and the relationship of their duties to the operation as a whole.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(c) Supervision of personnel (ORO.AOC.135)",
        bullets: [
          "(1) The operator shall appoint a sufficient number of personnel supervisors, taking into account the structure of the operator’s organisation and the number of personnel employed.",
          "(2) The duties and responsibilities of these supervisors shall be defined, and any other necessary arrangements shall be made to ensure that they can discharge their supervisory responsibilities.",
          "(3) The supervision of crew members and personnel involved in the operation shall be exercised by individuals with adequate experience and the skills to ensure the attainment of the standards specified in the operations manual.",
        ],
      },
      {
        heading: "AMC1 ORO.AOC.135(a)",
        bullets: [
          "(a) The person may hold more than one of the nominated posts if such an arrangement is considered suitable and properly matched to the scale and scope of the operation.",
          "(b) A description of the functions and the responsibilities of the nominated persons, including their names, should be contained in the operations manual.",
          "(c) The holder of an AOC should make arrangements to ensure continuity of supervision in the absence of nominated persons.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.5: Operator conversion and recurrent training",
    eyebrow: EYEBROW,
    title: "1.5 Operator conversion and recurrent training",
    subtitle: "Regulation (EU) No 965/2012 · Subpart FC · ORO.FC.120, ORO.FC.130 and ORO.FC.230",
    leftPct: 50,
    leftTitle: "ORO.FC.120 OPERATOR CONVERSION TRAINING",
    rightTitle: "ORO.FC.230 RECURRENT TRAINING AND CHECKING (CAT)",
    sourceRef: reg965("Annex III ORO.FC.120 (a)–(b), ORO.FC.130 (a)–(b), ORO.FC.230 (a)–(d) | EOA (a)"),
    cards: [
      {
        heading: "ORO.FC.120",
        bullets: [
          "(a) The flight crew member shall complete the operator conversion training course before commencing unsupervised line flying: (1) when changing to an aircraft for which a new type or class rating is required; (2) each time the flight crew member joins an operator.",
          "(b) The operator conversion training course shall include training on the equipment installed on the aircraft as relevant to flight crew members’ roles.",
        ],
      },
      {
        heading: "ORO.FC.130 Recurrent training and checking",
        bullets: [
          "(a) Each flight crew member shall complete annual recurrent flight and ground training relevant to the type or variant, and associated equipment of aircraft on which he or she operates, including training on the location and use of all emergency and safety equipment carried on board the aircraft.",
          "(b) Each flight crew member shall be periodically checked to demonstrate competence in carrying out normal, abnormal and emergency procedures.",
        ],
      },
      {
        heading: "ORO.FC.230 (a) Recurrent training and checking",
        paragraph: "Each flight crew member shall complete recurrent training and checking relevant to the type or variant, and associated equipment of aircraft on which they operate.",
      },
    ],
    rightCards: [
      {
        heading: "(b) Operator proficiency check",
        bullets: [
          "(1) Each flight crew member shall complete operator proficiency checks as part of the normal crew complement.",
          "(2) When the flight crew member will be required to operate under IFR, the operator proficiency check shall be conducted without external visual reference, as appropriate.",
          "(3) The validity period of the operator proficiency check shall be 6 calendar months. [...]",
        ],
      },
      {
        heading: "(c) Line check",
        paragraph: "Each flight crew member shall complete a line check on the aircraft. The validity period of the line check shall be 12 calendar months.",
      },
      {
        heading: "(d) Emergency and safety equipment training and checking",
        paragraph:
          "Each flight crew member shall complete recurrent training and checking on the location and use of all emergency and safety equipment carried on board the aircraft. The validity period of an emergency and safety equipment training and checking shall be 12 calendar months.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.6: Crew composition and the commander",
    eyebrow: EYEBROW,
    title: "1.6 Crew composition and designation of the commander",
    subtitle: "Regulation (EU) No 965/2012 · ORO.FC.100 and ORO.FC.105",
    leftPct: 53,
    leftTitle: "ORO.FC.100 COMPOSITION OF FLIGHT CREW",
    rightTitle: "ORO.FC.105 DESIGNATION AS PILOT-IN-COMMAND/COMMANDER",
    sourceRef: reg965("Annex III ORO.FC.100 (a)–(d), ORO.FC.105 (a)–(c) | EOA (a)"),
    cards: [
      {
        heading: "Composition",
        bullets: [
          "(a) The composition of the flight crew and the number of flight crew members at designated crew stations shall be not less than the minimum specified in the aircraft flight manual or operating limitations prescribed for the aircraft.",
          "(b) The flight crew shall include additional flight crew members when required by the type of operation and shall not be reduced below the number specified in the operations manual.",
          "(c) All flight crew members shall hold a licence and ratings issued or accepted in accordance with Commission Regulation (EU) No 1178/2011 and appropriate to the duties assigned to them.",
          "(d) The flight crew member may be relieved in flight of his or her duties at the controls by another suitably qualified flight crew member.",
        ],
      },
      {
        heading: "ORO.FC.105 (c) Route and aerodrome knowledge",
        bullets: [
          "(1) aerodrome or vertiport knowledge shall be maintained by operating at least once at an aerodrome or a vertiport within a 12-calendar-month period;",
          "(2) route or area knowledge or diversion location knowledge shall be maintained by operating at least once on a route or an area or at a diversion location within a 36-calendar-month period; [...]",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(a) Designation",
        paragraph:
          "In accordance with point 8.6 of Annex V to Regulation (EU) 2018/1139, one pilot amongst the flight crew, qualified as pilot-in-command in accordance with Annex I (Part-FCL) to Regulation (EU) No 1178/2011, shall be designated by the operator as pilot-in-command or, for CAT operations with aeroplanes and helicopters, as commander.",
      },
      {
        heading: "(b) The operator shall only designate a flight crew member to act as pilot-in-command or commander if all the following apply:",
        bullets: [
          "(1) the flight crew member has the minimum level of experience specified in the operations manual;",
          "(2) the flight crew member has adequate knowledge of the route or area to be flown and of the aerodromes, including alternate aerodromes, vertiports, facilities and procedures to be used;",
          "(3) for multi-crew operations, the flight crew member has completed an operator’s command course if promoted from co-pilot to pilot-in-command/commander.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.7: The operations manual",
    eyebrow: EYEBROW,
    title: "1.7 The operations manual",
    subtitle: "Regulation (EU) No 965/2012 · ORO.MLR.100 Operations manual — general",
    leftPct: 52,
    leftTitle: "ORO.MLR.100",
    rightTitle: "AMC3 ORO.MLR.100 — STRUCTURE FOR CAT OPERATIONS",
    sourceRef: reg965("Annex III ORO.MLR.100 (a)–(f); EASA AMC3 ORO.MLR.100, parts A–D | EOA (a), (e)"),
    cards: [
      {
        heading: "General",
        bullets: [
          "(a) The operator shall establish an operations manual (OM) as specified under 8.b of Annex IV to Regulation (EC) No 216/2008.",
          "(b) The content of the OM shall reflect the requirements set out in this Annex, in Annex IV (Part-CAT), Annex V (Part-SPA), Annex VI (Part-NCC), Annex VIII (Part-SPO) and Annex IX (Part-IAM), as applicable, and shall not contravene the conditions contained in the operations specifications to the air operator certificate (AOC), the SPO authorisation or the declaration and the list of specific approvals, as applicable.",
          "(c) The OM may be issued in separate parts.",
          "(d) All operations personnel shall have easy access to the portions of the OM that are relevant to their duties.",
          "(e) The OM shall be kept up to date. All personnel shall be made aware of the changes that are relevant to their duties.",
          "(f) Each crew member shall be provided with a personal copy of the relevant sections of the OM pertaining to their duties. Each holder of an OM, or appropriate parts of it, shall be responsible for keeping their copy up to date with the amendments or revisions supplied by the operator.",
        ],
      },
    ],
    rightTable: {
      headers: ["Part", "Content"],
      rows: [
        ["A", "General/basic"],
        ["B", "Aircraft operating matters — type related"],
        ["C", "Route/role/area and aerodrome, operating site or diversion location instructions and information"],
        ["D", "Training"],
      ],
    },
    rightCards: [
      {
        heading: "Part A — chapters (extract)",
        paragraph:
          "0 Administration and control of the operations manual · 1 Organisation and responsibilities · 2 Operational control and supervision · 3 Management system · 4 Crew composition · 5 Qualification requirements · 6 Crew health precautions · 7 Flight time limitations · 8 Operating procedures · 9 Dangerous goods and weapons · 10 Security · 11 Handling, notifying and reporting accidents, incidents and occurrences and using the CVR recording · 12 Rules of the air · 13 Leasing/code-share",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.8: The operator's duty to report",
    eyebrow: EYEBROW,
    title: "1.8 The operator's duty to report",
    subtitle: "Regulation (EU) No 965/2012 · ORO.GEN.160 · Regulation (EU) No 376/2014",
    leftPct: 50,
    leftTitle: "ORO.GEN.160 OCCURRENCE REPORTING",
    rightTitle: "REGULATION (EU) No 376/2014 — WHY",
    sourceRef: reg965("Annex III ORO.GEN.160 (a), (b), (d); Regulation (EU) No 376/2014 Article 15(2) | EOA (b)"),
    cards: [
      {
        heading: "(a) To the competent authority",
        paragraph:
          "The operator shall report to the competent authority, and to any other organisation required to be informed by the State of the operator, any accident, serious incident and occurrence as defined in Regulation (EU) No 996/2010 of the European Parliament and of the Council and Regulation (EU) No 376/2014.",
      },
      {
        heading: "(b) To the design organisation",
        paragraph:
          "Without prejudice to point (a) the operator shall report to the competent authority and to the organisation responsible for the design of the aircraft any incident, malfunction, technical defect, exceeding of technical limitations or occurrence that would highlight inaccurate, incomplete or ambiguous information contained in the operational suitability data established in accordance with Regulation (EU) No 748/2012 or other irregular circumstance that has or may have endangered the safe operation of the aircraft and that has not resulted in an accident or serious incident.",
      },
      {
        heading: "(d) Within 72 hours",
        paragraph:
          "Reports shall be made as soon as practicable, but in any case within 72 hours of the operator identifying the condition to which the report relates, unless exceptional circumstances prevent this.",
      },
    ],
    rightCards: [
      {
        heading: "Use of the information (Article 15(2))",
        paragraph:
          "Without prejudice to the provisions relating to the protection of safety information in Articles 12, 14 and 15 of Regulation (EU) No 996/2010, information derived from occurrence reports shall be used only for the purpose for which it has been collected.",
      },
      {
        heading: "Not to attribute blame",
        paragraph:
          "Member States, the Agency and organisations shall not make available or use the information on occurrences: (a) in order to attribute blame or liability; or (b) for any purpose other than the maintenance or improvement of aviation safety.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.9: Mandatory reporting - aircraft operation and technical",
    eyebrow: EYEBROW,
    title: "1.9 Mandatory reporting: what must be reported (1/2)",
    subtitle: "Regulation (EU) No 376/2014 · Article 4 Mandatory reporting",
    leftPct: 50,
    leftTitle: "ARTICLE 4(1)",
    rightTitle: "(b) TECHNICAL CONDITIONS, MAINTENANCE AND REPAIR",
    sourceRef: reg376("Article 4(1)(a)–(b), 4(5) | EOA (b)"),
    cards: [
      {
        heading: "Article 4(1)",
        paragraph:
          "Occurrences which may represent a significant risk to aviation safety and which fall into the following categories shall be reported by the persons listed in paragraph 6 through the mandatory occurrence reporting systems pursuant to this Article:",
      },
      {
        heading: "(a) Occurrences related to the operation of the aircraft, such as:",
        bullets: [
          "(i) collision-related occurrences;",
          "(ii) take-off and landing-related occurrences;",
          "(iii) fuel-related occurrences;",
          "(iv) in-flight occurrences;",
          "(v) communication-related occurrences;",
          "(vi) occurrences related to injury, emergencies and other critical situations;",
          "(vii) crew incapacitation and other crew-related occurrences;",
          "(viii) meteorological conditions or security-related occurrences;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(b) Occurrences related to technical conditions, maintenance and repair of aircraft, such as:",
        bullets: [
          "(i) structural defects;",
          "(ii) system malfunctions;",
          "(iii) maintenance and repair problems;",
          "(iv) propulsion problems (including engines, propellers and rotor systems) and auxiliary power unit problems;",
        ],
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Article 4(5): The Commission shall, by means of implementing acts, adopt a list classifying occurrences to be referred to when reporting occurrences pursuant to paragraph 1.",
    },
  },
  {
    comment: "SLIDE EOA-01.10: Mandatory reporting - ANS, aerodromes and reporting systems",
    eyebrow: EYEBROW,
    title: "1.10 Mandatory reporting: what must be reported (2/2)",
    subtitle: "Regulation (EU) No 376/2014 · Article 4(1)(c)–(d) and 4(2)–(4)",
    leftPct: 50,
    leftTitle: "ARTICLE 4(1) (CONTINUED)",
    rightTitle: "MANDATORY REPORTING SYSTEMS",
    sourceRef: reg376("Article 4(1)(c)–(d), 4(2)–(4) | EOA (b)"),
    cards: [
      {
        heading: "(c) Occurrences related to air navigation services and facilities, such as:",
        bullets: [
          "(i) collisions, near collisions or potential for collisions;",
          "(ii) specific occurrences of air traffic management and air navigation services (ATM/ANS);",
          "(iii) ATM/ANS operational occurrences;",
        ],
      },
      {
        heading: "(d) Occurrences related to aerodromes and ground services, such as:",
        bullets: [
          "(i) occurrences related to aerodrome activities and facilities;",
          "(ii) occurrences related to handling of passengers, baggage, mail and cargo;",
          "(iii) occurrences related to aircraft ground handling and related services.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(2) The organisation",
        paragraph:
          "Each organisation established in a Member State shall establish a mandatory reporting system to facilitate the collection of details of occurrences referred to in paragraph 1.",
      },
      {
        heading: "(3) The Member State",
        paragraph:
          "Each Member State shall establish a mandatory reporting system to facilitate the collection of details of occurrences including the collection of details of occurrences collected by organisations pursuant to paragraph 2.",
      },
      {
        heading: "(4) The Agency",
        paragraph:
          "The European Aviation Safety Agency (‘the Agency’) shall establish a mandatory reporting system to facilitate the collection of details of occurrences, including the collection of details of occurrences collected pursuant to paragraph 2 by organisations which have been certified or approved by the Agency.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.11: Who reports and within what time",
    eyebrow: EYEBROW,
    title: "1.11 Who reports, and within 72 hours",
    subtitle: "Regulation (EU) No 376/2014 · Article 4(6)–(7)",
    leftPct: 54,
    leftTitle: "ARTICLE 4(6)",
    rightTitle: "ARTICLE 4(6) AND 4(7)",
    sourceRef: reg376("Article 4(6)(a)–(c), (g) and 4(7) | EOA (b)"),
    cards: [
      {
        heading: "Persons (extract: points (d) to (f) omitted)",
        bullets: [
          "(a) the pilot in command, or, in cases where the pilot in command is unable to report the occurrence, any other crew member next in the chain of command of an aircraft registered in a Member State or an aircraft registered outside the Union but used by an operator for which a Member State ensures oversight of operations or an operator established in the Union;",
          "(b) a person engaged in designing, manufacturing, continuous airworthiness monitoring, maintaining or modifying an aircraft, or any equipment or part thereof, under the oversight of a Member State or of the Agency;",
          "(c) a person who signs an airworthiness review certificate, or a release to service in respect of an aircraft or any equipment or part thereof, under the oversight of a Member State or of the Agency;",
          "(g) a person who performs a function connected with the ground handling of aircraft, including fuelling, loadsheet preparation, loading, de-icing and towing at an airport covered by Regulation (EC) No 1008/2008.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Through which system",
        paragraph:
          "The following natural persons shall report the occurrences referred to in paragraph 1 through the system established in accordance with paragraph 2 by the organisation which employs, contracts or uses the services of the reporter or, failing that, through the system established in accordance with paragraph 3 by the Member State of establishment of their organisation, or by the State which issued, validated or converted the pilot's licence, or through the system established in accordance with paragraph 4 by the Agency: [points (a), (b), (c) and (g) are listed opposite]",
      },
      {
        heading: "Time limit",
        paragraph: "The persons listed in paragraph 6 shall report occurrences within 72 hours of becoming aware of the occurrence, unless exceptional circumstances prevent this.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.12: Voluntary reporting",
    eyebrow: EYEBROW,
    title: "1.12 Voluntary reporting",
    subtitle: "Regulation (EU) No 376/2014 · Article 5 Voluntary reporting",
    leftPct: 50,
    leftTitle: "ARTICLE 5(1) THE ORGANISATION",
    rightTitle: "ARTICLE 5(4) WHAT THE VOLUNTARY SYSTEMS COLLECT",
    sourceRef: reg376("Article 5(1), (2), (4) | EOA (b)"),
    cards: [
      {
        heading: "(1) Voluntary reporting system",
        paragraph:
          "Each organisation established in a Member State shall establish a voluntary reporting system to facilitate the collection of: (a) details of occurrences that may not be captured by the mandatory reporting system; (b) other safety-related information which is perceived by the reporter as an actual or potential hazard to aviation safety.",
      },
      {
        heading: "(2) The Member State",
        paragraph:
          "Each Member State shall establish a voluntary reporting system to facilitate the collection of: (a) details of occurrences that may not be captured by the mandatory reporting system; (b) other safety-related information which is perceived by the reporter as an actual or potential hazard to aviation safety. That system shall also include, but shall not be limited to, the collection of information transferred by organisations pursuant to paragraph 6.",
      },
    ],
    rightCards: [
      {
        heading: "(4) Scope",
        paragraph:
          "The voluntary reporting systems shall be used to facilitate the collection of details of occurrences and safety-related information: (a) not subject to mandatory reporting pursuant to Article 4(1); (b) reported by persons who are not listed in Article 4(6).",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.13: Confidentiality and protection of the source",
    eyebrow: EYEBROW,
    title: "1.13 Confidentiality and protection of the reporter",
    subtitle: "Regulation (EU) No 376/2014 · Articles 15 and 16",
    leftPct: 50,
    leftTitle: "ARTICLE 15 CONFIDENTIALITY AND APPROPRIATE USE OF INFORMATION",
    rightTitle: "ARTICLE 16 PROTECTION OF THE INFORMATION SOURCE",
    sourceRef: reg376("Article 15(1), Article 16(1)–(2) | EOA (b); just culture: see CRM-14.14"),
    cards: [
      {
        heading: "Article 15(1)",
        paragraph:
          "Member States and organisations, in accordance with their national law, and the Agency shall take the necessary measures to ensure the appropriate confidentiality of the details of occurrences received by them pursuant to Articles 4, 5 and 10.",
      },
      {
        heading: "Personal data",
        paragraph:
          "Each Member State, each organisation established in a Member State, or the Agency shall process personal data only to the extent necessary for the purposes of this Regulation and without prejudice to national legal acts implementing Directive 95/46/EC.",
      },
    ],
    rightCards: [
      {
        heading: "Article 16(1)",
        paragraph: "For the purposes of this Article, ‘personal details’ includes in particular names or addresses of natural persons.",
      },
      {
        heading: "Article 16(2)",
        paragraph:
          "Each organisation established in a Member State shall ensure that all personal details are made available to staff of that organisation other than persons designated in accordance with Article 6(1) only where absolutely necessary in order to investigate occurrences with a view to enhancing aviation safety.",
      },
      {
        heading: "Disidentified information",
        paragraph: "Disidentified information shall be disseminated within the organisation as appropriate.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Just culture (Article 16(9)–(10)) and the operator’s management system (ORO.GEN.200) were covered in CRM-14.",
    },
  },
  {
    comment: "SLIDE EOA-01.14: Protection of reporters and persons mentioned",
    eyebrow: EYEBROW,
    title: "1.14 Protection of reporters and of persons mentioned in reports",
    subtitle: "Regulation (EU) No 376/2014 · Article 16(6), (7), (11) and (12)",
    leftPct: 50,
    leftTitle: "PROCEEDINGS",
    rightTitle: "INTERNAL RULES OF THE ORGANISATION",
    sourceRef: reg376("Article 16(6), (7), (11), (12) | EOA (b); Article 16(9)–(10): see CRM-14.14"),
    cards: [
      {
        heading: "Article 16(6)",
        paragraph:
          "Without prejudice to applicable national criminal law, Member States shall refrain from instituting proceedings in respect of unpremeditated or inadvertent infringements of the law which come to their attention only because they have been reported pursuant to Articles 4 and 5. The first subparagraph shall not apply in the cases referred to in paragraph 10.",
      },
      {
        heading: "Article 16(7)",
        paragraph:
          "If disciplinary or administrative proceedings are instituted under national law, information contained in occurrence reports shall not be used against: (a) the reporters; or (b) the persons mentioned in occurrence reports. The first subparagraph shall not apply in the cases referred to in paragraph 10.",
      },
    ],
    rightCards: [
      {
        heading: "Article 16(11)",
        paragraph:
          "Each organisation established in a Member State shall, after consulting its staff representatives, adopt internal rules describing how ‘just culture’ principles, in particular the principle referred to in paragraph 9, are guaranteed and implemented within that organisation.",
      },
      {
        heading: "Article 16(12)",
        paragraph:
          "Each Member State shall designate a body responsible for the implementation of paragraphs 6, 9 and 11. Employees and contracted personnel may report to that body alleged infringements of the rules established by this Article. [...]",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "The protection under paragraphs 6, 7 and 9 does not apply in the cases of paragraph 10 (wilful misconduct, or manifest, severe and serious disregard of an obvious risk), covered in CRM-14.",
    },
  },
  {
    comment: "SLIDE EOA-01.15: Collection and analysis of occurrences",
    eyebrow: EYEBROW,
    title: "1.15 Collection and analysis of occurrences",
    subtitle: "Regulation (EU) No 376/2014 · Article 6(1) and Article 13(1), (3)",
    leftPct: 50,
    leftTitle: "ARTICLE 6 COLLECTION AND STORAGE OF INFORMATION",
    rightTitle: "ARTICLE 13 OCCURRENCE ANALYSIS",
    sourceRef: reg376("Article 6(1), Article 13(1), (3) | EOA (b)"),
    cards: [
      {
        heading: "Article 6(1)",
        paragraph:
          "Each organisation established in a Member State shall designate one or more persons to handle independently the collection, evaluation, processing, analysis and storage of details of occurrences reported pursuant to Articles 4 and 5.",
      },
      {
        heading: "Handling of the reports",
        paragraph:
          "The handling of the reports shall be done with a view to preventing the use of information for purposes other than safety, and shall appropriately safeguard the confidentiality of the identity of the reporter and of the persons mentioned in occurrence reports, with a view to promoting a ‘just culture’.",
      },
    ],
    rightCards: [
      {
        heading: "(1) Analysis",
        paragraph:
          "Each organisation established in a Member State shall develop a process to analyse occurrences collected in accordance with Articles 4(2) and 5(1) in order to identify the safety hazards associated with identified occurrences or groups of occurrences. Based on that analysis, each organisation shall determine any appropriate corrective or preventive action, required to improve aviation safety.",
      },
      {
        heading: "(3) Information to staff",
        paragraph:
          "Each organisation established in a Member State shall regularly provide its employees and contracted personnel with information concerning the analysis of, and follow-up on, occurrences for which preventive or corrective action is taken.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.16: Follow-up of occurrences and transmission to the authority",
    eyebrow: EYEBROW,
    title: "1.16 Follow-up and transmission to the authority",
    subtitle: "Regulation (EU) No 376/2014 · Article 13(2) and (4)",
    leftPct: 44,
    leftTitle: "ARTICLE 13(2) CORRECTIVE OR PREVENTIVE ACTION",
    rightTitle: "ARTICLE 13(4) TRANSMISSION TO THE COMPETENT AUTHORITY",
    sourceRef: reg376("Article 13(2), (4) | EOA (b)"),
    cards: [
      {
        heading: "(2) Corrective or preventive action",
        paragraph:
          "When, following the analysis referred to in paragraph 1, an organisation established in a Member State identifies any appropriate corrective or preventive action required to address actual or potential aviation safety deficiencies, it shall: (a) implement that action in a timely manner; and (b) establish a process to monitor the implementation and effectiveness of the action.",
      },
    ],
    rightCards: [
      {
        heading: "(4) Within 30 days, final results in principle within 3 months",
        paragraph:
          "Where an organisation established in a Member State which is not covered by paragraph 5 identifies an actual or potential aviation safety risk as a result of its analysis of occurrences or group of occurrences reported pursuant to Articles 4(8) and 5(6), it shall transmit to the competent authority of that Member State, within 30 days from the date of notification of the occurrence by the reporter: (a) the preliminary results of the analysis performed pursuant to paragraph 1, if any; and (b) any action to be taken pursuant to paragraph 2. The organisation shall report the final results of the analysis, where required, as soon as they are available and, in principle, no later than three months from the date of notification of the occurrence.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.17: The commander, recorders and other reports",
    eyebrow: EYEBROW,
    title: "1.17 The commander: recorders and other reports",
    subtitle: "Regulation (EU) No 965/2012 · Annex IV (Part-CAT) · CAT.GEN.MPA.105",
    leftPct: 52,
    leftTitle: "CAT.GEN.MPA.105 (a)(10) THE COMMANDER SHALL ENSURE THAT:",
    rightTitle: "ACAS AND BIRD HAZARDS",
    sourceRef: reg965("Annex IV CAT.GEN.MPA.105 (a)(10), (c), (d)(1) | EOA (b)–(c)"),
    cards: [
      {
        heading: "Flight recorders",
        bullets: [
          "(i) flight recorders are not disabled or switched off during flight;",
          "(ii) in the event of an occurrence other than an accident or a serious incident that shall be reported according to ORO.GEN.160(a), flight recorders' recordings are not intentionally erased; and",
          "(iii) in the event of an accident or a serious incident, or if preservation of recordings of flight recorders is directed by the investigating authority: (A) flight recorders' recordings are not intentionally erased; (B) flight recorders are deactivated immediately after the flight is completed; and (C) precautionary measures to preserve the recordings of flight recorders are taken before leaving the flight crew compartment;",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(c) ACAS report",
        paragraph:
          "Whenever an aircraft in flight has manoeuvred in response to an airborne collision avoidance system (ACAS) resolution advisory (RA), the commander shall submit an ACAS report to the competent authority.",
      },
      {
        heading: "(d)(1) Bird hazards",
        paragraph: "Whenever a potential bird hazard is observed, the commander shall inform the air traffic service (ATS) unit as soon as flight crew workload allows.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.18: Handling of flight recorder recordings",
    eyebrow: EYEBROW,
    title: "1.18 Flight recorder recordings: preservation, protection and use",
    subtitle: "Regulation (EU) No 965/2012 · CAT.GEN.MPA.195",
    leftPct: 50,
    leftTitle: "PRESERVATION AND PRODUCTION",
    rightTitle: "(f) PROTECTION AND USE",
    sourceRef: reg965("Annex IV CAT.GEN.MPA.195 (a)–(e), (f)(1)–(2) | EOA (c)"),
    cards: [
      {
        heading: "The operator",
        bullets: [
          "(a) Following an accident, a serious incident or an occurrence identified by the investigating authority, the operator of an aircraft shall preserve the original recorded data of the flight recorders for a period of 60 days or until otherwise directed by the investigating authority.",
          "(b) The operator shall conduct operational checks and evaluations of the recordings to ensure the continued serviceability of the flight recorders which are required to be carried under this Regulation.",
          "(c) The operator shall ensure that the recordings of flight parameters and data link communication messages required to be recorded on flight recorders are preserved. However, for the purpose of testing and maintaining those flight recorders, up to 1 hour of the oldest recorded data at the time of testing may be erased.",
          "(d) The operator shall keep and maintain up to date documentation that presents the necessary information to convert raw flight data into flight parameters expressed in engineering units.",
          "(e) The operator shall make available any flight recorder recordings that have been preserved, if so determined by the competent authority.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "(1) Audio recordings",
        paragraph:
          "Except for ensuring flight recorder serviceability, audio recordings from a flight recorder shall not be disclosed or used unless all of the following conditions are fulfilled: (i) a procedure related to the handling of such audio recordings and of their transcript is in place; (ii) all crew members and maintenance personnel concerned have given their prior consent; (iii) such audio recordings are used only for maintaining or improving safety.",
      },
      {
        heading: "(2) Flight parameters and data link messages",
        paragraph:
          "Flight parameters or data link messages recorded by a flight recorder shall not be used for purposes other than for the investigation of an accident or an incident which is subject to mandatory reporting, unless such recordings meet any of the following conditions: (i) are used by the operator for airworthiness or maintenance purposes only; (ii) are de-identified; (iii) are disclosed under secure procedures.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.19: Flight data monitoring - the rule",
    eyebrow: EYEBROW,
    title: "1.19 Flight data monitoring: the rule",
    subtitle: "Regulation (EU) No 965/2012 · ORO.AOC.130 and AMC1 ORO.AOC.130",
    leftPct: 48,
    leftTitle: "ORO.AOC.130 FLIGHT DATA MONITORING — AEROPLANES",
    rightTitle: "AMC1 ORO.AOC.130 — WHAT AN FDM PROGRAMME SHOULD ALLOW",
    sourceRef: easaAmc("ORO.AOC.130 (a)–(b); AMC1 ORO.AOC.130 (a)–(b) (ED Decision 2021/005/R, applicable until 31.12.2027) | EOA (c)"),
    cards: [
      {
        heading: "(a) Who",
        paragraph:
          "The operator shall establish and maintain a flight data monitoring programme, which shall be integrated in its management system, for aeroplanes with a maximum certificated take-off mass of more than 27 000 kg.",
      },
      {
        heading: "(b) How",
        paragraph: "The flight data monitoring programme shall be non-punitive and contain adequate safeguards to protect the source(s) of the data.",
      },
      {
        heading: "AMC1 (a) Safety manager",
        paragraph:
          "The safety manager, as defined under AMC1 ORO.GEN.200(a)(1), should be responsible for the identification and assessment of issues and their transmission to the manager(s) responsible for the process(es) concerned. The latter should be responsible for taking appropriate and practicable safety action within a reasonable period of time that reflects the severity of the issue.",
      },
    ],
    rightCards: [
      {
        heading: "(b) An FDM programme should allow an operator to:",
        bullets: [
          "(1) identify areas of operational risk and quantify current safety margins;",
          "(2) identify and quantify operational risks by highlighting occurrences of non-standard, unusual or unsafe circumstances;",
          "(3) use the FDM information on the frequency of such occurrences, combined with an estimation of the level of severity, to assess the safety risks and to determine which may become unacceptable if the discovered trend continues;",
          "(4) put in place appropriate procedures for remedial action once an unacceptable risk, either actually present or predicted by trending, has been identified; and",
          "(5) confirm the effectiveness of any remedial action by continued monitoring.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.20: FDM analysis techniques",
    eyebrow: EYEBROW,
    title: "1.20 FDM analysis techniques",
    subtitle: "EASA · AMC1 ORO.AOC.130 (c)–(e)",
    leftPct: 52,
    leftTitle: "(c) FDM ANALYSIS TECHNIQUES SHOULD COMPRISE THE FOLLOWING:",
    rightTitle: "TOOLS AND SHARING",
    sourceRef: easaAmc("AMC1 ORO.AOC.130 (c)–(e) (ED Decision 2021/005/R) | EOA (c)"),
    cards: [
      {
        heading: "(1) Exceedance detection",
        paragraph:
          "Searching for deviations from aircraft flight manual limits and standard operating procedures. A set of core events should be selected to cover the main areas of interest to the operator and as much as possible, the most significant risks identified by the operator. The event definitions should be continuously reviewed to reflect the operator’s current operating procedures.",
      },
      {
        heading: "(2) All flights measurement",
        paragraph: "A system defining what is normal practice. This may be accomplished by retaining various snapshots of information from each flight.",
      },
      {
        heading: "(3) Statistics",
        paragraph:
          "A series of data collected to support the analysis process: this technique should include the number of flights flown per aircraft and sector details sufficient to generate rate and trend information.",
      },
    ],
    rightCards: [
      {
        heading: "(d) Analysis, assessment and process control tools",
        paragraph:
          "The effective assessment of information obtained from digital flight data should be dependent on the provision of appropriate information technology tool sets.",
      },
      {
        heading: "(e) Education and publication",
        paragraph:
          "Sharing safety information should be a fundamental principle of aviation safety in helping to reduce accident rates. The operator should pass on the lessons learnt to all relevant personnel and, where appropriate, industry.",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.21: FDM - the crew, accidents and data",
    eyebrow: EYEBROW,
    title: "1.21 FDM: the crew, investigations and the data",
    subtitle: "EASA · AMC1 ORO.AOC.130 (f)–(i)",
    leftPct: 50,
    leftTitle: "THE PILOT’S OBLIGATIONS",
    rightTitle: "DATA RECOVERY AND RETENTION",
    sourceRef: easaAmc("AMC1 ORO.AOC.130 (f)–(i) (ED Decision 2021/005/R) | EOA (c)"),
    cards: [
      {
        heading: "(g) Reporting events",
        paragraph:
          "Every crew member should be responsible for reporting events. Significant risk-bearing incidents detected by FDM should therefore normally be the subject of mandatory occurrence reporting by the crew. If this is not the case, then they should submit a retrospective report that should be included under the normal process for reporting and analysing hazards, incidents and accidents.",
      },
      {
        heading: "(f) Accidents and incidents",
        paragraph:
          "Accident and incident data requirements specified in CAT.GEN.MPA.195 take precedence over the requirements of an FDM programme. In these cases the FDR data should be retained as part of the investigation data and may fall outside the de-identification agreements.",
      },
    ],
    rightCards: [
      {
        heading: "(h) Data recovery strategy",
        paragraph:
          "The data recovery strategy should ensure a sufficiently representative capture of flight information to maintain an overview of operations. Data analysis should be performed sufficiently frequently to enable action to be taken on significant safety issues.",
      },
      {
        heading: "(i) Data retention strategy",
        paragraph:
          "The data retention strategy should aim at providing the greatest safety benefits practicable from the available data. A full dataset should be retained until the action and review processes are complete; thereafter, a reduced dataset relating to closed issues should be maintained for longer-term trend analysis. Programme managers may wish to retain samples of de-identified full-flight data for various safety purposes (detailed analysis, training, benchmarking, etc.).",
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.22: FDM - protecting crew identity",
    eyebrow: EYEBROW,
    title: "1.22 FDM: protecting crew identity",
    subtitle: "EASA · AMC1 ORO.AOC.130 (j)–(k)",
    leftPct: 46,
    leftTitle: "(j) DATA ACCESS AND SECURITY POLICY",
    rightTitle: "(k) THE PROCEDURE SHOULD, AS A MINIMUM, DEFINE:",
    sourceRef: easaAmc("AMC1 ORO.AOC.130 (j)–(k) (ED Decision 2021/005/R) | EOA (c)"),
    cards: [
      {
        heading: "Authorised persons",
        paragraph:
          "The data access and security policy should restrict information access to authorised persons. When data access is required for airworthiness and maintenance purposes, a procedure should be in place to prevent disclosure of crew identity.",
      },
      {
        heading: "A signed procedure",
        paragraph:
          "The procedure to prevent disclosure of crew identity should be written in a document, which should be signed by all parties (airline management, flight crew member representatives nominated either by the union or the flight crew themselves).",
      },
    ],
    rightCards: [
      {
        heading: "Minimum content",
        bullets: [
          "(1) the aim of the FDM programme;",
          "(2) a data access and security policy that should restrict access to information to specifically authorised persons identified by their position;",
          "(3) the method to obtain de-identified crew feedback on those occasions that require specific flight follow-up for contextual information; where such crew contact is required the authorised person(s) need not necessarily be the programme manager or safety manager, but could be a third party (broker) mutually acceptable to unions or staff and management;",
          "(4) the data retention policy and accountability, including the measures taken to ensure the security of the data;",
          "(5) the conditions under which advisory briefing or remedial training should take place; this should always be carried out in a constructive and non-punitive manner;",
          "(6) the conditions under which the confidentiality may be withdrawn for reasons of gross negligence or significant continuing safety concern;",
          "(7) the participation of flight crew member representative(s) in the assessment of the data, the action and review process and the consideration of recommendations; and",
          "(8) the policy for publishing the findings resulting from FDM.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE EOA-01.23: FDM - equipment and further guidance",
    eyebrow: EYEBROW,
    title: "1.23 FDM: equipment and further guidance",
    subtitle: "EASA · AMC1 ORO.AOC.130 (l) and GM3 ORO.AOC.130",
    leftPct: 50,
    leftTitle: "(l) AIRBORNE SYSTEMS AND EQUIPMENT",
    rightTitle: "GM3 ORO.AOC.130 GUIDANCE AND INDUSTRY GOOD PRACTICE",
    sourceRef: easaAmc("AMC1 ORO.AOC.130 (l); GM3 ORO.AOC.130 (ED Decision 2021/005/R) | EOA (c)"),
    cards: [
      {
        heading: "From QAR to crash-protected recorder",
        paragraph:
          "Airborne systems and equipment used to obtain FDM data should range from a quick access recorder (QAR) in an aircraft with digital systems, to a crash-protected flight recorder in an older or less sophisticated aircraft. The analysis potential of the reduced data set available in the latter case may reduce the safety benefits obtainable. The operator should ensure that FDM use does not adversely affect the serviceability of equipment required for accident investigation.",
      },
    ],
    rightCards: [
      {
        heading: "(a) Additional guidance material",
        bullets: [
          "(1) International Civil Aviation Organization (ICAO) Doc 10000 ‘Manual on Flight Data Analysis Programmes (FDAP)’; and",
          "(2) UK Civil Aviation Authority CAP 739 (Flight Data Monitoring), second edition dated June 2013.",
        ],
      },
      {
        heading: "(b) Industry good practice",
        paragraph:
          "Examples of industry good practice for the establishment of flight data monitoring may be found in the documents published by the European Operators Flight Data Monitoring (EOFDM) forum.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "ED Decision 2025/020/R reorganises AMC1 ORO.AOC.130; the text in this lesson is the version applicable until 31 December 2027.",
    },
  },
  {
    comment: "SLIDE EOA-01.24: Summary",
    eyebrow: EYEBROW,
    title: "1.24 Summary: rules, reporting and flight data",
    subtitle: "EOA (a)–(c) · Annex 10 §2.2.4",
    leftPct: 50,
    leftTitle: "WHERE EACH RULE COMES FROM",
    rightTitle: "KEY NUMBERS",
    sourceRef: reg965("ORO.GEN.110, ORO.FC.105, ORO.FC.230, CAT.GEN.MPA.195, ORO.AOC.130; Regulation (EU) No 376/2014 Articles 4(7), 13(4); Regulation (EU) No 1178/2011 FCL.735.A | EOA (a)–(c) summary"),
    cards: [],
    table: {
      headers: ["Topic", "Rule"],
      rows: [
        ["MCC course", "FCL.735.A (Part-FCL)"],
        ["Operator responsibilities", "ORO.GEN.110 (Part-ORO)"],
        ["Nominated persons", "ORO.AOC.135"],
        ["Crew composition and the commander", "ORO.FC.100, ORO.FC.105"],
        ["Conversion and recurrent training", "ORO.FC.120, ORO.FC.130, ORO.FC.230"],
        ["Operations manual", "ORO.MLR.100 and AMC3 ORO.MLR.100"],
        ["Occurrence reporting", "ORO.GEN.160; Regulation (EU) No 376/2014"],
        ["Commander and recorders", "CAT.GEN.MPA.105, CAT.GEN.MPA.195 (Part-CAT)"],
        ["Flight data monitoring", "ORO.AOC.130 and AMC1 ORO.AOC.130"],
      ],
    },
    rightTable: {
      headers: ["Item", "Value"],
      rows: [
        ["MCC course (FCL.735.A)", "at least 25 h theory + 20 h practical (reductions apply), within 6 months"],
        ["Aerodrome / route knowledge", "at least once within 12 / 36 calendar months"],
        ["Operator proficiency check", "6 calendar months"],
        ["Line check", "12 calendar months"],
        ["Mandatory occurrence report", "within 72 hours"],
        ["Analysis to the authority (risk identified)", "preliminary within 30 days; final in principle within 3 months"],
        ["Flight recorder data after an accident", "preserved 60 days or as directed"],
        ["FDM programme", "aeroplanes above 27 000 kg MCTOM"],
      ],
    },
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 11-dic-2026: insertables y sin restricciones. */
const EOA_01_VIDEOS: MccVideoInsert[] = [
  {
    after: "1.14",
    suffix: "b",
    title: "Video: the importance of occurrence reporting",
    video: { youtubeId: "yAwGeUQOEcw", title: "The Importance of Occurrence Reporting", channel: "Together4Safety", durationSeconds: 117 },
  },
];

const EOA_01_SLIDES = insertVideoSlides(EOA_01_BASE_SLIDES, EOA_01_VIDEOS);

export const MCC_EOA_01: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000601",
  course_id: MCC_COURSE_ID,
  title: "EOA-01. Regulatory framework, occurrence reporting and flight data monitoring",
  slug: "eoa-01-normativa-reporte-fdm",
  sequence_order: 51,
  lesson_order: 51,
  min_seconds: mccLessonMinSeconds(EOA_01_SLIDES),
  module_title: MCC_MODULES.EOA,
  content_html: joinSlides(EOA_01_SLIDES),
};

export const EOA_01_SLIDE_COUNT = EOA_01_SLIDES.length;
