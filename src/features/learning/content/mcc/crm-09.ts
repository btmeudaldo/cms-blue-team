/**
 * CRM-09 — Estrés y fatiga. Anexo 10 §2.2.1 Día 1 (tripulante e, f: estrés, fatiga y vigilancia).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), caps. 10 «Stress» y 11 «Sleep and fatigue» (solo «Knowledge»; estos
 * capítulos no tienen partes para el instructor).
 * Competencias más relacionadas (CAP 737): C2, C3, C5, C6, C8. Objetivos EASA 100 KSA: 100 02 05 00 (workload management),
 * 100 03 02 00 (resilience: stress and fatigue).
 * Figura: CAP 737 figura 15 (hipnograma). Caso real (9.19): NTSB AAR-94-04, DC-8 en Guantánamo (1993), dominio
 * público; sin nombre del operador ni matrícula.
 * Vídeos: FAA «Stress in Aviation» (9.10b) y FAA «Why is Fatigue so Dangerous to Pilots in Alaska?» (9.19b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · CRM-09";

/** Versión de caché de las figuras del bloque CRM. */
const IMG_VERSION = 1795900001;
const cap = (name: string) => `${IMG_BASE}/crm_cap737_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_09_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-09.1: What is stress",
    eyebrow: EYEBROW,
    title: "9.1 Qué es el estrés",
    subtitle: "CAP 737 · Chapter 10 - Stress",
    leftPct: 50,
    leftTitle: "STRESS AND STRESSORS",
    rightTitle: "EUSTRESS AND DISTRESS",
    sourceRef: src("ch. 10 Knowledge - Stress (pp. 122–123) | C2, C5, C6, C8 | KSA 100 02 05 00"),
    cards: [
      {
        heading: "A response to demands",
        paragraph:
          "Stress is the response to unfavourable environmental conditions, referred to as stressors, and describes how a body reacts to demands placed upon it. Stress applied to an airframe or power plant which exceeds the designed load factor leads to weakening or failure of the component affected. In the same way if excessive demands are placed on an individual, it is possible to exceed the individual’s capacity to meet them.",
      },
      {
        heading: "Stress on a human being can be defined as",
        bullets: [
          "The body’s non-specific response to demands placed up on it, whether these demands are pleasant or unpleasant;",
          "An unresolved pressure, strain or force acting upon the individual’s mental or physical systems which, if continued, will cause damage to those systems.",
        ],
      },
      {
        heading: "Stressor and stress",
        paragraph:
          "Thus continued stress can create physical symptoms such as insomnia, loss of appetite, headache, irritability etc. The stressor is the stimulus and the stress is the response to it.",
      },
    ],
    rightCards: [
      {
        heading: "Good stress and bad stress",
        paragraph:
          "Selye described two forms of stress. The first is ‘eustress’, which is associated with a feeling of increased energy and ability to deal with the stressor. It can be considered to be ‘good stress’ which stimulates and adapts the body. The second is ‘distress’, when the individual feels that events are out of control and there is an inability to cope. This is ‘bad stress’.",
      },
      {
        heading: "Physical and mental stress",
        paragraph:
          "Physical stress occurs when external conditions either put a strain on the homeostatic mechanisms of the body or are so extreme as to nullify them. Mental stress occurs when the perceived demand exceeds the perceived ability.",
      },
      {
        heading: "The bucket",
        paragraph:
          "An individual can be likened in some ways to a bucket in that he or she has only a certain capacity. Once that capacity is exceeded, the bucket will overflow and will hold no more. Just as buckets come in different shapes and sizes, so different individuals have different capacities and abilities to cope.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.2: Acute and chronic stress - general adaptation syndrome",
    eyebrow: EYEBROW,
    title: "9.2 Estrés agudo y crónico",
    subtitle: "CAP 737 · Chapter 10 - Selye’s general adaptation syndrome",
    leftPct: 46,
    leftTitle: "STRESS CAN BE ACUTE OR CHRONIC",
    rightTitle: "GENERAL ADAPTATION SYNDROME",
    sourceRef: src("ch. 10 Knowledge - Stress (p. 123)"),
    cards: [
      {
        heading: "Acute stress",
        paragraph: "Acute stress is something sudden and unexpected such as an engine fire or discovering the loss of one’s wallet;",
      },
      {
        heading: "Chronic stress",
        paragraph: "Chronic stress results from stressors that continue for a long period of time such as financial difficulties or inter-personal relationship problems.",
      },
      {
        heading: "Three stages",
        paragraph: "The response to acute stress takes three stages, known as Selye’s general adaptation syndrome.",
      },
    ],
    rightCards: [
      {
        heading: "1. Alarm reaction",
        paragraph:
          "In the alarm stage the body recognises the stressor and prepares for fight or flight by the release of hormones (adrenaline – also known as epinephrine - and corticosteroids). These hormones increase the heartbeat and the rate of breathing, raise the blood sugar level, increase perspiration, and slow digestion. Depending on the degree of danger recognised, the alarm reaction may result in a burst of energy, greater muscular strength, heightened hearing and vision.",
      },
      {
        heading: "2. Resistance",
        paragraph:
          "In the resistance stage the body attempts to repair any damage caused by the stress, enabling it to adapt to sustained or chronic stressors such as extreme cold, hard physical labour or personal worries. If the stress continues over a long period, the body will attempt to maintain its arousal state of readiness.",
      },
      {
        heading: "3. Exhaustion",
        paragraph:
          "Exhaustion is short lived and affects those parts of the body which have been involved in the resistance stage. If the combination of resistance and exhaustion continues without relief over a long period, physical symptoms may develop such as raised blood pressure, headaches or indigestion.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.3: Environmental stressors",
    eyebrow: EYEBROW,
    title: "9.3 Estresores ambientales",
    subtitle: "CAP 737 · Chapter 10 - Stressors",
    leftPct: 43,
    leftTitle: "ENVIRONMENTAL (PHYSICAL)",
    rightTitle: "MAIN ENVIRONMENTAL SOURCES OF STRESS ON THE FLIGHT DECK",
    sourceRef: src("ch. 10 Knowledge - Stressors (pp. 124–125)"),
    cards: [
      {
        heading: "Three sources",
        paragraph:
          "The total stress which can be imposed on the individual can be considered as from three sources: [environmental (physical), life (psychological) and reactive]. [Environmental (physical):] These stressors are related to normal events which may occur during flight operations.",
      },
      {
        heading: "Singly or collectively",
        paragraph:
          "They may occur singly or collectively, and can be created by noise, vibration, heat, lack of oxygen, presence of carbon monoxide, the onset of fatigue etc. Others are directly related to the tasks involved in flying and the degree of stress will vary from flight to flight, and for different stages of the flight.",
      },
      {
        heading: "Noise and arousal",
        paragraph:
          "It has been shown that in some situations performance of vigilance tasks can actually be better in high noise levels than in low levels. This is because noise increases arousal and can move the individual into the optimum performance area of the Yerkes-Dodson inverted U curve.",
      },
    ],
    rightTable: {
      headers: ["Stressor", "Level", "Effect"],
      rows: [
        ["<strong>Temperature</strong>", "20 deg C", "comfortable temperature for most people in normal clothing"],
        ["", "&gt; 30 deg C", "increased heart rate, blood pressure, and sweating"],
        ["", "&lt; 15 deg C", "discomfort, loss of feeling in hands, poor control of fine muscle movement"],
        ["<strong>Vibration</strong>", "1-4 Hz", "interference with breathing; neck pain"],
        ["", "4-10 Hz", "chest and abdominal pain"],
        ["", "8-12 Hz", "backache"],
        ["", "10-12 Hz", "headache, eyestrain, throat pain, speech difficulty, muscle tension"],
        ["", "30-40 Hz", "interference with vision"],
        ["<strong>Noise</strong>", "&gt;80 dB", "task performance may be impaired"],
        ["", "&gt;90 dB", "measurable impairment of task performance"],
        ["<strong>Humidity</strong>", "40-60%", "normal"],
        ["", "&lt;20%", "minor discomfort, such as skin, eye, nose, throat dryness"],
        ["<strong>Glare</strong>", "UV", "visual fatigue, as well as affecting visual health"],
      ],
    },
  },
  {
    comment: "SLIDE CRM-09.4: Life stressors",
    eyebrow: EYEBROW,
    title: "9.4 Estresores de la vida diaria",
    subtitle: "CAP 737 · Chapter 10 - Life (psychological) stressors",
    leftPct: 54,
    leftTitle: "LIFE (PSYCHOLOGICAL)",
    rightTitle: "SCORING LIFE EVENTS",
    sourceRef: src("ch. 10 Knowledge - Stressors, Life (pp. 125–126)"),
    cards: [
      {
        heading: "Everyday life",
        paragraph:
          "These stressors include causes such as emotional, domestic, social and financial. Family arguments, death of a close relative, inability to pay bills, lifestyle and personal activities, smoking or drinking to excess and other factors which may affect physical and mental health, all contribute to life stress which is part of everyday living. These can add significantly to the operational stressors which are a normal part of flying activities.",
      },
      {
        heading: "Physiological factors",
        paragraph: "Stress can also arise from physiological factors such as hunger, thirst, pain, lack of sleep and fatigue.",
      },
      {
        heading: "Cumulative score",
        bullets: ["&lt;60 · Free of life stress", "60-80 · Normal life stress", "80-100 · High life stress", "&gt;100 · Under serious life stress"],
      },
    ],
    rightTable: {
      headers: ["Life event", "Points"],
      rows: [
        ["Death of a spouse or partner", "100"],
        ["Divorce", "73"],
        ["Marital separation", "65"],
        ["Death of a close family member", "63"],
        ["Personal injury or illness", "53"],
        ["Loss of job", "47"],
        ["Retirement", "45"],
        ["Pregnancy", "40"],
        ["Sexual problems", "40"],
        ["Son or daughter leaving home", "29"],
        ["Change of residence", "20"],
        ["Bank loan or credit card debt", "17"],
        ["Vacation", "13"],
        ["Minor law violation", "11"],
      ],
    },
    alert: {
      level: "CAUTION",
      text: "The cumulative points score gives an indication of life stress, but such schemes need to be treated with caution because of wide individual variability.",
    },
  },
  {
    comment: "SLIDE CRM-09.5: Reactive and organisational stressors - stress overload",
    eyebrow: EYEBROW,
    title: "9.5 Estrés reactivo, organizativo y sobrecarga",
    subtitle: "CAP 737 · Chapter 10 - Reactive, Organisational, Stress Overload",
    leftPct: 50,
    leftTitle: "REACTIVE AND ORGANISATIONAL",
    rightTitle: "STRESS OVERLOAD",
    sourceRef: src("ch. 10 Knowledge - Reactive, Organisational, Stress Overload (pp. 126–127)"),
    cards: [
      {
        heading: "Reactive",
        paragraph:
          "These are the body’s physical or mental responses to situations which arise in everyday life, as well as those which arise from operating within the aviation environment. They stem from the body’s reaction to a specific event. Examples in aviation are encountering wind shear on finals or running short of fuel.",
      },
      {
        heading: "Organisational: potential stressors",
        bullets: [
          "poor communication",
          "role conflict or ambiguity",
          "workload and autonomy",
          "relationships with others",
          "lack of career development",
          "pay inequality",
          "bureaucratic processes",
        ],
      },
      {
        heading: "Hands-on flying",
        paragraph: "There is anecdotal evidence that a major stressor for pilots in modern aviation is insufficient hands-on flying.",
      },
    ],
    rightCards: [
      {
        heading: "Cumulative and additive",
        paragraph:
          "Stress factors or stressors are cumulative and additive. Each individual has a personal stress limit and if this is exceeded, stress overload occurs which can result in an inability to handle even moderate workload. This personal stress limit varies with different people, as it is affected by an individual’s physiological and psychological characteristics.",
      },
      {
        heading: "The ‘can do’ attitude",
        paragraph:
          "It is common for an individual to believe that admitting to suffering from pressure is an admission of failure of ability to meet the demands of the job. It has long been an accepted culture in aviation that flight crew and others should be able to cope with any pressure or any situation, and training is directed at developing this capability in the individual - the ‘can do’ attitude.",
      },
      {
        heading: "Denial",
        paragraph:
          "Often an individual, or his or her managers, will fail to recognise or to accept the emergence of stress-related symptoms. Denial is common, in a misguided attempt to maintain self-esteem. Once the symptoms are apparent, behavioural changes such as aggression or alcohol dependence may have become established.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.6: Anxiety and fight or flight",
    eyebrow: EYEBROW,
    title: "9.6 Ansiedad y respuesta de lucha o huida",
    subtitle: "CAP 737 · Chapter 10 - Anxiety and its Relationship to Stress",
    leftPct: 50,
    leftTitle: "ANXIETY AND ITS RELATIONSHIP TO STRESS",
    rightTitle: "PHYSICAL EFFECTS: ‘FIGHT OR FLIGHT’",
    sourceRef: src("ch. 10 Knowledge - Anxiety, Effects of Stress (pp. 127–129)"),
    cards: [
      {
        heading: "Worry",
        paragraph:
          "Anxiety creates worry, and in turn any form of worry may lead to stress. Anxiety may be produced by an individual knowing that he or she has no control over specific effects, or that he or she lacks the knowledge to handle such events. It is particularly prevalent in people who, for one reason or another, are lacking in self-confidence. It can be changed by increasing knowledge and gaining greater proficiency in operating an aircraft which requires more time devoted to study and flight training.",
      },
      {
        heading: "Necessary in small amounts",
        paragraph:
          "Stress and anxiety are an inevitable part of human life and in small amounts they are necessary to achieve optimum performance. It is nature’s way of keeping an individual keyed up for a task, by helping concentration and making recognition of danger easier. On the other hand excessive stress levels lead to excessive anxiety and it is important that individuals and their managers are able to recognise this.",
      },
    ],
    rightCards: [
      {
        heading: "Primitive automatic responses",
        paragraph:
          "The ‘fight or flight’ response is when the primitive automatic responses for handling threatening situations come into play. The hormone adrenaline (epinephrine) is released, causing a rise in blood pressure, an increase in heart rate, deeper and more rapid breathing and an increase in tone of the larger muscle groups. Hormones known as corticosteroids are also released, making available stored sugars for increased energy use.",
      },
      {
        heading: "Often an inappropriate response",
        paragraph:
          "The body is now ready for fight or flight (escape). Unfortunately, this is often an inappropriate response and, because the situation has to be handled by mental rather than physical effort, the excess hormones can result in muscle tremor, incoordination, excessive sweating, and, in extreme cases, mental confusion and dizziness. The effects of continuing stress or overload can therefore severely compromise performance.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.7: Psychological effects of stress (1)",
    eyebrow: EYEBROW,
    title: "9.7 Efectos psicológicos del estrés (1)",
    subtitle: "CAP 737 · Chapter 10 - Effects of Stress",
    leftPct: 50,
    leftTitle: "SUBCONSCIOUS COPING MECHANISMS",
    rightTitle: "QUEUING, FILTERING AND APPROXIMATION",
    sourceRef: src("ch. 10 Knowledge - Effects of Stress (p. 128)"),
    cards: [
      {
        heading: "High stress loads",
        paragraph:
          "Individuals respond in different ways to high stress loads. Apart from the effects on behaviour, such as aggression, irritability, dogmatism and frustration, various psychological mechanisms may come into play in an attempt to cope with the situation. These all occur at the subconscious level and may include the following:",
      },
      {
        heading: "Omission",
        paragraph: "Completely omitting a particular action, such as failing to lower the landing gear during an approach with high workload and additional distractions;",
      },
      {
        heading: "Error",
        paragraph: "Incorrect response to a given stimulus, such as switching off the anti-collision beacon instead of the electric fuel pump;",
      },
    ],
    rightCards: [
      {
        heading: "Queuing",
        paragraph: "Sequentially delaying necessary actions in an inappropriate order of attention priority, such as failing to action a check list while dealing with complicated air traffic control instructions;",
      },
      {
        heading: "Filtering",
        paragraph: "Rejection of certain tasks because of overload, such as not identifying the navigation aids when setting up for an instrument approach, or failing to consciously hear R/T transmissions;",
      },
      {
        heading: "Approximation",
        paragraph: "Making approximations in technique in an attempt to cope with all the tasks required in a short-term interval, such as accepting inaccuracies while flying an instrument approach;",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.8: Psychological effects of stress (2)",
    eyebrow: EYEBROW,
    title: "9.8 Efectos psicológicos del estrés (2)",
    subtitle: "CAP 737 · Chapter 10 - Effects of Stress",
    leftPct: 50,
    leftTitle: "CONING, REGRESSION AND ESCAPE",
    rightTitle: "PHYSICAL EFFECTS",
    sourceRef: src("ch. 10 Knowledge - Effects of Stress (pp. 128–129)"),
    cards: [
      {
        heading: "Coning of attention",
        paragraph:
          "With increasing stress, the attention scan closes in to a smaller field of awareness. This can lead to inability to integrate the available information, and may be seen in the breakdown of the instrument scan during high workload activity in instrument flying conditions;",
      },
      {
        heading: "Regression",
        paragraph: "Under stress, behaviour may regress to the earliest learned, such as operating a control or selector in a manner which would have been appropriate to the previous type of aircraft flown but not the current one;",
      },
      {
        heading: "Escape",
        paragraph: "The ultimate response to extreme levels of stress is to give up or freeze.",
      },
    ],
    rightCards: [
      {
        heading: "A perceived threat",
        paragraph:
          "In addition to the psychological effects of stress, physical effects may occur which vary from one individual to another. Stress is often perceived by the brain as some form of threat, and indeed, if you are being chased by a sabre-toothed tiger who fancies you for dinner, it is a reasonable assumption on the part of the brain.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.9: Stress management - actions",
    eyebrow: EYEBROW,
    title: "9.9 Gestión del estrés",
    subtitle: "CAP 737 · Chapter 10 - Stress Management",
    leftPct: 45,
    leftTitle: "RECOGNISE THE LIMIT",
    rightTitle: "ACTIONS TO DEAL WITH STRESS",
    sourceRef: src("ch. 10 Knowledge - Stress Management (pp. 129–130)"),
    cards: [
      {
        heading: "The first step",
        paragraph:
          "A certain amount of stress is unavoidable and indeed in certain conditions, it may be beneficial in raising arousal and hence improving performance. The first step in reducing stress is to recognise when one is approaching the normal stress limit; inevitably this is a personal evaluation based on an understanding of one’s own personality and capacity.",
      },
      {
        heading: "Fitness to fly",
        paragraph:
          "In determining fitness to fly, the psychological and emotional part of well-being must be considered in addition to the physical. Flying training engenders self-confidence and a strong desire to complete the task in hand. It can be difficult therefore to recognise and admit that one may indeed be approaching the limit.",
      },
      {
        heading: "Clear thinking",
        paragraph:
          "Accidents and incidents in flight may occur because the requirements of the task exceed the pilot’s capabilities, and this is more likely to occur when the effects of life stresses reduce the capacity to cope.",
      },
    ],
    rightCards: [
      {
        heading: "Actions",
        bullets: [
          "Recognise the factors which are combining to cause the stress. [...];",
          "Deal with those factors which can be removed. [...];",
          "If stress is being produced by overload, pause to organise a list of priorities. [...] In flight, follow standard operating procedures and use check lists with which you are familiar;",
          "Manage your time. [...];",
          "When appropriate, delegate duties and learn to off-load;",
          "Involve other people in your problems. Communicating and avoiding isolation is an effective way of lowering the level of stressors;",
          "In situations of acute stress, learn to recognise what is occurring. Learn to “let go” and to mentally and physically relax. [...];",
          "If the situation allows, take a short break for refreshment or relaxation. In flight, hand over control to another crew member when this is possible;",
          "Physical fitness seems to make some people more stress resistant. [...];",
          "Be positive and tackle responsibilities and problems as they occur. [...];",
          "Development of an appropriate sense of humour can be excellent way of avoiding emotional stress;",
          "Recognise your own limitations and avoid over commitment.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.10: Coping strategies and stress management techniques",
    eyebrow: EYEBROW,
    title: "9.10 Estrategias de afrontamiento",
    subtitle: "CAP 737 · Chapter 10 - Coping Strategies",
    leftPct: 50,
    leftTitle: "THREE COPING STRATEGIES",
    rightTitle: "STRESS MANAGEMENT TECHNIQUES",
    sourceRef: src("ch. 10 Knowledge - Coping Strategies (pp. 130–131)"),
    cards: [
      {
        heading: "Action coping",
        paragraph:
          "In this strategy the individual takes some action to reduce the stress either by removing the problem or altering the situation so that it becomes less demanding. The extreme is when the individual removes him or herself from the situation, for example by changing jobs or getting divorced.",
      },
      {
        heading: "Cognitive coping",
        paragraph:
          "This coping strategy is used when the situation cannot be changed. It involves reducing the emotional and physiological impact of the stress. This may be done by rationalisation or emotional and intellectual detachment from the situation. The effect is to change the perception of the problem even if the demand itself is no different.",
      },
      {
        heading: "System directing coping",
        paragraph:
          "This is a means of removing the symptoms of the stress by taking physical exercise, using drugs such as tobacco and alcohol (which can obviously lead to their own problems) or utilising other stress management techniques.",
      },
    ],
    rightCards: [
      {
        heading: "Health and fitness programmes",
        paragraph: "Regular physical exercise assists some people with cognitive coping;",
      },
      {
        heading: "Relaxation techniques",
        paragraph:
          "There are many forms of relaxation frequently involving progressive muscle relaxation and the use of mental imagery. Examples include meditation, self-hypnosis, biofeedback techniques and autogenics. Some or all of these can be helpful in enabling individuals to reduce anxiety and control tension;",
      },
      {
        heading: "Counselling techniques",
        paragraph:
          "Counselling can assist both cognitive and action coping by modifying the way a situation is perceived leading to appropriate behavioural change. It may involve anything from regular sessions with a professional counsellor to simply taking about a stress problem with a supportive friend or colleague.",
      },
      {
        heading: "Individual variation",
        paragraph:
          "As in all aspects of human factors, there is much variation between individuals and within the same individual. An understanding of the human response to stressors should assist in developing individual coping strategies.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.11: Sleep and sleep debt",
    eyebrow: EYEBROW,
    title: "9.11 El sueño y la deuda de sueño",
    subtitle: "CAP 737 · Chapter 11 - Sleep and fatigue",
    leftPct: 50,
    leftTitle: "WHY WE SLEEP",
    rightTitle: "SLEEP LOSS AND SLEEP DEBT",
    sourceRef: src("ch. 11 Knowledge - Sleep (pp. 132–133) | C3, C5, C6, C8 | KSA 100 03 02 00"),
    cards: [
      {
        heading: "Restoring the balance",
        paragraph:
          "Sleep is essential for restoring the normal balance between the different parts of the central nervous system. In terms of a computer microprocessor, it may be considered analogous to transferring the experiences from the preceding period of wakefulness, stored on a data stick, to the central neural store which can be likened to the computer hard disk or Cloud storage. This frees up the data stick for use during the next period of wakefulness.",
      },
      {
        heading: "About 8 hours",
        paragraph:
          "On average, most humans physiologically need about 8 hours of sleep per night. However, in modern society most adults report an average of 7 and 7.5 hours sleep per night. Studies have shown that up to 75% of adults report day time sleepiness, with nearly a third of them reporting severe levels which interfered with activities.",
      },
    ],
    rightCards: [
      {
        heading: "Acute or cumulative",
        paragraph:
          "Sleep loss can be acute or cumulative. It can accumulate over time into what is referred to as “sleep debt”. As little as 2 hours of sleep loss can result in impairment of performance and levels of alertness. Sleep loss leads to increased reaction time, reduced vigilance, cognitive slowing, memory problems, time-on-task decrements and optimum response decrements. It has also been shown that performance variability increases with sleep loss.",
      },
      {
        heading: "Calculating sleep debt",
        paragraph:
          "As the sleep requirement is 8 hours, within a 24 hour period this leaves 16 hours available for activity. Alternatively, this can be expressed as one sleep hour being good for two hours of wakeful activity. The maximum possible credit to offset against sleep debt is 8 sleep hours. Most people find that a ‘catch-up’ sleep of around one third of the deficit is sufficient.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.12: Stages of sleep (Figure 15, Hypnogram)",
    eyebrow: EYEBROW,
    title: "9.12 Las fases del sueño",
    subtitle: "CAP 737 · Figure 15, Hypnogram",
    leftPct: 50,
    leftTitle: "STAGES OF SLEEP",
    rightTitle: "FIGURE 15, HYPNOGRAM",
    image: cap("hypnogram"),
    imageAlt: "Hypnogram from 2400 to 0700: the sleeper descends through stages 1 to 4 early in the night and cycles about every 90 minutes, with bouts of REM sleep that grow longer towards the morning",
    sourceRef: src("ch. 11 Knowledge - Stages of sleep, Figure 15 (pp. 133–134)"),
    cards: [
      {
        heading: "Five stages",
        paragraph:
          "Normal sleep has five stages - stages 1 to 4 and rapid eye movement (REM) sleep. Stage 1 is a transitional phase between waking and sleeping and this normally takes around 10 minutes as a person falls asleep. Sleep then becomes deeper with 15 minutes in stage 2 sleep and a further 15 minutes in stage 3 sleep before moving on to stage 4. Approximately 90 minutes after sleep onset, REM sleep will occur.",
      },
      {
        heading: "90 minute cycles",
        paragraph:
          "The cycle of REM sleep and stage 1 to 4 sleep repeats during the course of the night in 90 minute cycles, each succeeding cycle containing greater amounts of REM sleep. An 8 hour sleep period will typically contain about 4 or 5 bouts of REM sleep. Most stage 4 sleep happens early in the night, as can be seen in the hypnogram in which the solid bars represent REM sleep.",
      },
      {
        heading: "Restoration and memory",
        paragraph:
          "It is thought that the stage 1 to 4 sleep is related to body restoration whereas as the REM sleep may be related to strengthening and organising memory. When learning new tasks, an increased proportion of REM sleep is seen.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.13: Circadian rhythm and desynchronosis",
    eyebrow: EYEBROW,
    title: "9.13 Ritmo circadiano y desincronización",
    subtitle: "CAP 737 · Chapter 11 - Performance and alertness",
    leftPct: 50,
    leftTitle: "THE INTERNAL CIRCADIAN CLOCK",
    rightTitle: "TIME ZONES, SHIFTS AND JET LAG",
    sourceRef: src("ch. 11 Knowledge - Performance and alertness (pp. 134–135)"),
    cards: [
      {
        heading: "Zeitgebers",
        paragraph:
          "Besides sleep, the other major influence on waking performance and alertness is the internal circadian clock. Circadian rhythms fluctuate on a regular cycle which lasts something over 24 hours when allowed to ‘free run’. Many body functions have their own circadian rhythm and they are synchronised to a 24 hour pattern by ‘zeitgebers’ (time givers), the most powerful being light which acts as a circadian pacemaker.",
      },
      {
        heading: "Body temperature",
        paragraph:
          "The mean normal body temperature is 37 degC, but it has a natural cycle of less than one degree over the 24 hour period with a minimum at 06:00 hours, rising during the day to a maximum at 20:00 hours. In the normal rhythm, sleep would occur between 24:00 and 08:00 hours when body temperature is falling and reaching its low point. Therefore it is most difficult to work when body temperature is falling, and hardest to sleep when the body temperature is rising.",
      },
    ],
    rightCards: [
      {
        heading: "Desynchronosis",
        paragraph:
          "Moving to a new light/dark schedule (e.g. shift work or time zone changes) can create internal and external desynchronosis. The internal clock can take days or weeks to readjust, but generally requires one day for each time zone crossed or one day for every 90 minutes of jet lag.",
      },
      {
        heading: "Long-haul and short-haul",
        paragraph:
          "Crossing time zones is a way of life for long-haul flight crew, and constant time zone shifts can lead to cumulative sleep deprivation due to disruption of the body cycles known as circadian desynchronosis. However, sleep debt and fatigue can also be a problem for short-haul crew as a result of regular very early morning starts and long multi-sector days.",
      },
      {
        heading: "Westbound and eastbound",
        paragraph:
          "Resynchronisation on westbound flights is aided by the body’s normal circadian rhythm being nearer 25 hours, thus assisting the day to be ‘stretched’, whereas eastbound flights are more difficult due to the day being ‘compressed’.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.14: Fatigue and sleepiness",
    eyebrow: EYEBROW,
    title: "9.14 Fatiga y somnolencia",
    subtitle: "CAP 737 · Chapter 11 - Fatigue",
    leftPct: 50,
    leftTitle: "FATIGUE",
    rightTitle: "TWO PRINCIPAL COMPONENTS OF SLEEPINESS",
    sourceRef: src("ch. 11 Knowledge - Fatigue (pp. 135–136)"),
    cards: [
      {
        heading: "The likelihood of falling asleep",
        paragraph:
          "Fatigue can be defined as the likelihood of falling asleep. However, the state of fatigue is more complex than simple sleepiness. When experiencing fatigue, the individual’s sleep is affected, taking longer to fall asleep, sleeping for a shorter period and having a reduced sleep quality. Fatigue can be caused by sleep loss and circadian desynchronosis, but it can also result from low motivation and low levels of external stimulation. In aviation, fatigue becomes important when it reduces efficiency and impairs performance.",
      },
      {
        heading: "Factors",
        paragraph:
          "Factors leading to the development of fatigue include early starts, night flying, a high number of sectors and long duty days for short-haul flight crew. For long-haul flight crew there is the additional problem of long flight duration and regular crossing of time zones. The effect can be minimised by the use of appropriate fatigue management safety systems.",
      },
    ],
    rightCards: [
      {
        heading: "Physiological sleepiness",
        paragraph: "This is a requirement like hunger or thirst and can only be reversed by sleep;",
      },
      {
        heading: "Subjective sleepiness",
        paragraph:
          "This is an individual’s perception of his or her sleepiness but it may be affected by other factors. It may be difficult for an individual to subjectively assess his or her own alertness. In general, an individual over-estimates the time taken to fall asleep and under-estimates the total sleep time. Individuals tend to report a greater level of alertness than is actually the case.",
      },
      {
        heading: "Factors affecting sleepiness",
        bullets: [
          "Prior sleep and wakefulness;",
          "Circadian phase: increased sleepiness in the early hours of the morning and during the afternoon; decreased performance in the early hours of the morning;",
          "Age (the amount of nocturnal sleep required reduces after the age of 50);",
          "Alcohol (reduces the quality of sleep);",
          "Work and environmental conditions.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.15: Management of fatigue - symptoms and effects",
    eyebrow: EYEBROW,
    title: "9.15 Síntomas y efectos de la fatiga",
    subtitle: "CAP 737 · Chapter 11 - Management of Fatigue",
    leftPct: 50,
    leftTitle: "SHORT-TERM AND CHRONIC FATIGUE",
    rightTitle: "SYMPTOMS AND EFFECTS",
    sourceRef: src("ch. 11 Knowledge - Management of Fatigue (pp. 135–136)"),
    cards: [
      {
        heading: "Short-term fatigue",
        paragraph: "Short-term fatigue is akin to tiredness and is usually a result of lack of sleep, hard physical or mental exertion, long duty period or jet lag.",
      },
      {
        heading: "Chronic fatigue",
        paragraph:
          "Chronic fatigue is much more difficult to recognise and quantify. It may be a result of lack of physical or mental fitness, domestic or work stress, financial problems and/or a high workload. It is subjective, with one individual being able to tolerate a greater level of stress than another before the onset of fatigue.",
      },
      {
        heading: "Flight time limitations",
        paragraph:
          "In commercial aviation, fatigue is controlled by the imposition of flight time limitations which are complex and take account of work rest schedules and previous flight duty periods.",
      },
    ],
    rightCards: [
      {
        heading: "Symptoms of fatigue",
        bullets: ["tiredness", "slow reactions", "diminished motor skills", "diminished visual acuity", "reduced short term memory capacity", "channelled or tunnelled concentration"],
      },
      {
        heading: "Effects of fatigue",
        bullets: ["reduced awareness", "easy distraction", "poor instrument flying", "increased slips and mistakes", "abnormal mood swings"],
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Individuals have different needs and react differently to sleep loss. Therefore each individual must apply recommendations to suit his or her own particular circumstances.",
    },
  },
  {
    comment: "SLIDE CRM-09.16: Preventative measures - jet lag and sleep habits",
    eyebrow: EYEBROW,
    title: "9.16 Prevención: jet lag y hábitos de sueño",
    subtitle: "CAP 737 · Chapter 11 - Preventative Measures",
    leftPct: 50,
    leftTitle: "COPING STRATEGIES FOR JET LAG",
    rightTitle: "SLEEP SCHEDULING AND GOOD SLEEP HABITS",
    sourceRef: src("ch. 11 Knowledge - Preventative Measures (pp. 136–137)"),
    cards: [
      {
        heading: "Stop-over less than 24 hours",
        paragraph: "Maintain eating and sleeping cycle on home time.",
      },
      {
        heading: "Stop-over of 24 hours",
        paragraph:
          "A difficult time interval to cope with. It does not allow time for two good 8 hour sleep periods, but is too long to cover with a single sleep session. The coping strategy may involve taking a limited rest period on arrival, and then a later longer period of sleep before call for duty.",
      },
      {
        heading: "Stop-over greater than 24 hours",
        paragraph: "It is important to gain sufficient sleep credit to complete the planned schedule, with an allowance for possible delays.",
      },
      {
        heading: "Sleep environment",
        paragraph: "An optimum dark, quiet and comfortable sleep environment is important. A healthy lifestyle with regular exercise should be maintained, which seems to help with the first stages of sleep.",
      },
    ],
    rightCards: [
      {
        heading: "Sleep scheduling",
        bullets: [
          "At home the best possible sleep should be obtained before a trip;",
          "On a trip, as much sleep per 24 hours should be obtained as would be at home;",
          "Feelings should be trusted - if the individual feels sleepy and circumstances permit, then he or she should sleep. However, if the individual wakes spontaneously and cannot get to back to sleep in about 15-30 minutes, then he or she should get up out of bed.",
        ],
      },
      {
        heading: "Good sleep habits",
        bullets: [
          "A regular pre-sleep routine should be developed;",
          "Sleep time should be kept protected;",
          "The individual should avoid going to bed hungry, but should not eat or drink heavily before going to bed;",
          "Alcohol or caffeine should be avoided before bedtime.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.17: Hypovigilance and fatigue prevention",
    eyebrow: EYEBROW,
    title: "9.17 Hipovigilancia y prevención de la fatiga",
    subtitle: "CAP 737 · Chapter 11 - Preventative Measures",
    leftPct: 50,
    leftTitle: "DELAYING THE ONSET OF HYPOVIGILANCE",
    rightTitle: "DELAYING OR PREVENTING THE ONSET OF FATIGUE",
    sourceRef: src("ch. 11 Knowledge - Preventative Measures (pp. 137–138)"),
    cards: [
      {
        heading: "Hypovigilance",
        paragraph:
          "Decreased wakefulness leads to a state of hypovigilance, which helps to control energy consumption by reducing activity of the central nervous system. Its total prevention in flight is not possible.",
      },
      {
        heading: "Strategies during flight",
        bullets: [
          "maintain sleep credit - always plan sleep patterns whenever possible",
          "be aware of the symptoms - drowsiness, slower sensory perception, preoccupation with an out of context problem, moodiness, reluctance to communicate",
          "alternate periods of activity and relaxation",
          "engage in social conversation",
          "engage in physical activity such as arm and leg stretching",
          "in a multi-crew operation, it is possible for crew members to take planned naps during the flight - these should not exceed 30-45 mins, and recovery from a nap takes a period of 5 mins.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Strategies",
        bullets: [
          "keep fit",
          "eat regular balanced meals",
          "avoid regular use of alcohol",
          "ensure control of emotional and psychological aspects of life",
          "ensure adequate preparation for flight, including flight planning and flight deck comfort.",
        ],
      },
      {
        heading: "Caffeine",
        paragraph:
          "Caffeine consumption may be used to increase alertness. A cup of coffee usually takes about 15 and 30 minutes to become effective, and the effect lasts for between 3 and 4 hours, although this is less effective for those who consume regular large quantities of coffee. A balanced diet including drinking plenty of fluids can also help to prevent the onset of fatigue.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-09.18: Light, drugs and alcohol",
    eyebrow: EYEBROW,
    title: "9.18 Luz, fármacos y alcohol",
    subtitle: "CAP 737 · Chapter 11 - Preventative Measures",
    leftPct: 55,
    leftTitle: "RESETTING THE CIRCADIAN CLOCK",
    rightTitle: "ALCOHOL AND FATIGUE RISK MANAGEMENT",
    sourceRef: src("ch. 11 Knowledge - Preventative Measures (pp. 138–139) | NOTE: CDC Yellow Book 2026, Jet Lag Disorder - Timed light exposure (east/west reversed in CAP 737)"),
    cards: [
      {
        heading: "Bright light",
        paragraph:
          "Bright light (more than 2,500 lux), used at the appropriate time in the circadian cycle, can help to reset the circadian clock. After flying east, the traveller should be exposed to evening [morning] light with respect to body time, but morning [evening] light avoided. Conversely, when travelling west, morning [evening] light should be sought and evening [morning] light avoided. This makes the best use of the natural zeitgebers in resetting the body clock.",
      },
      {
        heading: "Temazepam",
        paragraph:
          "Temazepam is a short acting benzodiazepine which is rapidly cleared from the body. Many people find this drug helpful in promoting sleep and used for two or three days after travel, it can assist in resetting the sleep cycle. However, it should only be used under medical supervision and should never be taken within 8 hours of flying as a member of crew.",
      },
      {
        heading: "Melatonin",
        paragraph:
          "[...] The appropriate dose is not standardised, ranging from 1 to 5 milligrams, and research has shown that the melatonin content can vary by more than 10% of the ingredients on the label. [...] Despite being a natural substance, the long-term side effects of melatonin are not fully understood, particularly those affecting reproductive function and heart activity, so it does not have a pharmaceutical licence for general use.",
      },
    ],
    rightCards: [
      {
        heading: "Not an aid to sleep",
        paragraph:
          "Although alcohol is used by some air crew as an aid to sleep, it is a non-selective nervous system depressant and is effectively a drug. Whilst it may induce sleep, REM sleep is considerably reduced, and early waking is likely. It is important to remember the decrement in cognitive performance and the after effects on the vestibular system of even small amounts of alcohol. It is therefore not appropriate to use alcohol in this manner.",
      },
      {
        heading: "No simple or single solution",
        paragraph:
          "Finally, it should be remembered that there is no simple or single solution for combating the effects of sleep loss and jet lag. The individual has to discover what helps him or her to cope, utilising fatigue risk management programmes where available.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "The CAP 737 text reverses east and west (corrected in brackets). Exposure to bright light in the morning following the circadian nadir promotes phase advances (needed after flying east); exposure in the evening generally promotes phase delays (needed after flying west).",
    },
  },
  {
    comment: "SLIDE CRM-09.19: Case study - Guantanamo Bay, 18 August 1993 (NTSB AAR-94-04)",
    eyebrow: EYEBROW,
    title: "9.19 Caso: Guantánamo, 18 de agosto de 1993",
    subtitle: "NTSB · Aircraft Accident Report AAR-94-04",
    leftPct: 50,
    leftTitle: "DC-8-61 FREIGHTER · APPROACH TO LEEWARD POINT AIRFIELD",
    rightTitle: "ANALYSIS: FATIGUE",
    sourceRef: "Source: NTSB AAR-94-04 (1994), Executive Summary and Analysis 2.4.1 (p. 63) (public domain) | KSA 100 03 02 00",
    cards: [
      {
        heading: "Summary",
        paragraph:
          "On August 18, 1993, at 1656 eastern daylight time, a Douglas DC-8-61 freighter [...] collided with level terrain approximately 1/4 mile from the approach end of runway 10, after the captain lost control of the airplane while approaching the Leeward Point Airfield at the U.S. Naval Air Station, Guantanamo Bay, Cuba. The airplane was destroyed by impact forces and a postaccident fire, and the three flight crewmembers sustained serious injuries.",
      },
      {
        heading: "Probable causes",
        paragraph:
          "The impaired judgment, decision-making, and flying abilities of the captain and flightcrew due to the effects of fatigue; the captain’s failure to properly assess the conditions for landing and maintaining vigilant situational awareness of the airplane while maneuvering onto final approach; his failure to prevent the loss of airspeed and avoid a stall while in the steep bank turn; and his failure to execute immediate action to recover from a stall.",
      },
      {
        heading: "Contributing",
        paragraph:
          "The circumstances that resulted in the extended flight/duty hours and fatigue of the flightcrew members [...]. Also contributing were the inadequate crew resource management training [...].",
      },
    ],
    rightCards: [
      {
        heading: "Hours awake",
        paragraph:
          "The Safety Board’s examination of the flight and duty time revealed the captain had been awake for 23.5 hours at the time of the accident, the first officer for 19 hours, and the flight engineer for 21 hours.",
      },
      {
        heading: "The afternoon low",
        paragraph:
          "The accident occurred at 1656, at the end of the afternoon physiological low period. The crewmembers had been awake for the preceding two nights and had attempted to sleep during the day, further complicating their circadian sleep disorders.",
      },
      {
        heading: "All three factors",
        paragraph:
          "The effects of fatigue are particularly prevalent when all three factors overlap, as in the present case, where the flightcrew had received limited sleep in the previous 48 hours, then been awake more than 19 hours during both day and night periods, and then were required to be at a high level of alertness during a period of time (3 to 5 p.m.) associated with sleepiness. [...] Based on these data the Safety Board concludes that fatigue was a factor directly leading to this accident.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_09_VIDEOS: MccVideoInsert[] = [
  {
    after: "9.10",
    suffix: "b",
    title: "Vídeo: el estrés en la aviación (FAA)",
    video: { youtubeId: "aeOlBs-XVYU", title: "Stress in Aviation", channel: "Federal Aviation Administration", durationSeconds: 1258 },
  },
  {
    after: "9.19",
    suffix: "b",
    title: "Vídeo: por qué la fatiga es tan peligrosa (FAA)",
    video: { youtubeId: "UACJlE829Rk", title: "Why is Fatigue so Dangerous to Pilots in Alaska?", channel: "Federal Aviation Administration", durationSeconds: 111 },
  },
];

const CRM_09_SLIDES = insertVideoSlides(CRM_09_BASE_SLIDES, CRM_09_VIDEOS);

export const MCC_CRM_09: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000509",
  course_id: MCC_COURSE_ID,
  title: "CRM-09. Estrés y fatiga",
  slug: "crm-09-estres-y-fatiga",
  sequence_order: 45,
  lesson_order: 45,
  min_seconds: mccLessonMinSeconds(CRM_09_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_09_SLIDES),
};

export const CRM_09_SLIDE_COUNT = CRM_09_SLIDES.length;
