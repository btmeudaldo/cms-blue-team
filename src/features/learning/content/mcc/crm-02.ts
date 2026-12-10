/**
 * CRM-02 — Procesamiento de la información y percepción. Anexo 10 §2.2.1 Día 1 (tripulante c, i).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 1 «Information processing» y cap. 2 «Perception», partes
 * «Knowledge» y «Application of knowledge». Se omiten «Application to training» y «Competencies» (para el instructor).
 * Competencias más relacionadas (CAP 737): C6, C7, C8. Objetivos EASA 100 KSA: 100 02 03 00 (01), 100 02 04 00 (01).
 * Figuras: CAP 737 figuras 3, 4 y 6 y el bucle input-process-response (p. 20); FAA PHAK (FAA-H-8083-25C) figuras 17-3 y
 * 17-7, de dominio público. Vídeos: Transport Canada (2.8b) y FAA CAMI (2.12b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · CRM-02";

/** Versión de caché de las figuras del bloque CRM. */
const IMG_VERSION = 1795900001;
const cap = (name: string) => `${IMG_BASE}/crm_cap737_${name}.webp?v=${IMG_VERSION}`;
const phak = (name: string) => `${IMG_BASE}/crm_phak_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_02_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-02.1: Information processing",
    eyebrow: EYEBROW,
    title: "2.1 Procesamiento de la información",
    subtitle: "CAP 737 · Chapter 1 - Information processing",
    leftPct: 50,
    leftTitle: "INFORMATION PROCESSING",
    rightTitle: "INPUT, PROCESS, OUTPUT",
    image: cap("info_loop"),
    imageAlt: "Information input, process the information and respond to the information, with a feedback loop back to the input",
    sourceRef: src("ch. 1 Knowledge (pp. 20–21) | C6, C7, C8"),
    cards: [
      {
        heading: "Simple frameworks",
        paragraph:
          "‘Information Processing’ models are a traditional attempt to create simple frameworks for understanding how the brain responds to incoming information. They are relevant to areas including situation awareness and decision-making.",
      },
      {
        heading: "Three fundamental stages",
        paragraph:
          "At the most basic level we can think of three fundamental stages: ‘information input’, ‘processing’, and ‘response’ (input, process, output). It is useful to consider information processing as a very simplified system that includes a feedback loop, because most actions (output) will change or create further input.",
      },
      {
        heading: "1. Input (information in)",
        paragraph:
          "The human brain is on a constant quest to extract meaning from the world. When senses are stimulated (e.g. a sound or sight) the stimuli are unconsciously interpretated by a process called ‘perception’. This extracts initial meaning and determines whether the stimuli represent something unexpected. Basically, for new incoming information to reach a stage where it is consciously processed (thought about), it must be sensed (stimuli), perceived to have meaning to the organism (human), and/or noticed (attention drawn).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.2: Processing - System 1 and System 2",
    eyebrow: EYEBROW,
    title: "2.2 Procesamiento consciente e inconsciente",
    subtitle: "CAP 737 · Chapter 1 - Processing",
    leftPct: 60,
    leftTitle: "2. PROCESSING (PROCESS THE INFORMATION)",
    rightTitle: "3. RESPONSE · 4. FEEDBACK",
    sourceRef: src("ch. 1 Knowledge (pp. 21–22)"),
    cards: [
      {
        heading: "Dual process theory",
        paragraph:
          "Processing is the interpretation and consideration of perceptions (and other information including memories). In a nutshell, there is some validity in a simplified hypothesis of two general types of mental processes that roughly align with intuition and reflection. The first type of process is unconscious, fast and involves no perceptible workload. The second type is conscious, slow and generates workload. These themes [...] were given the generic categorical labels ‘System 1’ and ‘System 2’ by Keith Stanovich (1999).",
      },
      {
        heading: "Unconscious processing",
        paragraph:
          "The first category of processing is effectively unconscious and automatic and may not catch our attention at all. It has comparatively little impact on mental workload. Such processing can be innate and intuitive, or learned, and hence it can manifest itself within decision making, skills, social interactions, etc.",
      },
      {
        heading: "Conscious processing",
        paragraph:
          "The second category of processing is conscious, and would be exemplified by processes such as hypothesizing, assessing, calculating, analytical decision-making, or any other thought processes that can be referred to as ‘consideration’ or ‘reflection’. During conscious processing there is a need for accessible storage for short-term manipulation of information (like computer RAM) and this uses a hypothetical area called the ‘working memory’.",
      },
    ],
    rightCards: [
      {
        heading: "Response",
        paragraph:
          "For most practical tasks, responding takes a physical or verbal form (doing or saying) but there are other responses such as further thoughts and consideration, eye movements, emotional reactions, or doing nothing, etc. In general, conscious processing leads to intentions that can then be put into effect, for example deciding to alter the aircraft’s heading and then activating a skilled response to do so. Unconscious processes might also drive skilled responses, and do so without conscious consideration; for example, making the continual manual handling adjustments in heading to stay on a prescribed flight path.",
      },
      {
        heading: "Feedback",
        paragraph:
          "Responses or outputs will change what is happening and will often present new information that can feed back into the start of the process, creating a system with a feedback loop. This allows a person to manage and control the task continuously.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.3: Overall theory of information processing",
    eyebrow: EYEBROW,
    title: "2.3 Modelo general: memoria y atención",
    subtitle: "CAP 737 · Figure 3",
    leftPct: 42,
    leftTitle: "OVERALL THEORY OF INFORMATION PROCESSING",
    rightTitle: "FIGURE 3",
    image: cap("info_processing"),
    imageAlt: "Simplified generic diagram of information processing: stimuli, perception, conscious processing (working memory) inside the shaded attention area, long term memory and unconscious processing, response, and a dashed feedback loop",
    sourceRef: src("ch. 1 Knowledge - Overall Theory of Information Processing, Figure 3 (pp. 22–23)"),
    cards: [
      {
        heading: "From left to right",
        paragraph:
          "Stimuli are perceived and the information may then pass into either conscious processing (working memory) or automatic processing before determining a response. There is a connection shown between conscious and unconscious processes because conscious processing almost always draws on unconscious processes, and unconscious processing may call upon consciousness.",
      },
      {
        heading: "Long term memory",
        paragraph:
          "An important hypothetical type of memory is ‘long term memory’ (LTM), which is a store of previous experiences and events. Although unconscious, it can be accessed either consciously or unconsciously.",
      },
      {
        heading: "Attention",
        paragraph:
          "The concept of ‘attention’ is represented by the shaded area in Figure 3. Attention is also aligned with mental effort (concentration, thinking, etc.). Conscious activities require attention and unconscious (automatic) activities do not.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.4: Application - information processing",
    eyebrow: EYEBROW,
    title: "2.4 Aplicación: una decisión de desvío",
    subtitle: "CAP 737 · Application of knowledge - information processing",
    leftPct: 50,
    leftTitle: "APPLICATION OF KNOWLEDGE",
    rightTitle: "A PROBLEM AT ANY STAGE",
    sourceRef: src("ch. 1 Application of Knowledge - information processing (p. 23) | KSA 100 02 03 00 (01)"),
    cards: [
      {
        heading: "Articulating a mental task",
        paragraph:
          "Information processing theory can help practitioners articulate or understand a mental task. Consider a complex task such as a pilot having to make a diversion decision. The decision involves input, processing, actions and feedback. The information comes from many sources and requires conscious processing (in working memory).",
      },
      {
        heading: "Analysing actions and operations",
        paragraph:
          "Almost all actions and operations can be analysed in this way, including quick and simple tasks. Identifying the problem stage can help further analysis and inform solutions.",
      },
    ],
    rightCards: [
      {
        heading: "A problem at any stage of information processing could affect the outcome, for example:",
        bullets: [
          "<strong>Sensing:</strong> Failing to hear an important radio call about the weather at the diversion, due to turning the volume down during a critical discussion.",
          "<strong>Perceiving:</strong> Misperception of a fuel indication (resulting in selecting an airfield too far away).",
          "<strong>Processing:</strong> Miscalculating the crosswind vector at the diversion airfield.",
          "<strong>Responding:</strong> Accidentally selecting a speed of 140 knots rather than a heading of 140 degrees.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.5: Perception",
    eyebrow: EYEBROW,
    title: "2.5 Percepción e ilusiones ópticas",
    subtitle: "CAP 737 · Chapter 2 - Perception",
    leftPct: 54,
    leftTitle: "PERCEPTION",
    rightTitle: "FIGURE 4 · THE MÜLLER-LYER ILLUSION",
    image: cap("muller_lyer"),
    imageAlt: "Müller-Lyer illusion: two lines of equal length, one with inward arrowheads and one with outward fins",
    sourceRef: src("ch. 2 Knowledge, Figures 4–5 (pp. 26–27) | C6, C7"),
    cards: [
      {
        heading: "A best guess",
        paragraph:
          "Incoming stimuli need to be quickly interpreted to know roughly what is being sensed. This process of perception is generally unconscious, fast and effortless. For centuries, people have created optical Illusions that act to ‘fool’ the perceptual process (illusions are designed to create a misperception; i.e. there appears to be a difference between what you perceive and what is ‘true’).",
      },
      {
        heading: "Combining knowledge with stimuli",
        paragraph:
          "The essence of the perceptual process is that it combines existing knowledge with incoming stimuli and the current situation, in order to create meaning from what is being sensed. In other words the brain takes a very quick ‘best guess’ as to what the stimuli represent based on what it has learned about previous stimuli in similar conditions.",
      },
      {
        heading: "Figure 4",
        paragraph:
          "The Müller-Lyer Illusion by F.C Müller-Lyer 1889. The two parallel lines are of equal length, but most people perceive the top one to be shorter. The exact reason for this is still debated.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.6: Context, perspective and expectation",
    eyebrow: EYEBROW,
    title: "2.6 Contexto, perspectiva y expectativa",
    subtitle: "CAP 737 · Figure 6 · Classic Perspective Illusion",
    leftPct: 62,
    leftTitle: "CONTEXT AND PERCEPTION",
    rightTitle: "FIGURE 6 · CLASSIC PERSPECTIVE ILLUSION",
    image: cap("ponzo"),
    imageAlt: "Ponzo illusion: two identical yellow bars on converging railway tracks; the upper bar looks larger",
    sourceRef: src("ch. 2 Knowledge, Figure 6 (pp. 27–28)"),
    cards: [
      {
        heading: "The Ponzo Illusion",
        paragraph:
          "As well as the object being perceived, the context around the object also feeds the perceptual process of that object. Putting two identically sized objects on a scene with suggested perspective causes one object to be perceived as larger than the other. This is because the brain naturally compensates for the perspective as it would in the real world (objects nearer the horizon or closer to the vanishing point are perceived as further away, and the size is unconsciously compensated for by the perceptual process).",
      },
      {
        heading: "Guessing wrongly",
        paragraph:
          "Like all tasks, piloting an aircraft relies on constantly updated perceptions, but on rare occasions the process will inevitably lead to the brain ‘guessing’ wrongly about the meaning (or properties) of an object.",
      },
      {
        heading: "Experience and expectation",
        paragraph:
          "The perceptual process combines experience and expectation with sensed information, and can be most usefully considered as a predominantly ‘top-down’ process at its most ‘pure’.",
      },
      {
        heading: "Noticing or perceiving?",
        paragraph:
          "Many things will get perceived whether they catch our attention or not, but only some things will draw our attention (either because of their physical characteristics or the meaning around them). Hence, we perceive more than we attend to.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.7: Perceptual illusions in flying - glideslope",
    eyebrow: EYEBROW,
    title: "2.7 Ilusiones en vuelo: senda de planeo",
    subtitle: "CAP 737 · Application of knowledge - Perception",
    leftPct: 58,
    leftTitle: "GLIDESLOPE",
    rightTitle: "RUNWAY SLOPE ILLUSION (FAA PHAK, FIGURE 17-7)",
    image: phak("runway_slope"),
    imageAlt: "FAA runway slope illusion: a downsloping runway leads to a higher approach and an upsloping runway to a lower approach than normal",
    sourceRef: src("ch. 2 Application of knowledge - Glideslope (pp. 28–29) | Figure: FAA-H-8083-25C Figure 17-7 (public domain)"),
    cards: [
      {
        heading: "Instruments first",
        paragraph:
          "The single most important learning point regarding perceptual illusions is well established in aviation: pilots are rightly trained that unless obviously wrong, instrument readings should be prioritised over perceptions created by the sensations of flight (both vestibular and visual).",
      },
      {
        heading: "Form-ratio",
        paragraph:
          "The need for VASIs and PAPIs stem from the difficulty that all pilots have (to varying extents at various times) in accurately judging the right glideslope angle using purely visual judgment. There are no reliable natural visual cues for glideslope angle. The raw, uncorrected shape (a trapezium) that a runway presents to the eye during a final approach (known as form-ratio) is said to be one of the most important cues for the perceptual process in judging the glideslope.",
      },
      {
        heading: "Sloping runways",
        paragraph:
          "A runway that slopes downhill, away from the pilot is likely to generate a high approach (as the pilot attempts to maintain the normal perception of form-ratio). This could lead to a high-energy approach to a downhill sloping runway and the risk of an overrun. Equally, an upward sloping runway (as viewed from the pilot) may cause a low approach for the same reason. Hence it is important that whatever the runway shape seems to suggest about the glideslope, technical sources of glideslope information are carefully monitored (whether PAPI, ILS glideslope etc.) even on a visual approach.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.8: Black-hole illusion",
    eyebrow: EYEBROW,
    title: "2.8 La ilusión del agujero negro",
    subtitle: "CAP 737 · Application of knowledge - Glideslope",
    leftPct: 50,
    leftTitle: "GROUND CUES",
    rightTitle: "ANECDOTE",
    sourceRef: src("ch. 2 Application of knowledge - Glideslope (p. 29)"),
    cards: [
      {
        heading: "Texture and horizon",
        paragraph:
          "As well as the sight of the runway, ground cues such as texture and horizon play an important role in maintaining the correct perception of the glideslope. The perceptual limitation inherent in judging approach path angle is particularly critical when there are no outside visual features other than the runway or helipad. Normally, when visual with a runway a pilot will also use ground cues some of which will become increasingly visible in their peripheral vision as they descend (such as ground texture).",
      },
      {
        heading: "The black-hole illusion",
        paragraph:
          "If these cues do not appear as normal, it can lead the pilot to unconsciously understand the reason for their absence as excess aircraft height. Hence in situations where there are no ground cues (such as night time approaches over desert or unlit water) the common and strong impression (perception) can be that the aircraft is high on the glideslope. This is dangerous because it leads the pilot to descend (i.e. depart from the glideslope). This specific illusion is often called the black-hole illusion, due to the apparent visual ‘black hole’ between the aircraft and the runway.",
      },
    ],
    rightCards: [
      {
        heading: "A lone platform at night",
        paragraph:
          "It was a dark but clear night with no horizon and our destination, a lone platform, could be easily seen with some distance to go. I briefed the approach and we commenced the descent. During the descent I was aware that something was not right. I understood that given my altitude and range from the platform I was too low, yet visually the approach appeared to be steep. I was aware of the black hole approach illusion having briefed it many times during CRM training, yet I was unprepared for the strength of the illusion I was now encountering. My co-pilot had fortunately been vigilantly monitoring the situation and re-orientated me with a command to climb.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.9: Height",
    eyebrow: EYEBROW,
    title: "2.9 Ilusiones de altura",
    subtitle: "CAP 737 · Application of knowledge - Height",
    leftPct: 50,
    leftTitle: "HEIGHT",
    rightTitle: "LOSS OF PERCEPTUAL CUES",
    sourceRef: src("ch. 2 Application of knowledge - Height (pp. 29–30)"),
    cards: [
      {
        heading: "When illusions cause problems",
        paragraph:
          "Visual height illusions can be potentially dangerous in visual flight regimes such as military low flying, helicopter operations or general aviation, but even occasionally in commercial airline operations. An illusion might be innocuous by itself, but if workload is high due to other tasks then such illusions can cause problems, particularly below a thousand feet.",
      },
      {
        heading: "Numerous factors feed the visual perception of height, including:",
        bullets: [
          "The visibility of texture and detail that can be seen on the ground, and the size of known objects (i.e. houses and animals).",
          "The relative speed of ground texture flow (the slower that the ground seems to be moving relative to the viewer, the further away it is perceived to be).",
          "Perspective and shape, e.g. of buildings, mountains, runways etc.",
          "Known landmarks, distances and angles.",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Size of known objects",
        paragraph:
          "Miniaturized ground objects (miniature trees, small fields) can give the impression that the ground is further away than it is. Likewise, larger than expected objects can make the ground seem closer than it really is.",
      },
      {
        heading: "Anecdote",
        paragraph:
          "The commander (PF) was carrying out some SAR training approaches to a mountain peak at night using night vision goggles. The summit was strewn with large boulders and with no other object for reference the commander perceived the boulders to be smaller than they were. Several approaches were made and on each occasion the commander went around believing he had become too low.",
      },
      {
        heading: "Visibility, wind and night",
        paragraph:
          "Poor visibility can also make ground objects seem further away. Flying very slowly and/or into a strong headwind can contribute to a perception that the aircraft is higher than it is and this can be exacerbated with ground lights at night. Night also removes many perceptual cues, particularly ground detail. Featureless terrain, water and glare remove several cues to height. Loss of perceptual cues can put a slightly heavier burden on a pilot to pay attention to height.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.10: Speed",
    eyebrow: EYEBROW,
    title: "2.10 Ilusiones de velocidad",
    subtitle: "CAP 737 · Application of knowledge - Speed",
    leftPct: 50,
    leftTitle: "SPEED",
    rightTitle: "GROUND SPEED CUES FOR AIRSPEED",
    sourceRef: src("ch. 2 Application of knowledge - Speed (pp. 30–31)"),
    cards: [
      {
        heading: "No perceptual process for airspeed",
        paragraph:
          "Humans have evolved ways of perceiving the speed of their movement, but for obvious reasons humans have not evolved a perceptual process for airspeed, only for speed (and only within a narrow band of meaning). A major natural cue for perceiving the speed of one’s movement is texture flow, usually in peripheral vision. Other cues can also factor such as noise (volume and pitch change), perception of attitude (nose-low attitude can be mistaken for speed), buffeting and control response, and vestibular acceleration cues.",
      },
      {
        heading: "An unreliable cue",
        paragraph:
          "Difference between speed and airspeed may be learned but even then, movement cues will feed a sense of airspeed. Aerobatic and post-stall accidents frequently occur when pilots apply too much back-pressure to the control column because the nose-down attitude gives the impression of sufficient airspeed before the airspeed has built up in the dive, leading to a secondary stall or flick. This can be a fatal misperception of speed caused by use of an unreliable cue.",
      },
    ],
    rightCards: [
      {
        heading: "Turning downwind",
        paragraph:
          "Substituting ground speed cues for airspeed indications is common, since the perceptual process can perceive actual motion intuitively, but airspeed is far less intuitively obvious. A disproportionate number of accidents are caused after turning downwind during pylon racing (Eshelby 1996) almost certainly for this reason.",
      },
      {
        heading: "Who is vulnerable",
        paragraph:
          "Aerobatic and airshow pilots performing low rolls or other ‘airspeed-critical’ manoeuvres downwind are also vulnerable, as are general aviation aircraft after engine failure on climb out (i.e. turning back downwind for a landing).",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Although the message seems simple (“use the airspeed indicator”) in practice this may not be easy in certain situations because perception is powerful and not under conscious control.",
    },
  },
  {
    comment: "SLIDE CRM-02.11: Tailwind - anecdote and AAIB report",
    eyebrow: EYEBROW,
    title: "2.11 Viento en cola: la sensación de velocidad",
    subtitle: "CAP 737 · Application of knowledge - Speed",
    leftPct: 50,
    leftTitle: "ANECDOTE",
    rightTitle: "UK AAIB REPORT (AAIB 2009)",
    sourceRef: src("ch. 2 Application of knowledge - Speed (p. 31) | AAIB 2009"),
    cards: [
      {
        heading: "A very short runway",
        paragraph:
          "Late on in the approach my mind was focussed on the very short runway. Things seemed ok: the nose seemed higher than normal but there was no sensation of losing airspeed. I remember momentarily thinking that it must be to do with the airfield sloping (I had not landed here before). As I flared, the aircraft didn’t seem to respond at all and just fell onto the runway very heavily (fortunately without damage). I later realised that I had landed with at least 15 knots of tailwind, and had probably run out of airspeed by the flare. The tailwind must have given me the impression of speed and I had clearly not properly monitored the airspeed indicator.",
      },
      {
        heading: "The power of ground cues",
        paragraph:
          "The above anecdote is a good example of the power of ground cues to feed perception, particularly when under high workload. This effect has contributed to many serious accidents.",
      },
    ],
    rightCards: [
      {
        heading: "2008 · Extra 300 · emergency landing in a field",
        paragraph:
          "An Extra 300 aerobatic aircraft transiting an air display was destroyed and its passenger seriously injured after worsening weather led the pilot to make an emergency landing in a field. The tailwind component was between 10 and 15 knots.",
      },
      {
        heading: "From the report",
        paragraph:
          "In assessing speed at low level, pilots use a number of cues: primarily the airspeed indicator, but also the power setting and attitude, the feel of the controls and the impression of speed, sensed in the peripheral vision, by the rate at which the ground texture passes by. This last cue has been identified as being particularly powerful and difficult to ignore, and is known to have been a factor in the context of downwind landing accidents. It is possible that this impression of increasing ground speed as the aircraft turned downwind influenced the pilot inadvertently to allow the airspeed to reduce until the aircraft stalled, at which point there was insufficient height in which to recover control.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.12: Attitude and bank angle",
    eyebrow: EYEBROW,
    title: "2.12 Actitud y alabeo: ilusiones vestibulares",
    subtitle: "CAP 737 · Application of knowledge - Attitude and Bank angle",
    leftPct: 50,
    leftTitle: "ATTITUDE AND BANK ANGLE",
    rightTitle: "THE VESTIBULAR SYSTEM (FAA PHAK, FIGURE 17-3)",
    image: phak("semicircular_canals"),
    imageAlt: "FAA figure: the semicircular canals lie in three planes and sense motions of roll, pitch and yaw; detail of the ampulla of a semicircular canal with the cupula, hair cells, endolymph fluid and vestibular nerve",
    sourceRef: src("ch. 2 Application of knowledge - Attitude and Bank angle (p. 32) | Figure: FAA-H-8083-25C Figure 17-3 (public domain)"),
    cards: [
      {
        heading: "Otoliths and semi-circular canals",
        paragraph:
          "The inner ear has small receptors that pass information to the brain. Head orientation information is sensed using otoliths. These can be considered as little spirit levels (they have lots of little hairs with tiny weights on at the end, that bend whenever the head tilts). Head rotations (accelerations) are sensed in three dimensions by three semi-circular canals (fluid filled tubes in a circular shape).",
      },
      {
        heading: "Gravity masked by bank angle or acceleration",
        paragraph:
          "The perception of gravity can be masked (indeed replaced) by aircraft bank angle or acceleration. This means that a pilot can have a perception of being upright when they are banked, and vice-versa. This does not usually fool visual perception and it is therefore useful that visual perception is prioritized naturally; except when there are insufficient natural visual cues of the outside world.",
      },
      {
        heading: "A threshold",
        paragraph:
          "An additional limitation with the vestibular system is that it requires a threshold of acceleration or displacement in order to be perceived. Hence, if orientation changes slowly, that change may be invisible to the perceptual process.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-02.13: The leans and pitch illusions",
    eyebrow: EYEBROW,
    title: "2.13 «The leans» y la ilusión de cabeceo",
    subtitle: "CAP 737 · Application of knowledge - Attitude and Bank angle",
    leftPct: 50,
    leftTitle: "‘THE LEANS’",
    rightTitle: "PITCH AND FORWARD ACCELERATION",
    sourceRef: src("ch. 2 Application of knowledge - Attitude and Bank angle (pp. 32–33) | KSA 100 02 04 00 (01)"),
    cards: [
      {
        heading: "The classic problem",
        paragraph:
          "The classic problem is often called ‘the leans’ and occurs in IMC (or even on a dark night) as follows: a gradual increase in bank angle occurs unnoticed to the pilot. The pilot then notices the bank angle on the attitude indicator (e.g. artificial horizon) and rolls the aircraft back to level flight. The vestibular system only senses this second ‘counter’ roll (returning the aircraft to level flight) but not the first roll that banked the aircraft gradually. The net vestibular perception therefore becomes that the aircraft is now banked, when it has in fact returned to level flight.",
      },
      {
        heading: "Not overcome by visual perception",
        paragraph:
          "This gives the pilot a feeling of being banked despite the attitude indicator showing proof that the wings are level. Because the attitude indicator is small (uses foveal vision) this illusion is not overcome by visual perception, and so the erroneous feeling of being banked remains. This is uncomfortable at best and dangerous at worst. If attention is distracted to a different task, then the pilot could unconsciously roll the aircraft without noticing to negate the uncomfortable sensation created by the feeling of being banked, and this might have consequences.",
      },
    ],
    rightCards: [
      {
        heading: "The same cue",
        paragraph:
          "Another well-known issue is that the hairs in the otoliths will be bent backwards by forward acceleration in exactly the same way as they get bent backwards by gravity when the head is tilted back. Therefore pitching upward and accelerating forward generate the same cue to the perceptual process, and hence the same perception, unless another sensory cue is factored in.",
      },
      {
        heading: "Use the attitude indicator",
        paragraph:
          "This is a good reason why the attitude indicator should be used to establish pitch angle after take-off on a dark night, or indeed any time when there is a lack of valid external cues.",
      },
    ],
    rightAlert: {
      level: "NOTE",
      text: "Pilots must understand and accept that they should always control the bank angle of an aircraft with visual cues, whether external or internal (attitude director) and never use a sense of orientation.",
    },
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_02_VIDEOS: MccVideoInsert[] = [
  {
    after: "2.8",
    suffix: "b",
    title: "Vídeo: agujero negro y desorientación nocturna",
    video: { youtubeId: "F84ZyIYGIrY", title: "Black Holes and Little Grey Cells - Spatial disorientation", channel: "TransportCanada", durationSeconds: 603 },
  },
  {
    after: "2.12",
    suffix: "b",
    title: "Vídeo: desorientación espacial (FAA)",
    video: { youtubeId: "R-sl95NDRmk", title: "Physiology of Flight: Spatial Disorientation, Part 1", channel: "PublicResourceOrg", durationSeconds: 985 },
  },
];

const CRM_02_SLIDES = insertVideoSlides(CRM_02_BASE_SLIDES, CRM_02_VIDEOS);

export const MCC_CRM_02: MccLesson = {  id: "a3200000-0000-0000-0000-000000000502",
  course_id: MCC_COURSE_ID,
  title: "CRM-02. Procesamiento de la información y percepción",
  slug: "crm-02-procesamiento-informacion-percepcion",
  sequence_order: 38,
  lesson_order: 38,
  min_seconds: mccLessonMinSeconds(CRM_02_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_02_SLIDES),
};

export const CRM_02_SLIDE_COUNT = CRM_02_SLIDES.length;
