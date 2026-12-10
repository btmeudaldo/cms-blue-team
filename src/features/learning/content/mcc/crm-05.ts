/**
 * CRM-05 — Carga de trabajo y su gestión. Anexo 10 §2.2.1 Día 2 (tripulación c: carga de trabajo).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 6 «Workload», partes «Knowledge» y «Application of knowledge». Se omiten
 * «Application of knowledge for training» y «Competencies» (para el instructor).
 * Competencias más relacionadas (CAP 737): C3, C4, C5, C6, C7, C8. Objetivos EASA 100 KSA: 100 02 05 00 (01)–(05).
 * Figura: CAP 737 figura 10. Vídeo: CASA Australia «Human performance» (5.8b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · CRM-05";

/** Versión de caché de las figuras del bloque CRM. */
const IMG_VERSION = 1795900001;
const cap = (name: string) => `${IMG_BASE}/crm_cap737_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_05_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-05.1: Workload",
    eyebrow: EYEBROW,
    title: "5.1 Qué es la carga de trabajo",
    subtitle: "CAP 737 · Chapter 6 - Workload",
    leftPct: 50,
    leftTitle: "WORKLOAD",
    rightTitle: "ATTENTION AND WORKING MEMORY",
    sourceRef: src("ch. 6 Knowledge (p. 68) | C3, C4, C5, C6, C7, C8"),
    cards: [
      {
        heading: "Mental effort",
        paragraph:
          "Workload can be loosely and simply thought of as the amount of mental effort needed (and expended) to process information. This chapter discusses cognitive (or mental) workload, as opposed to physical workload. It is linked to almost all other areas within cognition and performance, particularly attention, vigilance, fatigue, decision-making and multi-tasking.",
      },
      {
        heading: "High workload",
        paragraph: "In general, high workload is associated with increased errors, fatigue, task degradation and poor performance.",
      },
    ],
    rightCards: [
      {
        heading: "The central executive",
        paragraph:
          "All conscious operations (problem solving, decision making, thinking, etc.) cause workload. The hypothetical area that deals with all such activity is called the working memory and specifically an element called the ‘central executive’, which requires attention to perform the tasks. Hence attention and working memory are the keys to understanding workload. Workload can be approximately expressed as the amount of attentional demand.",
      },
      {
        heading: "The brain’s main strategy",
        paragraph:
          "Skilled tasks require attention to learn (high workload), but once learned use very little (or no) attention. This is the brain’s main strategy of workload reduction: to turn repeated tasks into skilled routines, so that they can be performed in the future without demanding attention, and therefore generating workload.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-05.2: Task causes of high workload",
    eyebrow: EYEBROW,
    title: "5.2 Las cuatro causas de la carga de trabajo",
    subtitle: "CAP 737 · Task causes of high workload (Jarvis 2010)",
    leftPct: 50,
    leftTitle: "TASK CAUSES OF HIGH WORKLOAD",
    rightTitle: "1. TASK DIFFICULTY · 2. MULTI-TASKING",
    sourceRef: src("ch. 6 Knowledge - Task causes of high workload (pp. 69–70)"),
    cards: [
      {
        heading: "In practice, workload is directly affected by four general task factors (Jarvis 2010):",
        bullets: [
          "‘Difficulty’ of the task",
          "Number of tasks running in parallel (concurrently)",
          "Number of tasks in series (switching from task to task)",
          "The time available for the task (speed of task)",
        ],
      },
      {
        heading: "Indirect factors",
        paragraph: "It is worth noting that there are other indirect factors such as duration of task, fatigue and level of arousal.",
      },
    ],
    rightCards: [
      {
        heading: "Task difficulty",
        paragraph:
          "Mentally adding 2 and 2 together is a low workload task while mentally multiplying 236 by 37 is a high workload task. As tasks become more difficult the central executive has to do heavier processing, more buffering and recalling of data at various stages, and more interrogation of long-term memory and learned rules.",
      },
      {
        heading: "Working memory buffers",
        paragraph:
          "Serving the central executive (the brain’s hypothetical single central processor) are two short-term memory buffers called the ‘phonological loop’ and the ‘visual-spatial sketchpad’. These are small active stores that act to buffer sounds and pictures respectively. The visual spatial sketchpad is like the ‘mind’s eye’. The phonological loop is a ‘mental ear’ that sounds out short clips of audible information.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-05.3: Multi-tasking theory",
    eyebrow: EYEBROW,
    title: "5.3 La multitarea",
    subtitle: "CAP 737 · Figure 10 (Jarvis 2014)",
    leftPct: 54,
    leftTitle: "MULTI-TASKING",
    rightTitle: "FIGURE 10",
    image: cap("multitasking"),
    imageAlt: "Simplified multi-tasking model: auditory input to the phonological loop and vocal output on one side, visual input to the visual spatial sketchpad and manual output on the other, both served by a single central executive",
    sourceRef: src("ch. 6 Knowledge - Multi-tasking, Figure 10 (pp. 70–72)"),
    cards: [
      {
        heading: "Ideal task sharing",
        paragraph:
          "Ultimate task sharing happens when a visual/spatial/manual task is being performed concurrently with a verbal/auditory task AND at least one is a well-learned skill (hence not requiring the central executive). Furthermore, the two tasks should use separate sense organs for input (eye and ear) and separate forms of output (e.g. physical arm movements and vocal sounds).",
      },
      {
        heading: "Competition for the central executive",
        paragraph:
          "The usual problem in multi-tasking is the competition between tasks for the central executive. Communicating and manual flying are good examples of two tasks that may appear to be easy and autonomous as well as sufficiently resource independent, but that often clash in practice, leading to decrement of one, the other, or both.",
      },
      {
        heading: "An ILS and a crosswind",
        paragraph:
          "It has been shown that flying an accurate ILS approach is adversely affected by mentally processing crosswind information (Ebbatson, Jarvis, Harris 2007). Although the crosswind information is presented verbally, the calculation of the wind vector requires heavy executive functioning and some spatial visual resource.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-05.4: Tasks in series, time available and effects of high workload",
    eyebrow: EYEBROW,
    title: "5.4 Cambiar de tarea, falta de tiempo y efectos",
    subtitle: "CAP 737 · Chapter 6 - Workload",
    leftPct: 50,
    leftTitle: "3. TASKS IN SERIES · 4. TIME AVAILABLE",
    rightTitle: "EFFECTS OF HIGH WORKLOAD",
    sourceRef: src("ch. 6 Knowledge - Tasks in Series, Time available, Effects of high workload (p. 72)"),
    cards: [
      {
        heading: "Attention switching",
        paragraph:
          "Knowing that in most cases concurrent tasks will compete for resources to some extent, doing one task at a time may appear to be the ultimate solution if time allows. However the very act of switching tasks is expensive in terms of attention and is therefore intuitively avoided if at all possible.",
      },
      {
        heading: "Speed of task",
        paragraph:
          "Attempting to process a task more rapidly than one would prefer adds difficulty to the task, and potentially induces error. Additionally, the very awareness of reduced time can itself add an extra attentional demand (the pilot gives some attention to the considerations and awareness of the time criticality). There is clearly a danger of a vicious workload circle beginning.",
      },
    ],
    rightCards: [
      {
        heading: "Increasing workload has the following symptoms:",
        bullets: [
          "Attentional and task focusing",
          "Task shedding and reprioritization",
          "Implications for Situation awareness",
          "Increased use of decision short cuts and less scrutiny or review",
          "Increased fatigue and chance of error",
        ],
      },
      {
        heading: "Stress",
        paragraph:
          "Sustained workload contributes to fatigue. Very high workload (particularly fast onset) and feelings of not coping with the workload can cause high arousal or stress. All these things make error more likely.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-05.5: Attentional focusing",
    eyebrow: EYEBROW,
    title: "5.5 Estrechamiento de la atención",
    subtitle: "CAP 737 · Effects of high workload",
    leftPct: 55,
    leftTitle: "ATTENTIONAL NARROWING, CONING OR FUNNELLING",
    rightTitle: "WORKLOAD AND SITUATION AWARENESS",
    sourceRef: src("ch. 6 Knowledge - Effects of high workload (pp. 72–73)"),
    cards: [
      {
        heading: "Focusing of attention",
        paragraph:
          "A direct effect that occurs with high workload, is focusing of attention (also called attentional narrowing, coning or funnelling). Attentional focusing is a very effective strategy that appears to have evolved in order to maximise concentration on a problem or threat [...]. Additionally, because the attention is narrowly focused, other events and stimuli that would normally draw attention, fail to do so. Hence information outside the task can be missed. Although often a positive effect (minimizing distraction) this can lead to important signals being missed, even signals that are seemingly highly salient (loud, bright etc.)",
      },
      {
        heading: "Gear up",
        paragraph:
          "There are many repeated stories of pilots landing despite continual loud alerts sounding all the way down the approach because the gear was up.",
      },
      {
        heading: "Sticking to a course of action",
        paragraph:
          "Under a high workload task, a pilot may not have the capacity to search and assess other areas, problems and alternatives. This is one reason for the insidious nature of an apparent bias that leads pilots to stick to courses of action that, in hindsight, appear to be flawed. In order to do something other than continue a mentally planned action (such as continuing an approach) attention will have to be diverted from the primary task.",
      },
    ],
    rightCards: [
      {
        heading: "Far from simple",
        paragraph:
          "When all attention is focused on one element of the operation (such as an emergency) then situation awareness of other aspects and the wider picture will suffer as a consequence. Situation awareness around the area of focus can be high even when overall Situation awareness might decrease. Maintaining situation awareness requires attention, and situation awareness is therefore as likely to be lost under very low workload, as it is under high workload.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-05.6: Task shedding, decisions and error",
    eyebrow: EYEBROW,
    title: "5.6 Abandono de tareas, decisiones y errores",
    subtitle: "CAP 737 · Effects of high workload",
    leftPct: 50,
    leftTitle: "TASK SHEDDING",
    rightTitle: "DECISIONS AND ERROR UNDER HIGH WORKLOAD",
    sourceRef: src("ch. 6 Knowledge - Effects of high workload (pp. 73–74)"),
    cards: [
      {
        heading: "The urge to shed tasks",
        paragraph:
          "If the cause of excessive workload is several concurrent or serial tasks then the urge is to shed one or several tasks, and to avoid continual switching (Jarvis 2010). In the case of executive control tasks, one or more tasks might effectively be dropped but this will not always be noticed due to the concentration on other tasks. Unfortunately there is no general rule to predict which tasks may suffer and which will be prioritized.",
      },
      {
        heading: "Anecdote",
        paragraph:
          "A poorly planned glider flight under a low cloud base developed into a very low level circuit. With the increasing workload and considerable anxiety, I became fixated on the landing area. The low height and strong tailwind exacerbated the sense of speed to such an extent that I ceased to monitor the ASI. I was very lucky to survive the stall and spin accident that destroyed the glider. The workload and anxiety were strong enough to overcome all the pilot’s experience and training.",
      },
    ],
    rightCards: [
      {
        heading: "Decisions",
        paragraph:
          "High workload can lead to complex decisions being taken more rapidly than normal, possibly without considering some factors, options or complexities. The temptation can be to base that decision on just a few (or a single) criteria rather than considering how factors interact. Heuristics and biases could be used with little scrutiny or review. A temptation will be to get the decision made and shed that decision task (lowering workload and returning to the primary task of operating the aircraft).",
      },
      {
        heading: "Error",
        paragraph:
          "High workload on a particular task makes errors on other tasks more likely to happen and less likely to be noticed, particularly autonomous routines or checking tasks that have been under-prioritised. There can be benefits from high workload; task engagement and concentration on a single task are some.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-05.7: Application - lowering workload",
    eyebrow: EYEBROW,
    title: "5.7 Aplicación: cómo bajar la carga de trabajo",
    subtitle: "CAP 737 · Application of knowledge - Workload",
    leftPct: 50,
    leftTitle: "PROCESSES THAT ADD TO WORKLOAD",
    rightTitle: "LOWERING WORKLOAD",
    sourceRef: src("ch. 6 Application of knowledge - Workload (pp. 74–75) | KSA 100 02 05 00 (02)(03)(04)"),
    cards: [
      {
        heading: "Executive control",
        paragraph:
          "Processes that primarily require executive control will add considerably to workload. These might include concentrating, paying attention, calculating, trying to remember something, being careful, maintaining awareness, doing an unfamiliar or novel task, doing a new or unlearned task, doing a challenging task, making a decision, assessing evidence, reviewing a situation, looking for something, listening to something or someone, managing a set of tasks, etc.",
      },
      {
        heading: "When the danger appears",
        paragraph:
          "Although most of these things happen regularly on a flight deck, excessive workload is not usually caused. But when they are required to be managed in addition to existing tasks, or are particularly challenging or time limited, there is a danger of excessive workload and problems associated with it.",
      },
    ],
    rightCards: [
      {
        heading: "Time",
        paragraph:
          "Task difficulty is the driver that is least likely to be able to be reduced at the time. Time limitation (speed of task) is the most obvious variable that a pilot can change in order to affect workload. When possible, allowing more time for a task lowers the workload and helps to avoid a vicious cycle of workload from building up.",
      },
      {
        heading: "Parallel and serial tasks",
        paragraph:
          "Parallel tasks usually require effective CRM practices; relieving a colleague of one task for a short time, or asking a colleague to take over a task can bring back sufficient capacity for normal functioning. With serial tasks, the issue is not the tasks themselves, but the switching. [...] Unfortunately, there are situations that occur on the flight deck that have aspects of all the four workload drivers, particularly emergency situations. In such cases, if time can be created it lowers the workload as well as facilitating better management of tasks between crew-members.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Anecdote: after the decision to return, the captain said to the F/O ‘Let’s not hurry, keep flying away from the airfield whilst we make a plan and set up the FMS - that way we will have time to fly a normal descent and approach’.",
    },
  },
  {
    comment: "SLIDE CRM-05.8: Recognising high workload",
    eyebrow: EYEBROW,
    title: "5.8 Reconocer la sobrecarga",
    subtitle: "CAP 737 · Application of knowledge - Workload",
    leftPct: 50,
    leftTitle: "HIGH WORKLOAD MAY NOT BE RECOGNIZED",
    rightTitle: "ANECDOTE",
    sourceRef: src("ch. 6 Application of knowledge - Workload (p. 75) | KSA 100 02 05 00 (01)(04)"),
    cards: [
      {
        heading: "Why it is not recognized at the time",
        paragraph:
          "Dealing with high workload is problematic for an individual once they are in a high workload situation. This is not because people do not recognize high workload: individuals are good at self-reporting their workload once prompted. However several other effects mean that high workload may not be recognized for what it is, at the time. Firstly, the perception of time changes so that it feels like less time has passed; hence the higher speed of tasks is less obvious. Secondly, high workload tasks are so absorbing that the individual may not consider the workload that they are under.",
      },
      {
        heading: "More realistic triggers",
        paragraph:
          "Relying on individuals to recognize and then manage their own workload can be unreliable unless specific training or practice is given. More realistic triggers for initiating workload management are recognition of the changing situation before the workload elevates (avoidance), recognition of high workload in a different crew member, or recognition of the task characteristics and types of situations (rather than recognizing the effects of them).",
      },
    ],
    rightCards: [
      {
        heading: "Extend downwind",
        paragraph:
          "A new Captain experienced his first emergency and was returning to the airfield having had an engine shutdown a few minutes in to the flight. Whilst the QRH was being completed, ATC turned the aircraft downwind while the crew prepared for the approach. On being given a closing heading, even though everything was done, the Captain recognised he was not feeling comfortable and felt rushed. He instructed the F/O to tell ATC to extend downwind for another minute, extended the flaps and took a moment to review prior to turning in.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_05_VIDEOS: MccVideoInsert[] = [
  {
    after: "5.8",
    suffix: "b",
    title: "Vídeo: rendimiento humano, carga de trabajo y fatiga",
    video: { youtubeId: "AatlDffzvE8", title: "Human factors for pilots - Human performance", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 998 },
  },
];

const CRM_05_SLIDES = insertVideoSlides(CRM_05_BASE_SLIDES, CRM_05_VIDEOS);

export const MCC_CRM_05: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000505",
  course_id: MCC_COURSE_ID,
  title: "CRM-05. Carga de trabajo y su gestión",
  slug: "crm-05-carga-de-trabajo",
  sequence_order: 41,
  lesson_order: 41,
  min_seconds: mccLessonMinSeconds(CRM_05_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_05_SLIDES),
};

export const CRM_05_SLIDE_COUNT = CRM_05_SLIDES.length;
