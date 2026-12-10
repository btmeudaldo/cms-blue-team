/**
 * CRM-06 — Sorpresa y sobresalto. Anexo 10 §2.2.1 Día 2 (tripulación f, g: sorpresa, sobresalto y resiliencia).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 7 «Surprise and Startle», partes «Knowledge» y «Application of
 * knowledge». Se omiten «Application to Training» y «Competencies» (para el instructor).
 * Competencias más relacionadas (CAP 737): C7, C8. Objetivos EASA 100 KSA: 100 03 02 00 (UPRT: resilience, surprise and startle).
 * Caso real (6.7): NTSB AAR-10-01, Q400 en Buffalo (2009), dominio público; sin nombre del operador.
 * Vídeos: animación 3-D de la NTSB del caso (canal oficial NTSBgov, 6.7b) y FAA «Startle Response» (6.8b, 6.8c).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · CRM-06";
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_06_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-06.1: Startle reflex",
    eyebrow: EYEBROW,
    title: "6.1 El reflejo de sobresalto",
    subtitle: "CAP 737 · Chapter 7 - Surprise and Startle",
    leftPct: 50,
    leftTitle: "STARTLE REFLEX",
    rightTitle: "EFFECTS FOR PILOTS",
    sourceRef: src("ch. 7 Knowledge - Startle Reflex (p. 79) | C7, C8"),
    cards: [
      {
        heading: "A reflex-like event",
        paragraph:
          "The human startle reflex was famously investigated by Landis and Hunt (1939) who filmed the reactions of people to an unexpected pistol shot occurring just behind them. It is now well established that there is a reflex-like event (startle reflex) that blinks the eyes and causes a whole body ‘jerk’ to occur (similar to that sometimes caused in sleep).",
      },
      {
        heading: "Causes",
        paragraph:
          "Many things can cause (or contribute to) a startle reflex, including sudden noises, unexpected tactile sensations, abrupt shocking perceptions, the sensation of falling or an abrupt visual stimulus.",
      },
    ],
    rightCards: [
      {
        heading: "Little sustained impact",
        paragraph:
          "There is little evidence that a startle reflex alone creates much of a sustained or lasting impact on cognitive functions (although there are some minor and short-lived physiological changes such as raised heart rate). A skilled motor task will be momentarily disrupted by a startle reflex but return to normal within five to ten seconds.",
      },
      {
        heading: "Interruption and distraction",
        paragraph:
          "For pilots, the main effects of the pure startle reflex are the interruption of the on-going process and distraction of attention towards the stimulus. These happen almost immediately, and can be quickly dealt with if the cause is found to be non-threatening. A further possibility is that any ‘primed’ motor action may be triggered.",
      },
      {
        heading: "Reaction to fear",
        paragraph:
          "A perception of fear can cause a startle reflex to be potentiated (more pronounced) should it occur and attention to become more focused. In a state of fear, very little is required to trigger a full ‘fight or flight’ response (a startle will probably be sufficient at this point).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-06.2: Fight or flight",
    eyebrow: EYEBROW,
    title: "6.2 Lucha o huida",
    subtitle: "CAP 737 · Chapter 7 - Fight or Flight",
    leftPct: 40,
    leftTitle: "FIGHT OR FLIGHT",
    rightTitle: "ANECDOTE (GENERAL AVIATION PILOT, NON-IMC RATED)",
    sourceRef: src("ch. 7 Knowledge - Fight or Flight (pp. 80–81)"),
    cards: [
      {
        heading: "The alarm reaction",
        paragraph:
          "When we perceive a serious and imminent threat (whether we are already in a high state of fear or not) the hypothalamus initiates a cascade of events (nervous and hormonal) such as increased heart rate and breathing, secretion of adrenaline, and increased sweating. This is called the alarm reaction and is part of ‘fight or flight’. No startle is required to activate the fight or flight response, although a startling stimulus may be part of, or coincident with, the same threat.",
      },
      {
        heading: "Impact on cognition",
        paragraph:
          "The alarm element of the fight or flight response also appears to have an immediate and sustained impact on our cognition. Almost all mental capacity becomes focussed on the threat and/or the escape from it. As long as the required response to the threat is to engage in a single basic task (i.e. a single learned skill or set of easy steps) then this focussing of attentional resource can be beneficial.",
      },
    ],
    rightCards: [
      {
        heading: "The longest 6 minutes",
        paragraph:
          "Before we could execute a 180 turn, cloud in our 9 o’clock position rapidly engulfed us. A heightened sense of hearing coupled with adrenaline amplified some disturbing rattles in the cabin, including the sound of pelting rain, and startled us into the most alert state of mind that we have ever been in. After invaluable guidance from London Radar, we emerged into VMC after the longest 6 minutes of our lives!",
      },
      {
        heading: "Why it worked",
        paragraph:
          "ATC involvement was crucial, because it meant problem solving tasks and ambiguity were lifted off the pilot who could simply concentrate all attention on carrying out that single basic flying task.",
      },
      {
        heading: "‘Primacy’",
        paragraph:
          "[...] There is little evidence that long-term memory or skills are negatively affected, except in terms of manipulation issues (coordinating the skill, e.g. with tremor). So it is probable that old established learning and innate knowledge trumps new learning during fight or flight. This may be part of the explanation for an effect often called ‘primacy’ whereby individuals report that in difficult situations they reverted to early (or previous) learning, even when it was inappropriate to do so (for example reverting to the handling characteristics of a previous aircraft type).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-06.3: A vicious circle",
    eyebrow: EYEBROW,
    title: "6.3 Un círculo vicioso",
    subtitle: "CAP 737 · Chapter 7 - A vicious circle",
    leftPct: 50,
    leftTitle: "MENTALLY ‘STUCK’",
    rightTitle: "MODERN FLIGHT DECKS",
    sourceRef: src("ch. 7 Knowledge - A vicious circle (pp. 81–82)"),
    cards: [
      {
        heading: "Ambiguous situations",
        paragraph:
          "Hypothetically and anecdotally, during fight or flight pilots can get mentally ‘stuck’ within a situation (unable to interpret or resolve a situation, and unable to move on, even if that situation would present no problems under normal circumstances). This usually happens when, unlike the above anecdote, the situation is ambiguous or requires problem solving.",
      },
      {
        heading: "Assessment against response",
        paragraph:
          "In fight or flight, the brain wants to quickly establish a very basic mental model then drop any assessment process in order to concentrate all attention to the response. But if resources are not given to assessment and problem solving then the person cannot decide the best response. This situation would be best described as a vicious circle. During the fight or flight response the brain favours sources of information that require the minimum of processing. This means simple ‘real-world’ cues or conditioned cues and responses.",
      },
    ],
    rightCards: [
      {
        heading: "Abstract information",
        paragraph:
          "Humans are not perfectly adapted to perceive the cues and information from modern interfaces. The brain requires a basic and quick understanding of the problem in order to act at once. But because flight deck information is often abstract and unnatural, the pilot requires more time to work out the problem than they would if the cues were natural real-world ones; time that they are unconsciously not willing to allow. Unless this conflict is resolved, the pilot becomes mentally ‘stuck’.",
      },
      {
        heading: "An unusual attitude",
        paragraph:
          "While easy enough normally, when experiencing extreme fight or flight, a pilot may glance at the attitude indicator but be unable to make sense of it (particularly an unusual and unfamiliar attitude) because the brain does not want to dwell on assessment, but wants to move to engagement in the task resolution. The pilot is stuck. Anecdotally, this feels like a mental block.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-06.4: No easy solution",
    eyebrow: EYEBROW,
    title: "6.4 No hay una salida fácil",
    subtitle: "CAP 737 · Chapter 7 - A vicious circle",
    leftPct: 50,
    leftTitle: "THERE IS NO EASY SOLUTION",
    rightTitle: "ANECDOTE",
    sourceRef: src("ch. 7 Knowledge - A vicious circle (p. 82)"),
    cards: [
      {
        heading: "1. A spurious or guessed response",
        paragraph:
          "If the pilot yields to the unconscious urge and breaks the vicious circle by making a spurious or guessed response then this could solve the situation by lucky chance (an action was effective) but also risks disaster (such as a fatally wrong control input). In any case, if the action does not solve the situation (or leads to a further threatening situation) the fight or flight continues, and nothing is resolved.",
      },
      {
        heading: "2. Continue processing",
        paragraph:
          "Alternatively, if the pilot continues trying to process the information then they may not receive the resource to process it while in that state, and so remain stuck.",
      },
    ],
    rightCards: [
      {
        heading: "‘I have control’",
        paragraph:
          "While flying straight and level in the cruise during an early instrument flying detail, the increasing pressure (levels of concentration and air traffic input) eventually became too much. Loss of Situation awareness and orientation was sudden with no obvious warning precursor. Despite staring at the instruments, nothing made sense. At this point the only option appeared to be to eject. However this was an instructional detail, and the reassuring words ‘I have control’ were sufficient to completely negate the workload pressure. As quickly as the mental picture was lost, it was regained.",
      },
      {
        heading: "Analysis",
        paragraph:
          "It is likely that the increasing pressure and workload narrowed attention causing difficulty in managing the various tasks, and ended in a fight or flight response (perhaps in response to the realization of being overloaded). The action of the instructor taking control resolved the threat. From that point mental resources and time were no longer quite so focussed on the perceived threat, and interpretation quickly occurred.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-06.5: Application - startle reflex and fight or flight",
    eyebrow: EYEBROW,
    title: "6.5 Aplicación: el «startle effect»",
    subtitle: "CAP 737 · Application of knowledge - Surprise and Startle",
    leftPct: 50,
    leftTitle: "STARTLE REFLEX",
    rightTitle: "FIGHT OR FLIGHT",
    sourceRef: src("ch. 7 Application of knowledge - Surprise and Startle (pp. 82–83)"),
    cards: [
      {
        heading: "Not a serious sustained problem",
        paragraph:
          "The startle reflex should not cause serious sustained problems for pilots in most circumstances. One recent possibility however is that due to the industry focus on ‘startle effect’ or ‘startle factor’ and the linking of it to disturbing accidents (often inaccurately or through conjecture) some less confident pilots could mistakenly infer that a startle itself may seriously affect their ability, generating a fight or flight response.",
      },
      {
        heading: "Intensity",
        paragraph:
          "Without continual exposure to all possible startle stimuli, we cannot avoid the startle reflex, and cannot control it as it occurs. A particularly intense startle will be caused either by the magnitude and onset of the stimulus, or by a person’s underlying feeling at the time, particularly of fear or anticipation.",
      },
    ],
    rightCards: [
      {
        heading: "A reaction to perceptions",
        paragraph:
          "The [fight or flight] response is an innate reaction (i.e. hard-wired), but there is also generally agreed to be an overall element of learned emotional response. [...] Recall that it is the perception or interpretation of the situation (not the situation itself) that the body reacts to. This is one reason why given a common set of circumstances, some people will experience a [fight or flight] response, whereas others will not.",
      },
      {
        heading: "Reducing the perception of fear",
        paragraph:
          "A realistic (but not particularly practical) way to reduce the effect is to reduce the perception of fear caused by exposure to the situation. Reduced fear of situations can happen at a slightly more general level (for example becoming more confident in one’s ability to cope with emergencies, more familiar with an aircraft type or more familiar with unusual situations or upsets).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-06.6: Application - simple, rule-based responses",
    eyebrow: EYEBROW,
    title: "6.6 Aplicación: respuestas simples y basadas en reglas",
    subtitle: "CAP 737 · Application of knowledge - Surprise and Startle",
    leftPct: 50,
    leftTitle: "ALIGN THE TASK EXPECTATION",
    rightTitle: "ANECDOTE (CABIN CREW)",
    sourceRef: src("ch. 7 Application of knowledge - Surprise and Startle (pp. 83–84) | KSA 100 03 02 00 (05)"),
    cards: [
      {
        heading: "The simplest solution possible",
        paragraph:
          "A more practically realistic counter-measure is to align the task expectation in a way that recognizes the cognitive response. This points towards the need for the simplest assessment or solution possible to remain safe. Recall that in a fight or flight state the brain likes to respond as quickly as possible (or at least get closure of the assessment process) and does not like to engage in difficult processing or thinking about what action might be best. Well learned, easy, rule-based tasks will be very attractive, and preferred in such situations.",
      },
      {
        heading: "QRH drills and checklists",
        paragraph:
          "This explains why running QRH drills or checklists is both effective and calming. It is very comforting for pilots to be able to run through a set of familiar, well-defined rule based-steps, and doing this can help to maintain a functional flight deck. Each easy, rule-based task, gives that pilot perceived control of a task and with it the possibility to break out of any vicious fight or flight circle.",
      },
    ],
    rightCards: [
      {
        heading: "Counting passengers",
        paragraph:
          "We had to ‘de-plane’ due to an APU fire. There was some confusion among cabin crew and passengers. I had no clear role (my door was not in use) and I felt rising panic as I wondered what to do. However as the evacuation started I found myself counting the exiting passengers, so that we would know when it was complete. This felt like an important thing to do and although challenging in that situation, it was a task that I could achieve. I suddenly felt calm and in control. I was able to say for sure when we had definitely evacuated all 139 passengers.",
      },
      {
        heading: "Breaking the cycle",
        paragraph:
          "In the above anecdote, after a probable fight or flight response, the crew-member defaulted to a clear rule-based task that was within her capability when in a fight or flight state (counting is learned early in life). At that point, she broke the cycle and could function clearly again.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-06.7: Case study - Buffalo, 12 February 2009 (NTSB AAR-10-01)",
    eyebrow: EYEBROW,
    title: "6.7 Caso: Buffalo, 12 de febrero de 2009",
    subtitle: "NTSB · Aircraft Accident Report AAR-10-01",
    leftPct: 50,
    leftTitle: "Q400 · INSTRUMENT APPROACH TO BUFFALO",
    rightTitle: "FINDINGS",
    sourceRef: "Source: NTSB AAR-10-01 (2010), Executive Summary and Findings 8, 11, 12, 19 (public domain) | KSA 100 03 02 00 (05)",
    cards: [
      {
        heading: "Summary",
        paragraph:
          "On February 12, 2009, about 2217 eastern standard time, a Bombardier DHC-8-400 was on an instrument approach to Buffalo-Niagara International Airport, Buffalo, New York, when it crashed into a residence in Clarence Center, New York, about 5 nautical miles northeast of the airport. The 2 pilots, 2 flight attendants, and 45 passengers aboard the airplane were killed, one person on the ground was killed. Night visual meteorological conditions prevailed at the time of the accident.",
      },
      {
        heading: "Probable cause",
        paragraph:
          "The captain’s inappropriate response to the activation of the stick shaker, which led to an aerodynamic stall from which the airplane did not recover. Contributing to the accident were (1) the flight crew’s failure to monitor airspeed in relation to the rising position of the low-speed cue, (2) the flight crew’s failure to adhere to sterile cockpit procedures, (3) the captain’s failure to effectively manage the flight, and (4) [the operator’s] inadequate procedures for airspeed selection and management during approaches in icing conditions.",
      },
    ],
    rightCards: [
      {
        heading: "Explicit cues",
        paragraph:
          "Explicit cues associated with the impending stick shaker onset, including the decreasing margin between indicated airspeed and the low-speed cue, the airspeed trend vector pointing downward into the low-speed cue, the changing color of the numbers on the airplane’s indicated airspeed display, and the airplane’s excessive nose-up pitch attitude, were presented on the flight instruments with adequate time for the pilots to initiate corrective action, but neither pilot responded to the presence of these cues.",
      },
      {
        heading: "Startle and confusion",
        paragraph:
          "The captain’s response to stick shaker activation should have been automatic, but his improper flight control inputs were inconsistent with his training and were instead consistent with startle and confusion. The captain did not recognize the stick pusher’s action to decrease angle-of-attack as a proper step in a stall recovery.",
      },
      {
        heading: "Monitoring",
        paragraph:
          "The monitoring errors made by the accident flight crew demonstrate the continuing need for specific pilot training on active monitoring skills.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-06.8: Application - when ‘aviate’ is not simple enough",
    eyebrow: EYEBROW,
    title: "6.8 Cuando «aviate» no es lo bastante simple",
    subtitle: "CAP 737 · Application of knowledge - Surprise and Startle",
    leftPct: 50,
    leftTitle: "A PREPARED LINEAR, SIMPLE, RULE-BASED RESPONSE",
    rightTitle: "ANECDOTE (CABIN CREW, MEDICAL EMERGENCIES)",
    sourceRef: src("ch. 7 Application of knowledge - Surprise and Startle (pp. 84–85)"),
    cards: [
      {
        heading: "Aviate, navigate, communicate",
        paragraph:
          "The best mitigation solution therefore to the elements that form ‘the startle effect/factor’ is a prepared linear, simple, rule-based response (whether actions, words or thoughts). The classic rule of ‘aviate, navigate, communicate’ is a very good starting point in most cases, but in severe and heightened cases with fight or flight, it may not be simple enough. Aviating (prioritising on flying) may not bring relief, and may not resolve the situation.",
      },
      {
        heading: "Stuck trying to ‘aviate’",
        paragraph:
          "In a severe upset situation or with a primary control or display problem, the ‘aviate’ task may not be resolvable when in the fight or flight state, and the pilot(s) could get stuck trying to ‘aviate’. A simple rule-based task would be ‘airspeed reading?’ (i.e. assessment) or ‘control column central’ (i.e. action). A simple well-learned (conditioned) act would be ‘airspeed too low – control column forward’. However the recognition of a stall is more complex, relying on multiple cues, and in some cases may be difficult in a fight or flight state.",
      },
    ],
    rightCards: [
      {
        heading: "Take the heart rate first",
        paragraph:
          "The first few times I found it difficult to get my thoughts clear due to ‘internal panic’ as I first arrived at the casualty and everyone else stood looking over me expectantly. One day I accidentally stumbled on a solution: no matter what the emergency was, I would take the heart rate first. While counting the heart rate for 15 seconds or so, I had time to collect my thoughts, onlookers calmed-down as they perceived I was in control, I felt in control, and the situation quickly became clear in my mind. It didn’t matter that the heart rate was sometimes irrelevant!",
      },
      {
        heading: "A personal solution",
        paragraph:
          "The above anecdote is a personal solution that worked for the individual. It is used here as an informational anecdote only, to illustrate the general principle, not as a suggestion or an example to be necessarily followed.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_06_VIDEOS: MccVideoInsert[] = [
  {
    after: "6.7",
    suffix: "b",
    title: "Vídeo: animación de la NTSB (Buffalo, 2009)",
    video: { youtubeId: "fj_pfMhCR3U", title: "NTSB 3-D animation - Q400 loss of control on approach near Buffalo, 2009", channel: "NTSBgov", durationSeconds: 175 },
  },
  {
    after: "6.8",
    suffix: "b",
    title: "Vídeo: la respuesta de sobresalto en 57 segundos",
    video: { youtubeId: "Tc-eVxV2-IQ", title: "The Startle Response in 57 Seconds", channel: "Federal Aviation Administration", durationSeconds: 106 },
  },
  {
    after: "6.8",
    suffix: "c",
    title: "Vídeo: respuesta de sobresalto (FAA Safety Minute)",
    video: { youtubeId: "LJncO9Jg6y8", title: "Startle Response Safety Minute", channel: "Federal Aviation Administration", durationSeconds: 191 },
  },
];

const CRM_06_SLIDES = insertVideoSlides(CRM_06_BASE_SLIDES, CRM_06_VIDEOS);

export const MCC_CRM_06: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000506",
  course_id: MCC_COURSE_ID,
  title: "CRM-06. Sorpresa y sobresalto",
  slug: "crm-06-sorpresa-sobresalto",
  sequence_order: 42,
  lesson_order: 42,
  min_seconds: mccLessonMinSeconds(CRM_06_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_06_SLIDES),
};

export const CRM_06_SLIDE_COUNT = CRM_06_SLIDES.length;
