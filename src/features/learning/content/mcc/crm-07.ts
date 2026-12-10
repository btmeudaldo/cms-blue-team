/**
 * CRM-07 — Conciencia situacional. Anexo 10 §2.2.1 Día 1 (tripulante h) y Día 2 (tripulación a, b: conciencia situacional
 * individual y compartida).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 8 «Situation Awareness», partes «Knowledge» y «Application of knowledge»,
 * más las listas prácticas de pp. 94–96 (Bovier 1997, JARTEL 2002). Se omite el texto dirigido al instructor y «Competencies».
 * Competencias más relacionadas (CAP 737): C6, C7. Objetivos EASA 100 KSA: 100 02 04 00 (01)(02).
 * Caso real (7.5): NTSB AAR-07-05, CRJ en Lexington (2006), dominio público; sin nombre del operador.
 * Vídeo: CASA Australia «Situational awareness» (7.8b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · CRM-07";
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_07_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-07.1: Situation awareness",
    eyebrow: EYEBROW,
    title: "7.1 La conciencia situacional",
    subtitle: "CAP 737 · Chapter 8 - Situation Awareness",
    leftPct: 50,
    leftTitle: "SITUATION AWARENESS (SA)",
    rightTitle: "A STATE THAT CONTINUALLY CHANGES",
    sourceRef: src("ch. 8 Knowledge (pp. 89–90) | C6, C7"),
    cards: [
      {
        heading: "“Knowing what is going on”",
        paragraph:
          "Whereas situation awareness is very easily understood as a colloquial generality, it is surprisingly difficult to define or measure objectively. However as a vehicle of general understanding among flight crew, situation awareness appears to have merit. A colloquial definition of situation awareness is “knowing what is going on”. It also appears synonymous with the colloquial idea of ‘mental models’.",
      },
      {
        heading: "Anticipation",
        paragraph: "Situation awareness is deemed to be at its highest when the person is able to anticipate how a situation is likely to continue into the immediate future.",
      },
    ],
    rightCards: [
      {
        heading: "Attention and working memory",
        paragraph:
          "Situation awareness appears to be a hypothetical state of the individual that continually changes (by the minute and even second). It relies on information being properly sensed, perceived and interpreted. There must also be an element of attention because high situation awareness does not appear to be something that happens passively. Research generally agrees that maintenance of high levels of situation awareness increases workload, and hence uses attention.",
      },
      {
        heading: "Situational assessment",
        paragraph:
          "Because it is a process reliant on working memory, the quality and quantity of situation awareness are necessarily limited. The process by which SA is actively updated is usually called situational assessment. A low level of assessment normally happens naturally and passively in a conscious human but higher levels of attention are required to assess actively in order to maintain high levels of awareness.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-07.2: Three levels of SA (Endsley)",
    eyebrow: EYEBROW,
    title: "7.2 Los tres niveles de la conciencia situacional",
    subtitle: "CAP 737 · Table 2: SA Error Taxonomy (Endsley 1995)",
    leftPct: 44,
    leftTitle: "THREE LEVELS",
    rightTitle: "TABLE 2: SA ERROR TAXONOMY (ENDSLEY 1995)",
    sourceRef: src("ch. 8 Knowledge, Table 2 (pp. 90–91) | KSA 100 02 04 00 (01)"),
    cards: [
      {
        heading: "Perceive, understand, project",
        paragraph:
          "Classically, situation awareness is spoken about as having three levels: perceiving the situation (recognising what is happening at the time), understanding the situation (understanding fully what is happening) and projecting the situation (being able to project ahead to predict what is likely to happen next). These are known as levels 1, 2 and 3 respectively. Each stage is reliant on the one below it.",
      },
      {
        heading: "SA and TEM",
        paragraph:
          "The three levels of SA are approximately aligned with the central tenant of threat and error management (TEM). In order to avoid a threat one must be able to project ahead. In order to trap a threat or error one must understand the situation. If someone does not understand the situation then they are more likely to make an error requiring mitigation.",
      },
    ],
    rightTable: {
      headers: ["Level", "Types of failure"],
      rows: [
        [
          "<strong>Level 1 SA</strong>: failure to correctly perceive the situation",
          "A: Data not available<br>B: Data difficult to detect/perceive<br>C: Failure to scan or observe data (1. Omission · 2. Attentional narrowing / distraction · 3. High taskload)",
        ],
        [
          "<strong>Level 2 SA</strong>: failure to comprehend situation",
          "A: Lack of/poor mental model<br>B: Use of incorrect mental model<br>C: Over-reliance on default values in model",
        ],
        ["<strong>Level 3 SA</strong>: failure to project situation into the future", "A: Lack of/poor mental model<br>B: Other"],
      ],
    },
  },
  {
    comment: "SLIDE CRM-07.3: Shared SA and distributed SA",
    eyebrow: EYEBROW,
    title: "7.3 Conciencia situacional compartida",
    subtitle: "CAP 737 · Chapter 8 - Situation Awareness",
    leftPct: 50,
    leftTitle: "SA AND INFORMATION PROCESSING",
    rightTitle: "SHARED SA · DISTRIBUTED SA",
    sourceRef: src("ch. 8 Knowledge (pp. 90–91) | KSA 100 02 04 00 (02)"),
    cards: [
      {
        heading: "A lot in common",
        paragraph:
          "Situation awareness and information processing theory seem to have a lot in common and certainly large parts of them are, to an extent, interchangeable. Information processing started out as a theoretical framework to explain cognitive phenomenon such as memory and perception whereas SA ‘theory’ was very probably started by practitioners trying to articulate and encapsulate the process of assessing and understanding situations in the real world.",
      },
      {
        heading: "Level 1 and levels 2–3",
        paragraph:
          "‘Level 1’ failures are mostly during the early stage of information processing (sensing, perceiving, etc.). Information wrongly sensed, perceived or not available will make processing ineffective. Level 2 and 3 failures are associated with problems further into the information processing process, mostly in the working memory.",
      },
    ],
    rightCards: [
      {
        heading: "Shared SA",
        paragraph: "Shared SA (or crew SA) refers to how Situation awareness is shared and divided across the crew.",
      },
      {
        heading: "Distributed SA",
        paragraph:
          "Distributed SA refers to how SA is distributed across the system, including the crew, interfaces, system and all components. The latter can only be modelled; there is no way to measure it. Both these theories tend to be descriptive rather than prescriptive.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-07.4: Application - beyond ‘loss of SA’",
    eyebrow: EYEBROW,
    title: "7.4 Aplicación: más allá de «perdió la conciencia situacional»",
    subtitle: "CAP 737 · Application of knowledge - Situation Awareness",
    leftPct: 50,
    leftTitle: "MICA ENDSLEY’S THREE LEVELS",
    rightTitle: "FORESIGHT, NOT HINDSIGHT",
    sourceRef: src("ch. 8 Application of knowledge - Situation Awareness (pp. 91–92)"),
    cards: [
      {
        heading: "A pilot’s awareness of what is going on",
        paragraph:
          "Situation awareness is said to describe a pilot’s awareness of what is going on around him or her, e.g. where they are geographically, his/her orientation in space, what mode the aircraft is in, etc. Under Mica End[s]ley’s three levels, SA refers to:",
      },
      {
        heading: "Example",
        bullets: [
          "The perception of important elements, e.g. seeing a low oil pressure indication.",
          "The comprehension of their meaning, e.g. Is there a leak? Is it a faulty indication?",
          "The projection of their status into the future, e.g. Does this require a diversion?",
        ],
      },
    ],
    rightCards: [
      {
        heading: "It is important [to] go beyond this",
        paragraph:
          "When studying an accident it can be tempting to attribute the cause to ‘loss of SA’ or insufficient level of SA but it is important [to] go beyond this. It is easy to identify in hindsight that the crew did not know something important but much more challenging to discover why, and determine whether the circumstances could have been reasonably foreseen and can be generalised to other situations.",
      },
      {
        heading: "Why they prioritised the way that they did",
        paragraph:
          "Often a crew ‘lose situation awareness’ due to concentrating on other things so it is crucial to analyse whether they took a reasonable course of action in foresight, not in hindsight. If crews are distracted by other important events, the time and effort they have to spend on SA processes is low. That explains the loss, but it does not explain why they prioritised the way that they did.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-07.5: Case study - Lexington, 27 August 2006 (NTSB AAR-07-05)",
    eyebrow: EYEBROW,
    title: "7.5 Caso: Lexington, 27 de agosto de 2006",
    subtitle: "NTSB · Aircraft Accident Report AAR-07-05",
    leftPct: 50,
    leftTitle: "CL-600-2B19 · TAKEOFF FROM THE WRONG RUNWAY",
    rightTitle: "FINDINGS",
    sourceRef: "Source: NTSB AAR-07-05 (2007), Executive Summary and Findings 4, 5, 7, 8, 9, 11 (public domain) | KSA 100 02 04 00 (01)",
    cards: [
      {
        heading: "Summary",
        paragraph:
          "On August 27, 2006, about 0606:35 eastern daylight time, [...] a Bombardier CL-600-2B19 [...] crashed during takeoff from Blue Grass Airport, Lexington, Kentucky. The flight crew was instructed to take off from runway 22 but instead lined up the airplane on runway 26 and began the takeoff roll. The airplane ran off the end of the runway and impacted the airport perimeter fence, trees, and terrain. The captain, flight attendant, and 47 passengers were killed, and the first officer received serious injuries. Night visual meteorological conditions prevailed at the time of the accident.",
      },
      {
        heading: "Probable cause",
        paragraph:
          "The flight crewmembers’ failure to use available cues and aids to identify the airplane’s location on the airport surface during taxi and their failure to cross-check and verify that the airplane was on the correct runway before takeoff. Contributing to the accident were the flight crew’s nonpertinent conversation during taxi, which resulted in a loss of positional awareness, and the Federal Aviation Administration’s (FAA) failure to require that all runway crossings be authorized only by specific air traffic control (ATC) clearances.",
      },
    ],
    rightCards: [
      {
        heading: "What they believed",
        paragraph:
          "The captain and the first officer believed that the airplane was on runway 22 when they taxied onto runway 26 and initiated the takeoff roll. The flight crew recognized that something was wrong with the takeoff beyond the point from which the airplane could be stopped on the remaining available runway.",
      },
      {
        heading: "Cues and confirmation bias",
        paragraph:
          "[The Safety Board concludes that] adequate cues existed on the airport surface and available resources were present in the cockpit to allow the flight crew to successfully navigate from the air carrier ramp to the runway 22 threshold. The flight crewmembers failed to recognize that they were initiating a takeoff on the wrong runway because they did not cross-check and confirm the airplane’s position on the runway before takeoff and they were likely influenced by confirmation bias.",
      },
      {
        heading: "Atmosphere",
        paragraph:
          "The flight crew’s noncompliance with standard operating procedures, including the captain’s abbreviated taxi briefing and both pilots’ nonpertinent conversation, most likely created an atmosphere in the cockpit that enabled the crew’s errors.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-07.6: Application - multiple sources of information",
    eyebrow: EYEBROW,
    title: "7.6 Aplicación: varias fuentes de información",
    subtitle: "CAP 737 · Application of knowledge - Situation Awareness",
    leftPct: 50,
    leftTitle: "RELIANCE ON ONE SOURCE",
    rightTitle: "ANECDOTES",
    sourceRef: src("ch. 8 Application of knowledge - Situation Awareness (pp. 92–93)"),
    cards: [
      {
        heading: "Multiple sources",
        paragraph:
          "In terms of maintaining and updating overall situation awareness (i.e. related to navigation – one’s position in space) it is important to use multiple sources of information whenever possible (not just in order to triangulate one’s position but to avoid problems caused by single unreliable sources or errors in interpretation of the source). Problems often occur when crews become reliant on only one source, making their situation awareness vulnerable.",
      },
    ],
    rightCards: [
      {
        heading: "The wrong VOR",
        paragraph:
          "To get back before dark I decided to follow a VOR radial [...] rather than messing about with dead reckoning. But then I accidently selected the frequency for Heathrow’s VOR! [...] My next error was relying totally on the VOR (I had no DME, so was just waiting for the VOR needle to flip). I must have looked at the ground often but somehow didn’t compute a problem; probably I was focussed on doing a good job of tracking the radial. Had I checked on the map I would have noticed something wrong. Many lessons learned and no harm done – thanks to a cloud.",
      },
      {
        heading: "The vessel",
        paragraph:
          "[...] We had a good radar contact in the vessels reported position and elected to conduct an Airborne Radar Approach. As we broke from cloud close to approach minima we discovered the radar contact was not the vessel that we believed. We went around from the approach and contacted the vessel again. They had omitted to inform us they were making way and were now some 20nm from their last reported position! Fortunately we had added contingency fuel to cope with such a situation.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-07.7: Cues to recognition of ‘loss of SA’ (Bovier 1997)",
    eyebrow: EYEBROW,
    title: "7.7 Señales de pérdida de conciencia situacional",
    subtitle: "CAP 737 · Cues to recognition of ‘loss of SA’ (adapted from Bovier 1997)",
    leftPct: 50,
    leftTitle: "RECOGNITION OF REDUCED SA",
    rightTitle: "CUES (BOVIER 1997)",
    sourceRef: src("ch. 8 Application to Training – Situation Awareness (pp. 94–95), cues adapted from Bovier 1997; text addressed to trainers omitted"),
    cards: [
      {
        heading: "Very difficult",
        paragraph:
          "When operating, recognition of reduced SA is understood to be important, although very difficult (as explained). It is unlikely that a pilot who has lost SA will passively recognise it without a clear signal or consequence. It is quite possible that SA will be regained on its own without the pilot ever realising that they had a very inaccurate mental model of the situation.",
      },
      {
        heading: "Suggest, not confirm",
        paragraph:
          "This list can be useful for a crew [...]. An item might suggest a problem with SA but it cannot confirm reduced SA. Hence pilots may need to assume reduced SA based on a few cues, and attempt to regain it if they have the capacity.",
      },
    ],
    rightCards: [
      {
        heading: "Cues",
        bullets: [
          "Ambiguity – information from two or more sources does not agree",
          "Fixation – focusing on one thing (i.e. attentional focus / tunnelling)",
          "Confusion – uncertainty or bafflement about a situation (often accompanied by anxiety or psychological discomfort)",
          "Not prioritising the flying task – everyone is focused on non-flying activities",
          "Everyone heads down",
          "Not meeting expected checkpoint on flight plan or profile ETA, fuel burn, etc.",
          "Skipping or not complying with SOPs",
          "Busting limitations, minimums, regulatory requirements, etc.",
          "Cannot resolve discrepancies – contradictory data or personal conflicts",
          "Not communicating fully and effectively – vague or incomplete statements",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-07.8: Tips for good SA management (Bovier 1997)",
    eyebrow: EYEBROW,
    title: "7.8 Cómo gestionar la conciencia situacional",
    subtitle: "CAP 737 · Tips for Good SA Management (Bovier 1997) · JARTEL (2002)",
    leftPct: 50,
    leftTitle: "REGAINING SA · TIPS (BOVIER 1997)",
    rightTitle: "GOOD AND BAD PRACTICES (JARTEL 2002)",
    sourceRef: src("ch. 8 Application to Training – Situation Awareness (pp. 95–96), Bovier 1997 and JARTEL 2002; text addressed to trainers omitted"),
    cards: [
      {
        heading: "A blind process",
        paragraph:
          "Regaining SA can be problematic for the reasons previously given (one will not know when it has been regained or what aspects may have reduced and when). Hence, regaining SA is effectively a blind process that is much the same as for normal management of the flight. Crews can prioritise their situational updating using the aviate, navigate, communicate model or any other systematic process.",
      },
      {
        heading: "Tips for Good SA Management",
        bullets: [
          "Predetermine crew roles for high-workload phases of flight",
          "Develop a plan and assign responsibilities for handling problems and distractions",
          "Solicit input from other agencies, including cabin, ATC, etc.",
          "Rotate attention from plane to path to people (aviate, navigate, communicate)",
          "Monitor and evaluate current status relative to your plan",
          "Project ahead and consider contingencies",
          "Focus on the details and scan the big picture",
          "Create visual and/or aural reminders of interrupted tasks",
          "Watch for clues of degraded SA",
          "Speak up when you see SA breaking down",
        ],
      },
    ],
    rightTable: {
      headers: ["Crews need to be aware of", "Poor practice", "Good practice"],
      rows: [
        [
          "The state of different aircraft systems",
          "Does not ask for updates · Does not signal awareness of changing systems",
          "Monitors and reports changes in system states · Acknowledges entries and changes to systems",
        ],
        [
          "Their environment (position, weather, air traffic, terrain)",
          "Does not acknowledge / repeat ATC directions · Does not enquire about environmental changes · Does not comment on relevant environmental factors, or is surprised by them",
          "Collects information about the environment · Contacts outside resources when necessary · Shares information about the environment with others",
        ],
        [
          "Future states, in order to anticipate future events",
          "Does not set priorities with respect to time limits · Does not discuss relationship between past events and present – future · Is surprised by outcomes of past events",
          "Discusses contingency strategies · Identifies possible – future problems",
        ],
      ],
    },
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_07_VIDEOS: MccVideoInsert[] = [
  {
    after: "7.8",
    suffix: "b",
    title: "Vídeo: conciencia situacional",
    video: { youtubeId: "pAx1v7nQmss", title: "Human factors for pilots - Situational awareness", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 812 },
  },
];

const CRM_07_SLIDES = insertVideoSlides(CRM_07_BASE_SLIDES, CRM_07_VIDEOS);

export const MCC_CRM_07: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000507",
  course_id: MCC_COURSE_ID,
  title: "CRM-07. Conciencia situacional",
  slug: "crm-07-conciencia-situacional",
  sequence_order: 43,
  lesson_order: 43,
  min_seconds: mccLessonMinSeconds(CRM_07_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_07_SLIDES),
};

export const CRM_07_SLIDE_COUNT = CRM_07_SLIDES.length;
