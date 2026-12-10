/**
 * CRM-14 — La organización y los equipos externos. Estudio de casos. Anexo 10 §2.2.1 Día 3 (a–f: cultura de empresa y de
 * seguridad, factores organizacionales, tipo de operación, estudio de casos).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 18 «Working with external teams» (sección B1). Las SOP se tratan en el
 * bloque SOP y no se repiten.
 * Competencias más relacionadas (CAP 737): C2, C5. Objetivos EASA 100 KSA: 100 04 00 00 (organisation, safety culture).
 * 14.12: resumen de los casos reales del módulo (informes NTSB, dominio público), sin nombres de operador.
 * Vídeos: CASA Australia «What the Experts say: Human Factors within an Organisation» (14.6b), Airways New Zealand «What
 * Just Culture means at Airways» (14.11b) y CASA «Human factors for pilots - Safety culture» (14.11c).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · CRM-14";
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_14_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-14.1: CRM beyond the aircraft door",
    eyebrow: EYEBROW,
    title: "14.1 El CRM más allá de la puerta del avión",
    subtitle: "CAP 737 · Chapter 18 - Working with external teams",
    leftPct: 50,
    leftTitle: "THOUSANDS OF PEOPLE SUPPORT AIRCRAFT OPERATIONS",
    rightTitle: "POTENTIAL FOR MISUNDERSTANDINGS",
    sourceRef: src("ch. 18 Working with external teams (p. 192) | C2, C5 | KSA 100 04 00 00"),
    cards: [
      {
        heading: "Mature, but not everywhere",
        paragraph:
          "Human Factors and CRM training for pilots and cabin crew is now well established and quite mature (although scope for improvement still exists – poor flight operations CRM features as a significant causal factor in CAA analysis of high risk events). There are however, many thousands of people working to support aircraft operations for which CRM training is either poor or non-existent.",
      },
      {
        heading: "Different attitudes",
        paragraph:
          "Different attitudes exist towards issues such as reporting and safety culture and so some groups may be generally less inclined to report incidents or to draw attention to problems where they perceive potentially negative consequences for doing so.",
      },
    ],
    rightCards: [
      {
        heading: "Do not assume others will speak up",
        paragraph:
          "When CRM trained personnel (e.g. flight crew, cabin crew) interact with personnel who have not been exposed to CRM training, there is specific potential for misunderstandings. For example, pilots may expect others to speak up if they perceive an issue, but this should not be assumed, particularly where others have not been exposed to CRM ideas and therefore may not share the same expectations of their roles.",
      },
      {
        heading: "Different interests",
        paragraph:
          "Different teams may have very different interests to be served, and this can lead to problems where the interests of one party (e.g. ground handlers) come into conflict with the interests of another group, such as cabin crew or flight crew. Hence, just knowing the extent of exposure to CRM, safety culture or TEM training that another group has had can be useful when working with other personnel.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.2: Cost, contractors and the CAA HF strategy",
    eyebrow: EYEBROW,
    title: "14.2 Coste, subcontratas y la estrategia de factores humanos",
    subtitle: "CAP 737 · Chapter 18 - Research",
    leftPct: 50,
    leftTitle: "RESEARCH",
    rightTitle: "UK CAA 2014 - A STRATEGY FOR HUMAN FACTORS IN AVIATION",
    sourceRef: src("ch. 18 Working with external teams - Research (pp. 192–193)"),
    cards: [
      {
        heading: "A vast range of understanding",
        paragraph:
          "A very broad field of opinion was sought, ranging from airline CEOs to ground handlers. It quickly became apparent that there is a vast range of understanding and knowledge as to what constitutes HF/CRM training and whether it is of benefit to a particular organisation or not. At most levels cost was a major concern; senior managers and CEOs understood the value of conducting this training but were keen to keep control of both the product and the cost.",
      },
      {
        heading: "Contractors",
        paragraph:
          "The majority of airlines today make extensive use of contractors. Such contracts are hard to win and keenly priced, meaning that there is no room for extra training without incurring some cost. Every company who responded indicated that they would not conduct additional training unless the regulator or the customers mandated it.",
      },
    ],
    rightCards: [
      {
        heading: "Vision",
        paragraph:
          "“Vision – HF understanding is visibly demonstrated through appropriate attitudes and behaviours which result in a reduction of human error in the system”",
      },
      {
        heading: "TRM, RRM, etc.",
        paragraph:
          "If progress is to be made in continuing to develop and progress the CAA HF strategy the message must be that CRM (in whatever context dependent forms; TRM, RRM, etc.) should be established and that in future any ground service contracts issued should stipulate elements of HF/CRM training at appropriate levels.",
      },
      {
        heading: "Everyone within aviation",
        paragraph: "“Our aim is to see everyone within aviation receive appropriate HF training according to their role”",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.3: Air Traffic Control",
    eyebrow: EYEBROW,
    title: "14.3 Control de tránsito aéreo",
    subtitle: "CAP 737 · Chapter 18 - Air Traffic Control",
    leftPct: 50,
    leftTitle: "CRM HAS TRANSFERRED TO ATC",
    rightTitle: "LEARNING ABOUT EACH OTHER’S WORK",
    sourceRef: src("ch. 18 Working with external teams - Air Traffic Control (pp. 193–194)"),
    cards: [
      {
        heading: "Different views on HF training",
        paragraph:
          "Although the National Air Traffic Service (NATS) is the leading ATC provider in the UK at the time of writing, there are many others providing local control at many UK regional airports. Providers tend to have different views on HF training, but in the main the concept of CRM and human factors has transferred across to Air Traffic Control.",
      },
      {
        heading: "Joint courses",
        paragraph:
          "Many air traffic organisations around the world have tried some form of course or training provision that brings together pilots and air traffic controllers (NATS and Airways New Zealand are two examples). There is anecdotal evidence that pilots and air traffic controllers find these courses useful and feedback from candidates is generally good.",
      },
    ],
    rightCards: [
      {
        heading: "A current limitation",
        paragraph:
          "One current limitation is that most such courses rely on joint issues ‘emerging’ in the sessions. Although this can be very effective, it means there is a great deal of variability between candidate experiences. Hence, one issue that remains to be addressed is a thorough analysis of specific joint task (pilot and controller) components requiring knowledge sharing, in order to systematically facilitate the most beneficial content.",
      },
      {
        heading: "Familiarisation",
        paragraph:
          "Other useful practices have been familiarisation flying for air traffic controllers and pilot visits to air traffic centres. There is general agreement that bringing together pilots and air traffic controllers to learn about each other’s work is beneficial.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.4: Traffic Officers (TCO) and Dispatchers",
    eyebrow: EYEBROW,
    title: "14.4 Coordinadores de rampa (TCO) y despachadores",
    subtitle: "CAP 737 · Chapter 18 - Traffic Officers (TCO) and Dispatchers",
    leftPct: 50,
    leftTitle: "NO MANDATED HF TRAINING",
    rightTitle: "A CLASH OF CULTURES",
    sourceRef: src("ch. 18 Working with external teams - Traffic Officers (TCO) and Dispatchers (p. 194)"),
    cards: [
      {
        heading: "Trainers without in depth HF knowledge",
        paragraph:
          "At the time of writing there is no mandated HF training for TCOs and dispatchers. Some airlines recruit their own staff, whereas others use contractors or 3rd party companies. There are currently no recognised HF training standards for the trainers and although they are often highly experienced and excellent in their roles they sometimes lack in depth HF knowledge.",
      },
      {
        heading: "Building bridges",
        paragraph:
          "Other initiatives include inviting TCO trainers on pilot initial or recurrent CRM training. While this doesn’t expose all TCOs to a joint training session, it can build bridges and generate a positive response on the line.",
      },
    ],
    rightCards: [
      {
        heading: "A collaborative relationship",
        paragraph:
          "The problem is more difficult with contractors, where the perennial problem of time and money emerges. Some proactive operators adopt a co-operative relationship between contractor and customer and as one senior manager said, “we are trying to move away from the unequal relationship between purchaser and service provider to a more collaborative relationship”.",
      },
      {
        heading: "Efficiency and safety",
        paragraph:
          "Problems experienced by most operators revolve around a clash of cultures and poor communications skills. Generally this is manifested by poor relations between pilots and dispatchers, which impacts upon efficiency and in some instances safety.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.5: Conflicts of interest - delay codes",
    eyebrow: EYEBROW,
    title: "14.5 Conflicto de intereses: los códigos de retraso",
    subtitle: "CAP 737 · Chapter 18 - Traffic Officers (TCO) and Dispatchers",
    leftPct: 50,
    leftTitle: "ON TIME DEPARTURE",
    rightTitle: "A BREAKDOWN OF TRUST",
    sourceRef: src("ch. 18 Working with external teams - Traffic Officers (TCO) and Dispatchers (pp. 194–195)"),
    cards: [
      {
        heading: "Conflict of interest",
        paragraph:
          "Frequently there is a conflict of interest between aircrew and dispatchers. The crew’s motivation is to make an on time departure while ensuring they don’t take any unnecessary problems into the air with them. The dispatcher is performance driven and can sometimes fail to appreciate the flight crew issues. For example, while they might return to their office grumbling about the crew being picky about the pre-departure routine, the same crew may have to spend many hours dealing with the fallout from a poor decision.",
      },
      {
        heading: "Friction on the line",
        paragraph:
          "Friction can occur on the line between the company and contractor managers, resulting in pressure being applied to the TCOs to adopt an inflexible or even confrontational attitude. Comments like “I don’t care what they say, this is the way we do it and that’s it” were mentioned by TCOs when they tried to discuss operational differences with their managers.",
      },
    ],
    rightCards: [
      {
        heading: "Delay codes",
        paragraph:
          "TCOs are responsible for getting flights away on time and On Time Performance (OTP) is a major performance indicator. One airline CRM instructor reported that TCOs adopted a habit of putting any minor delays down to the crew arriving late at the aircraft or at “commanders request”. Pilots, while keen to make OTP, are usually far keener on making sure everything is in order before they depart. Over time pilots became aware of the TCOs tactics and naturally this caused friction.",
      },
      {
        heading: "A small intervention",
        paragraph:
          "This resulted in a case where one captain refused to depart until a TCO manager came to the aircraft to confirm that the delay was not coded as late crew arrival at aircraft. This crew was probably not in the best frame of mind as they taxied from the gate. The HF department arranged for a TCO to deliver a short briefing and discussion during recurrent pilot CRM training. This small intervention reduced friction and appeared to improve OTP.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.6: Two cases from the turnaround",
    eyebrow: EYEBROW,
    title: "14.6 Dos casos en la escala",
    subtitle: "CAP 737 · Chapter 18 - Traffic Officers (TCO) and Dispatchers",
    leftPct: 50,
    leftTitle: "THE TCO POINT OF VIEW",
    rightTitle: "BREAKING DOWN BARRIERS",
    sourceRef: src("ch. 18 Working with external teams - Traffic Officers (TCO) and Dispatchers (pp. 195–196)"),
    cards: [
      {
        heading: "Case 1",
        paragraph:
          "A captain was on the flight deck with his feet up during a turnaround when the TCO asked for the load sheet the captain firmly said that he was the commander of the aircraft and it was up to him when the aircraft was ready to push back, so he refused to handover the signed load sheet until he was ready.",
      },
      {
        heading: "Case 2",
        paragraph:
          "The dispatcher approached flight deck for the signed load sheet at ETD -7. The captain was clearly on a personal call. The engineer was also waiting to sign off the tech log. The dispatcher gently tapped the captain on shoulder and asked if he would mind signing the tech log. The captain was very apologetic and ended his phone call. [...] The dispatcher was in the process of closing doors when captain arrived at the door and (according to the dispatcher) shouted at the dispatcher for being rude and told him he'd been flying since before the dispatcher had been born.",
      },
    ],
    rightCards: [
      {
        heading: "Not to attribute blame",
        paragraph:
          "This is not to attribute blame to any parties. Very often (for example) TCOs are left with the feeling that captains give little or no thought to seeing the operation from the TCO point of view. TCOs also commented on poor communications skills by captains leading to unnecessary conflict.",
      },
      {
        heading: "Spending time together",
        paragraph:
          "CRM instructors should consider the best ways to spend some time with these team members to help improve communications and break down barriers. Options include CRM instructors shadowing TCOs on shifts and CRM instructors providing informal sessions in contractor crew rooms.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.7: Customer Service Agents (CSA)",
    eyebrow: EYEBROW,
    title: "14.7 Agentes de servicio al pasajero (CSA)",
    subtitle: "CAP 737 · Chapter 18 - Customer Service Agents (CSA)",
    leftPct: 50,
    leftTitle: "GET THE PASSENGERS ON AND THE DOORS SHUT",
    rightTitle: "CASE 1 (LONG HAUL, INDIA TO UK)",
    sourceRef: src("ch. 18 Working with external teams - Customer Service Agents (pp. 196–197)"),
    cards: [
      {
        heading: "Little or no CRM training",
        paragraph:
          "CSAs deal with passengers and try to ensure that their experience is a good one. Most CSAs have been exposed to little or no CRM training. Many companies use contractors, so the problems explained in the previous section (TCOs) apply here, but it is still worth examining how the specific motivations of CSAs might conflict with that of the crew.",
      },
      {
        heading: "The ‘overall picture’",
        paragraph:
          "The principle measurement of efficiency for most gate staff is on time departures, therefore the motivation of the CSA is to get the passengers on and the doors shut. Knowledge of what happens beyond the gate is very limited. In discussions, many gate staff expressed desire to know more about what happens once the passengers are on-board. They were keen to understand how they fitted into the ‘overall picture’.",
      },
    ],
    rightCards: [
      {
        heading: "Not accurately interpreting",
        paragraph:
          "During boarding a very old frail Indian lady was brought to the aircraft door by the CSA. She spoke no English. The crewmember taking boarding cards at the door felt that this lady looked ill so she called the crew supervisor. The supervisor spent some time questioning the frail passenger to determine if she was happy to fly. Throughout this exchange the CSA sought to re-assure the supervisor that the lady was fit to fly and that she was telling him she was able to look after herself. There was another Indian crewmember close by who spoke Punjabi. She started to listen to the conversation and quickly realised that the CSA was not accurately interpreting. She challenged him on this, at which point he admitted that he was trying to get the crew to take her because he did not want the hassle of off loading her and the penalty of a late departure.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.8: CSA case 2 and the HF principles",
    eyebrow: EYEBROW,
    title: "14.8 Un pasajero no apto para volar",
    subtitle: "CAP 737 · Chapter 18 - Customer Service Agents (CSA)",
    leftPct: 50,
    leftTitle: "CASE 2 (UK CHARTER OPERATOR, FLORIDA)",
    rightTitle: "IMPORTANT HF PRINCIPLES",
    sourceRef: src("ch. 18 Working with external teams - Customer Service Agents (p. 197)"),
    cards: [
      {
        heading: "“If they assessed a passenger was fit then they were fit”",
        paragraph:
          "The boarding door crewmember became concerned about the behaviour of a male passenger queuing to board the aircraft because he appeared drunk and aggressive. She called the Cabin Supervisor who agreed with her assessment and asked the passenger not to board the aircraft, but to wait. At this point the passenger became aggressive and abusive. The supervisor called the gate and asked the gate staff to assist but was told that they had already assessed the passenger and were happy for him to fly. The supervisor told them she was not happy but the CSA supervisor said it was their policy that if they assessed a passenger was fit then they were fit. At this point the captain was called. He too assessed the passenger as being very intoxicated and not fit to fly. [...] The passenger was eventually removed by the police.",
      },
      {
        heading: "Follow up",
        paragraph:
          "During the subsequent follow up, discussion between the airline and the handling agent revealed a lack of mutual understanding around decision-making and communications.",
      },
    ],
    rightCards: [
      {
        heading: "A clash of culture",
        paragraph:
          "Both these examples demonstrate a clash of culture and a possible failure of CSA management to recognise some important HF principles.",
      },
      {
        heading: "Principles",
        bullets: [
          "<strong>Culture:</strong> Understand your own culture and that of the crew and think about how they might interact",
          "<strong>Teamwork and leadership:</strong> It is a team effort to get an aircraft away safely and on time.",
          "<strong>Communication:</strong> Swift effective communication between crew and CSA would have solved these problems almost immediately.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.9: Airport Operations Staff",
    eyebrow: EYEBROW,
    title: "14.9 Personal de operaciones del aeropuerto",
    subtitle: "CAP 737 · Chapter 18 - Airport Operations Staff",
    leftPct: 50,
    leftTitle: "HF TRAINING AT AIRPORTS",
    rightTitle: "“IT WASN’T THEIR JOB”",
    sourceRef: src("ch. 18 Working with external teams - Airport Operations Staff (pp. 198–199)"),
    cards: [
      {
        heading: "Key areas of HF training",
        paragraph: "Some airports are already conducting some HF training. This training would not necessarily be recognised as being a traditional model, but seeks to address some key areas of HF training, as follows:",
        bullets: ["Teamwork and leadership", "Interpersonal skills", "Dealing with conflict", "Managing change", "Reporting and SMS"],
      },
      {
        heading: "Ramp operations staff",
        paragraph:
          "Many appeared to have an excellent understanding of ramp practice and safety around aircraft, but a limited understanding of the pilot perspective. They appeared to have a strong knowledge of the technical side of the operation but a limited knowledge of non-technical issues. In many cases staff had a low level of understanding of the SMS and in most cases did not view HF practices as being related to their role.",
      },
    ],
    rightCards: [
      {
        heading: "Chocks and FOD",
        paragraph:
          "One small regional airport reported that there was frequently a problem with chocks being left on the ramp area presenting a safety hazard. When staff were challenged about this during a discussion on company culture and safety culture, a number of them said that it was common practice to observe someone walk past the offending chocks into the terminal and telephone the fire department to tell them that chocks needed to be removed. This story was not an isolated occurrence. Others reported the same attitude towards foreign objects (FOD), i.e. that an individual would walk past the item and ask someone else to pick it up because it wasn’t their job.",
      },
      {
        heading: "Ramp reporting culture",
        paragraph:
          "Ramp reporting culture is very varied, but some organisations are making good progress with introducing SMS and just cultures, whereas others are not. The Ground Occurrence Reports (GOR) system is not as mature as the ASR or MOR system and the majority of reports contain little information beyond a short factual account of the occurrence.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.10: Line Engineering",
    eyebrow: EYEBROW,
    title: "14.10 Mantenimiento de línea",
    subtitle: "CAP 737 · Chapter 18 - Line Engineering",
    leftPct: 50,
    leftTitle: "ENGINEERING HUMAN FACTORS",
    rightTitle: "PILOTS AND ENGINEERS",
    sourceRef: src("ch. 18 Working with external teams - Line Engineering (p. 199)"),
    cards: [
      {
        heading: "Error detection",
        paragraph:
          "Human-factors training for engineers is mature across the industry. Engineering HF tends to concentrate on error detection and is technically orientated. That said, most line engineers appear to have a good understanding of how human factors affect them in their everyday work.",
      },
      {
        heading: "Each other’s perspective",
        paragraph:
          "Where they have less understanding is with regard to what the pilot is thinking. The reverse is also true; pilots currently appear to have a poor understanding of the engineer’s perspective.",
      },
    ],
    rightCards: [
      {
        heading: "Efficiency more than safety",
        paragraph:
          "Most members felt that in most organisations there is little contact between the two groups and that most interaction relates more to efficiency than safety. It is likely that pilot/engineer interaction will continue to reduce as new aircraft are produced that have been designed from the outset to require less engineering input on turn round.",
      },
      {
        heading: "Guest speakers",
        paragraph:
          "While perhaps desirable, joint training between pilots and engineers is unlikely to occur on a widespread basis. During recurrent training guest speakers from the other group could give short presentations to promote understanding and gain a better perspective of the other’s problems and challenges.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.11: Cargo and ground handlers - just culture",
    eyebrow: EYEBROW,
    title: "14.11 Carga, handling y cultura justa",
    subtitle: "CAP 737 · Chapter 18 - Cargo and Ground Handlers; In summary",
    leftPct: 50,
    leftTitle: "CARGO AND GROUND HANDLERS",
    rightTitle: "IN SUMMARY",
    sourceRef: src("ch. 18 Working with external teams - Cargo and Ground Handlers; In summary (pp. 199–200) | KSA 100 04 00 00"),
    cards: [
      {
        heading: "The least opportunity",
        paragraph:
          "Cargo and ground handlers have the least opportunity or requirement for interaction with pilots and crew. Informal discussion with members of the GHOST group revealed that there is some way to go before “just safety culture” is fully implemented and understood by both management and ground handlers.",
      },
      {
        heading: "A perceived blame culture",
        paragraph:
          "Some research from the Netherlands has suggested that management have more belief in the justness of the current culture than do operational staff (Balk and Bossenbroek, 2010). Operational staff appear to believe that a primary management objective to be to find and punish those responsible for negative outcomes (i.e. they perceive a blame culture). In short the management feel they are running a just culture, the workers do not.",
      },
    ],
    rightCards: [
      {
        heading: "Many other parties",
        paragraph:
          "Pilots and cabin crew rely on the contributions of many other parties in order to achieve their operational goals. Some of those external groups will share similar cultures and values with the aircrew due to being immersed in the aviation culture (e.g. air traffic controllers) but some may have little exposure to this (e.g. ground handlers and loaders). Furthermore, it appears that the latter are the least likely to have undergone any form of CRM training.",
      },
      {
        heading: "Aligning culture and attitudes",
        paragraph:
          "In addition, all groups will have different motivations and ways of working. Therefore there is potential for misunderstanding or misalignment of desires or requirements, and these can have safety implications. The possible sharing of CRM ideas and extension of CRM training to external groups could have benefits, if for no other reason than beginning to align culture and attitudes.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-14.12: Case studies in this module",
    eyebrow: EYEBROW,
    title: "14.12 Estudio de casos del módulo",
    subtitle: "NTSB Aircraft Accident Reports (public domain)",
    leftPct: 26,
    leftTitle: "CASE STUDIES",
    rightTitle: "ACCIDENTS REVIEWED IN CRM-03 TO CRM-13",
    sourceRef: "Source: NTSB AAR-73-14, AAR-82-08, AAR-91-04, AAR-94-04, AAR-07-05, AAR-10-01, AAR-10-03, AAR-14-01 (public domain) | KSA 100 04 00 00",
    cards: [
      {
        heading: "Official reports",
        paragraph: "Each case is identified by place, date, aircraft type and report. The CRM issues quoted are taken from the probable cause and findings of each report.",
      },
    ],
    rightTable: {
      headers: ["Place and date", "Aircraft", "Report", "CRM issue (from the report)"],
      rows: [
        ["Everglades, Florida · 29 Dec 1972", "L-1011", "AAR-73-14", "Failure to monitor the flight instruments during the final 4 minutes of flight (CRM-03)"],
        ["Washington, D.C. · 13 Jan 1982", "B737-200", "AAR-82-08", "First officer’s comments “not assertive” during the takeoff roll (CRM-13)"],
        ["Cove Neck, New York · 25 Jan 1990", "B707-321B", "AAR-91-04", "Failure to communicate an emergency fuel situation to air traffic control (CRM-13)"],
        ["Guantanamo Bay, Cuba · 18 Aug 1993", "DC-8-61", "AAR-94-04", "Impaired judgment, decision-making, and flying abilities due to the effects of fatigue (CRM-09)"],
        ["Lexington, Kentucky · 27 Aug 2006", "CRJ-100", "AAR-07-05", "Failure to use available cues and aids to identify the airplane’s location on the airport surface (CRM-07)"],
        ["Hudson River, New York · 15 Jan 2009", "A320", "AAR-10-03", "Contributing to survivability: “the decision-making of the flight crewmembers and their crew resource management” (CRM-08)"],
        ["Buffalo, New York · 12 Feb 2009", "DHC-8-400", "AAR-10-01", "Inappropriate response to the stick shaker, consistent with startle and confusion (CRM-06)"],
        ["San Francisco, California · 6 Jul 2013", "B777-200ER", "AAR-14-01", "Unintended deactivation of automatic airspeed control; automation reliance (CRM-11)"],
      ],
    },
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_14_VIDEOS: MccVideoInsert[] = [
  {
    after: "14.6",
    suffix: "b",
    title: "Vídeo: los factores humanos en la organización",
    video: { youtubeId: "qAXR4FvpG0Y", title: "What the Experts say: Human Factors within an Organisation", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 385 },
  },
  {
    after: "14.11",
    suffix: "b",
    title: "Vídeo: qué significa la cultura justa (Airways NZ)",
    video: { youtubeId: "FaRZ36DyQqI", title: "What Just Culture means at Airways", channel: "Airways New Zealand", durationSeconds: 140 },
  },
  {
    after: "14.11",
    suffix: "c",
    title: "Vídeo: cultura de seguridad (CASA Australia)",
    video: { youtubeId: "TfuUQZfkqpA", title: "Human factors for pilots - Safety culture", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 991 },
  },
];

const CRM_14_SLIDES = insertVideoSlides(CRM_14_BASE_SLIDES, CRM_14_VIDEOS);

export const MCC_CRM_14: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000514",
  course_id: MCC_COURSE_ID,
  title: "CRM-14. Organización, equipos externos y casos",
  slug: "crm-14-organizacion-y-casos",
  sequence_order: 50,
  lesson_order: 50,
  min_seconds: mccLessonMinSeconds(CRM_14_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_14_SLIDES),
};

export const CRM_14_SLIDE_COUNT = CRM_14_SLIDES.length;
