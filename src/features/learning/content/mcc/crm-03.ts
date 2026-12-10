/**
 * CRM-03 — Atención, vigilancia y monitorización. Anexo 10 §2.2.1 Día 1 (tripulante f) y Día 2 (tripulación de vuelo c).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 3 «Attention» y cap. 4 «Vigilance and Monitoring», partes «Knowledge» y
 * «Application of knowledge». Se omiten «Application to training» y «Competencies» (para el instructor).
 * Competencias más relacionadas (CAP 737): C3, C4, C6, C7, C8. Objetivos EASA 100 KSA: 100 02 04 00 (01)(02), 100 02 05 00 (05).
 * Caso real (3.5): NTSB AAR-73-14, L-1011 en los Everglades (1972), dominio público; sin nombre del operador.
 * Vídeos: Daniel Simons (3.2b) y CASA Australia (3.4b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · CRM-03";
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_03_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-03.1: Attention",
    eyebrow: EYEBROW,
    title: "3.1 La atención es limitada",
    subtitle: "CAP 737 · Chapter 3 - Attention",
    leftPct: 50,
    leftTitle: "ATTENTION",
    rightTitle: "CAPACITY AND RESOURCE",
    sourceRef: src("ch. 3 Knowledge (pp. 36–37) | C6, C7, C8"),
    cards: [
      {
        heading: "Attention is limited",
        paragraph:
          "To pay attention to something is to concentrate on it, whether that is a stimulus that has been sensed, a known threat, a decision, a calculation, etc. Critically, attention is limited; if some attention is being used for one thing then it cannot be used for something else.",
      },
      {
        heading: "One thing at a time",
        paragraph:
          "A person can choose to pay their attention wherever they deem it necessary (the visual scene, a conversation, thoughts, actions, etc.). That does not mean attention is required to do everything; e.g. autonomous actions such as walking or driving a car can continue without attention. It is generally accepted that we can only fully concentrate on (pay attention to) one thing at a time. As well as voluntarily controlling what and where to pay attention, attention can also be diverted or captured (e.g. by a flashing light).",
      },
    ],
    rightCards: [
      {
        heading: "Workload and multi-tasking",
        paragraph:
          "Attention is aligned with capacity and resource because some difficult tasks need a lot of attention (sometimes too much) and there is only a limited supply. As such, attention is one of the most important hypothetical concepts when considering workload and multi-tasking.",
      },
      {
        heading: "Sensed is not noticed",
        paragraph:
          "The sensory organs and their memory buffers (sensory memory) are not discerning; they will collect practically everything that they are able to physically sense. Hence much of the time pilots may not notice something when in fact they have physically sensed it.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-03.2: Inattentional blindness",
    eyebrow: EYEBROW,
    title: "3.2 Ceguera por falta de atención",
    subtitle: "CAP 737 · Chapter 3 - Attention",
    leftPct: 50,
    leftTitle: "ONLY A SMALL PROPORTION CATCHES ATTENTION",
    rightTitle: "FILTER OR SELECTION",
    sourceRef: src("ch. 3 Knowledge (p. 36)"),
    cards: [
      {
        heading: "Inattentional blindness",
        paragraph:
          "Huge amounts of data hit the senses but only a small proportion ever catch attention and enter awareness. Therefore it must not be assumed that whenever something is sensed (e.g. seen by the eye or heard by the eardrum) it has been noticed. A good example comes from the excellent work on inattentional blindness from institutions such as the University of Illinois Visual Cognition Lab (the well-known and well-used example being the famous Basketball game by Chabris and Simon).",
      },
      {
        heading: "Surprising what can be missed",
        paragraph:
          "Sometimes things that would appear to be perfectly audible or visible do not catch our attention and may not receive further conscious processing. The brain only has the capacity to process a small amount of what is sensed, and it can be surprising what can be missed.",
      },
    ],
    rightCards: [
      {
        heading: "A filter",
        paragraph:
          "A whole field of science is dedicated to how and why we become aware of some stimuli but not others. A traditional theory is that of a filter, which prevents all but the most important sensory information from getting through to the working memory.",
      },
      {
        heading: "Selection",
        paragraph:
          "More modern theories suggest that rather than actively blocking out stimuli, the brain makes selections (based on subliminal perceptions and expectations) and prioritises certain stimuli over others for attentional scrutiny. In basic practical terms, we can consider the effect to be the same whether a result of filtering or selection.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-03.3: Attentional breakthrough",
    eyebrow: EYEBROW,
    title: "3.3 Qué capta la atención",
    subtitle: "CAP 737 · Chapter 3 - Attention",
    leftPct: 50,
    leftTitle: "ATTENTIONAL ‘BREAKTHROUGH’",
    rightTitle: "THE ‘COCKTAIL PARTY EFFECT’",
    sourceRef: src("ch. 3 Knowledge (p. 37)"),
    cards: [
      {
        heading: "Physical properties",
        paragraph:
          "When stimuli cause attention to be drawn to them, this can be called attentional ‘breakthrough’. Ideally, critical information such as an alarm should breakthrough but irrelevant background ‘clutter’ (noise) should not. Bigger, louder, brighter stimuli and those with relative movement stand out from the background and are more likely to breakthrough (draw attention / get through the filter).",
      },
      {
        heading: "Very high workload",
        paragraph:
          "Occasionally however, particularly during very high workload, even a very salient stimulus will fail to ‘breakthrough’. For example, in many of the classic passenger evacuation trials by the late Professor Helen Muir OBE, participants reported a lack of noise during the evacuation, when in fact there had been a tremendous din. Clearly the sound had vibrated participants’ eardrums, but their brains had not consciously registered the noise.",
      },
    ],
    rightCards: [
      {
        heading: "Meaning",
        paragraph:
          "Whereas physical properties can help a stimulus breakthrough to attention, the ‘meaning’ of a stimulus can also help. With many conversations occurring all around, one conversation can suddenly breakthrough to attention because a word or phrase was particularly meaningful (the classic example is a person hearing their own name mentioned in another conversation that they were not paying attention to).",
      },
      {
        heading: "Pre-processing",
        paragraph:
          "This suggests that there is at least some pre-processing of stimuli prior to attention being drawn, even if it is not realized or remembered.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-03.4: Application - attention",
    eyebrow: EYEBROW,
    title: "3.4 Aplicación: no darse cuenta",
    subtitle: "CAP 737 · Application of knowledge - attention",
    leftPct: 50,
    leftTitle: "‘NOT NOTICING SOMETHING’",
    rightTitle: "AN ATTENTIONAL COMPROMISE",
    sourceRef: src("ch. 3 Application of knowledge - attention (pp. 37–39) | KSA 100 02 05 00 (05)"),
    cards: [
      {
        heading: "Often cited as the cause of accidents",
        paragraph:
          "The general issue of ‘not noticing something’ is often cited as the cause of accidents; e.g. VFR mid-air collisions (ineffective lookout), low speed events (failure to monitor airspeed), automation related events (failed to notice the autopilot disengage, or failed to monitor mode annunciators), lateral disorientation accidents (failed to cross-check the navigation), configuration related events (failed to notice the flaps were not set), and many others.",
      },
      {
        heading: "Why were the pilots not aware?",
        paragraph:
          "It is usually true in hindsight that had these critical parameters caught the pilots’ attention at a specific point then the accident would have been prevented. Whereas it is debatable whether this constitutes a fair determination of cause, it is important to ask why the pilots were not aware of the information at that time.",
      },
    ],
    rightCards: [
      {
        heading: "Juggling attentional needs",
        paragraph:
          "Pilot’s attentional need is sometimes greater than the mental resources available to them, and so attention must be carefully managed by the brain. For example, a visual manually flown final turn requires a pilot to share visual attention between at least three widely separated areas (the runway, the airspeed, and the attitude). In many similar situations pilots must juggle attentional needs. Solutions usually lie in planning and workload management (managing attentional resource) and/or skill development.",
      },
      {
        heading: "Low workload",
        paragraph:
          "Occasionally attention can be distracted away from the primary task because of low workload, particularly when the distraction has emotional relevance or interest. This is especially possible when everything is going well, or as planned.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Anecdote: “Flying a visual approach to one of the thousand islands in the Med, I was fascinated by the perfect combination of blue sky, emerald sea and inviting landing strip glittering under the sun. [...] Then the FO’s voice came – “What you are aiming at is the taxiway Captain.” It was only then, I acknowledged the beauty of the runway as well.”",
    },
  },
  {
    comment: "SLIDE CRM-03.5: Case study - Everglades, 29 December 1972 (NTSB AAR-73-14)",
    eyebrow: EYEBROW,
    title: "3.5 Caso: Everglades, 29 de diciembre de 1972",
    subtitle: "NTSB · Aircraft Accident Report AAR-73-14",
    leftPct: 50,
    leftTitle: "L-1011 · NEAR MIAMI, FLORIDA",
    rightTitle: "AN ATTENTIONAL PERSPECTIVE (CAP 737)",
    sourceRef:
      "Source: NTSB AAR-73-14 (1973), Synopsis and Probable Cause (public domain) | CAA CAP 737 (2023) ch. 3 Application of knowledge (p. 38) | KSA 100 02 04 00 (02)",
    cards: [
      {
        heading: "Synopsis",
        paragraph:
          "A Lockheed L-1011 crashed at 2342 eastern standard time, December 29, 1972, approximately 18 miles west-northwest of Miami International Airport. The flight diverted from its approach because the nose landing gear position indicating system of the aircraft did not indicate that the nose gear was locked in the down position. The aircraft climbed to 2,000 feet and followed a clearance to proceed west from the airport at that altitude. During this time, the crew attempted to correct the malfunction and to determine whether or not the nose landing gear was extended.",
      },
      {
        heading: "Probable cause",
        paragraph:
          "The failure of the flight crew to monitor the flight instruments during the final 4 minutes of flight, and to detect an unexpected descent soon enough to prevent impact with the ground. Preoccupation with a malfunction of the nose landing gear position indicating system distracted the crew’s attention from the instruments and allowed the descent to go unnoticed.",
      },
    ],
    rightCards: [
      {
        heading: "Mode awareness",
        paragraph:
          "[The L-1011 lost in the Everglades was] perhaps the first ‘modern’ highly automated airliner lost through a problem of automation ‘mode awareness’ (1972). The autopilot changed mode; it stopped holding the altitude and allowed the aircraft to descend. The audible chime that signified this change went unnoticed, meaning that it did not ‘breakthrough’ to the pilots’ attention, and they were unaware [of] the descent. There were few outside visual references. The visual mode annunciators on the instrument panel did not draw the pilots’ attention, and if they did their meaning was not perceived. All crew were involved in solving a problem, and so their attentional resources were heavily utilized (a CRM issue).",
      },
      {
        heading: "Attention already elsewhere",
        paragraph:
          "Pilots’ attention was already on an activity that felt important, and so the chime did not breakthrough to consciousness. It is debatable whether it would have done so had it been louder or brighter.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-03.6: Vigilance and the vigilance decrement",
    eyebrow: EYEBROW,
    title: "3.6 Vigilancia: el decremento de la vigilancia",
    subtitle: "CAP 737 · Chapter 4 - Vigilance and Monitoring",
    leftPct: 50,
    leftTitle: "VIGILANCE",
    rightTitle: "NOT BOREDOM: WORKLOAD",
    sourceRef: src("ch. 4 Knowledge - Vigilance (pp. 41–42) | C3, C4, C7, C8"),
    cards: [
      {
        heading: "Definition",
        paragraph:
          "Vigilance refers to sustaining attention on something so as to notice when a non-ordinary event happens (e.g. monitoring a radar screen in case of incoming threats). The term vigilance is usually used to refer to tasks where the object of interest is independent of the person monitoring it and this is an important area in the operational oversight of modern automated systems.",
      },
      {
        heading: "The vigilance decrement",
        paragraph:
          "Researchers such as Norman Mackworth helped to firmly establish the concept of ‘performance decrement’ in valid vigilance tasks (see Mackworth, 1948). It was shown that vigilance performance dipped significantly within half an hour. [...] This drop is still known as the vigilance decrement. It is now agreed that most of it occurs within just 15 minutes of starting a vigilance task (Teichner, 1974) and can occur within a few minutes if the vigilance task is especially demanding.",
      },
    ],
    rightCards: [
      {
        heading: "Workload, frustration, fatigue and stress",
        paragraph:
          "The traditional view was that vigilance tasks were so undemanding that users became bored, and it was this ‘underload’ that caused attention to be withdrawn leading to the decrement. However, it is now commonly accepted that true vigilance tasks create high workload, frustration, fatigue and stress (Warm JS, Parasuraman R, Matthews G, 2008). It is hypothesised that attention is withdrawn from the task because of its unrewarding workload and perceived relevance.",
      },
      {
        heading: "Vigilance and fatigue",
        paragraph:
          "It has been demonstrated that maintaining vigilance will add to fatigue and will be more difficult when fatigued. Fatigue and vigilance are nevertheless independent entities.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "There is no ‘silver bullet’ for improving vigilance. No matter how much good intention or motivation someone has, they will still be subject to vigilance decrement.",
    },
  },
  {
    comment: "SLIDE CRM-03.7: Monitoring",
    eyebrow: EYEBROW,
    title: "3.7 Monitorización",
    subtitle: "CAP 737 · Chapter 4 - Monitoring",
    leftPct: 50,
    leftTitle: "MONITORING",
    rightTitle: "SCAN PATTERNS",
    sourceRef: src("ch. 4 Knowledge - Monitoring (p. 42) | KSA 100 02 04 00 (01)"),
    cards: [
      {
        heading: "Definition",
        paragraph:
          "Monitoring can be considered the practice of continually looking and listening to what is happening to update current knowledge of the situation (i.e. to maintain situation or system awareness). In the context of flying an aircraft, the concept of vigilance is often used synonymously with the concept of ‘monitoring’.",
      },
      {
        heading: "Monitoring and vigilance",
        paragraph:
          "It is best to consider them as subtly different concepts. Vigilance can be viewed as a general process of maintaining awareness of a system (or parameters), whereas ‘monitoring’ usually refers to the mechanics of collecting the information (and possibly interpreting it).",
      },
      {
        heading: "Awareness can be reduced",
        paragraph:
          "Whereas awareness can be reduced by vigilance decrement, it also can be negatively impacted by the monitoring processes, independent of vigilance decrement. For example, by a pilot’s attention being distracted by a different priority, or a pilot mistakenly believing that monitoring a certain piece of information is no longer required for the task.",
      },
    ],
    rightCards: [
      {
        heading: "The selective radial ‘T’ scan",
        paragraph:
          "There is no specifically recognised ‘best practice’ when it comes to monitoring in the cockpit. The only recognised general ‘scan pattern’ is the selective radial ‘T’ scan, used when instrument flying. This is a general pattern involving a core scan on the attitude director with various samples of the performance instruments.",
      },
      {
        heading: "Under autopilot control",
        paragraph:
          "In terms of monitoring under autopilot control, flying pilots and monitoring pilots have no defined scan ‘pattern’, and tend to be similar in their allocation of attention.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-03.8: Application - vigilance and monitoring in automated aircraft",
    eyebrow: EYEBROW,
    title: "3.8 Aplicación: vigilancia en aviones automatizados",
    subtitle: "CAP 737 · Application of knowledge - vigilance & monitoring",
    leftPct: 50,
    leftTitle: "MODERN AUTOMATED AIRCRAFT",
    rightTitle: "WHAT GETS DROPPED",
    sourceRef: src("ch. 4 Application of knowledge - vigilance & monitoring (pp. 43–44)"),
    cards: [
      {
        heading: "Continually re-visiting parameters",
        paragraph:
          "In modern automated aircraft, pilots are not expected to pay attention to a single specific item for an extended period of time, but to continually re-visit various parameters. Such checking may well decrease in frequency or attentiveness. Secondary checking increases workload and since it rarely leads to intervention or consequence (mainly due to technical reliability) it causes frustration and stress as described in vigilance research.",
      },
      {
        heading: "Attention narrows",
        paragraph:
          "Because pilots must scan numerous sources of information it can be unrealistic after an event to suggest a pilot suffered a lack of vigilance; it is just as likely that their attention was elsewhere, particularly when a lot was happening. When workload becomes high on a primary task such as manual flying or emergency actions, attention narrows to that task, and so monitoring of other sources degrades. This is not an effect of vigilance or fatigue; it is a matter of cognitive workload.",
      },
    ],
    rightCards: [
      {
        heading: "Even when workload is low",
        paragraph:
          "Even when workload is low it is almost inevitable that high levels of vigilance are not maintained. Elements that are seemingly unchanging (reliably static), or have no direct feedback to the main task, or are rarely consequential, or are not easy to interpret, will often be dropped quickly. Unfortunately, modern automated flight decks contain a lot of information sources that fit these descriptions.",
      },
      {
        heading: "Anecdote",
        paragraph:
          "The aircraft was in the cruise with the autopilot fully coupled when the commander (PM) became aware that the first officer (PF) was staring out of his side window and that something on the ground had drawn his attention. The commander decided to time how long it would take before the first officer’s attention returned to scanning the instruments. His attention was diverted for over three minutes.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-03.9: We monitor less than we think",
    eyebrow: EYEBROW,
    title: "3.9 Monitorizamos menos de lo que creemos",
    subtitle: "CAP 737 · Application of knowledge - vigilance & monitoring",
    leftPct: 50,
    leftTitle: "A FALSE IMPRESSION",
    rightTitle: "CLOSED LOOP MONITORING",
    sourceRef: src("ch. 4 Application of knowledge - vigilance & monitoring (p. 44)"),
    cards: [
      {
        heading: "Dropping sources from the scan",
        paragraph:
          "When pilots drop sources from their scan, they often do not remember dropping those unless a reason arises. However, occasionally a pilot makes an effort or recalls the readings, and in these cases they recall monitoring that source. Hence pilots can gain a false impression of their own ability to monitor (while noticing the lack of monitoring in others).",
      },
      {
        heading: "Anecdote",
        paragraph:
          "The experienced training captain was becoming more and more passionate; “How many times do I have to tell these guys to monitor properly? They engage the autopilot and just stop monitoring!” I wondered how to break the news to him that during the simulator experiment that he was now being debriefed about, he and his co pilot had missed the deliberately failed instrument that he was now referring to. It wasn’t that he or his pilots were complacent, it was that they were human.",
      },
    ],
    rightCards: [
      {
        heading: "All levels of experience",
        paragraph:
          "Pilots of all levels of experience are susceptible to this monitoring degradation and the brain is very quick to determine what is and is not worthy of attention in a scan (a matter of minutes).",
      },
      {
        heading: "Control and tracking tasks",
        paragraph:
          "It is generally recognized that closed loop monitoring tasks (such as control or tracking tasks) suffer far less from the effect of vigilance decrement. For example, when a pilot is flying an aircraft manually in IMC there is very little decrement in terms of vigilance towards the primary flight instruments. One hypothesis is that because the controlling task is more aligned with the brain’s normal functioning there is no build-up of stress or frustration, and so no urge to reduce attention on task.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_03_VIDEOS: MccVideoInsert[] = [
  {
    after: "3.2",
    suffix: "b",
    title: "Vídeo: prueba de atención selectiva",
    video: { youtubeId: "vJG698U2Mvo", title: "Selective attention test (Simons and Chabris)", channel: "Daniel Simons", durationSeconds: 82 },
  },
  {
    after: "3.4",
    suffix: "b",
    title: "Vídeo: procesamiento humano de la información",
    video: { youtubeId: "Hbhi3sVgNkg", title: "Human factors for pilots - Human information processing", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 794 },
  },
];

const CRM_03_SLIDES = insertVideoSlides(CRM_03_BASE_SLIDES, CRM_03_VIDEOS);

export const MCC_CRM_03: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000503",
  course_id: MCC_COURSE_ID,
  title: "CRM-03. Atención, vigilancia y monitorización",
  slug: "crm-03-atencion-vigilancia-monitorizacion",
  sequence_order: 39,
  lesson_order: 39,
  min_seconds: mccLessonMinSeconds(CRM_03_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_03_SLIDES),
};

export const CRM_03_SLIDE_COUNT = CRM_03_SLIDES.length;
