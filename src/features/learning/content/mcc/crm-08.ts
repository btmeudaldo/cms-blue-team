/**
 * CRM-08 — Toma de decisiones. Anexo 10 §2.2.1 Día 2 (tripulación e: toma de decisiones).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 9 «Decision Making»: decisiones analíticas, mecanismos rápidos y atajos,
 * y decisiones muy rápidas (RPD), partes «Knowledge» y «Application». Se omiten «Application to Training» y
 * «Competencies» (para el instructor). Sin nombres de aerolínea (casos de San Diego 1978 y Tenerife 1977 por lugar y año).
 * Competencias más relacionadas (CAP 737): C5, C6. Objetivos EASA 100 KSA: 100 02 03 00 (problem solving and decision-making).
 * Caso real (8.14): NTSB AAR-10-03, A320 en el río Hudson (2009), dominio público; sin nombre del operador.
 * Figuras: CAP 737 figuras 12 y 14. Vídeos: CASA Australia «Decision making» (8.6b) y NTSB (8.14b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · CRM-08";

/** Versión de caché de las figuras del bloque CRM. */
const IMG_VERSION = 1795900001;
const cap = (name: string) => `${IMG_BASE}/crm_cap737_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_08_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-08.1: A continuum of decision types",
    eyebrow: EYEBROW,
    title: "8.1 A continuum of decision types",
    subtitle: "CAP 737 · Chapter 9 - Decision Making",
    leftPct: 50,
    leftTitle: "SIMPLE CONTINUUM FOR DECISION TYPES (FIG 11)",
    rightTitle: "THE BRAIN TRIES TO SHORTEN DECISIONS",
    sourceRef: src("ch. 9 Introduction (p. 97) | C5, C6"),
    cards: [
      {
        heading: "From left to right",
        bullets: [
          "<strong>Analytical decisions</strong> (long, effortful): an effortful logical process that is mainly conscious processing.",
          "<strong>Quicker decisions</strong> assisted by shortcuts: time and effort are saved by using various unconscious short-cuts; this is usually a mix of conscious and unconscious decision mechanisms.",
          "<strong>Intuitive decisions</strong> (quick, effortless): decisions are made by what ‘feels’ right at that moment.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Less time, less attention",
        paragraph:
          "Consider a simple continuum of different decision processes. From left to right, less time is used and less attention is required (less mental effort) overall. When simplified, most types of decision-making sit on this line. The brain tries to shorten decisions whenever possible.",
      },
      {
        heading: "Not a scientific finding",
        paragraph:
          "It must be stressed that the continuum is not a scientific finding, but a highly simplified overview of the enormous field of decision-making theory, created for the practitioner.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.2: Analytical decision making - method 1",
    eyebrow: EYEBROW,
    title: "8.2 Analytical decision making",
    subtitle: "CAP 737 · Figure 12. Analytical decision matrix of Jessie’s perceptions",
    leftPct: 52,
    leftTitle: "KNOWLEDGE – ANALYTICAL DECISION MAKING",
    rightTitle: "FIGURE 12",
    image: cap("decision_method1"),
    imageAlt: "Notebook with the negatives and positives of three options (Alex, Brooks and Casey)",
    sourceRef: src("ch. 9 Knowledge - analytical decision making, Figure 12 (pp. 98–99)"),
    cards: [
      {
        heading: "The ideal objective choice",
        paragraph:
          "Consciously working through information in an attempt to make the ideal objective choice is known as ‘analytical decision making’. In theory, a perfect analytical decision is based on an objective evaluation of all relevant information and potential options available. However, attempting to make decisions in this way is cognitively challenging, uses a lot of time and attention, and generates workload.",
      },
      {
        heading: "A non-aviation example",
        paragraph:
          "After several failed relationships, Jessie has decided to try a ‘rational’ method to choose the next date [...]. There are three options for possible dates (Alex, Brooks and Casey) and Jessie decides to compare the positive and negative factors of each by entering them in a notebook. [...] Jessie [...] decides to create a score for each potential date option by subtracting the number of negative points from the number of positive points (call this method 1). In this case Jessie will choose Brooks.",
      },
      {
        heading: "The scale of each element",
        paragraph: "Although this method appears objective at first, it becomes obvious to Jessie that it fails to account for the scale of each element; e.g. is poor dress-sense worse than love of football? If so, by how much?",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.3: Analytical decision making - methods 2 and 3",
    eyebrow: EYEBROW,
    title: "8.3 Dimensions, weightings and review",
    subtitle: "CAP 737 · Figure 14. Method 3. Scores on all dimensions weighted and summed",
    leftPct: 54,
    leftTitle: "DECISION DIMENSIONS",
    rightTitle: "FIGURE 14",
    image: cap("decision_method3"),
    imageAlt: "Notebook with six dimensions, their weighting and the weighted scores of the three options: totals 23, 23 and 27",
    sourceRef: src("ch. 9 Knowledge - analytical decision making, Figure 14 (pp. 99–101)"),
    cards: [
      {
        heading: "Methods 2 and 3",
        paragraph:
          "[...] Jessie decides instead to score each potential date across a set of identical dimensions and compare each total [...]. Jessie values a sense of humour more than wealth, and yet the method values these equally. To account for this problem, Jessie assigns a general weighting to each dimension, by which to multiply each score [...]. Casey wins for the first time, mainly by scoring highest on dimensions that Jessie has valued (weighted) as important.",
      },
      {
        heading: "A missed dimension",
        paragraph:
          "Just before picking up the phone to call Casey, Jessie quickly reviews the decision and realizes an omission. Keen to settle into a permanent long-term relationship and have a family, Jessie does not know which of the dates is similarly matched in that respect. After phoning a friend, Jessie discovers that Casey is not looking for the same thing.",
      },
    ],
    rightCards: [
      {
        heading: "Pitfalls",
        paragraph:
          "Trying to directly compare positive and negative attributes of the alternatives will always be highly subjective and prone to difficulty, as shown in method 1. Generating dimensions (method 2) may be better, but comparisons are usually problematic. Weighting dimensions resolves some of the problem (method 3) but both scores and weightings usually over-simplify the problem and miss potentially important subtleties. There is also the risk of missing important dimensions (as in the example). Reviewing a decision of this sort is sensible.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.4: Application - analytical decisions in flight and decision aids",
    eyebrow: EYEBROW,
    title: "8.4 Application: analytical decisions in flight",
    subtitle: "CAP 737 · Application of knowledge – Analytical Decision Making",
    leftPct: 50,
    leftTitle: "WHEN ANALYTICAL DECISIONS ARE ATTEMPTED",
    rightTitle: "DECISION AIDS (ACRONYMS)",
    sourceRef: src("ch. 9 Application of knowledge – Analytical Decision Making (pp. 101–102) | KSA 100 02 03 00 (04)"),
    cards: [
      {
        heading: "Novel and/or complex situations",
        paragraph:
          "In aviation, the most likely occasions when analytical decision processes are attempted are novel and/or complex situations, and when time is available. Predictable circumstances are usually trained for and/or proceduralised, so most inflight decisions are rule-based or well-practiced. Hence analytical types of decisions in flight are generally only used in response to an unexpected, unusual, ongoing or emergency situation.",
      },
      {
        heading: "The diversion decision",
        paragraph:
          "The diversion decision (if and where to divert) is the most obvious set of inflight circumstances requiring analytical decision processes because most situations requiring diversions are varied and novel (there is no easy rule or response). Because of the inevitable novelty and complexity of divert decisions it is generally agreed that it is better for crews to consider and discuss them analytically, rather than simply act upon them intuitively.",
      },
    ],
    rightCards: [
      {
        heading: "GRADE, DODAR, DESIDE, FOR-DEC, SHOR",
        paragraph:
          "Decision acronyms are as close as the industry has got to proceduralising the analytical decision process. Each letter stands for a step in the decision process, e.g. DESIDE: Detect, Estimate, Set Safe Objectives, Identify, Do, Evaluate. Such aids work by giving a structure to an analytical decision process, encouraging pilots to use a systematic process and avoid shortcuts that can lead to error. Such tools aim to help structure the decision process, but do not make the decision.",
      },
      {
        heading: "Mixed evidence",
        paragraph:
          "Research evidence around use of such decision aids is mixed. Li and Harris (2006, 2008) found improvement in the quality of pilots’ situational assessment and risk management when using aids, but at the expense of speed. Jarvis (2007) found no strong evidence that using decision aids (specifically FORDEC and DESIDE) made a positive impact upon general aviation pilots’ decision outcomes when continuing towards unplanned IMC conditions.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.5: Application - time available (T-DODAR)",
    eyebrow: EYEBROW,
    title: "8.5 Application: time available",
    subtitle: "CAP 737 · Application of knowledge – Analytical Decision Making",
    leftPct: 50,
    leftTitle: "ONLY IF TIME ALLOWS",
    rightTitle: "‘T’ FOR TIME",
    sourceRef: src("ch. 9 Application of knowledge – Analytical Decision Making (pp. 102–103)"),
    cards: [
      {
        heading: "Unsuited without time",
        paragraph:
          "Decision aids are designed for novel situations where time and information are clear. In general, analytical decision methods are unsuited to situations where there is insufficient time to make full use of them. In some situations, using analytical decision processes may even be worse than allowing the brain to deploy its normal shortcut tactics or rely on intuition.",
      },
      {
        heading: "The key point",
        paragraph:
          "Analytical or acronym-aided decisions should only be attempted if time allows, or if the crew needs a structure or rule-base to revert to normal functioning in times of stress or high workload around unexpected events.",
      },
      {
        heading: "Everyday decisions",
        paragraph:
          "In most everyday situations humans do not use analytical methods of decision making, and nor could they. A pilot may make several decisions every minute in normal operation. Repeatable decisions of this kind do not require the depth of analysis given to analytical decision techniques.",
      },
    ],
    rightCards: [
      {
        heading: "T-DODAR",
        paragraph:
          "Several airlines add a ‘T’ prefix to their decision acronym (T-DODAR). The T stands for ‘time’ and reminds pilots to consider time-criticality and time available before running the decision process. This is effectively a pre-decision point asking the question ‘is there time to run through a DODAR supporting analytical decision?’",
      },
      {
        heading: "A moment well spent",
        paragraph:
          "In rare time-critical cases, this can usefully support rejection of an aided decision process (e.g. where it becomes clear that the time spent running the process would be likely to worsen the situation regardless of the outcome). At other times it can help to set boundaries on the decision time (e.g. where there is fuel criticality or worsening weather). There are situations in which spending five minutes making a decision is itself the worse possible option. Equally, it is best not to rush things when time is available. Encouraging pilots to briefly consider the time available to them before determining how best to proceed is usually a moment well spent.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.6: Application - options, dimensions and the review",
    eyebrow: EYEBROW,
    title: "8.6 Application: options, requirements and review",
    subtitle: "CAP 737 · Application of knowledge – Analytical Decision Making",
    leftPct: 50,
    leftTitle: "PROBLEMS EVEN IN OPTIMAL SITUATIONS",
    rightTitle: "A NIGHT-TIME DIVERSION · THE REVIEW",
    sourceRef: src("ch. 9 Application of knowledge – Analytical Decision Making (pp. 103–104)"),
    cards: [
      {
        heading: "Option generation",
        paragraph:
          "One common problem is option generation. In most situations there is no way for crews to systematically generate options and no way of knowing whether they have exhausted the possible alternatives.",
      },
      {
        heading: "These problems can be generalised as follows:",
        bullets: [
          "Unsystematic consideration of the options (plucking positives and negatives out of the air in response to each option) can lead to missing important dimensions that will appear obvious in hindsight.",
          "Being influenced by the ‘amount’ of good and bad points is misleading, hence the need to ‘score’ the alternatives.",
          "The amount of ‘good or bad’ still fails to account for the importance of each dimension.",
          "Missing an important decision dimension (simply because it did not come to mind).",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Starting from the options",
        paragraph:
          "Consider a night-time diversion decision with three options (A, B or C). The crew goes through the options in turn, considering the positive and negative points of each. There may be no systematic consideration of what dimensions should be considered, with the risk of missing important dimensions such as runway length, weather, or airport opening times (because these were not triggered by any particular option). When crews start their decision from the options (rather than the objectives or dimensions) they risk missing important aspects of the problem.",
      },
      {
        heading: "The review",
        paragraph:
          "There are two main reasons to review decisions after making or executing them. Firstly, when caught up in the decision process, the sheer workload means that there is a chance that even quite obvious issues (e.g. options or requirements) will be missed and hence not factored in. Secondly, if a decision is reviewed after the action has been taken then the immediate effect of the decision can be factored into a review, and other important information may come to light.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.7: Quicker decision mechanisms and shortcuts",
    eyebrow: EYEBROW,
    title: "8.7 Quicker decision mechanisms and shortcuts",
    subtitle: "CAP 737 · Knowledge – Quicker Decision Mechanisms and Shortcuts",
    leftPct: 50,
    leftTitle: "BOUNDED RATIONALITY",
    rightTitle: "NON-COMPENSATORY PROCESSES",
    sourceRef: src("ch. 9 Knowledge – Quicker Decision Mechanisms and Shortcuts (pp. 108–109)"),
    cards: [
      {
        heading: "Humans use shortcuts all the time",
        paragraph:
          "If asked the answer to 70 x 10, most people would not use the process of adding 10 together 70 times, they either retrieve the answer from long-term memory or use a shortcut such as putting a zero behind the 70. In the same way, many scientists have long believed that humans very rarely, if ever, make decisions in the way that classical (analytical) models suggest. Simon (1957) used the term ‘bounded rationality’ to suggest that humans do not have the ‘mental capacity’ to make perfectly rational decisions.",
      },
      {
        heading: "Inevitable and usually necessary",
        paragraph: "These decision mechanisms are both inevitable and usually necessary.",
      },
    ],
    rightCards: [
      {
        heading: "A small number of factors",
        paragraph:
          "Compensatory processes demand a lot of mental effort and generate mental conflict (i.e. the various elements make the decision difficult to resolve). It is much quicker and easier to use non-compensatory processes. These are not specific techniques, but processes whereby decision makers only use a small number of factors and simple criteria. For example, when making a diversion decision, rather than weighing up runway length, weather, distance, available approach type, passenger convenience, time, etc, the crew may simply decide to go to the nearest airport with sufficient runway length and weather minima.",
      },
      {
        heading: "Under high workload",
        paragraph:
          "Clearly such decisions risk choosing a non-optimal option, but they are far easier to make and save time. Under high workload, and in emergencies, analytical decision processes tend to become more non-compensatory.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.8: Mechanisms for shortening information assessment",
    eyebrow: EYEBROW,
    title: "8.8 Shortcuts in assessing information",
    subtitle: "CAP 737 · Mechanisms for shortening information assessment",
    leftPct: 50,
    leftTitle: "BIASES & SHORTCUTS",
    rightTitle: "AVAILABILITY · SMALL SAMPLES",
    sourceRef: src("ch. 9 Knowledge - Mechanisms for shortening information assessment (pp. 109–110)"),
    cards: [
      {
        heading: "Recency",
        paragraph:
          "When forming a hypothesis, the brain allows itself to be heavily influenced by information that it perceived most recently. This could also be considered to be an ‘up-to-date bias’. This bias usually has unseen and effortless benefits. Occasionally however it may lead to a more important piece of information being ignored (although this may only be obvious in hindsight).",
      },
      {
        heading: "Neglect of underlying information",
        paragraph:
          "It is easy to overlook underlying information, even though it would explain the evidence more reliably. If flight data reveal that visual approaches produce ten times more safety concerns each year than go-arounds, our first reaction is to think that visual approaches are more likely to produce events. Only when we think a little harder will we recognise that the situation is almost certainly the reverse, because more than ten times the number of visual approaches are flown than go-arounds.",
      },
    ],
    rightCards: [
      {
        heading: "Availability",
        paragraph:
          "All things being otherwise equal, information that comes to mind easily (for whatever reason) is much more likely to influence the hypothesis than other information. It is well established that when assessing risk we are influenced by the information that comes easily to mind. This is often said to be why people are unreasonably scared of flying, because air accidents have a high profile in the media, whereas safe flights are not discussed.",
      },
      {
        heading: "Accepting small samples",
        paragraph:
          "Humans are quick to extrapolate general hypotheses from only one or two repeated events or experiences. Often this is correct, but it does not account well for random chance.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.9: Mechanisms for shortening decision choices",
    eyebrow: EYEBROW,
    title: "8.9 Shortcuts in decision choices",
    subtitle: "CAP 737 · Mechanisms for shortening decision choices",
    leftPct: 50,
    leftTitle: "SATISFYCING · ANCHORING AND ADJUSTMENT",
    rightTitle: "CONFIRMATION BIAS · UNCERTAINTY",
    sourceRef: src("ch. 9 Knowledge - Mechanisms for shortening decision choices, Uncertainty (pp. 110–111)"),
    cards: [
      {
        heading: "Satisfycing",
        paragraph:
          "Simon (1957) described how in most situations people do not seek the optimal solution, just a satisfactory one (known as satisfycing). Optimising obviously takes a lot more time and effort, but importantly it may be beyond the capabilities of people in most complex situations.",
      },
      {
        heading: "Anchoring and adjustment",
        paragraph:
          "When the human brain has no easy frame of reference to provide an answer or solution it will allow itself to be influenced by anchors that it ‘knows’ consciously to be abstract, independent or have no relationship to the situation under consideration. This effect was classically shown by Kahneman and Tversky in the following way: Participants saw a random number generated by a spinning wheel. They were then asked whether they thought the percentage of African nations in the UN was smaller or larger than that number. They were then asked to guess the percentage of African nations in the United Nations. Those who had witnessed a high random number being generated gave significantly higher answers than those who had seen a low number.",
      },
    ],
    rightCards: [
      {
        heading: "Confirmation bias",
        paragraph:
          "Once humans have an answer, hypothesis, or have decided upon a response, the natural tendency is to give more weight to subsequent evidence that confirms the hypothesis, and to give less weight to evidence that conflicts with the hypothesis. The effect might be so strong as to accept confirmatory evidence and reject contrary evidence. When asked to question their own hypothesis, it is regularly found that people ask questions that attempt to confirm it.",
      },
      {
        heading: "Utility",
        paragraph:
          "Utility is the worth of an option to the decision maker, which may be different for different people. Utility drives decision making more than the absolute value of the options. Usually making a choice involves considering future states that are uncertain, so the decision maker must factor in the chance of an option being successful.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.10: Application - shortcuts on the flight deck",
    eyebrow: EYEBROW,
    title: "8.10 Application: shortcuts on the flight deck",
    subtitle: "CAP 737 · Application of Knowledge – Quicker Decision Mechanisms and shortcuts",
    leftPct: 50,
    leftTitle: "‘THE CREW JUMPED TO A CONCLUSION’",
    rightTitle: "SAN DIEGO, 1978 · CONFIRMATION BIAS",
    sourceRef: src("ch. 9 Application of Knowledge – Quicker Decision Mechanisms and shortcuts (pp. 112–113)"),
    cards: [
      {
        heading: "Recency and availability",
        paragraph:
          "A recent example occurred where crew actions led to a situation that looked like a technical failure, but unbeknown to the crew was solvable if they ran the appropriate QRH checklist. However recent and available information impacted the assessment of the problem. The captain had experienced several failures on other aircraft (increasing availability of that diagnosis) and the current aircraft had suffered a track error earlier in the sector (increasing recency of that diagnosis). This predisposed the crew to conclude that the result of a later error was a technical failure, which lead to incorrect diagnoses and a subsequent incident.",
      },
      {
        heading: "The decision review",
        paragraph:
          "There is no evidence that problems caused by shortcuts and biases are overcome just by a greater understanding that such shortcuts occur. Biases and heuristics such as recency and availability can lead to an incorrect diagnosis of a situation and confirmation biases can work against the trapping of the problem. This is why the use of frameworks, reminders and decision aids can help. The decision review is probably the most realistic countermeasure.",
      },
    ],
    rightCards: [
      {
        heading: "“Probably behind us now”",
        paragraph:
          "[...] [A] Boeing 727 [...] collided with a Cessna 172 at San Diego in 1978. On the downwind leg in visual conditions, the flight crew was visually searching for a Cessna 172 that they had previously had visual contact with. The captain[s] asked: “are we clear of that Cessna?” The replies implied that no one knew for sure, but everyone considered they should be clear, e.g. “supposed to be”. The captain then said the following: “I guess… Yeah; before we turned downwind, I saw him about one o’ clock - probably behind us now”.",
      },
      {
        heading: "Entirely normal and natural",
        paragraph:
          "The very fact that they cannot see it becomes evidence supporting the idea that it is behind them. The captain’s statement shows a rationalisation of this position using further aspects such as the earlier sighted position at one o’ clock. This is entirely normal and natural, even though in hindsight it might appear to some to be reckless.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.11: Very fast decision-making (RPD)",
    eyebrow: EYEBROW,
    title: "8.11 Very fast decision-making (RPD)",
    subtitle: "CAP 737 · Knowledge - Very fast decision-making",
    leftPct: 50,
    leftTitle: "AN ANSWER ‘COMES TO THE MIND’",
    rightTitle: "RECOGNITION-PRIMED DECISION MAKING (KLEIN 1998)",
    sourceRef: src("ch. 9 Knowledge - Very fast decision-making (p. 117)"),
    cards: [
      {
        heading: "Not a reflex",
        paragraph:
          "Some seemingly complex decisions appear to be made without the effortful process of considering options or even using shortcuts. This is different to a reflex action (i.e. ducking to avoid a thrown object). It seems that there are times when despite a situation being seemingly ambiguous or complicated, an answer ‘comes to the mind’.",
      },
      {
        heading: "Naturalistic decision-making",
        paragraph:
          "Gary Klein termed this process ‘recognition-primed decision making’ (RPD, Klein 1998) after his research in naturalistic decision-making situations. His work is well known for being carried out within real-world contexts. This means that it is not concerned with clinical laboratory tasks, but with understanding how real people (particularly experts) make critical choices in their real environments (i.e. ‘on the job’).",
      },
    ],
    rightCards: [
      {
        heading: "Serial processing of options",
        paragraph:
          "RPD is a process whereby typical situations are recognised from previous experience. The decision maker then quickly simulates the first option that comes to their mind and as long as it seems like a satisfactory response, they carry it out. If that first option is not satisfactory, then they move to another. Hence, one fundamental part of recognition-primed decisions is the serial processing of options.",
      },
      {
        heading: "Speed, not optimisation",
        paragraph:
          "If the option is satisfactory (if it seems likely to fulfil the objective) then it is acted upon, but this means that there may have been better options that were never considered. However RPDs are all about speed and workload, not optimisation.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.12: Application - RPD and situational typicality",
    eyebrow: EYEBROW,
    title: "8.12 Application: situational typicality",
    subtitle: "CAP 737 · Application of Knowledge - Very fast decision-making",
    leftPct: 50,
    leftTitle: "RECOGNITION-PRIMED DECISIONS ON THE FLIGHT DECK",
    rightTitle: "TENERIFE, 1977",
    sourceRef: src("ch. 9 Application of Knowledge - Very fast decision-making (pp. 118–119)"),
    cards: [
      {
        heading: "Most flight deck decisions",
        paragraph:
          "It is arguable that most decisions made on the flight deck could fall into the category of recognition-primed decisions. This is because both crew-members are experienced enough to base choices on past experience. Sometimes crew take RPD decisions that are inappropriate in the circumstances.",
      },
    ],
    rightCards: [
      {
        heading: "A probable example",
        paragraph:
          "The Tenerife 1977 runway collision is a probable example (although it will never be known for sure). The captain’s decision to take off was not discussed or analysed, and appears to have surprised the other crew-members. In the captain’s mind, the communications (departure clearance) probably did not feel different to a typical take off clearance, and did not therefore flag a problem. His mental model was that the runway was clear. With the perception of a clear runway and the perception that clearance had been given, he made a decision that he had made thousands of times before: to take off.",
      },
      {
        heading: "Situational ‘typicality’",
        paragraph:
          "The situational assessment (that of situational ‘typicality’) was the critical issue in terms of the decision error, not the decision choice itself (the choice was a ‘symptom’ of the situational mis-understanding).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.13: Application - bottom lines",
    eyebrow: EYEBROW,
    title: "8.13 Application: bottom lines",
    subtitle: "CAP 737 · Application of Knowledge - Very fast decision-making",
    leftPct: 46,
    leftTitle: "‘BEND THE RULES’",
    rightTitle: "SET BOTTOM LINES AND STICK TO THEM",
    sourceRef: src("ch. 9 Application of Knowledge - Very fast decision-making (pp. 118–119)"),
    cards: [
      {
        heading: "Feel acceptable at the time",
        paragraph:
          "A real-world situation can often generate a feeling (in the moment) that it should be safe enough to ‘bend the rules’ in this case. This happens when a situation has many typical features and the expert does not have the time or capacity to consider everything at that moment. If there is motive or pressure then a decision to go further than agreed becomes more likely and will appear reckless in hindsight but feel acceptable at the time. Specifically the busting of minima or agreed bottom lines can feel acceptable at the time but may be based on partial information. For this reason it is important that pilots are very cautious about allowing themselves to break planned safety limits when under pressure, or even when in seemingly normal circumstances.",
      },
    ],
    rightCards: [
      {
        heading: "Anecdote",
        paragraph:
          "As a very new commander, I taxied out at Rome with a large thunderstorm cell approaching the airfield on an otherwise clear evening. The departure queue was long and there were no reports of any wind shear. Myself and the FO agreed that if the approaching rain shafts from the very active CB were anywhere close to airfield boundary we wouldn’t go. Murphy’s law dictated that just as we became number one for departure, the rain appeared at the boundary. We declined the take-off clearance. The traffic behind was offered take off which they accepted and taxied past, along with another aircraft. I was now on PA explaining why I was unwilling to take off despite the obvious departures occurring beside us and in full view of our pax. The aircraft rolling on the runway disappeared into heavy rain. It then reappeared at about 50' over the grass! A very shaken crew reported severe wind shear at lift off and the tower commented that wind was now 50kts across the runway! They were lucky. Set bottom lines and stick to them.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-08.14: Case study - Hudson River, 15 January 2009 (NTSB AAR-10-03)",
    eyebrow: EYEBROW,
    title: "8.14 Case study: Hudson River, 15 January 2009",
    subtitle: "NTSB · Aircraft Accident Report AAR-10-03",
    leftPct: 50,
    leftTitle: "A320 · DUAL ENGINE FAILURE AFTER BIRD STRIKE",
    rightTitle: "FINDINGS",
    sourceRef: "Source: NTSB AAR-10-03 (2010), Executive Summary and Findings 12, 14, 15, 17, 19 (public domain) | KSA 100 02 03 00 (04)",
    cards: [
      {
        heading: "Summary",
        paragraph:
          "On January 15, 2009, about 1527 eastern standard time, [...] an Airbus Industrie A320-214 [...] experienced an almost complete loss of thrust in both engines after encountering a flock of birds and was subsequently ditched on the Hudson River about 8.5 miles from LaGuardia Airport (LGA), New York City, New York. [...] The flight had departed LGA about 2 minutes before the in-flight event occurred. The 150 passengers, including a lap-held child, and 5 crewmembers evacuated the airplane via the forward and overwing exits.",
      },
      {
        heading: "Survivability",
        paragraph:
          "Contributing to the survivability of the accident was (1) the decision-making of the flight crewmembers and their crew resource management during the accident sequence; (2) the fortuitous use of an airplane that was equipped for an extended overwater flight; (3) the performance of the cabin crewmembers while expediting the evacuation of the airplane; and (4) the proximity of the emergency responders to the accident site.",
      },
    ],
    rightCards: [
      {
        heading: "Decisions",
        bullets: [
          "[...] Although the Engine Dual Failure checklist did not fully apply to the accident event, it was the most applicable checklist contained in the QRH to address the event and [...] the flight crew’s decision to use this checklist was in accordance with [the operator’s] procedures.",
          "[...] Despite being unable to complete the Engine Dual Failure checklist, the captain started the APU, which improved the outcome of the ditching by ensuring that a primary source of electrical power was available to the airplane and that the airplane remained in normal law and maintained the flight envelope protections.",
          "The captain’s decision to ditch on the Hudson River rather than attempting to land at an airport provided the highest probability that the accident would be survivable.",
        ],
      },
      {
        heading: "Workload and CRM",
        paragraph:
          "The captain’s difficulty maintaining his intended airspeed during the final approach resulted, in part, from high workload, stress, and task saturation. The professionalism of the flight crewmembers and their excellent crew resource management during the accident sequence contributed to their ability to maintain control of the airplane, configure it to the extent possible under the circumstances, and fly an approach that increased the survivability of the impact.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_08_VIDEOS: MccVideoInsert[] = [
  {
    after: "8.6",
    suffix: "b",
    title: "Video: decision making",
    video: { youtubeId: "UhfA1pCImlQ", title: "Human factors for pilots - Decision making", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 977 },
  },
  {
    after: "8.14",
    suffix: "b",
    title: "Video: NTSB animation (Hudson River, 2009)",
    video: { youtubeId: "z70mT0h8ooA", title: "NTSB flight path animation - A320 ditching on the Hudson River, 2009", channel: "NTSBgov", durationSeconds: 274 },
  },
];

const CRM_08_SLIDES = insertVideoSlides(CRM_08_BASE_SLIDES, CRM_08_VIDEOS);

export const MCC_CRM_08: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000508",
  course_id: MCC_COURSE_ID,
  title: "CRM-08. Decision making",
  slug: "crm-08-toma-de-decisiones",
  sequence_order: 44,
  lesson_order: 44,
  min_seconds: mccLessonMinSeconds(CRM_08_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_08_SLIDES),
};

export const CRM_08_SLIDE_COUNT = CRM_08_SLIDES.length;
