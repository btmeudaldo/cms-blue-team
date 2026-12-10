/**
 * CRM-11 — Automatización y pilotaje manual. Anexo 10 §2.2.1 Día 2 (tripulación a, b: automatización y filosofía de uso).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 13 «Automation (including manual flying skills)» (actualizado en 2022;
 * solo «Knowledge», sin partes para el instructor). La filosofía Airbus de uso de la automatización y las llamadas FMA
 * propias del A320 están en INT-01/SOP y no se repiten aquí.
 * Se omite la lista de accidentes con nombre de aerolínea de la p. 154 (se marca con [...]).
 * Competencias más relacionadas (CAP 737): C3, C4, C8. Objetivos EASA 100 KSA: 100 02 04 00 (situation awareness, mode awareness), 100 02 05 00 (workload management).
 * Caso real (11.15): NTSB AAR-14-01, B777 en San Francisco (2013), dominio público; sin nombre del operador ni matrícula.
 * Vídeos: CASA Australia «Human factors for pilots - Design and automation» (11.7b) y Boeing «CBTA Overview: Flight Path
 * Management (Automation)» (11.14b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · CRM-11";
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_11_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-11.1: Background",
    eyebrow: EYEBROW,
    title: "11.1 Evolución de la automatización",
    subtitle: "CAP 737 · Chapter 13 - Automation (including manual flying skills)",
    leftPct: 50,
    leftTitle: "BACKGROUND",
    rightTitle: "FROM MCP/FCU TO FMS",
    sourceRef: src("ch. 13 Knowledge - Background (pp. 147–148) | C3, C4, C8 | KSA 100 02 04 00"),
    cards: [
      {
        heading: "Over 100 years",
        paragraph:
          "Autopilots have been in use for over 100 years. They started out as being simple to use but unreliable, and gradually became the opposite; complex to use but extremely reliable. Increased complexity was inevitable as autopilot capability grew. By about the mid 20th century autopilots could reliably fly selected headings, altitudes and airspeeds, and later became able to achieve navigational goals, such as holding a track or path.",
      },
      {
        heading: "Modes",
        paragraph:
          "All this meant more options for the pilot, resulting in autopilot ‘modes’. Modes can be thought of as the different ways in which the autopilot can achieve the pilots’ goals. For example, to achieve a lateral flight path, the autopilot can follow a planned track (e.g. NAV mode) or simply hold a heading (e.g. HDG mode). Or, when descending to a new altitude, the autopilot can target a descent-rate or an airspeed.",
      },
    ],
    rightCards: [
      {
        heading: "Panels of buttons and knobs",
        paragraph:
          "Autopilot controls evolved from the humble on-off switch/lever to whole panels of buttons and knobs. In parallel, displays of modes were added to the instrument panel. As automation took over most of the aircraft operation, these controls moved to more prominent and central positions in the cockpit (for example the now familiar mode control panels [MCPs] or flight control units [FCUs] in large, fixed wing aircraft).",
      },
      {
        heading: "The flight management system",
        paragraph:
          "The next big step was the introduction of the flight management system (FMS). A major function of FMSs is to allow routes (or parts of) to be pre-programmed so that the autopilot manages its own settings and selections en-route. At the same time, status displays (mode annunciators, bugs and markers, etc) were integrated into primary flight display (PFD).",
      },
      {
        heading: "In summary",
        paragraph:
          "Automation has become extremely capable and reliable, but with an inevitably high level of complexity for the user.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.2: Levels of automation",
    eyebrow: EYEBROW,
    title: "11.2 Niveles de automatización",
    subtitle: "CAP 737 · Chapter 13 - Levels of automation",
    leftPct: 50,
    leftTitle: "A CONTINUUM",
    rightTitle: "THREE FUNDAMENTAL LEVELS",
    sourceRef: src("ch. 13 Knowledge - Levels of automation (pp. 148–149)"),
    cards: [
      {
        heading: "From no automation to full automation",
        paragraph:
          "The amount of automation in use is often considered on a continuum called ‘levels of automation’. An extreme end would be no automation (manual flight, no flight director, no auto-thrust, no enhanced map display, etc) and the other end would be full automation; the autopilot flying a pre-programmed route (autopilot and auto-thrust engaged, LNAV/VNAV [managed modes], etc). In between lie numerous possible ‘levels’ (combinations and options).",
      },
      {
        heading: "Academics and pilots",
        paragraph:
          "For academics, the amount of augmentation, support and execution provided by the system (to the human) is what elevates each level, and this results in anywhere between seven and twelve automation levels. Pilots instead consider automation levels based on the general configurations of automation that they use in practice.",
      },
    ],
    rightCards: [
      {
        heading: "Manual, tactical, strategic",
        paragraph:
          "Pilots of modern automated airliners have three fundamental levels; manual flight (i.e. no or little automation), auto-pilot using tactical automation (e.g. selecting parameters like heading or altitude on a mode control panel) and autopilot using strategic automation (e.g. using the FMS to fly a programmed route).",
      },
      {
        heading: "Widening the manual level",
        paragraph:
          "The use of flight directors while manual flying is a step above basic manual flying (‘raw-data’ flying) because whereas the pilot still physically manipulates the controls, they can do so by following attitude guidance displayed by the autopilot system (the flight director). Another step up is the inclusion the auto-thrust while manual flying.",
      },
      {
        heading: "Two short phases",
        paragraph:
          "[...] [I]n most modern airline operations (and many large helicopter operations) there are only two short inflight phases that regularly involve use of any sort of manual flying; take-off/initial climb and final approach/landing. However, some situations and aircraft require more manual flying, including non-normal situations and go-arounds in some older aircraft types. Additionally, the possibility of autopilot failure can never be discounted.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.3: Automation management",
    eyebrow: EYEBROW,
    title: "11.3 Gestión de la automatización",
    subtitle: "CAP 737 · Chapter 13 - Automation management",
    leftPct: 50,
    leftTitle: "POLICIES AND EVIDENCE",
    rightTitle: "AT A CREW LEVEL",
    sourceRef: src("ch. 13 Knowledge - Automation management (pp. 149–150)"),
    cards: [
      {
        heading: "A skill in its own right",
        paragraph:
          "In most situations however, pilots use either tactical or strategic automation. Within these exist many options and permutations and deciding how much automation to use and how to use it is a skill (or competency) in its own right, and is usually called ‘automation management’.",
      },
      {
        heading: "Automation policies",
        paragraph:
          "Many operators and manufacturers have automation recommendations, policies and procedures that require crews to use automation in certain ways at certain times or in certain situations. These often set a minimum level of automation given a situation or type of operational task or recommend that the highest level available should be used. This is because general operational experience over the long-term tends to suggest that higher levels of automation lead to fewer safety-related incidents compared to lower levels.",
      },
      {
        heading: "A net safety benefit",
        paragraph:
          "The consensus is that using higher automation levels has a net safety benefit compared to using lower levels, though this is a very simplified claim.",
      },
    ],
    rightCards: [
      {
        heading: "Workload management and TEM",
        paragraph:
          "At a crew level, managing automation is part of the pilot skill-set, and is closely related to workload management and threat and error management. Crews must adhere to automation policies and procedures, but within these are many choices as to what automation levels to use, and how to use them.",
      },
      {
        heading: "Plan ahead",
        paragraph:
          "In general, it is good practice to plan ahead and use automation to reduce or avoid predictable workload peaks, for example programming an arrival into the FMS during an earlier low workload phase.",
      },
      {
        heading: "Not always the highest level",
        paragraph:
          "In dynamic situations such as radar vectored arrivals, use of tactical automation allows the pilots the necessary flexibility to regularly select new goals as required (such as target altitudes and speeds) without the work of re-programming the automation, while alleviating the need for the manual flying and thereby allowing more capacity to think ahead and manage the overall situation. This is an example of where the optimal automation level may not be the highest level available.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.4: Automation and pilot workload",
    eyebrow: EYEBROW,
    title: "11.4 Automatización y carga de trabajo",
    subtitle: "CAP 737 · Chapter 13 - Automation and pilot workload",
    leftPct: 50,
    leftTitle: "MANUAL FLYING AND AUTOPILOT",
    rightTitle: "‘THE IRONY OF AUTOMATION’",
    sourceRef: src("ch. 13 Knowledge - Automation and pilot workload (pp. 150–151)"),
    cards: [
      {
        heading: "Manual flying elevates immediate workload",
        paragraph:
          "‘Manual flying’ usually elevates immediate workload (compared to auto-flight) even when supported by lower automation levels such as attitude hold modes. Where a pilot is flying manually during a busy situation, crew capacity for managing that situation is usually reduced. Manual flying also increases the potential severity (though not the likelihood) of distraction. Factors such as fatigue, stress and startle can also impact manual flying.",
      },
      {
        heading: "Spare capacity",
        paragraph:
          "Clearly autopilots do not get distracted, stressed or tired, and are very reliable. They relieve pilots of the continual need to maintain the required flight path and so, in theory, liberate spare capacity for pilots to look ahead for other threats and plan strategically. In multicrew aircraft, operating with the autopilot in command usually has a lower immediate workload for both pilots, since studies show that both the pilot-flying (PF) and pilot-monitoring (PM) monitor the flight path slightly more closely when the autopilot is not engaged (Jarvis 2017).",
      },
    ],
    rightCards: [
      {
        heading: "Bainbridge (1983)",
        paragraph:
          "The relationship between automation and workload is not simple, nor linear. Bainbridge (1983) claimed that automation acts to lower pilots’ workload for flight phases in which workload was already low, and increase workload for phases in which it was already high. This was termed ‘the irony of automation’. The common example used is that automation lowers workload in the cruise phase (where it was already low) and raises it in the arrival phase, where it was already high (due to the workload of managing the automation).",
      },
      {
        heading: "Considerable nuance",
        paragraph:
          "Although such ideas are often considered as firm truths, there is considerable nuance. In very short haul operations (and towards the end of long-haul flights) the cruise can become extremely busy and automation relieves crew workload for concentration on planning and preparation. Not only that, crews are usually better able to prepare for an arrival while automation is engaged, and this can lower the subsequent workload during arrival and approach.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.5: Automation can create workload",
    eyebrow: EYEBROW,
    title: "11.5 Cuando la automatización genera carga",
    subtitle: "CAP 737 · Chapter 13 - Automation and pilot workload",
    leftPct: 50,
    leftTitle: "BUSY ARRIVALS",
    rightTitle: "A MODERN CREW COMPETENCY",
    sourceRef: src("ch. 13 Knowledge - Automation and pilot workload (pp. 150–151)"),
    cards: [
      {
        heading: "Reprogramming",
        paragraph:
          "It is true that arrival and approach phases can become very busy, especially if things do not go as expected, and in these cases automation itself can create workload; particularly if any automation reprogramming is needed. Even so, it is usually debatable whether the root-cause of such a problem was the automation itself, or the pilots’ workload-management.",
      },
      {
        heading: "Workload management",
        paragraph:
          "For example, high workload following a decision during an arrival to reprogram the automation without a change of plan to increase the time available to do so, is arguably an issue of workload management rather than an inherent problem of having automation.",
      },
    ],
    rightCards: [
      {
        heading: "Help or hindrance",
        paragraph:
          "The management of automation is a modern crew competency that can substantially decrease workload but done badly can increase workload and even make the automation more of a hindrance than a help.",
      },
      {
        heading: "Pre-programmed FMS modes",
        paragraph:
          "Compared to use of tactical automation (selecting parameters for the autopilot to follow) operating with pre-programmed FMS modes engaged is usually even lower workload for both pilots, as long as the programming is correct and the situation is suitable.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.6: Automation awareness",
    eyebrow: EYEBROW,
    title: "11.6 Conciencia de la automatización",
    subtitle: "CAP 737 · Chapter 13 - Automation awareness",
    leftPct: 50,
    leftTitle: "“WHAT’S IT DOING NOW?”",
    rightTitle: "MULTICREW FLIGHT DECKS",
    sourceRef: src("ch. 13 Knowledge - Automation awareness (pp. 151–152)"),
    cards: [
      {
        heading: "What the automation is doing and why",
        paragraph:
          "Modern automation capability inevitably means greater complexity. Pilots need to be aware of what the automation is doing and why. This is called ‘automation awareness’. It is well known that situations can occur on modern flight decks where it is not obvious to the pilots why the automation is acting as it is, and the commonly quoted phrase “what’s it doing now?” exemplifies the problem.",
      },
      {
        heading: "Mode annunciators",
        paragraph:
          "The mode annunciators are the primary window into the automation status, yet research has shown that automation modes are not well monitored or verified (E.g. Sarter et al 2007). Mode annunciators are generally in the form of abbreviated text such as “NAV”, “LVL CHG”, “LOC” etc. These are not implicitly meaningful, and so pilots require memorised knowledge about how the automation works in order to interpret the flight path. This is one possible reason why the mode annunciators are not well monitored.",
      },
    ],
    rightCards: [
      {
        heading: "The same understanding",
        paragraph:
          "For multicrew flight decks, both pilots need to share the same understanding and awareness of the automation. If one pilot makes an automation change or an error that the other is unaware of, the resulting confusion can be draining, distracting and potentially dangerous. Hence it is very important that changes, new selections, or re-programming are clearly communicated and understood by both pilots and that communication around the automation is standardized.",
      },
      {
        heading: "Stating the mode",
        paragraph:
          "It is usually appropriate that pilots include the automation mode when informing an intention, for example: “I’m going to descend to 5000ft in flight level change”. This might be followed by an FMA (flight mode annunciator) call-out such as “Arm… MCP-Speed” to confirm the mode change has been seen. Whereas this has clear benefits, it is not perfect. A human factors threat is that this becomes an automatic verbalisation that neither pilot pays attention to. Worse still, research shows that pilots sometimes make such calls without looking at the annunciators, and so where the mode does not meet the expectation there is the potential for a very confusing situation [...].",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.7: FMA call-outs and mode awareness",
    eyebrow: EYEBROW,
    title: "11.7 Llamadas FMA y conciencia de modos",
    subtitle: "CAP 737 · Chapter 13 - Automation awareness",
    leftPct: 50,
    leftTitle: "FMA CALLOUT PROCESSES",
    rightTitle: "HUMAN PERFORMANCE AND MODE AWARENESS",
    sourceRef: src("ch. 13 Knowledge - Automation awareness (p. 152)"),
    cards: [
      {
        heading: "Including both pilots",
        paragraph:
          "Some airlines have created FMA callout processes that include both pilots, in order to be more resilient in this respect. For example the pilot-flying (PF) makes the mode change, the pilot monitoring (PM) calls the active mode change, and the PF then calls any armed modes. While there can be advantages to such ideas, it is always best to carefully monitor the results over time. In this example, an inadvertent consequence could be an erosion in PF monitoring of the active mode changes.",
      },
      {
        heading: "No undisputed universal best practice",
        paragraph:
          "There is no undisputed universal best practice around such call outs; some problems can be solved by use of such practices, but other problems can emerge. Whether or not mode changes are called out, the monitoring and understanding of mode annunciators is universally accepted as essential.",
      },
    ],
    rightCards: [
      {
        heading: "Automation-reliant phases",
        paragraph:
          "Issues around mode awareness are particularly important in the most automation-reliant phases such as RNAV and RNP operations or auto-lands, where the automation mode is critical to maintaining a safe flight path.",
      },
      {
        heading: "Dropping automation from the scan",
        paragraph:
          "There are human performance issues that impact upon mode awareness. As well as factors such as vigilance decrement, fatigue, startle and stress, simple high workload caused by a distracting task or conversation can lead pilots to drop the monitoring of automation from their scan with potential adverse consequences.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.8: Automation and flight path awareness",
    eyebrow: EYEBROW,
    title: "11.8 Automatización y conciencia de la trayectoria",
    subtitle: "CAP 737 · Chapter 13 - Automation and Flight Path Awareness",
    leftPct: 50,
    leftTitle: "FLIGHT PATH AWARENESS",
    rightTitle: "AUTOMATION AND MANUAL FLYING SKILLS",
    sourceRef: src("ch. 13 Knowledge - Automation and Flight Path Awareness; Automation and manual flying skills (pp. 153–155)"),
    cards: [
      {
        heading: "Primary flight instruments",
        paragraph:
          "There is little doubt that automation affects awareness, but the manifestation is not simple. By way of example, it is unquestionable that having an autopilot engaged/coupled reduces the monitoring of primary flight instruments. Research is very consistent on this point (Jarvis 2017). As primary flight displays (such as attitude indicators and airspeed indicators) are monitored less under automated conditions, awareness of the immediate flight path declines.",
      },
      {
        heading: "The extended flight path",
        paragraph:
          "At the same time however, as pilot attention shifts to other areas, awareness of the extended flight path and wider aspects of the operation can increase. Hence automation can alter pilot awareness across many areas and elements in a complex way. Some believe that practicing manual-flying (particularly raw data flying) helps maintain pilot monitoring skills during automated flight over the long-term. To date however, no research has shown evidence of this.",
      },
    ],
    rightCards: [
      {
        heading: "Automation dependency",
        paragraph:
          "The accepted argument is that extensive use of automation is causing long-term erosion of pilot manual flying skills, through displacement of practice opportunity. It is also said that continual use of automation impairs the development of manual flying skills in inexperienced pilots. Terms such as ‘automation dependency’ and even ‘automation addiction’ have been coined to mean that over-reliance on automated systems is leading to a situation whereby many pilots are no longer able to cope without those systems.",
      },
      {
        heading: "Three hypotheses",
        bullets: [
          "1. Insufficient manual flying skills are a modern safety threat",
          "2. Pilot manual flying skills are eroding",
          "3. Increased use of automation causes manual flying skills to erode",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.9: Hypothesis 1 - insufficient manual flying skills",
    eyebrow: EYEBROW,
    title: "11.9 Hipótesis 1: una amenaza moderna",
    subtitle: "CAP 737 · Chapter 13 - Insufficient manual flying skills are a modern safety threat",
    leftPct: 50,
    leftTitle: "THE CLAIMS",
    rightTitle: "A HEALTHY QUESTIONING",
    sourceRef: src("ch. 13 Knowledge - Automation and manual flying skills, hypothesis 1 (pp. 153–154)"),
    cards: [
      {
        heading: "IATA and ICAO",
        paragraph:
          "IATA analysis in 2020 identified an increase in manual handling errors (IATA 2020) based on surveys of pilots. Various papers have highlighted eroded or under-developed manual flying skills as contributory in accidents [...]. Indeed, it has been claimed that from 2009-2016, 92% of the flight path management related accidents worldwide had a manual flight operations error that was contributory or causal in the accident (ICAO 2019).",
      },
      {
        heading: "Evidence",
        paragraph:
          "Evidence used to support such theories comes from investigations, analysis of events, subjective surveys, opinion-based articles, subjective observations, and some scientific research.",
      },
    ],
    rightCards: [
      {
        heading: "Subjective judgement",
        paragraph:
          "Whereas such claims undoubtably have some validity, they should not remain unquestioned. There is usually no way to fully determine the extent to which any one accident or incident was related to a problem of manual flying skills. Such a determination will rely on subjective judgement, regardless of the expertise involved in making it. Whereas research output is often presented numerically (e.g. “85% of accidents…”) it should be remembered that such figures are ultimate based by subjective judgements.",
      },
      {
        heading: "Probable",
        paragraph: "Nevertheless, it does appear probable that manual flying skills contribute to some accidents.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.10: Hypothesis 2 - skill fade",
    eyebrow: EYEBROW,
    title: "11.10 Hipótesis 2: la erosión de la habilidad",
    subtitle: "CAP 737 · Chapter 13 - Pilot manual flying skills are eroding",
    leftPct: 50,
    leftTitle: "‘SKILL FADE’",
    rightTitle: "RECENT PRACTICE AND ACCURACY",
    sourceRef: src("ch. 13 Knowledge - Automation and manual flying skills, hypothesis 2 (pp. 154–155)"),
    cards: [
      {
        heading: "Accidents are not evidence of erosion",
        paragraph:
          "Current accepted theory is that manual flying skills are eroding over the long-term (the term ‘skill fade’ is often used). This cannot be informed in either direction from point-1 above. An acceptance that many modern accidents are caused by poor manual flying skills (or even that such numbers are increasing) does not necessarily mean that skills are eroding. Accidents where pilot handling can be cited as causal have been occurring in professional aviation for over a century.",
      },
      {
        heading: "General and sport aviation",
        paragraph:
          "An increase in number might be expected simply due to growth of aviation activity, whereas a decrease might be expected due to less manual handling in operations. Furthermore, mishandling accidents still occur to pilots who regularly practice manual skills and rarely if ever fly automated aircraft (e.g. in general and sport aviation).",
      },
    ],
    rightCards: [
      {
        heading: "ILS tracking",
        paragraph:
          "Ebbatson (2009) found pilots with more recent practice showed better performance on ILS tracking tasks, using subjective instructor assessments. Haslbeck et al (2014) found significant differences in accuracy of ILS tracking between a group of long-haul captains and a group of short-haul first officers. Haslbeck et al (2018) compared A320 and A340 pilots on ILS approaches, and stated the headline conclusion that “Pilots showed a relationship between manual fine-motor flying skills and recent flight practice”.",
      },
      {
        heading: "Current practice",
        paragraph:
          "In conclusion, despite some limitations, the research findings strongly suggest a relationship between current practice and flying accuracy. Although an important issue, evidence that lack of current practice is related to less accuracy is not the same as finding a general erosion of manual flying skills or accuracy over time.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.11: Measuring manual flying skills",
    eyebrow: EYEBROW,
    title: "11.11 ¿Se puede medir la habilidad manual?",
    subtitle: "CAP 737 · Chapter 13 - Pilot manual flying skills are eroding",
    leftPct: 50,
    leftTitle: "A MULTI-FACETED SKILL",
    rightTitle: "CONCLUSION",
    sourceRef: src("ch. 13 Knowledge - Automation and manual flying skills, hypothesis 2 (pp. 155)"),
    cards: [
      {
        heading: "Tracking tasks",
        paragraph:
          "Most studies use tracking task accuracy (such as ILS accuracy) as a measure because it lends itself to being measured (though it is not a straightforward metric). However, accuracy on a tracking task does not necessarily predict a pilot’s ability to recover properly from a stall, fly a coordinated steep turn, or manage a manually flown engine failure. Hence inferring a level of ‘manual flying skill’ from a single measure such as ILS accuracy is problematic and can only inform a small part of the evidential picture.",
      },
      {
        heading: "Multiple supporting automation levels",
        paragraph:
          "Pilots manually handle primary flight controls under multiple supporting automation levels, such as use of the flight director, or flying in a hybrid automation configuration (e.g. with or without auto-thrust). Hence manual flying is multi-faceted.",
      },
    ],
    rightCards: [
      {
        heading: "Lack of evidence",
        paragraph:
          "Overall proficiency is currently not possible to measure scientifically in a way that accounts for all the facets of the skill. However, a lack of scientific evidence for a hypothesis is not evidence against that hypothesis, and most information still suggests declining manual skills is likely.",
      },
      {
        heading: "Likely erosion",
        paragraph:
          "In conclusion, it is likely that manual flying skills are suffering long-term erosion, although the current picture from scientific research is not definitive except in relation to some specific areas relating to current practice.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.12: Hypothesis 3 - does automation cause the erosion?",
    eyebrow: EYEBROW,
    title: "11.12 Hipótesis 3: ¿la automatización causa la erosión?",
    subtitle: "CAP 737 · Chapter 13 - Increased use of automation causes manual flying skills to erode",
    leftPct: 50,
    leftTitle: "THE THEORY",
    rightTitle: "A MISLEADING CLAIM",
    sourceRef: src("ch. 13 Knowledge - Automation and manual flying skills, hypothesis 3 (pp. 155–157)"),
    cards: [
      {
        heading: "Less practice, heavily supported",
        paragraph:
          "The theory is that the autopilot has effectively taken over the manual handling task from the pilot, causing pilots’ flying skills to decay (or not properly develop) through lack of practice. Not only has automation replaced most manual handling, but it supports almost all the remainder, through automated flight guidance (such as flight directors) and control augmentation including fly-by-wire control laws. Hence, not only do modern air transport pilots get less practice in manual flying than previous generations, but even the practice they get is heavily supported, and so traditional ‘stick and rudder’ skills are almost never required.",
      },
      {
        heading: "Four major studies",
        paragraph:
          "Four major studies are often cited as showing the impact of automation on manual flying skills. These are Veillette (1995), Ebbatson et al (2009), Casner et al/NASA (2014), and Haslbeck and Hoermann/DLR (2016).",
      },
    ],
    rightCards: [
      {
        heading: "A340 and A320 pilots",
        paragraph:
          "Haslbeck and Hoermann (2016) claimed to have found that “…Flight deck automation erodes fine motor flying skills among airline pilots”. The research compared A340 (long haul) pilots and A320 (short haul) pilots on the performance of manually flown ILS approaches. The A340 pilots were found to be worse in terms of manual-flying, using an ILS task. These results do suggest that a lack of physical practice impacts accuracy (ILS handling task), and that automation is at least one reason for the practice displacement.",
      },
      {
        heading: "A more valid claim",
        paragraph:
          "However, the precise claim that automation erodes those skills is unsupportable from the data. If the claim were correct (automation erodes fine manual flying skills) then one should question why the results were not the reverse of those obtained. The A320 group would probably have been recently exposed to more automation (monitoring, management, usage etc) than the A340 group, including more automated approaches. Hence the results seem more likely to support the opposite claim; that automation does NOT cause erosion (even though lack of practice might). [...] A more valid general claim from this research might be “Lack of current physical practice resulting from automation usage, erodes manual flying skills”.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.13: Casner, Ebbatson and Veillette",
    eyebrow: EYEBROW,
    title: "11.13 Otras investigaciones y balance",
    subtitle: "CAP 737 · Chapter 13 - Increased use of automation causes manual flying skills to erode",
    leftPct: 56,
    leftTitle: "THE RESEARCH",
    rightTitle: "SUMMARISING THE PICTURE",
    sourceRef: src("ch. 13 Knowledge - Automation and manual flying skills, hypothesis 3 (p. 157)"),
    cards: [
      {
        heading: "Casner et al (2014)",
        paragraph:
          "Research by Casner et al (2014) collected information from pilots about their current manual flying experience but reported finding no relationship between this information and manual handling performance. This research found that pilot flying skills were “mostly intact, even when pilots reported that they were infrequently practiced”.",
      },
      {
        heading: "Ebbatson (2009)",
        paragraph:
          "Ebbatson compared the proportion of time pilots had logged on manual types versus automated types, as a quasi-measure of automation exposure. This was found to be somewhat related to differences in subjective manual flying ratings, suggesting signs of a possible effect.",
      },
      {
        heading: "Veillette (1995)",
        paragraph:
          "Veillette compared pilots who flew an automated commercial aircraft with those who flew the older less automated version of the same aircraft. Differences in performance between the two groups suggested poorer manual performance in pilots from the automated type. [...] However, it does contain some limitations. One is that both groups were tested in the same simulator; despite those of automated types having become used to EFIS displays (e.g. tapes) while those on the manual types were familiar with the electro-mechanical displays.",
      },
    ],
    rightCards: [
      {
        heading: "Displacement, not direct causation",
        paragraph:
          "Despite the limitations however, these two pieces of research do provide some evidence that automation usage might negatively impact manual flying skills through displacement of manual flying exposure (as opposed to direct causation).",
      },
      {
        heading: "Overall",
        paragraph:
          "Summarising the picture overall, most of the evidence suggests that lack of practice negatively impacts manual flying skills, where automation usage is at least one factor reducing the opportunity to practice. Nevertheless, it is important to note that this is not the same as showing that automation has a direct impact on manual flying skills (positive or negative). To do this, research would need to separate the concepts of automation usage and manual flying exposure.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.14: Industry solutions and conclusions",
    eyebrow: EYEBROW,
    title: "11.14 Soluciones de la industria y conclusiones",
    subtitle: "CAP 737 · Chapter 13 - Industry solutions to the manual skills deficiency",
    leftPct: 50,
    leftTitle: "INDUSTRY SOLUTIONS",
    rightTitle: "CONCLUSIONS",
    sourceRef: src("ch. 13 Knowledge - Industry solutions; Conclusions (p. 158) | KSA 100 02 04 00"),
    cards: [
      {
        heading: "Three main strands",
        paragraph:
          "Firstly, for pilots to practice more manual flying in real operations. Secondly, for pilots to experience more manual handling during training (at all stages of their career), and thirdly for upset prevention and recovery training; meaning that pilots practice manual flying in situations that they would never experience in normal circumstances.",
      },
      {
        heading: "Safety alerts and initiatives",
        paragraph:
          "Authorities have asked operators to encourage more practice of manual flying skills in both operations and training (E.g. FAA SAFO 17007, 2017, EASA Safety Information Bulletin SIB No.: 2013-05; 2013, and Transport Canada Advisory Circular AC-600-06, 2015). This includes pilots being allowed to fly entire line sectors manually where this is deemed safe. Additionally, competency-based training regimes designed and implemented in the last decade include manual flying as a separate competency. In terms of upset prevention and recovery, training regimes are now mandated, for commercial pilot training and type ratings.",
      },
    ],
    rightCards: [
      {
        heading: "Uncertainties",
        paragraph:
          "There seems little doubt that these initiatives will have some benefits. However there remain uncertainties as to whether safety threats caused by loss of manual handling skills are reduced by the solutions. There is also the possibility that the solutions will create their own risk through inadvertent consequences.",
      },
      {
        heading: "In proper context",
        paragraph:
          "There is little doubt that more reliable and complex automation has created some inadvertent safety threats of its own, but these are less clear than is often accepted. Modern automation (complex and reliable as it is) is a vital component of ultra-safe modern aviation systems, and whereas it has undoubtably contributed to some accidents (directly or indirectly), it has almost certainly prevented many times more. Safety initiatives (including training) must work to complement rather than counter the already ultra-safe systems in place.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-11.15: Case study - San Francisco, 6 July 2013 (NTSB AAR-14-01)",
    eyebrow: EYEBROW,
    title: "11.15 Caso: San Francisco, 6 de julio de 2013",
    subtitle: "NTSB · Aircraft Accident Report AAR-14-01",
    leftPct: 50,
    leftTitle: "B777-200ER · VISUAL APPROACH TO RUNWAY 28L",
    rightTitle: "PROBABLE CAUSE AND FINDINGS",
    sourceRef: "Source: NTSB AAR-14-01 (2014), Executive Summary, Findings 7, 8, 10 and Probable Cause (public domain) | KSA 100 02 04 00",
    cards: [
      {
        heading: "Summary",
        paragraph:
          "On July 6, 2013, about 1128 Pacific daylight time, a Boeing 777-200ER [...] was on approach to runway 28L when it struck a seawall at San Francisco International Airport (SFO), San Francisco, California. Three of the 291 passengers were fatally injured. The airplane was destroyed by impact forces and a postcrash fire.",
      },
      {
        heading: "The mode change",
        paragraph:
          "In an attempt to increase the airplane’s descent rate and capture the desired glidepath, the pilot flying (PF) selected an autopilot (A/P) mode (flight level change speed [FLCH SPD]) that instead resulted in the autoflight system initiating a climb because the airplane was below the selected altitude. The PF disconnected the A/P and moved the thrust levers to idle, which caused the autothrottle (A/T) to change to the HOLD mode, a mode in which the A/T does not control airspeed. The PF then pitched the airplane down and increased the descent rate. Neither the PF, the pilot monitoring (PM), nor the observer noted the change in A/T mode to HOLD.",
      },
    ],
    rightCards: [
      {
        heading: "Probable cause",
        paragraph:
          "The flight crew’s mismanagement of the airplane’s descent during the visual approach, the pilot flying’s unintended deactivation of automatic airspeed control, the flight crew’s inadequate monitoring of airspeed, and the flight crew’s delayed execution of a go-around after they became aware that the airplane was below acceptable glidepath and airspeed tolerances.",
      },
      {
        heading: "Nonstandard communication",
        paragraph:
          "Nonstandard communication and coordination between the pilot flying and the pilot monitoring when making selections on the mode control panel to control the autopilot flight director system (AFDS) and autothrottle (A/T) likely resulted, at least in part, from role confusion and subsequently degraded their awareness of the AFDS and A/T modes.",
      },
      {
        heading: "Automation reliance",
        paragraph:
          "Insufficient flight crew monitoring of airspeed indications during the approach likely resulted from expectancy, increased workload, fatigue, and automation reliance.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_11_VIDEOS: MccVideoInsert[] = [
  {
    after: "11.7",
    suffix: "b",
    title: "Vídeo: diseño y automatización (CASA Australia)",
    video: { youtubeId: "1k6YxjOlUEw", title: "Human factors for pilots - Design and automation", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 847 },
  },
  {
    after: "11.14",
    suffix: "b",
    title: "Vídeo: gestión de la trayectoria con automatización",
    video: { youtubeId: "4aOi1lCOHdY", title: "CBTA Overview: Flight Path Management (Automation)", channel: "Boeing", durationSeconds: 593 },
  },
];

const CRM_11_SLIDES = insertVideoSlides(CRM_11_BASE_SLIDES, CRM_11_VIDEOS);

export const MCC_CRM_11: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000511",
  course_id: MCC_COURSE_ID,
  title: "CRM-11. Automatización y pilotaje manual",
  slug: "crm-11-automatizacion",
  sequence_order: 47,
  lesson_order: 47,
  min_seconds: mccLessonMinSeconds(CRM_11_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_11_SLIDES),
};

export const CRM_11_SLIDE_COUNT = CRM_11_SLIDES.length;
