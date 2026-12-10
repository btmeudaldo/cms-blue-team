/**
 * CRM-01 — Introducción: factores humanos, CRM, TEM y competencias. Anexo 10 §2.2.1 Día 1 (principios generales a, b, d).
 *
 * Fuente: CAA CAP 737 «Flight-crew human factors handbook», 2.ª ed. (feb. 2023), pp. 9–19: introducción al CRM y al
 * TEM, tabla 1 (competencias IATA y capítulos) y estructura de la Sección A. Texto literal en inglés; la CAA permite
 * copiarlo citando la fuente («You can copy and use this text … and credit the CAA», p. 2).
 * Objetivos EASA: Part-FCL, área 100 KSA (ED Decision 2020/018/R), 100 01 00 00 y 100 03 02 00.
 * Caso real (1.3): NTSB AAR-79-07, Portland 1978 (dominio público), sin nombre ni número de vuelo del operador.
 * Vídeos: Smithsonian Channel (1.3b) y CASA Australia (1.4b).
 * Figuras: CAP 737 figuras 1 y 2 (modelo de gestión de errores y «error troika»).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · CRM-01";

/** Versión de caché de las figuras del bloque CRM. */
const IMG_VERSION = 1795900001;
const fig = (name: string) => `${IMG_BASE}/crm_cap737_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_01_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-01.1: Crew resource management and human factors",
    eyebrow: EYEBROW,
    title: "1.1 CRM y factores humanos",
    subtitle: "CAP 737 · Introduction to CRM and TEM",
    leftPct: 50,
    leftTitle: "CREW RESOURCE MANAGEMENT AND HUMAN FACTORS",
    rightTitle: "FROM COCKPIT TO CREW",
    sourceRef: src("Introduction - Crew Resource Management and Human Factors (p. 11) | KSA 100 01 00 00"),
    cards: [
      {
        heading: "Why CRM",
        paragraph:
          "Originally called Cockpit Resource Management, CRM training emerged after the recognition that the technical skills of piloting an aircraft were insufficient to ensure safety and best performance; accidents were occurring for reasons other than inadequate piloting skills.",
      },
      {
        heading: "Managing all the resources",
        paragraph:
          "It was apparent that pilots needed to learn more about how best to manage all the resources available to them in the cockpit including other crew-members, procedures, the machine interface, and themselves (i.e. recognising where they were most vulnerable and what their strengths were). This management of resources was the original essence of CRM training (hence the term).",
      },
      {
        heading: "Where the elements came from",
        paragraph:
          "Many of the elements identified as necessary to support pilots in this process were borrowed from the management domain or from psychology and the embryonic science of Human Factors (HF). Examples are communication, personality, error, decision making, and leadership. Others elements came from common aviation practice (e.g. ‘airmanship’ and ‘captaincy’).",
      },
    ],
    rightCards: [
      {
        heading: "Crew Resource Management",
        paragraph:
          "Cockpit resource management quickly grew to encompass the wider team available to the flight crew, including the cabin crew, and was renamed Crew Resource Management, hence retaining the same acronym (CRM). CRM is now considered essential training for most aviation professionals who make an operational contribution, including air traffic controllers and engineers.",
      },
      {
        heading: "A definition",
        paragraph:
          "A general but inadequate definition would be the training of the cognitive and social skills needed to support technical training in order to optimise safe and efficient aircraft operation. This firmly aligns CRM within human factors (HF). Indeed, CRM can be considered an application of human factors to the flight crew domain (and other domains).",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "In this handbook, the use of the term ‘Human Factors’ (HF) includes CRM along with other aspects of human performance.",
    },
  },
  {
    comment: "SLIDE CRM-01.2: Emergence and development of CRM",
    eyebrow: EYEBROW,
    title: "1.2 Origen y evolución del CRM",
    subtitle: "CAP 737 · Emergence and development of CRM",
    leftPct: 46,
    leftTitle: "EMERGENCE OF CRM",
    rightTitle: "DEVELOPMENT OF CRM",
    sourceRef: src("Introduction - Emergence and development of CRM (pp. 12–13)"),
    cards: [
      {
        heading: "Cockpit voice recorders",
        paragraph:
          "The introduction of cockpit voice recorders (CVR) in the 1970s strongly suggested that ‘human factors’ were contributing strongly to many accidents. CVR data, along with analyses of accident causation (e.g. Ruffle-Smith 1979) led to a US based conference entitled ‘Resource Management on the Flight Deck’ in 1979. It was concluded that the majority of pilot-related errors were failures of interpersonal skills, communications, decision-making, and leadership (Cooper, White, & Lauber, 1980).",
      },
      {
        heading: "Portland, 1978",
        paragraph:
          "The loss of a [...] DC 8 at Portland in 1978 was an important driver for the introduction of CRM training. Analysis of the cockpit voice recordings led the National Transportation Safety Board (1979) to conclude that a contributory factor was the captain’s failure to accept input from other flight crew members, as well as the lack of assertiveness from those crew members themselves. Following this [the operator] set up the very first comprehensive CRM course in 1981 (see Helmreich et al. 1999).",
      },
    ],
    rightCards: [
      {
        heading: "Early courses",
        paragraph:
          "Cockpit Voice Recorders can only uncover audible evidence, so understandably the content of early CRM courses tended towards areas within social psychology and group dynamics such as leadership, communication and interpersonal skills, because these could be deduced from the CVR conversations. A common theme was the perceived authoritarian role of captains and the lack of assertiveness from other crew-members as inferred from accident CVRs.",
      },
      {
        heading: "Not always well received",
        paragraph:
          "One problem was a focus on areas such as ‘personality types’ which some pilots saw as an attack on themselves or their colleagues (with some justification). Another problem was a lack of direct application and integration of the new knowledge into the flight deck operations.",
      },
      {
        heading: "A wider scope",
        paragraph:
          "Content of CRM grew with recognition that many important issues were out of direct reach of the CVR, such as monitoring and mode awareness, fatigue and vigilance, situation awareness and individual decision-making. Hence CRM training now encompasses a much wider scope than originally envisaged, which is why the term ‘human factors’ is now commonly used instead.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-01.3: Case study - Portland, 28 December 1978 (NTSB AAR-79-07)",
    eyebrow: EYEBROW,
    title: "1.3 Caso: Portland, 28 de diciembre de 1978",
    subtitle: "NTSB · Aircraft Accident Report AAR-79-07",
    leftPct: 50,
    leftTitle: "DC-8 · FUEL EXHAUSTION · PORTLAND, OREGON",
    rightTitle: "NTSB ANALYSIS AND RECOMMENDATION",
    sourceRef: "Source: NTSB AAR-79-07 (1979), Synopsis, 2. Analysis, 3.2 Probable Cause, 4. Safety Recommendations (public domain) | KSA 100 02 01 00, 100 02 02 00",
    cards: [
      {
        heading: "Synopsis",
        paragraph:
          "About 1815 Pacific standard time on December 28, 1978, a DC-8 crashed into a wooded, populated area of suburban Portland, Oregon, during an approach to the Portland International Airport. The aircraft had delayed southeast of the airport at a low altitude for about 1 hour while the flightcrew coped with a landing gear malfunction and prepared the passengers for a possible emergency landing.",
      },
      {
        heading: "Probable cause",
        paragraph:
          "The failure of the captain to monitor properly the aircraft’s fuel state and to properly respond to the low fuel state and the crewmember’s advisories regarding fuel state. This resulted in fuel exhaustion to all engines. His inattention resulted from preoccupation with a landing gear malfunction and preparations for a possible landing emergency.",
      },
      {
        heading: "Contributing",
        paragraph:
          "Contributing to the accident was the failure of the other two flight crewmembers either to fully comprehend the criticality of the fuel state or to successfully communicate their concern to the captain.",
      },
    ],
    rightCards: [
      {
        heading: "A breakdown in cockpit management and teamwork",
        paragraph:
          "The Safety Board believes that this accident exemplifies a recurring problem — a breakdown in cockpit management and teamwork during a situation involving malfunctions of aircraft systems in flight. To combat this problem, responsibilities must be divided among members of the flightcrew while a malfunction is being resolved. In this case, apparently no one was specifically delegated the responsibility of monitoring fuel state.",
      },
      {
        heading: "Monitoring and assertiveness",
        paragraph:
          "Although the first officer did, in fact, make several subtle comments questioning or discussing the aircraft’s fuel state, it was not until after the No. 4 engine flamed out that he expressed a direct view. Before that time, the comments were not given in a positive or direct tone.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "A-79-47: ensure that flightcrews are indoctrinated in principles of flightdeck resource management, with particular emphasis on the merits of participative management for captains and assertiveness training for other cockpit crewmembers.",
    },
  },
  {
    comment: "SLIDE CRM-01.4: Threat and error management",
    eyebrow: EYEBROW,
    title: "1.4 Gestión de amenazas y errores (TEM)",
    subtitle: "CAP 737 · Threat and error management",
    leftPct: 50,
    leftTitle: "THREAT AND ERROR MANAGEMENT",
    rightTitle: "THREATS, ERRORS AND UNDESIRED AIRCRAFT STATES",
    sourceRef: src("Introduction - Threat and error management (p. 13) | KSA 100 02 04 00 (02)(03)"),
    cards: [
      {
        heading: "Thinking ahead",
        paragraph:
          "In the 1990s, threat and error management (TEM) was introduced, and under current EASA FCL regulations it should be covered during all training events. The practical summation of threat and error management for flight crew is the practice of thinking ahead in order to predict and avoid errors and operational threats, and manage any that occur, similar to the practice of defensive driving.",
      },
      {
        heading: "An old saying",
        paragraph:
          "An old astute saying (though somewhat outdated) is: “A superior pilot uses his superior judgement to avoid situations that would require his superior skills”. Threat and Error Management gives this message a more formal and theoretical underpinning, but TEM is more than just a re-application of a good mantra.",
      },
    ],
    rightCards: [
      {
        heading: "Three elements",
        paragraph:
          "Threat and error management uses accident theory based on the work of James Reason (see Reason 1990). It has three elements relevant to flight crew; threats, errors and undesired aircraft states. Threats and errors have the potential to cause undesired aircraft states, and when they do so, those states must be managed (Maurino 2005).",
      },
      {
        heading: "Managing, not eliminating",
        paragraph:
          "A foundation of TEM is the acceptance that threats will occur and errors will be made. Hence TEM is not an attempt to eliminate threats and errors, but is concerned with the management of them.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "EASA 100 KSA: demonstrate the ability to identify threats, errors and undesirable aircraft states, and to manage them.",
    },
  },
  {
    comment: "SLIDE CRM-01.5: Model of flight crew error management",
    eyebrow: EYEBROW,
    title: "1.5 Modelo de gestión de errores de la tripulación",
    subtitle: "CAP 737 · Figure 1 (Helmreich et al, 1999a)",
    leftPct: 58,
    leftTitle: "MODEL OF FLIGHT CREW ERROR MANAGEMENT",
    rightTitle: "FIGURE 1",
    image: fig("tem_model"),
    imageAlt: "Model of flight crew error management: external threats (expected and unexpected events and risks, external error), internal threats (flightcrew error), CRM behaviours (threat recognition and error avoidance; error detection and management) and outcomes (a safe flight, recovery to a safe flight, additional error, incident or accident)",
    sourceRef: src("Introduction - Threat and error management, Figure 1 (pp. 14–15)"),
    cards: [
      {
        heading: "Threats",
        paragraph:
          "The model describes how risks to the operation can be expected (e.g. terrain and runway length) or unexpected (e.g. emergencies, malfunctions, traffic, etc.). Such threats are external to the operation and generally beyond the control of the flight crew, and must be managed by the CRM behaviours of threat recognition and avoidance in order to achieve a safe operation (hence the term ‘threat management’).",
      },
      {
        heading: "Errors",
        paragraph:
          "Additional risk comes from errors made by those other than the flight crew (external threats, such as errors made by air traffic controllers) and errors made by the flight crew (internal threats). These errors must be managed by the CRM skills of error detection and management, and if mismanaged can lead to further errors and potential incidents or accidents.",
      },
      {
        heading: "Three lines of defence",
        paragraph:
          "The optimum state of error management (first line of defence) is the avoidance of errors before they occur. Errors that are not avoided need to be recognised and understood (trapped) immediately so that they do not occur or there are no consequences (second line of defence). Mitigation is the last line of defence and is the least desirable state of error management.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-01.6: Avoid, trap, mitigate",
    eyebrow: EYEBROW,
    title: "1.6 Evitar, atrapar y mitigar",
    subtitle: "CAP 737 · Figure 2 (Helmreich et al, 1999b)",
    leftPct: 52,
    leftTitle: "AVOID, TRAP, MITIGATE",
    rightTitle: "THE ERROR TROIKA",
    image: fig("error_troika"),
    imageAlt: "The error troika: a pyramid with avoid error at the base, trap error in the middle and mitigate consequences of error at the top",
    sourceRef: src("Introduction - Threat and error management, Figure 2 (pp. 14, 16)"),
    cards: [
      {
        heading: "The error troika",
        paragraph:
          "A central practical mantra of TEM is ‘avoid, trap, mitigate’. Helmreich et al’s (1999b) error troika [...] proposes that most errors are avoided and of those that occur, most are trapped.",
      },
      {
        heading: "Situation awareness",
        paragraph:
          "It is said that a crew that have to continually trap and mitigate errors is probably one working at a low level of situation awareness (caused by any number of factors including high workload on other tasks, low currency, stress, fatigue, fight or flight, emotional pressure, etc.).",
      },
      {
        heading: "TEM and CRM",
        paragraph:
          "Research has found evidence to conclude that strong leadership, inquiry, workload management and automation management are correlated with fewer mismanaged errors and undesired aircraft states (Helmreich 2006). Additionally, crews that develop contingency management plans (such as discussing threat strategies) were found to have fewer mismanaged threats.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-01.7: Pilot competencies",
    eyebrow: EYEBROW,
    title: "1.7 Las competencias del piloto",
    subtitle: "CAP 737 · Table 1 · EASA 100 KSA",
    leftPct: 56,
    leftTitle: "COMPETENCIES MAPPED ONTO CAP 737 CHAPTERS (TABLE 1)",
    rightTitle: "EASA 100 KSA · ICAO CORE COMPETENCIES",
    sourceRef: src("CAP 737 Update for CBTA, Table 1 (pp. 9–10) | KSA 100 01 00 00 (01)"),
    cards: [
      {
        heading: "IATA competency framework",
        paragraph:
          "The IATA (2021) competency framework is now used throughout CAP 737 as the exemplary CBTA framework, but it should be noted that other competency frameworks are in use.",
      },
    ],
    table: {
      headers: ["HF related competency (area)", "Most relevant HF theory chapters"],
      rows: [
        ["C0 - Application of Knowledge", "All"],
        ["C1 - Application of Procedures and Compliance with Regulations", "5"],
        ["C2 - Communication", "16"],
        ["C3 & C4 - Aeroplane Flight Path Management (Automation AND Manual)", "13"],
        ["C5 - Leadership and teamwork", "14, 15"],
        ["C6 - Problem Solving and Decision Making", "9"],
        ["C7 - Situation Awareness and Management of Information", "8"],
        ["C8 - Workload Management", "6"],
      ],
    },
    rightCards: [
      {
        heading: "100 01 00 00 ICAO core competencies",
        paragraph:
          "Recognise the ICAO Core Competencies listed below and the associated competency descriptions (ICAO Doc 9995 ‘Manual of Evidence-based Training’):",
      },
      {
        heading: "Core competencies",
        bullets: [
          "Application of Procedures",
          "Communication",
          "Aircraft Flight Path Management, automation",
          "Aircraft Flight Path Management, manual control",
          "Leadership and Teamwork",
          "Problem Solving and Decision Making",
          "Situation Awareness",
          "Workload Management",
        ],
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Most chapters inform most competencies to an extent.",
    },
  },
  {
    comment: "SLIDE CRM-01.8: Resilience and the human factors of upsets (EASA 100 KSA)",
    eyebrow: EYEBROW,
    title: "1.8 TEM, UPRT y resiliencia en el 100 KSA",
    subtitle: "EASA Part-FCL · Subject 100 KSA",
    leftPct: 50,
    leftTitle: "100 03 00 00 ADDITIONAL TEM RELATED LEARNING OBJECTIVES",
    rightTitle: "100 03 02 00 UPRT AND RESILIENCE",
    sourceRef: "Source: EASA Easy Access Rules for Aircrew, Part-FCL Subject 100 KSA, 100 03 00 00 (ED Decision 2020/018/R)",
    cards: [
      {
        heading: "100 03 01 00 Application of knowledge",
        bullets: [
          "Demonstrate the ability to complete pre-flight planning in practical exercises.",
          "Demonstrate the KSA and TEM relating to phases of flight in the ground training environment.",
        ],
      },
      {
        heading: "Resilience",
        paragraph:
          "Resilience is defined as ‘the ability to recognise, absorb and adapt to disruptions’. It is supported by the pilot’s core competencies and improved by experience, which can be gained by training for unexpected events or situations.",
      },
    ],
    rightCards: [
      {
        heading: "Learning objectives",
        bullets: [
          "Recognise potential upset ‘threats’ and suggest effective ‘threat management’ in scenario situations.",
          "Recognise potential upset ‘errors’ and suggest effective ‘error management’ in scenario situations.",
          "Explain the causes of and contributing factors to upsets.",
          "Demonstrate resilience during scenario and/or other exercises.",
          "Show the ability to identify the signs and discuss the effects of stress, fatigue and aviation lifestyle on situation awareness, and how to cope with them in order to maintain situation awareness.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-01.9: Structure of the human factors knowledge",
    eyebrow: EYEBROW,
    title: "1.9 El individuo y la tripulación: mapa del bloque CRM",
    subtitle: "CAP 737 · Section A - Human Factors Knowledge and Application",
    leftPct: 50,
    leftTitle: "SECTION A",
    rightTitle: "A1 - THE INDIVIDUAL · COMPETENCIES (MOST RELEVANT)",
    sourceRef: src("Section A - Human Factors Knowledge and Application, A1 - The Individual (pp. 17, 19)"),
    cards: [
      {
        heading: "The individual",
        paragraph:
          "Chapters 1 – 13 contain human factors (HF) knowledge areas that are most closely (but not exclusively) aligned with individual factors and performance and hence are applicable to everyone, including those operating as flight crew, cabin crew, and those operating small single pilot aircraft.",
      },
      {
        heading: "Teams and crews",
        paragraph:
          "Chapters 14 – 16 contain human factors (HF) knowledge applicable to teams and crews. These sections are mostly applicable to multi-crew pilots and other teams such as cabin crew, but with concepts that single pilots can also benefit from. From a scientific perspective, much of this section draws from social psychology and group dynamics.",
      },
      {
        heading: "Knowledge and application",
        bullets: [
          "Knowledge – A very brief theoretical introduction to the topic",
          "Application – How the knowledge applies in aviation operations",
        ],
      },
    ],
    rightTable: {
      headers: ["Chapter", "Competencies"],
      rows: [
        ["1. Information Processing", "C6, C7, C8"],
        ["2. Perception", "C6, C7"],
        ["3. Attention", "C3, C6, C7, C8"],
        ["4. Vigilance and Monitoring", "C3, C4, C7, C8"],
        ["5. Error and Skills", "C1, C2, C3, C4, C6, C7, C8"],
        ["6. Workload", "C3, C4, C5, C6, C7, C8"],
        ["7. Surprise and Startle", "C7, C8"],
        ["8. Situation Awareness", "C6, C7"],
        ["9. Decision Making", "C1, C5, C6"],
        ["10. Stress In Aviation, Stress Management", "C2, C5, C6, C8"],
        ["11. Sleep and Fatigue", "C3, C5, C6, C8"],
        ["12. Personality and Culture", "C2, C5"],
        ["13. Automation and Manual Flying Skills", "C3, C4, C8"],
      ],
    },
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_01_VIDEOS: MccVideoInsert[] = [
  {
    after: "1.3",
    suffix: "b",
    title: "Vídeo: Portland, 1978",
    video: { youtubeId: "Dork7AAHLyU", title: "Plane loses power in all 4 engines over Portland", channel: "Smithsonian Channel Aviation Nation", durationSeconds: 245 },
  },
  {
    after: "1.4",
    suffix: "b",
    title: "Vídeo: gestión de amenazas y errores",
    video: { youtubeId: "bJ1XTsOhXgM", title: "Enhancing pilot skills - Threat and error management", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 1257 },
  },
];

const CRM_01_SLIDES = insertVideoSlides(CRM_01_BASE_SLIDES, CRM_01_VIDEOS);

export const MCC_CRM_01: MccLesson = {  id: "a3200000-0000-0000-0000-000000000501",
  course_id: MCC_COURSE_ID,
  title: "CRM-01. Introducción: factores humanos, CRM, TEM y competencias",
  slug: "crm-01-introduccion-hf-crm-tem",
  sequence_order: 37,
  lesson_order: 37,
  min_seconds: mccLessonMinSeconds(CRM_01_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_01_SLIDES),
};

export const CRM_01_SLIDE_COUNT = CRM_01_SLIDES.length;
