/**
 * CRM-04 — Error humano, habilidades y fiabilidad. Anexo 10 §2.2.1 Día 1 (tripulante b: error humano y fiabilidad).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 5 «Human Error, skill, reliability, and error management», partes
 * «Knowledge» y «Application». Se omiten «Application to training» y «Competencies» (para el instructor) y el extracto
 * de «High Time» (Lecomber 2013), que el CAP 737 reproduce con permiso del autor.
 * Competencias más relacionadas (CAP 737): C1, C2, C3, C4, C6, C7, C8. Objetivos EASA 100 KSA: 100 02 04 00 (02)(03),
 * 100 02 02 00 (03). Sin nombres de aerolínea (casos de Dallas 1988 —el CAP 737 dice 1989; corregido entre corchetes— y Madrid 2008 por tipo, lugar y año).
 * Figuras: CAP 737 figuras 7 y 8. Vídeos: J. Reason (extracto IFA, 4.7b) y CASA Australia «Airtime» (4.13b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · CRM-04";

/** Versión de caché de las figuras del bloque CRM. */
const IMG_VERSION = 1795900001;
const cap = (name: string) => `${IMG_BASE}/crm_cap737_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_04_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-04.1: Skill acquisition",
    eyebrow: EYEBROW,
    title: "4.1 Cómo se adquiere una habilidad",
    subtitle: "CAP 737 · Chapter 5 - Skill acquisition",
    leftPct: 50,
    leftTitle: "SKILL ACQUISITION",
    rightTitle: "AUTONOMOUS ROUTINES",
    sourceRef: src("ch. 5 Knowledge - Skill acquisition (pp. 49–50) | C1, C3, C4"),
    cards: [
      {
        heading: "From impossible to automatic",
        paragraph:
          "A skilled task is always much more difficult to achieve when one first starts to learn it, but somehow with repeated practice the skill becomes very easy to do. This applies to complex skills even more than simple skills. The universal example is driving a car; at first it seems impossible to master all the concurrent tasks required and the workload appears impossible to cope with. However, after several years those same tasks generate such a low workload that the driver switches on the radio to relieve the boredom.",
      },
      {
        heading: "Fitts & Posner",
        paragraph:
          "The common models of skill acquisition are continuums that describe this skill learning process. Perhaps the most well-known is the classic Fitts & Posner three stage model (1967). This describes initial skill learning as the cognitive stage, that gives way to the associative stage, and finally the autonomous stage.",
      },
    ],
    rightCards: [
      {
        heading: "Releasing attention",
        paragraph:
          "Once a skill is autonomous then it requires little or no attention to carry out, and so the process of making repeated tasks into automatic routines is one of the human brain’s most important strategies of reducing workload on familiar tasks, in order to release attention for use on other tasks.",
      },
      {
        heading: "Not just motor skills",
        paragraph:
          "This process does not just apply to motor skills, but many sets of procedures that are repeated reliably, arguably including decisions. Hence a new and novel problem requiring a decision will take a lot of effort and conscious thought, regardless how much of an expert someone is.",
      },
      {
        heading: "Practice",
        paragraph:
          "A final point on skill learning is that it is generally understood that skills cannot be improved without practice of some kind. At the very least, it seems that repetition of some sort is required to form the autonomous routines, improve them and maintain them.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.2: Human error",
    eyebrow: EYEBROW,
    title: "4.2 El error humano",
    subtitle: "CAP 737 · Chapter 5 - Human Error",
    leftPct: 50,
    leftTitle: "HUMAN ERROR",
    rightTitle: "DEFINITION (REASON 1990)",
    sourceRef: src("ch. 5 Knowledge - Skill acquisition, Human Error (pp. 50–51)"),
    cards: [
      {
        heading: "Errors are inevitable",
        paragraph:
          "It has long been accepted that errors are inevitable; even the Roman Philosopher Cicero stated: “It is the nature of man to err”. That does not mean that the frequency of error cannot be reduced or the effects cannot be avoided or mitigated. CRM/HF has long been part of the drive to reduce errors and their consequences.",
      },
      {
        heading: "Hindsight",
        paragraph:
          "It can be very easy to pick out errors after an event, without noticing that the error was only identified by its consequences. This is fine, as long as it is appreciated that the flight crew who made the error did so without knowledge of those subsequent consequences. Once consequences occur the preceding events are then recalled as being more likely to have led to those consequences than they really were, or than they appeared to be at the time.",
      },
      {
        heading: "Experts and novices",
        paragraph:
          "One can see instantly that experts are more vulnerable to certain errors than novices, and vice-versa, due to the processing of the task and therefore the stage on the learning continuum.",
      },
    ],
    rightCards: [
      {
        heading: "James Reason",
        paragraph:
          "“A generic term to encompass all those occasions in which a planned sequence of mental or physical activities fails to achieve its intended outcome, and when these failures cannot be attributed to the intervention of some chance agency” (Reason 1990).",
      },
      {
        heading: "Any human factors process going wrong",
        paragraph:
          "Error is not therefore a particular mechanism of creating unsafe events, but a term used to denote any human factors process going wrong and having consequences. It therefore spans across all other areas of human factors (information processing, decision making, situation awareness, etc.). There are also underlying conditions under which humans are more likely to make errors such as circadian lows, stress, high workload and fatigue.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.3: The old view and the new view of human error",
    eyebrow: EYEBROW,
    title: "4.3 Visión antigua y visión sistémica del error",
    subtitle: "CAP 737 · Chapter 5 - Human Error (Dekker 2002)",
    leftPct: 50,
    leftTitle: "THE ‘OLD VIEW’",
    rightTitle: "THE ‘NEW VIEW’ · A ‘SYSTEMS’ VIEW OF ERROR",
    sourceRef: src("ch. 5 Knowledge - Human Error (pp. 51–53)"),
    cards: [
      {
        heading: "The ‘bad apple’ theory",
        paragraph:
          "Dekker (2002) differentiates between two philosophies of human error, that he calls an old view and a new view. The old view is said to be where human error is seen as indicating a human problem; meaning that an error is seen as having been caused by the human agent who causes a problem to the safe running of the system (the ‘bad apple’ theory).",
      },
      {
        heading: "Inefficient and ineffective",
        paragraph:
          "Application of the ‘old view’ to all circumstances is common but is inefficient and ineffective where constant forms of error are recognised. The old view tends to look at individual humans within the system (e.g. the pilot, controller, engineer) and attempts to ‘fix’ them (through re-training or sanctions) or remove them. The opportunity for systematic remedial action is therefore lost, as the opportunity to learn the cause of the problem.",
      },
    ],
    rightCards: [
      {
        heading: "A symptom of a non-ideal system",
        paragraph:
          "In the modern view human error is seen as indicating a wider system problem and being a symptom of a non-ideal system. This so called ‘new view’ is a socio-technical approach whereby all elements of a system (design of interfaces, procedures, working practices and human vulnerabilities) are considered as being inextricably connected. Any ‘failure’ is therefore a failure of the whole system.",
      },
      {
        heading: "Questions after a serious error",
        bullets: [
          "Why did the system allow this error to occur?",
          "Why did the system cause this person to do what they did?",
          "Why did the system not block or mitigate the consequence of the error?",
        ],
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "This can be a challenging way of thinking about error. It can also be misinterpreted as making excuses for negligent performance.",
    },
  },
  {
    comment: "SLIDE CRM-04.4: Constant and variable error (Chapanis)",
    eyebrow: EYEBROW,
    title: "4.4 Error constante y error disperso",
    subtitle: "CAP 737 · Figure 7 (Chapanis 1951)",
    leftPct: 58,
    leftTitle: "TWO PATTERNS OF ERROR",
    rightTitle: "FIGURE 7",
    image: cap("error_targets"),
    imageAlt: "Two rifle targets: target A with holes scattered widely around the centre; target B with a tight cluster of holes just outside the centre",
    sourceRef: src("ch. 5 Knowledge - Human Error, Figure 7 (pp. 51–52)"),
    cards: [
      {
        heading: "Two rifle targets",
        paragraph:
          "One marksman (target A) has achieved a higher score but most bullet holes are scattered widely and randomly within the central portion of the target. The other marksman (target B) has a low score but all the bullet holes form a tight cluster (group) just outside the central portion. The difference between the scores is down to the sighting of the rifle, not the accuracy of the shooter’s aiming.",
      },
      {
        heading: "Constant error",
        paragraph:
          "Where lots of errors from different people are found in the same place within a system (i.e. lots of people are making identical errors) this is called ‘constant error’ and is almost always attributable to systems elements (i.e. not the aiming of the rifle, but the sighting). An adjustment within the system (setting the sights) is far more likely to eliminate the errors than trying to retrain each individual, or trying to change their attitudes or motivation.",
      },
      {
        heading: "Scattered errors",
        paragraph:
          "Where errors are scattered around a system, much more diagnosis is required. It could be a common mode such as poor training, secondary task workload or shift pattern, but there could also be an element of individual human cause. Where the same individual continues to make the same mistakes, but others do not, then the solution should involve the individual.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.5: Unsafe acts - skill-based errors",
    eyebrow: EYEBROW,
    title: "4.5 Actos inseguros: errores basados en habilidades",
    subtitle: "CAP 737 · Chapter 5 - Error types",
    leftPct: 50,
    leftTitle: "ERROR TYPES · UNSAFE ACTS",
    rightTitle: "SKILL-BASED ERRORS: SLIPS AND LAPSES",
    sourceRef: src("ch. 5 Knowledge - Error types, Skill-based errors (pp. 53–54)"),
    cards: [
      {
        heading: "Unsafe acts",
        paragraph:
          "In practice errors are categorised within the umbrella term ‘unsafe acts’, which includes all errors but also other issues. An unsafe act is an action (or inaction) that leads to a safety issue. Whereas an unsafe act can happen by accident (error) it can also happen intentionally (violation). The most widely used categorisation is Rasmussen’s SRK taxonomy (Rasmussen 1986) and an extension of it; Reason’s generic error modelling system (GEMS).",
      },
      {
        heading: "Three major types",
        paragraph:
          "Unsafe acts are usually divided into three major types: errors (skill-based), mistakes (knowledge-based) and violations. Skill based errors (called slips and lapses) are unintended actions or omissions, whereas mistakes and violations are intended acts or omissions, but mistaken.",
      },
    ],
    rightCards: [
      {
        heading: "Slips and lapses",
        paragraph:
          "If an unsafe act (including an omission) occurs as part of a learned skill or unconscious procedure then it is called a skill-based error. If this error occurred because the skilled action was inappropriate for the situation, this is called a slip (raising the flap lever while intending to have raised the gear lever). If on the other hand the error occurs because a skill or task step was omitted, or something was forgotten, this is a lapse (forgetting to raise the undercarriage).",
      },
      {
        heading: "‘Habit capture’",
        paragraph:
          "Skill-based errors are usually more likely when there are subtle differences between two situations or actions that get confused. The term ‘habit capture’ is sometimes used to describe these sorts of skill-based errors.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Anecdote: the departure clearance was not above 2000ft, but the crew briefed and programmed the automation for the standard climb to 3000ft. The error was corrected by the departure controller before a level bust occurred.",
    },
  },
  {
    comment: "SLIDE CRM-04.6: Knowledge-based mistakes and violations",
    eyebrow: EYEBROW,
    title: "4.6 Equivocaciones y violaciones",
    subtitle: "CAP 737 · Chapter 5 - Knowledge based mistakes, Violations",
    leftPct: 50,
    leftTitle: "KNOWLEDGE BASED MISTAKES · VIOLATIONS",
    rightTitle: "ROUTINE AND EXCEPTIONAL VIOLATIONS",
    sourceRef: src("ch. 5 Knowledge - Knowledge based mistakes, Violations (pp. 54–56)"),
    cards: [
      {
        heading: "Mistakes",
        paragraph:
          "Mistakes are unsafe acts where a person determines or decides their actions through thinking and carries them out correctly, but the actions do not have the desired consequences. The classic definition is that mistakes occur in the planning stage of an activity, such that the planned actions are correctly carried out, but the plan turns out to have been wrong.",
      },
      {
        heading: "Violations",
        paragraph:
          "Violations differ from slips, lapses and mistakes because they are deliberate ‘illegal’ actions, i.e. somebody did something knowing it to be against the rules. [...] Firstly, most violations are not deliberate sabotage but are instead ‘well-intentioned’ acts. The person carrying them out believes that they are necessary, or they are the best course of action. Secondly, violations are extremely common, and depending upon how the definition is applied, they are part of almost all tasks. Thirdly, most violations lead to positive or neutral results rather than adverse consequences. This is not to suggest that violations are good, but simply to state facts.",
      },
    ],
    rightCards: [
      {
        heading: "Routine violations",
        paragraph:
          "Sometimes, procedures do not account for the cumulative time required to follow them and so personnel find ways of doing the tasks more quickly. These routine violations therefore save time and lower temporal workload. [...] Clearly, when violations have evolved within such a system, it can be dangerous simply to remove them all without allowing more time for the same tasks, because the workload will increase markedly and unintended consequences will result. The solution is to understand the violations, and attempt to change practices and procedures [...]. However, other routine violations occur when personnel do not understand, remember or agree with procedures. These should be easier to resolve, by educating personnel in the reasons behind the procedures.",
      },
      {
        heading: "Exceptional violations",
        paragraph:
          "Some violations are rare and have little precedent. These are known as exceptional violations. [...] They might be in response to unusual situations (where it is felt that SOPS are insufficient or not working), they might be an attempt to go beyond SOPs for even better performance (e.g. to catch up from a late departure), they might even stem from boredom (i.e. trying something different or being inquisitive) or rarely they may be deliberately harmful actions (sabotage).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.7: Error management - defences in depth",
    eyebrow: EYEBROW,
    title: "4.7 Gestión del error: defensas en profundidad",
    subtitle: "CAP 737 · Figure 8 · Reason’s Swiss Cheese Accident Metaphor",
    leftPct: 46,
    leftTitle: "DEFENCES IN DEPTH",
    rightTitle: "FIGURE 8",
    image: cap("swiss_cheese"),
    imageAlt: "Reason's Swiss cheese accident metaphor: decision-makers, line management, preconditions, productive activities and defences, with latent and active failures lining up through a limited window of accident opportunity",
    sourceRef: src("ch. 5 Knowledge - Error management, Figure 8 (pp. 56–57)"),
    cards: [
      {
        heading: "Defences",
        paragraph:
          "A key concept associated with error management is that of “defences in depth”, based on the premise that there are many stages in any system where errors can occur, and similarly many stages where defences can be built to prevent and trap errors. Examples of defences are pre-flight checks, automatic warnings, challenge-response procedures, etc. which help prevent and ‘trap’ human errors.",
      },
      {
        heading: "Latent and active failures",
        paragraph:
          "Some failures are ‘latent’, meaning that they have been made at some point in the past and lay dormant. They may have been introduced at the time an aircraft was designed or may be associated with a management decision. Errors made by front line personnel such as flight crew are unsafe acts (‘active’ failures).",
      },
      {
        heading: "When the holes line up",
        paragraph:
          "The more holes in a system’s defences the more likely it is that errors result in incidents or accidents, but it is only in certain circumstances, when all holes ‘line up’, that these occur. Occasionally in aviation, an error can breach all the defences (e.g. a pilot does not act upon an in flight warning, believing it to be a false alarm) and a catastrophic situation ensues.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.8: Error detection and prevention",
    eyebrow: EYEBROW,
    title: "4.8 Detección y prevención del error",
    subtitle: "CAP 737 · Chapter 5 - Error detection and prevention",
    leftPct: 50,
    leftTitle: "REDUNDANCY",
    rightTitle: "EVERYONE MAKES ERRORS",
    sourceRef: src("ch. 5 Knowledge - Error detection and prevention (pp. 57–58) | KSA 100 02 04 00 (03)"),
    cards: [
      {
        heading: "Never a single mechanism",
        paragraph:
          "The concept of redundancy should be applied at all stages of the aviation system, never assuming that one single mechanism, especially if human, will detect and prevent an error. CRM provides a form of redundancy in that it emphasises the role of the second pilot to check what the first pilot has done.",
      },
      {
        heading: "The danger of independent checks",
        paragraph:
          "There is a potential danger with independent checks that the second person will trust the first person not to have done anything wrong, and therefore not to carry out the second check properly. CRM dual checking is one of the last lines of defence, especially if no automatic system checks and alerts are present.",
      },
    ],
    rightCards: [
      {
        heading: "Alert for the possibility of error",
        paragraph:
          "Pilots should try to be alert for the possibility that their colleague may have made an error, particularly in critical activities such as checklists. Pilots will be more open to being challenged if they have a good knowledge of error. Similarly, the pilot carrying out the first action should not rely upon the other pilot detecting an error. (The same applies with pilot-ATC communications, and read-backs).",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "It is essential to remember that everyone is human and therefore everyone makes errors and mistakes from time to time.",
    },
  },
  {
    comment: "SLIDE CRM-04.9: Application - slips and negative transfer",
    eyebrow: EYEBROW,
    title: "4.9 Aplicación: deslices y transferencia negativa",
    subtitle: "CAP 737 · Application - Slips",
    leftPct: 50,
    leftTitle: "SLIPS",
    rightTitle: "SIMILAR CONTROLS · FMC ERRORS",
    sourceRef: src("ch. 5 Application - Slips (pp. 58–59)"),
    cards: [
      {
        heading: "Negative transfer",
        paragraph:
          "Once a skill is learned to the point of being autonomous, it is reliable and robust. However it is also vulnerable to situational and contextual change. Where situations are quite similar, negative transfer can take place. This is where the skill for one situation is deployed in another with negative effects, “when a new response is needed for an old stimulus” (Magill 1989).",
      },
      {
        heading: "Change of aircraft type",
        paragraph:
          "A classic example of the risk is associated with a change of aircraft type. The autonomous skill has developed or been recently practiced on one aircraft and the ‘new’ aircraft is similar enough to lead to the ‘old’ skill being used in error. Aircraft with common type ratings are particularly vulnerable particularly if the pilot has flown one type many times continuously and then flies the other.",
      },
      {
        heading: "Anecdote",
        paragraph:
          "I had just moved the throttle to taxi forward when the seat suddenly slid backwards and the aircraft lurched forward out of control. I grabbed and pulled on the handbrake between the seats… unfortunately my brain had decided I was in a car and the ‘handbrake’ was actually the flap lever.",
      },
    ],
    rightCards: [
      {
        heading: "Two similar controls",
        paragraph:
          "The aircraft parking brake and nose wheel lock are identical ‘T handles’ situated adjacent to each other. As the aircraft came to a stop to disembark the passengers the pilot monitoring reached out and applied what he believed was the parking brake. [...] As the checks were carried out the pilot flying highlighted that the parking brake was already off. The monitoring pilot felt confused as he was certain that he had applied the brake, however, as there was another aircraft waiting for them to move he didn’t question the discrepancy. As they taxied they soon realised it was impossible to turn the aircraft. An engaged and now jammed nose wheel-locking pin was diagnosed [...].",
      },
      {
        heading: "Flight management computer",
        paragraph:
          "One particularly modern area of concern in automated aircraft is that of crew errors when programming the flight management computer (FMC). Serious incidents and accidents have been caused by simple but highly consequential errors, including slips, transposition errors and misreading data.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.10: Application - lapses and checklists",
    eyebrow: EYEBROW,
    title: "4.10 Aplicación: omisiones y listas de comprobación",
    subtitle: "CAP 737 · Application - Lapses",
    leftPct: 50,
    leftTitle: "LAPSES · ‘EXPECTATION BIAS’",
    rightTitle: "TAKE-OFF WITHOUT FLAPS",
    sourceRef: src("ch. 5 Application - Lapses (pp. 59–60) | KSA 100 02 05 00 (05)"),
    cards: [
      {
        heading: "Checklists can become skills",
        paragraph:
          "Human memory is not well suited to remembering all the tasks and order of steps required in all situations. The use of checklists has proved highly effective over many years. Occasionally however, the repeatable nature of checklist tasks means that the brain can turn checklist tasks into skills in the same way as any other tasks. This can lead to pilots using checklists without paying attention to the items being checked. In CRM courses this issue is often taught through a concept labelled ‘expectation bias’. This describes that people will see what they expect to see.",
      },
      {
        heading: "Distractions and parallel tasks",
        paragraph:
          "In almost all cases where checklist items are bypassed or performed incorrectly, such errors will be trapped by the individual at the time or immediately afterwards, or be trapped by the other crew-member. Distractions and parallel tasks in the flight deck are apparent in many cases where a checklist error is made and not trapped.",
      },
    ],
    rightCards: [
      {
        heading: "August 1988 · Boeing 727 · Dallas Fort Worth",
        paragraph:
          "In 1989 [August 1988] a [...] Boeing 727 attempted to take off from Dallas Fort Worth but crashed with loss of life. The cockpit voice recorder captured the moment when the first officer replied to the challenge checklist item “flaps?” with “fifteen, fifteen, green light”. This reply would be the correct reply to the appropriate take-off flap setting, but the flaps were not set. One of the stated causes was that the flight deck environment was not sterile; the pilots were distracted by non-operation conversation.",
      },
      {
        heading: "August 2008 · MD82 · Madrid",
        paragraph:
          "[...] During the ‘Final Items’ checklist, the first officer stated “… Eleven, Aligned, Eleven…” which would be the normal response to seeing flaps correctly set at eleven degrees. The flaps were not set.",
      },
      {
        heading: "In most cases the configuration alert did not operate",
        paragraph:
          "There are many examples where aircraft have attempted to take off without flaps correctly configured. In most cases the take-off configuration alert did not operate (the holes in the cheese lined up).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.11: Application - a situation that normally prompts an action",
    eyebrow: EYEBROW,
    title: "4.11 Cuando falta la señal que dispara la acción",
    subtitle: "CAP 737 · Application - Lapses",
    leftPct: 50,
    leftTitle: "ANECDOTE (COMMERCIAL ROTARY WING)",
    rightTitle: "DEFENCE AGAINST ERROR",
    sourceRef: src("ch. 5 Application - Lapses, Defence against error (pp. 60–62)"),
    cards: [
      {
        heading: "When the cue does not occur",
        paragraph:
          "Lapses can also occur when a situation that normally prompts an action does not occur, and so the crew do not take the action.",
      },
      {
        heading: "Pre-take-off checks omitted",
        paragraph:
          "It was normal practice to start engines, taxi to the gate, then complete the pre-take-off checks as the passengers boarded. On this occasion the task was to carry freight so there was no requirement to taxi to the gate. [...] The commander was aware they were rushing as they started engines, ran through the checks, and requested taxi. [...] Shortly after take-off, ATC requested they re-cycle their Squawk. The pilot monitoring looked at the transponder and thought, “that's funny it's still set to standby”. [...] The pilot monitoring looked at the FMS, it was blank. Then the penny dropped, they had omitted the pre-take off checks in their entirety!",
      },
    ],
    rightCards: [
      {
        heading: "Design",
        paragraph:
          "The first line of defence against error is the system designer. [...] The classic example of that work is the placement and shapes of the gear and flap levers, intended to defend against the human error slip of selecting the wrong lever. [...] Other methods of preventing skill-based errors are control guards (e.g. over hydraulic cut-off switches), interlocks (gear lever in ground-mode), different shapes and feel of controls [...], making controls more difficult to operate [...] and putting controls out of reach where possible [...]. However, designers cannot guard against everything. Therefore crew should never rely on the design to keep them safe.",
      },
      {
        heading: "Procedures and the crew",
        paragraph:
          "Effective procedures are the next important stage (after effective design) and after that the crew themselves. One clear defence against the problems of checklist usage (e.g. failing to set take-off flap) is to keep the cockpit and the tasks sterile. Compliance with requirements for sterile cockpits is helpful, but usually not sufficient in itself. A sterile cockpit can exist in which pilots are distracted by each other or otherwise occupied during checklist usage.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.12: Rule-based performance and re-checking when hurried",
    eyebrow: EYEBROW,
    title: "4.12 Prisa: parar, revisar y volver a comprobar",
    subtitle: "CAP 737 · Application - Defence against error",
    leftPct: 50,
    leftTitle: "RULE-BASED PERFORMANCE",
    rightTitle: "IF ANY DOUBT SURFACES",
    sourceRef: src("ch. 5 Application - Defence against error (pp. 62–63) | KSA 100 02 05 00 (02)(03)"),
    cards: [
      {
        heading: "Rule-based mistakes",
        paragraph:
          "Following such procedures alleviates the need for heavy knowledge-based processing (decision making) but on the other hand the steps may be too complex or insufficiently repeatable to become skills. The result is to support ‘rule-based performance’. [...] An error occurring due to a misapplied rule, omitted a rule or repeating a rule is called a rule-based mistake. Simple processes such as checklists can suffer from rule-based mistakes as well as skill-based errors; for example if a checklist is interrupted and the pilot returns to the wrong place. This has occurred in many accidents.",
      },
      {
        heading: "Spotting the potential for error",
        paragraph:
          "One reason for crews to learn about error theory in HF/CRM training is in order for them to appreciate their vulnerability and then to become used to spotting the potential for them to commit error, so that they might find a way of successfully defending against it. One good rule of thumb is that if any doubt surfaces, pilots should re-check or pause to review the situation.",
      },
    ],
    rightCards: [
      {
        heading: "Two minutes to curfew",
        paragraph:
          "There was a strict curfew [...] and, after frantic activity, we had made it to the holding point with 2 minutes to spare. We were cleared “Immediate Take-off” and entered the runway. The captain applied the parking brake, started his stop watch and folded his arms. The F/E and I started to look at everything we had done thinking we'd missed something. After 1 minute, the captain said “All set?” we said “Yes” and he took off. In the cruise I asked what that was all about and he said that we were all tense and rushed and about to take off [...] into a rainy night and he thought the one minute left to curfew was best spent calming down.",
      },
      {
        heading: "Feeling hurried as a cue",
        paragraph:
          "Taxiing out after a lot of pressure to get the aircraft away from the stand on time, the captain said ‘OK we had a lot of hassle and interruptions at the gate - the main thing is to make sure we don’t keep on hurrying. Let’s take a minute to do a review and get our heads back in flying mode. Does that make sense?’ In the two examples, the captains intuitively recognised the relationship between feeling hurried and the potential for error (particularly lapses), and used that feeling as a cue to stop, slow down and re-check.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-04.13: Application - violations",
    eyebrow: EYEBROW,
    title: "4.13 Aplicación: las violaciones",
    subtitle: "CAP 737 · Application - Violations",
    leftPct: 50,
    leftTitle: "THE INTENTION TO VIOLATE",
    rightTitle: "THE DRIVERS BEHIND VIOLATIONS",
    sourceRef: src("ch. 5 Application - Violations (pp. 63–64)"),
    cards: [
      {
        heading: "Intention",
        paragraph:
          "In general ‘just cultures’ tend to be more accepting of mistakes and errors than of violations. One must not confuse an intention to violate with an intention to do harm. Many errors violate rules and procedures, but are not classed as violations because there was no intention to violate. Hence the defining characteristic of a violation as opposed to a mistake or error is the intention to violate. It follows that the person must be aware of the rules (at least to an extent) otherwise their action would be classed as a mistake.",
      },
      {
        heading: "Anecdote",
        paragraph:
          "The commander was in his first job as a commercial pilot and was tasked to a wedding to fly a newly married couple from the church to their wedding reception. As the couple emerged from the church it became apparent that the bride was of a somewhat fuller figure than the commander had anticipated and would likely put the aircraft above its restricted take off mass for the confined area departure. Faced with informing the bride versus giving the task a go he conducted the latter. As he neared the obstacles in his take off path, he realised his mistake, avoiding them by only a small margin.",
      },
    ],
    rightCards: [
      {
        heading: "Clusters of violations",
        paragraph:
          "Clusters of violations can be thought of in the same way as clusters of errors. Where many people make identical violations, there is usually a systematic issue. Where individuals make different exceptional violations, these can usually be effectively dealt with at an individual level.",
      },
      {
        heading: "Why",
        paragraph:
          "CRM and human factors professionals are concerned with the drivers behind violations even more than the actions themselves. Routine violations can be an indicator that procedures are not adequately aligned with the human task (often requiring too much time) or the culture is inadequate. Even exceptional violations (like the anecdote above) are usually done for reasons that appear justifiable to the crew at the time.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_04_VIDEOS: MccVideoInsert[] = [
  {
    after: "4.7",
    suffix: "b",
    title: "Vídeo: James Reason explica el modelo del queso suizo",
    video: { youtubeId: "KND5py-z8yI", title: "Reason explains Swiss Cheese Model (IFA documentary extract)", channel: "Cengiz Turkoglu", durationSeconds: 248 },
  },
  {
    after: "4.13",
    suffix: "b",
    title: "Vídeo: errores individuales, de equipo y del sistema",
    video: { youtubeId: "XjiwSFD4gBY", title: "Human factors for pilots - Airtime", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 1518 },
  },
];

const CRM_04_SLIDES = insertVideoSlides(CRM_04_BASE_SLIDES, CRM_04_VIDEOS);

export const MCC_CRM_04: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000504",
  course_id: MCC_COURSE_ID,
  title: "CRM-04. Error humano, habilidades y fiabilidad",
  slug: "crm-04-error-humano-fiabilidad",
  sequence_order: 40,
  lesson_order: 40,
  min_seconds: mccLessonMinSeconds(CRM_04_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_04_SLIDES),
};

export const CRM_04_SLIDE_COUNT = CRM_04_SLIDES.length;
