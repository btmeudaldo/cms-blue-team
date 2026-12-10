/**
 * CRM-10 — Personalidad, actitudes, autoevaluación y cultura. Anexo 10 §2.2.1 Día 1 (tripulante a, c, d) y Día 2 h.
 *
 * Fuentes:
 * - CAA CAP 737 (2.ª ed., feb. 2023), cap. 12 «Personality and cultural differences» («Knowledge» y «Application of
 *   knowledge»; se omiten «Application to Training» y «Competencies») y cap. 17 «Competency Based Training and
 *   Assessment» (sección B1, para pilotos y formadores).
 * - FAA-H-8083-25C, Pilot’s Handbook of Aeronautical Knowledge, cap. 2 «Aeronautical Decision-Making»: actitudes
 *   peligrosas y sus antídotos, trampas operacionales e IMSAFE (dominio público). Cubre la autoevaluación (Día 1 d).
 * Competencias más relacionadas (CAP 737): C2, C5. Objetivos EASA 100 KSA: 100 01 00 00 (personality, attitudes,
 * culture), 100 02 02 00 (leadership and teamwork).
 * Los ejemplos culturales que el CAP 737 cita con nombre de aerolínea se muestran sin él, entre corchetes.
 * Vídeos: Air Safety Institute «Accident Case Study: Hazardous Attitudes» (10.9b), CAA International e IATA sobre CBTA
 * (10.12b, 10.12c).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · CRM-10";
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;
const phak = (sections: string) => `Source: FAA-H-8083-25C (PHAK) ch. 2 Aeronautical Decision-Making, ${sections} (public domain)`;

const CRM_10_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-10.1: Personality and culture",
    eyebrow: EYEBROW,
    title: "10.1 Personalidad y cultura",
    subtitle: "CAP 737 · Chapter 12 - Personality and cultural differences",
    leftPct: 50,
    leftTitle: "EVERYONE IS DIFFERENT",
    rightTitle: "PERSONALITY: EYSENCK (1970)",
    sourceRef: src("ch. 12 Knowledge - Personality (pp. 140–141) | C2, C5 | KSA 100 01 00 00"),
    cards: [
      {
        heading: "Stable and permanent differences",
        paragraph:
          "It is obvious to point out that everyone is different; some people seem to behave or perform in different ways to others. Although some observable differences are due to situations that people find themselves in rather than personal traits, there are still clearly more stable and permanent differences that exist between people. What is sometimes not obvious is how much of these differences are due to individual personality traits and how much are inherited from the culture that the person developed in.",
      },
      {
        heading: "Personality and culture",
        paragraph:
          "The easiest way to consider the difference between personality and culture is to appreciate that personality differences are the characteristics of an individual within their own national group, whereas cultural factors are the characteristics of people that are common to their national culture (but may be quite different from people of other cultures). It is clear that complete separation of personality and cultural factors is impossible; personalities are almost certainly influenced by culture, and vice-versa.",
      },
    ],
    rightCards: [
      {
        heading: "Two major factors: E and N",
        paragraph:
          "Eysenck (1970) developed an approach to personality involving two major factors: neuroticism-stable (denoted by the letter N), and the introversion-extraversion continuum, (known by the letter E). Extraverts are said to be impulsive and sociable, introverts are more withdrawn and cautious.",
      },
      {
        heading: "Neuroticism",
        paragraph:
          "A low neuroticism personality is one of an emotionally stable person, whereas a high-neuroticism person will worry and get upset easily. High neuroticism is also called high trait anxiety, meaning that high anxiety is a personal trait of that person, as opposed to state anxiety, which is a transient state of anxiety present in anyone at any time.",
      },
      {
        heading: "EPI",
        paragraph:
          "Eysenck deemed the two factors (E and N) to be unrelated (independent). The Eysenck personality inventory (EPI) produces a score on these factors and is widely used even today.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-10.2: The big five and personality tests in CRM",
    eyebrow: EYEBROW,
    title: "10.2 Los «cinco grandes» y los tests de personalidad",
    subtitle: "CAP 737 · Chapter 12 - Personality",
    leftPct: 50,
    leftTitle: "‘THE BIG FIVE’",
    rightTitle: "PERSONALITY IN EARLY CRM TRAINING",
    sourceRef: src("ch. 12 Knowledge - Personality; Application of knowledge (pp. 141–143)"),
    cards: [
      {
        heading: "OCEAN",
        paragraph:
          "In addition to these two main factors, three others are commonly added to create ‘the big five’. These are agreeableness (A), conscientiousness (C), and openness to experience (O). In order to obtain a measure on these five dimensions, tests such as OCEAN (openness to experience, conscientiousness, extraversion, agreeableness and neuroticism; Collis 1997) are used. The ‘big-five’ personality factors are seen across most modern approaches to personality, even if not specifically labelled as such.",
      },
      {
        heading: "16 PF and MBTI",
        paragraph:
          "Many other approaches to personality exist, and many other personality inventories are in use. Two well-known examples are Cattell’s 16 PF (16 personality factors) and the Myers Briggs Type Indicator (MBTI). Both are used often in selection and job-related personality assessments. All such tests rely on participant self-reporting or answering of questions. The validity and application of such personality tests is still debated.",
      },
    ],
    rightCards: [
      {
        heading: "Borrowed from management training",
        paragraph:
          "Early CRM training often focused upon pilots’ personalities. The main idea was that by recognizing personality traits (themselves and others) crews could work better as teams, and social skills such as communication and leadership could account for the personalities of the crewmembers.",
      },
      {
        heading: "A practice that has reduced markedly",
        bullets: [
          "Firstly, pilots (like many people) are not always comfortable openly discussing their apparent personality traits and the relationship of these to their professional duties.",
          "Secondly, pilots often infer (sometimes rightly) that the implication in such training is that some of them have the wrong personality and should change it.",
          "Thirdly, evidence that personality relates to accidents is not strong, regardless of the field of study.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-10.3: Personality and accidents",
    eyebrow: EYEBROW,
    title: "10.3 Personalidad y accidentes",
    subtitle: "CAP 737 · Chapter 12 - Application of knowledge",
    leftPct: 50,
    leftTitle: "THE EVIDENCE",
    rightTitle: "A PROFESSIONAL CULTURE",
    sourceRef: src("ch. 12 Application of knowledge (p. 143)"),
    cards: [
      {
        heading: "Weak associations",
        paragraph:
          "A meta-analysis of personality and accidents in high-risk occupations by Robertson and Clarke (2002) concluded that accidents were slightly associated with personality traits such as openness, low agreeableness and low conscientiousness. However Cellar et al. (2000) had found only limited evidence that agreeableness was associated negatively with vehicular accidents, and Salgado (2002) found no reliable association between any personality factors and accident rates.",
      },
      {
        heading: "No ‘accident-prone’ personality",
        paragraph:
          "Sanders et al. (1976) found that individual differences in personality characteristics of the aviators prevent consistent identification of traits associated with pilot-error groups. Although there does appear to be some association between personality and accidents, it is unlikely that a single ‘accident-prone’ personality exists (Sümer 2003; Farmer 1984).",
      },
    ],
    rightCards: [
      {
        heading: "Measuring pilot performance",
        paragraph:
          "Various scientific studies have found debatable correlations between personality factors and pilot performance, or cultural differences and pilot performance. One of the biggest problems is defining pilot performance in a way that can be measured and statistically compared to personality or cultural factors.",
      },
      {
        heading: "Emotionally stable, non-impulsive, agreeable but assertive",
        paragraph:
          "In general, it is agreed that commercial pilots’ personalities should be emotionally stable, non-impulsive, agreeable but assertive, and that cultural differences should be appreciated by all crew-members, and where possible substituted for a professional culture.",
      },
      {
        heading: "Operational safety culture",
        paragraph:
          "The emphasis on operational safety culture can be seen as an attempt to supersede the problems of other forms of culture and personality traits with an optimal culture that applies to aviation professionals.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-10.4: Cultural differences",
    eyebrow: EYEBROW,
    title: "10.4 Diferencias culturales",
    subtitle: "CAP 737 · Chapter 12 - Cultural differences",
    leftPct: 50,
    leftTitle: "NATIONAL AND CULTURAL BACKGROUND",
    rightTitle: "DEFINING CULTURE",
    sourceRef: src("ch. 12 Knowledge - Cultural differences (pp. 141–142)"),
    cards: [
      {
        heading: "Different ways of acting and behaving",
        paragraph:
          "The way that people behave, think and interact towards each other generally, as well as what motivates them, will be partly a factor of their national and cultural background. People who have grown up in different countries will have experienced different general ways of acting and behaving, particularly in social situations. They will also have developed different values.",
      },
      {
        heading: "Polite or impolite",
        paragraph:
          "A person might act in ways that are deemed polite in one country, but are perceived as impolite in another. For example, one culture may value subordinates speaking up, whereas another culture may value subordinates who obey their superiors unquestioningly. The latter might perceive a subordinate who points out a concern as being impolite, aggressive or disruptive.",
      },
    ],
    rightCards: [
      {
        heading: "Hofstede",
        paragraph:
          "Culture of any kind is notoriously difficult to define, or even to explain. Perhaps the best known figure in the area, Professor Geert Hofstede, defines it as “the collective programming of the mind distinguishing the members of one group or category of people from others” (Hofstede 2014). One can see the difficulty of producing a simple definition.",
      },
      {
        heading: "Our own cultural traits",
        paragraph:
          "It is not easy for people to recognize their own cultural traits because those traits are such an integral part of their personalities, and unlike personality traits they are reflected in most people around them (i.e. from a similar culture or country) and therefore do not stand out.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-10.5: Hofstede's cultural dimensions",
    eyebrow: EYEBROW,
    title: "10.5 Las dimensiones culturales de Hofstede",
    subtitle: "CAP 737 · Chapter 12 - Cultural differences (Hofstede 2014)",
    leftPct: 34,
    leftTitle: "THE CLASSIC HOFSTEDE MODEL",
    rightTitle: "CULTURAL DIMENSIONS",
    sourceRef: src("ch. 12 Knowledge - Cultural differences (pp. 141–142)"),
    cards: [
      {
        heading: "Four major elements",
        paragraph: "The classic Hofstede model describes four major cultural elements (dimensions) that can vary between different cultures.",
      },
      {
        heading: "Two further dimensions",
        paragraph: "Hofstede accepts two further dimensions added later by Michael Bond and Michael Minkov respectively: Long term Orientation (LTO) and Indulgence V Restraint (IND).",
      },
    ],
    rightTable: {
      headers: ["Dimension", "Description"],
      rows: [
        [
          "<strong>Power Distance (PDI)</strong>",
          "The acceptance (by less powerful members of the society) of the amount of power held by higher group individuals. Some societies are comfortable with large inequalities of power between individuals, whereas others are not.",
        ],
        [
          "<strong>Individualism versus Collectivism (IDV)</strong>",
          "The difference between the value put on individual needs and the value put on group (team) needs. Western societies are often observed to be high in terms of individualism.",
        ],
        [
          "<strong>Masculinity versus Femininity (MAS)</strong>",
          "A masculine society is one that values factors such as assertive and materialism, whereas feminine societies are more submissive and cooperative.",
        ],
        ["<strong>Uncertainty Avoidance (UAI)</strong>", "The extent to which people avoid uncertain and ambiguous situations."],
        [
          "<strong>Long term Orientation (LTO)</strong>",
          "Short term thinking values tradition and current norms, whereas long term thinking adapts tradition and is concerned with thrift, saving and investment.",
        ],
        ["<strong>Indulgence V Restraint (IND)</strong>", "How much a society accepts free gratification, or suppresses such gratification for wider or longer term aims."],
      ],
    },
  },
  {
    comment: "SLIDE CRM-10.6: National culture and CRM",
    eyebrow: EYEBROW,
    title: "10.6 Cultura nacional y CRM",
    subtitle: "CAP 737 · Chapter 12 - Application of knowledge",
    leftPct: 50,
    leftTitle: "CULTURE AND ACCIDENTS",
    rightTitle: "WHEN CRM CLASHES WITH NATIONAL CULTURE",
    sourceRef: src("ch. 12 Application of knowledge (pp. 143–144) | KSA 100 01 00 00"),
    cards: [
      {
        heading: "Accident rates vary among nations",
        paragraph:
          "Whereas it is clear that accident rates vary among nations (particularly between the developed and developing world) it is not obvious to what extent those accident rates are influenced by cultural differences. Nevertheless some researchers have made convincing arguments attributing cultural dimensions to accidents.",
      },
      {
        heading: "Two examples",
        bullets: [
          "One example is argued by Helmr[e]ich (1994) to be [a] Boeing 707 that ran out of fuel approaching John F Kennedy Airport (the criticality of the fuel emergency was not communicated).",
          "Another, argued by Westrum and Adamski (1999) is [a] runway overrun in which there was disagreement between the [pilots of two different nationalities].",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Redefining the operating culture",
        paragraph:
          "A large part of CRM training attempts to redefine the operating culture, and where this directly clashes with national culture, CRM has been slow to gain acceptance, or has been rejected. An obvious example is assertiveness of junior flight crew regarding safety critical information.",
      },
      {
        heading: "Assertive junior pilots",
        paragraph:
          "This was accepted relatively easily by Western cultures because it was quite closely aligned to elements within their national cultures (e.g. more ‘individualistic’ and lower ‘power-distance’). However the idea of assertive junior pilots directly clashes with some Eastern cultures, where it is seen as anything from impolite to dangerous. To go against cultural norms can be very damaging to a working dynamic, and lead to a less functional (and possibly less safe) environment.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-10.7: Hazardous attitudes and antidotes",
    eyebrow: EYEBROW,
    title: "10.7 Actitudes peligrosas y sus antídotos",
    subtitle: "FAA PHAK · Chapter 2 - Hazardous Attitudes and Antidotes",
    leftPct: 50,
    leftTitle: "ATTITUDE AFFECTS THE QUALITY OF DECISIONS",
    rightTitle: "FIGURE 2-4. THE FIVE HAZARDOUS ATTITUDES",
    sourceRef: phak("Hazardous Attitudes and Antidotes, Figure 2-4 (p. 2-5) | KSA 100 02 02 00"),
    cards: [
      {
        heading: "Fit to fly",
        paragraph:
          "Being fit to fly depends on more than just a pilot’s physical condition and recent experience. For example, attitude affects the quality of decisions. Attitude is a motivational predisposition to respond to people, situations, or events in a given manner. Studies have identified five hazardous attitudes that can interfere with the ability to make sound decisions and exercise authority properly: anti-authority, impulsivity, invulnerability, macho, and resignation.",
      },
      {
        heading: "Label it, then state the antidote",
        paragraph:
          "Hazardous attitudes contribute to poor pilot judgment but can be effectively counteracted by redirecting the hazardous attitude so that correct action can be taken. Recognition of hazardous thoughts is the first step toward neutralizing them. After recognizing a thought as hazardous, the pilot should label it as hazardous, then state the corresponding antidote. Antidotes should be memorized for each of the hazardous attitudes so they automatically come to mind when needed.",
      },
    ],
    rightTable: {
      headers: ["Hazardous attitude", "Antidote"],
      rows: [
        ["<strong>Anti-authority</strong>: “Don’t tell me.”", "Follow the rules. They are usually right."],
        ["<strong>Impulsivity</strong>: “Do it quickly.”", "Not so fast. Think first."],
        ["<strong>Invulnerability</strong>: “It won’t happen to me.”", "It could happen to me."],
        ["<strong>Macho</strong>: “I can do it.”", "Taking chances is foolish."],
        ["<strong>Resignation</strong>: “What’s the use?”", "I’m not helpless. I can make a difference."],
      ],
    },
  },
  {
    comment: "SLIDE CRM-10.8: The five hazardous attitudes",
    eyebrow: EYEBROW,
    title: "10.8 Las cinco actitudes peligrosas",
    subtitle: "FAA PHAK · Figure 2-4",
    leftPct: 50,
    leftTitle: "ANTI-AUTHORITY, IMPULSIVITY, INVULNERABILITY",
    rightTitle: "MACHO, RESIGNATION",
    sourceRef: phak("Figure 2-4 (p. 2-5)"),
    cards: [
      {
        heading: "Anti-authority: “Don’t tell me.”",
        paragraph:
          "This attitude is found in people who do not like anyone telling them what to do. In a sense, they are saying, “No one can tell me what to do.” They may be resentful of having someone tell them what to do or may regard rules, regulations, and procedures as silly or unnecessary. However, it is always your prerogative to question authority if you feel it is in error.",
      },
      {
        heading: "Impulsivity: “Do it quickly.”",
        paragraph:
          "This is the attitude of people who frequently feel the need to do something, anything, immediately. They do not stop to think about what they are about to do, they do not select the best alternative, and they do the first thing that comes to mind.",
      },
      {
        heading: "Invulnerability: “It won’t happen to me.”",
        paragraph:
          "Many people falsely believe that accidents happen to others, but never to them. They know accidents can happen, and they know that anyone can be affected. However, they never really feel or believe that they will be personally involved. Pilots who think this way are more likely to take chances and increase risk.",
      },
    ],
    rightCards: [
      {
        heading: "Macho: “I can do it.”",
        paragraph:
          "Pilots who are always trying to prove that they are better than anyone else think, “I can do it—I'll show them.” Pilots with this type of attitude will try to prove themselves by taking risks in order to impress others. While this pattern is thought to be a male characteristic, women are equally susceptible.",
      },
      {
        heading: "Resignation: “What’s the use?”",
        paragraph:
          "Pilots who think, “What’s the use?” do not see themselves as being able to make a great deal of difference in what happens to them. When things go well, the pilot is apt to think that it is good luck. When things go badly, the pilot may feel that someone is out to get them or attribute it to bad luck. The pilot will leave the action to others, for better or worse. Sometimes, such pilots will even go along with unreasonable requests just to be a \"nice guy.\"",
      },
    ],
  },
  {
    comment: "SLIDE CRM-10.9: Operational pitfalls",
    eyebrow: EYEBROW,
    title: "10.9 Trampas operacionales",
    subtitle: "FAA PHAK · Figure 2-15. Typical operational pitfalls requiring pilot awareness",
    leftPct: 50,
    leftTitle: "CLASSIC BEHAVIORAL TRAPS",
    rightTitle: "OPERATIONAL PITFALLS",
    sourceRef: phak("Operational Pitfalls, Figure 2-15 (pp. 2-21–2-22)"),
    cards: [
      {
        heading: "Experience brings its own traps",
        paragraph:
          "Although more experienced pilots are likely to make more automatic decisions, there are tendencies or operational pitfalls that come with the development of pilot experience. These are classic behavioral traps into which pilots have been known to fall. More experienced pilots, as a rule, try to complete a flight as planned, please passengers, and meet schedules. The desire to meet these goals can have an adverse effect on safety and contribute to an unrealistic assessment of piloting skills.",
      },
      {
        heading: "Peer pressure",
        paragraph: "Poor decision-making may be based upon an emotional response to peers, rather than evaluating a situation objectively.",
      },
      {
        heading: "Mindset",
        paragraph: "A pilot displays mind set through an inability to recognize and cope with changes in a given situation.",
      },
    ],
    rightCards: [
      {
        heading: "Get-there-itis",
        paragraph: "This disposition impairs pilot judgment through a fixation on the original goal or destination, combined with a disregard for any alternative course of action.",
      },
      {
        heading: "Getting behind the aircraft",
        paragraph:
          "This pitfall can be caused by allowing events or the situation to control pilot actions. A constant state of surprise at what happens next may be exhibited when the pilot is getting behind the aircraft.",
      },
      {
        heading: "Operating without adequate fuel reserves",
        paragraph: "Ignoring minimum fuel reserve requirements is generally the result of overconfidence, lack of flight planning, or disregarding applicable regulations.",
      },
      {
        heading: "Neglect of flight planning, preflight inspections, and checklists",
        paragraph: "A pilot may rely on short- and long-term memory, regular flying skills, and familiar routes instead of established procedures and published checklists.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-10.10: Self-assessment - IMSAFE",
    eyebrow: EYEBROW,
    title: "10.10 Autoevaluación: IMSAFE",
    subtitle: "FAA PHAK · Chapter 2 - Assessing Risk, Mitigating Risk",
    leftPct: 50,
    leftTitle: "THE PILOT AS HIS OR HER OWN QUALITY CONTROL",
    rightTitle: "THE IMSAFE CHECKLIST",
    sourceRef: phak("Assessing Risk, Mitigating Risk (pp. 2-6, 2-8) | NOTE: Regulation (EU) 2018/1042 amending Reg. (EU) 965/2012 - CAT.GEN.MPA.100(c)(1), ARO.RAMP.106"),
    cards: [
      {
        heading: "Denying personal limitations",
        paragraph:
          "For the single pilot, assessing risk is not as simple as it sounds. For example, the pilot acts as his or her own quality control in making decisions. If a fatigued pilot who has flown 16 hours is asked if he or she is too tired to continue flying, the answer may be “no.” Most pilots are goal oriented and when asked to accept a flight, there is a tendency to deny personal limitations while adding weight to issues not germane to the mission.",
      },
      {
        heading: "Learning from accident reports",
        paragraph:
          "Examining National Transportation Safety Board (NTSB) reports and other accident research can help a pilot learn to assess risk more effectively.",
      },
    ],
    rightCards: [
      {
        heading: "Physical and mental readiness for flying",
        bullets: [
          "<strong>Illness</strong>—Am I sick? Illness is an obvious pilot risk.",
          "<strong>Medication</strong>—Am I taking any medicines that might affect my judgment or make me drowsy?",
          "<strong>Stress</strong>—Am I under psychological pressure from the job? Do I have money, health, or family problems? Stress causes concentration and performance problems.",
          "<strong>Alcohol</strong>—Have I been drinking within 8 hours? Within 24 hours? Alcohol also renders a pilot more susceptible to disorientation and hypoxia.",
          "<strong>Fatigue</strong>—Am I tired and not adequately rested? Fatigue continues to be one of the most insidious hazards to flight safety, as it may not be apparent to a pilot until serious errors are made.",
          "<strong>Emotion</strong>—Am I emotionally upset?",
        ],
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "EASA: crew members shall not perform duties on an aircraft “when under the influence of psychoactive substances or when unfit due to injury, fatigue, medication, sickness or other similar causes” (CAT.GEN.MPA.100(c)(1)). The competent authority shall carry out alcohol testing on flight and cabin crew (ARO.RAMP.106). Apply the alcohol limits and times stated in your operator’s OM-A.",
    },
  },
  {
    comment: "SLIDE CRM-10.11: Competency-based training and assessment",
    eyebrow: EYEBROW,
    title: "10.11 Formación y evaluación por competencias (CBTA)",
    subtitle: "CAP 737 · Chapter 17 - Competency Based Training and Assessment",
    leftPct: 50,
    leftTitle: "BACKGROUND",
    rightTitle: "COMPETENCIES AND OBSERVABLE BEHAVIOURS",
    sourceRef: src("ch. 17 Competency Based Training and Assessment - Background; Essential discussion of CBTA usage and limitations (pp. 190–191)"),
    cards: [
      {
        heading: "A single framework",
        paragraph:
          "Increasing numbers of airlines and operators are now using competency-based-training and assessment (CBTA). CBTA attempts to bring together technical and non-technical skills training and assessment into a single framework, so that pilots can be assessed on a single set of ‘competencies’.",
      },
      {
        heading: "IATA definition",
        paragraph:
          "IATA defines a competency as: “A dimension of human performance that is used to reliably predict successful performance on the job. A competency is manifested and observed through behaviours that mobilize the relevant knowledge, skills and attitudes to carry out activities or tasks under specified conditions” (IATA 2021)",
      },
      {
        heading: "Integration of human factors",
        paragraph:
          "The move towards CBTA can be said to be a further step in the integration of human factors into technical training and assessment. [...] [T]he main human factors related competencies are drawn directly from previous non-technical skills assessment frameworks (such as NOTECHS [...]) [...].",
      },
    ],
    rightCards: [
      {
        heading: "Fewer than 10 competencies",
        paragraph:
          "Most current competency-based systems are very similar to each other and have fewer than 10 overall competencies. Each of these competencies is further de-composed into a set of ‘observable behaviours’ (also referred to as ‘performance indicators’, ‘behavioural markers’, etc depending upon the CBTA system).",
      },
      {
        heading: "Observable behaviours",
        paragraph:
          "Each of these ‘observable behaviours’ consists of a short statement describing a behaviour that maps onto their overall competency. The use of ‘observable behaviours’ to help observe specific areas of performance is a familiar feature of the behavioural marker systems in past and present use.",
      },
      {
        heading: "Flexibility",
        paragraph:
          "CBTA systems can make training and assessment more flexible and allow trainers to use their expertise more freely within a structured and standardised framework. CBTA can help trainers focus on the way a task is being performed, rather than just the outcomes. CBTA also helps to standardise language and concepts, providing a framework for communicating and explaining performance elements between the trainer and candidates.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-10.12: CBTA usage and limitations",
    eyebrow: EYEBROW,
    title: "10.12 CBTA: uso y limitaciones",
    subtitle: "CAP 737 · Chapter 17 - Essential discussion of CBTA usage and limitations",
    leftPct: 50,
    leftTitle: "EXPERTISE BEFORE FRAMEWORK",
    rightTitle: "OBSERVABLE PERFORMANCE",
    sourceRef: src("ch. 17 Essential discussion of CBTA usage and limitations (pp. 190–191)"),
    cards: [
      {
        heading: "Not a form of expertise in themselves",
        paragraph:
          "However, like all training systems, CBTA needs instructor expertise more than instructors need the CBTA framework. CBTA systems are not a form of expertise in themselves. Indeed, the competencies were imported from previous ideas and concepts (such as ‘situation awareness, workload management and decision making) which evolved alongside instructor expertise, over many decades. [...]",
      },
      {
        heading: "Conclusion",
        paragraph:
          "In conclusion, whereas CBTA systems can help frame and support training and assessment, they should not be over-relied upon in their detail and should not restrict or supersede instructor expertise. Instructor expertise remains the key to high quality training and assessment and will be the key to successful use of CBTA. [...]",
      },
    ],
    rightCards: [
      {
        heading: "Not everything is readily observable",
        paragraph:
          "The reliance on overtly observable performance for assessment has advantages but can also be a weakness of CBTA (and previous systems). Exhaustive-looking lists of observable indicators imply that all elements of pilot performance are readily observable, and captured within the system. This is clearly not the case, and instructor expertise is still required to draw out less overt problems and training points. [...]",
      },
      {
        heading: "Reliability is not validity",
        paragraph:
          "[...] Much focus is put on inter-rater reliability in CBTA, and it is often erroneously stated that inter-rater reliability is a measure of validity (i.e. the extent to which CBTA output reflects pilot performance and competence on the task being assessed). This is not true. High inter-rater reliability only shows that a system is being used consistently, it does not indicate that that system is valid, or even being used well. Indeed, it can mean the opposite.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_10_VIDEOS: MccVideoInsert[] = [
  {
    after: "10.9",
    suffix: "b",
    title: "Vídeo: caso de estudio sobre actitudes peligrosas",
    video: { youtubeId: "MBL1iy0V9VM", title: "Accident Case Study: Hazardous Attitudes", channel: "Air Safety Institute", durationSeconds: 586 },
  },
  {
    after: "10.12",
    suffix: "b",
    title: "Vídeo: CBTA explicado en 2 minutos (CAA International)",
    video: { youtubeId: "pKNDwzZS6r8", title: "Competency-Based Training and Assessment (CBTA) in Aviation", channel: "CAA International", durationSeconds: 129 },
  },
  {
    after: "10.12",
    suffix: "c",
    title: "Vídeo: CBTA para tripulaciones de vuelo (IATA)",
    video: { youtubeId: "ijX0_xdpvLc", title: "IATA Competency-Based Training & Assessment – Flight Crew Training", channel: "IATAtv", durationSeconds: 113 },
  },
];

const CRM_10_SLIDES = insertVideoSlides(CRM_10_BASE_SLIDES, CRM_10_VIDEOS);

export const MCC_CRM_10: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000510",
  course_id: MCC_COURSE_ID,
  title: "CRM-10. Personalidad, actitudes y cultura",
  slug: "crm-10-personalidad-actitudes-cultura",
  sequence_order: 46,
  lesson_order: 46,
  min_seconds: mccLessonMinSeconds(CRM_10_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_10_SLIDES),
};

export const CRM_10_SLIDE_COUNT = CRM_10_SLIDES.length;
