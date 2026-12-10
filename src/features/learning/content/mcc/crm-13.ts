/**
 * CRM-13 — Comunicación y asertividad. Anexo 10 §2.2.1 Día 1 g (comunicación) y Día 2 d (comunicación en la tripulación,
 * modelos mentales compartidos, asertividad e intervención verbal).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), cap. 16 «Communication» («Knowledge» y «Application - Communication»). Se
 * omiten «Application to Training» (TRAINER-ONLY) y «Competencies».
 * Competencias más relacionadas (CAP 737): C2, C5. Objetivos EASA 100 KSA: 100 02 01 00 (communication).
 * Casos reales (dominio público, sin nombre del operador, matrícula ni indicativo):
 * - 13.13: NTSB AAR-82-08, B737 en Washington (13-ene-1982): asertividad del primer oficial.
 * - 13.14: NTSB AAR-91-04, B707 en Cove Neck, Nueva York (25-ene-1990, fecha según la fe de erratas del informe):
 *   comunicación de la emergencia de combustible. El CAP 737 (cap. 12) lo cita como ejemplo cultural.
 * Vídeos: CASA Australia «Human factors for pilots - Communication» (13.8b) y Boeing «CBTA Overview: Communication»
 * (13.12b).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · CRM-13";
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_13_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-13.1: Communication and crew performance",
    eyebrow: EYEBROW,
    title: "13.1 Comunicación y rendimiento de la tripulación",
    subtitle: "CAP 737 · Chapter 16 - Communication",
    leftPct: 50,
    leftTitle: "THE EVIDENCE",
    rightTitle: "A FRAGILE SERIAL PROCESS",
    sourceRef: src("ch. 16 Knowledge - Communication (p. 178) | C2, C5 | KSA 100 02 01 00"),
    cards: [
      {
        heading: "Fewer errors",
        paragraph:
          "It is generally accepted that crews who communicate and exchange operational information more often have more evenly distributed workload and commit fewer errors during critical phases of flight (Foushee and Manos 1981, Kanki and Palmer 1993). More modern research supports the premise that effective and frequent operational communication is related to positive crew performance. However, this does not necessarily mean there is a simple relationship between the quantity of communication and the performance of the crew.",
      },
      {
        heading: "Discussing problems in depth",
        paragraph:
          "Research shows that the most effective crews discuss problems in greater depth and use low workload periods to discuss options and plan ahead (Orasanu and Fisher 1992). The relationship between performance and communication is less clear in abnormal and emergency situations however (Harris 2011).",
      },
    ],
    rightCards: [
      {
        heading: "Quality and timing",
        paragraph:
          "The quality and timing of communication is probably even more important than the frequency. Simply put, communication is the passing of a message (information) from one party (a sender) to another (a receiver).",
      },
      {
        heading: "Many weak links",
        paragraph:
          "In reality however each communication is a fragile serial process. Communication can fail because the message is omitted, poorly constructed, not transmitted, blocked or lost, not received, or because it is misinterpreted by the receiving party. It can be seen that successful communication is sometimes taken for granted, because there are many weak links in the chain, any one of which can cause a failed communication.",
      },
      {
        heading: "Several channels",
        paragraph:
          "Humans naturally use several channels when communicating or receiving information. Talking (verbal communication) is supported by other cues such as intonation and body language, although the main content of a spoken message is usually communicated verbally. Supporting a verbal communication with other cues, such as visual cues, can help to get a message across.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.2: Why messages fail",
    eyebrow: EYEBROW,
    title: "13.2 Por qué fallan los mensajes",
    subtitle: "CAP 737 · Chapter 16 - Communication",
    leftPct: 50,
    leftTitle: "HEARD BUT NOT PROCESSED",
    rightTitle: "COMPLEXITY AND LENGTH",
    sourceRef: src("ch. 16 Knowledge - Communication (p. 179)"),
    cards: [
      {
        heading: "A less obvious failure",
        paragraph:
          "Obviously, many verbal communications fail in transmission because they are masked by other sound or noise. A less obvious (but more common) failure is caused when the receiver does not properly perceive or process the information that was otherwise audible. If they are engaged in other thoughts or activities, they may hear the communication and even react to it, but without processing the content.",
      },
      {
        heading: "Clear, simple and timely",
        paragraph:
          "It is therefore important that the sender makes the message clear and simple (to maximize the chance of it being processed) and also sends it at an appropriate moment (not when the other party is engaged in hard mental effort). Some CBTA indicators now reflect this, for example IATA CBTA observable behaviour OB2.1 (“determines that the recipient is ready and able to receive information”).",
      },
    ],
    rightCards: [
      {
        heading: "Overburdening working memory",
        paragraph:
          "Complexity, unfamiliarity and length of single communications are also known to lead to communication failures. The number of pilot requests for repeated taxi instructions increase with more complex instructions, as do read-back errors, because lengthy communications can overburden the working memory (Morrow and Rodvold 1993; Morrow et al. 1993).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.3: Language",
    eyebrow: EYEBROW,
    title: "13.3 El idioma",
    subtitle: "CAP 737 · Chapter 16 - Language",
    leftPct: 50,
    leftTitle: "ENGLISH AS A SECOND LANGUAGE",
    rightTitle: "PRIMARY ENGLISH SPEAKERS",
    sourceRef: src("ch. 16 Knowledge - Language (pp. 179–180)"),
    cards: [
      {
        heading: "Many combinations of nationalities",
        paragraph:
          "Nowadays, pilots from many different nationalities are competent in English, which makes it possible to have many combinations of nationalities rostered together. However this can cause problems. For example communication between English-speaking flight crew and ‘English as a Second language’ (ESL) flight crew of flight safety related issues on the flight deck has been noted as a precursor to procedural deviation (Sevillian and Jarvis 2013).",
      },
      {
        heading: "Plain Language",
        paragraph:
          "Pilots and controllers who speak English as a second language are expected to be proficient in ICAO standard proficiency; however ICAO proficiency does not cover all possible situations in aviation. As such, it is likely that pilots and controllers will also use ‘Plain Language’, particularly in non-routine situations. Plain Language sounds very similar to the natural English language, with all its informality and colloquialisms. The crucial difference is that, like ICAO phraseology, Plain Language is primarily concerned with the aviation workplace and maintaining safe operations.",
      },
    ],
    rightCards: [
      {
        heading: "Colloquialisms and slang",
        paragraph:
          "It can be easy for primary English speakers to forget that English is not their colleague’s first language, and so fall into the use of colloquialisms, slang phrases, poor pronunciation, accelerated speech, and non-standard operational phraseology. All these can cause serious problems in communication.",
      },
      {
        heading: "Fewer errors between non-native speakers",
        paragraph:
          "Perhaps counter-intuitively, it has been shown that when communicating operational messages in English, two people of the same non-English speaking language background make fewer communication errors between them than is the case where one such communicator is a primary English speaker (Tiewtrakul and Fletcher 2010). It underlines the importance of primary English speakers articulating clearly and adhering to ICAO standard phraseology where possible.",
      },
      {
        heading: "‘Keep your speed up’",
        paragraph:
          "An air traffic controller instructing a pilot to ‘keep your speed up’ (meaning maintain speed) may not be aware that such a phrase may be interpreted as ‘increase speed’ by a non-native English speaker.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.4: Clear messages and standard phraseology",
    eyebrow: EYEBROW,
    title: "13.4 Mensajes claros y fraseología estándar",
    subtitle: "CAP 737 · Application - Communication",
    leftPct: 50,
    leftTitle: "LIMIT THE INFORMATION",
    rightTitle: "EXACT TERMINOLOGY",
    sourceRef: src("ch. 16 Application - Communication (pp. 180–181)"),
    cards: [
      {
        heading: "Clearly, accurately and concisely",
        paragraph:
          "It is important to limit the amount of information being communicated at any one time, and use familiar phraseology and sequencing where possible. IATA OB2.3 reflects this; “Conveys messages clearly, accurately and concisely”. Standard operational terms and phrases are essential, particularly when one or both crew-members do not speak English as a first language. Even intonation and punctuation can completely change the perception of a message.",
      },
      {
        heading: "Anecdote (simulator, minor electrical malfunction)",
        paragraph:
          "The checklist line read, “Bat switch on Emergency Gangbar ..... Off”. This was read aloud by the PM as “Bat switch on, Emergency Gangbar off”. The PF paused for a moment and asked the PM if he was sure. The PM confirmed he was correct and read the checklist again, punctuating it as before. The PF then carried out the drill as it had been read and instantly induced a total electrical failure.",
      },
    ],
    rightCards: [
      {
        heading: "Improving clarity",
        paragraph:
          "Clarity of communication can be improved by methods such as standardizing and restricting vocabulary, using short messages, and presenting several types of cues such as visual and auditory (Huey and Wickens 1993).",
      },
      {
        heading: "Anecdote (“SUSPEND ECAM”)",
        paragraph:
          "Many years ago I had a German Captain in the left hand seat and an English F/O in the right hand seat (in the simulator). During an EFATO drill the F/O (PF) gave the command \"SUSPEND ECAM\" (should have been \"STOP ECAM\"). The Capt cocked his head to one side for a moment then gave a bisque nod of his head (he had taken a moment to translate the unexpected word then understood!). This gave me an ideal opportunity to reinforce the use of exact terminology to minimise misunderstandings, especially with our diverse ethnic/linguistic backgrounds in the cockpit.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.5: Communication skills",
    eyebrow: EYEBROW,
    title: "13.5 Habilidades de comunicación",
    subtitle: "CAP 737 · Application - Communication",
    leftPct: 50,
    leftTitle: "JENSEN AND BIEGELSKI (1989)",
    rightTitle: "SHARING INFORMATION AND MENTAL MODELS",
    sourceRef: src("ch. 16 Application - Communication (p. 181)"),
    cards: [
      {
        heading: "A steady speech rate",
        paragraph:
          "Clarity of communication can also be improved by maintaining a steady speech rate and not speaking faster in situations of high stress. Advice from Jensen and Biegelski (1989) still holds true today. They list the communication skills that can be improved by HF/CRM training as:",
      },
      {
        heading: "Skills",
        bullets: [
          "<strong>Enquiry</strong> (countering the reluctance to seek clarification in case it calls into question their ability or hearing).",
          "<strong>Advocacy</strong> (stating beliefs despite one’s social or team role)",
          "<strong>Listening</strong>: Jensen and Biegelski emphasize that this is a skill that can be improved by practice and learning.",
          "<strong>Conflict resolution</strong>: (Two-way communication and the stating of opinions and beliefs often causes conflict due to disagreements).",
          "<strong>Critique</strong>: (feedback to improve future performance).",
        ],
      },
    ],
    rightCards: [
      {
        heading: "Vital for monitoring",
        paragraph:
          "In multi-crew aircraft, sharing of information is vital, particularly for the effectiveness of the monitoring task. The same situation can look quite different to two people, depending upon their intentions and awareness of what the other knows. Monitoring pilots are handicapped if they do not have a full picture of what the flying pilot is intending to do. It is common for a monitoring pilot to become distracted by a specific issue simply because information has not been communicated by the flying pilot.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.6: Sharing intentions",
    eyebrow: EYEBROW,
    title: "13.6 Compartir las intenciones",
    subtitle: "CAP 737 · Application - Sharing information and mental models",
    leftPct: 50,
    leftTitle: "AN EXAMPLE",
    rightTitle: "GOOD AND EASY PRACTICE",
    sourceRef: src("ch. 16 Application - Sharing information and mental models (pp. 181–182)"),
    cards: [
      {
        heading: "An unnecessary distraction",
        paragraph:
          "The flying pilot (PF) suddenly changes the heading in order to abbreviate the arrival. The monitoring pilot (PM) now becomes concerned about the amount of energy they have, and wonders whether to suggest further speed reduction. Additionally the PF has made no mention of another aircraft ahead, which will now be much closer. The PM thinks that the other traffic is still sufficiently far ahead but must decide whether to point this out as well (there is often the risk of a small social cost in all such communications).",
      },
      {
        heading: "Vulnerability",
        paragraph:
          "The whole situation distracts the PM from normal monitoring tasks, resulting in vulnerability. However, it need not have done because the flying pilot had taken it all into account already; the plan being to lengthen the downwind leg later in order to give more time to assess the strong crosswind on the final approach. But because this intention was not communicated, the monitoring pilot was unnecessarily distracted in assessing the situation and trying to decide whether to and how to intervene.",
      },
    ],
    rightCards: [
      {
        heading: "Sharing intentions",
        paragraph: "Captain: 'I'm going into ‘Flight-Level Change’ now and going below the profile - I think there is a good chance ATC will cut the corner on us'",
      },
      {
        heading: "Assumed to be known",
        paragraph:
          "A further unfortunate effect is that something that is seemingly large and obvious may not be communicated because there is a natural assumption that it must be known.",
      },
      {
        heading: "Anecdote (first line sector, B747-400)",
        paragraph:
          "Taxying out of Miami, FO's first line sector, very slow and cautious. Eventually we got airborne. In cruise, I asked how he had found his first take off in B747-400. He replied, no problem although I found the taxying a bit difficult as I have never taxied an aircraft before. He had over 2000hours and I had just assumed he had that experience (he had previously flown for an airline who[se] aircraft have no steering on right seat).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.7: Communicating critical information",
    eyebrow: EYEBROW,
    title: "13.7 Comunicar la información crítica",
    subtitle: "CAP 737 · Application - Sharing information and mental models",
    leftPct: 50,
    leftTitle: "EVEN IF IT SEEMS OBVIOUS",
    rightTitle: "ANECDOTE (OFFSHORE, UN-FORECAST FOG)",
    sourceRef: src("ch. 16 Application - Sharing information and mental models (p. 182)"),
    cards: [
      {
        heading: "Critical safety elements",
        paragraph:
          "This can also be true of highly critical information. Communicating one’s awareness of critical safety elements is therefore important even if these seem obvious. In many accidents it is possible (although usually impossible to know, even from CVR data) that seemingly obvious preventative information was known to some crew members, but either not communicated, or poorly communicated.",
      },
      {
        heading: "The origins of CRM",
        paragraph:
          "These issues were pivotal in the original formation of CRM training, after accidents such as the 1977 Tenerife disaster and the 1978 Portland DC-8 accident.",
      },
      {
        heading: "The whole flight operation",
        paragraph: "The sharing of communications and mental models can be expanded to the whole flight operation to include other local traffic and air traffic control.",
      },
    ],
    rightCards: [
      {
        heading: "Everyone began to pass ATC their intentions",
        paragraph:
          "While offshore and before embarking on their final sector, the crew obtained a weather update for their destination, Aberdeen. The update confirmed that the destination met the criteria for a coastal airfield which permitted them to operate the final sector under IFR without holding an alternate. They lifted from the offshore platform and had been in the cruise for approximately thirty minutes when ATC began to advise that conditions at the airfield were deteriorating rapidly in fog. With insufficient fuel to go anywhere else they monitored the condition closely. A number of aircraft across the North Sea were similarly affected by this un-forecast deterioration and everyone began to pass ATC their intentions and holding endurance. The information enhanced the controller’s situation awareness which enabled him to prioritise and co-ordinate the recovery.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.8: Sharing safety information",
    eyebrow: EYEBROW,
    title: "13.8 Compartir información de seguridad",
    subtitle: "CAP 737 · Application - Sharing information and mental models",
    leftPct: 50,
    leftTitle: "ESTABLISHED GOOD PRACTICE",
    rightTitle: "ANECDOTE (GLIDER PILOT)",
    sourceRef: src("ch. 16 Application - Sharing information and mental models (pp. 182–183)"),
    cards: [
      {
        heading: "Wider safety",
        paragraph:
          "It is established good practice for pilots to share safety information such as local weather conditions, including turbulence and wind sheer. While there is a balance to be struck between useful communications and clutter, pilots should always consider communicating information that could be important for wider safety, when they are confident that others would benefit from that information.",
      },
      {
        heading: "Social effects",
        paragraph:
          "Unfortunately social effects sometimes prevent pilots sharing important information openly due to doubts about the communication (will it just add to others’ workload? Will it show ignorance on my part? Is it already known? Is this information really important in any case?). This problem can occur to all levels of pilots.",
      },
    ],
    rightCards: [
      {
        heading: "‘The unknown glider’",
        paragraph:
          "I was circling, almost at cloud base about 1000ft above the ATZ [Air Traffic Zone] of a large GA airfield that also had a VOR beacon associated with it. I listened in on the airfield frequency but it was busy so I did not want to bother them and I was drifting fairly fast anyway. Suddenly a twin-prop aeroplane appeared from a cloud and flashed past me. I then heard the pilot communicating a general message to watch out for gliders in the overhead. After a long pause I heard the controller repeat this message and also advise an en-route aircraft. He then tried to call me (‘the unknown glider’) but I felt like a naughty schoolboy and kept quiet. I had put the nose down and was speeding away. Whereas technically I’d done nothing wrong, I knew that I ought to have made a call to let them know I was there. Now I always make that call around airfields or beacons.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.9: Assertiveness and intervention",
    eyebrow: EYEBROW,
    title: "13.9 Asertividad e intervención",
    subtitle: "CAP 737 · Application - Assertiveness and intervention",
    leftPct: 50,
    leftTitle: "NOT USUALLY A FIRST RESORT",
    rightTitle: "ANECDOTE (FIRST OFFICER, SPEED BRAKE)",
    sourceRef: src("ch. 16 Application - Assertiveness and intervention (p. 183)"),
    cards: [
      {
        heading: "Both directions",
        paragraph:
          "Assertiveness is usually associated with a communication from a subordinate to an authority (e.g. FO to captain) but in some situations, for example when the FO is pilot flying, the captain may have to intervene and this may also require assertion.",
      },
      {
        heading: "A social dynamic risk",
        paragraph:
          "Although it is important to be assertive when an intervention is urgent or critical, assertive communication is not usually a first resort. This is because assertive communications can carry a social dynamic risk; potentially creating a difficult flight deck dynamic and adding to a problem. This is something that many pilots understand implicitly, but would prefer not to admit. Even when done perfectly well with use of standard phraseology, a receiver of an assertion might see it as undermining their authority.",
      },
    ],
    rightCards: [
      {
        heading: "“Speed brake up”",
        paragraph:
          "I had not enjoyed flying with this captain, and then during the arrival we levelled out, power went on, and it became clear that he had forgotten to close the speed brake. I waited, hoping that he would notice, but he didn’t. I recalled the procedure, and called “speed brake up” in the most respectful and professional tone I could. Nothing. I repeated it. Nothing. Procedure at this point was to close it myself, so I reached across to do so. He slapped my hand away and admonished me, whilst closing it himself. Not a single word was said after that, other than standard calls. If we had had a go around or an emergency, the atmosphere would have been dangerous.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.10: Hinting and questioning",
    eyebrow: EYEBROW,
    title: "13.10 Intervenciones tempranas: insinuar y preguntar",
    subtitle: "CAP 737 · Application - Assertiveness and intervention",
    leftPct: 50,
    leftTitle: "MOST INTERVENTIONS ARE NOT URGENT",
    rightTitle: "HOT AND HIGH: HINTING AND QUESTIONING",
    sourceRef: src("ch. 16 Application - Assertiveness and intervention (p. 184)"),
    cards: [
      {
        heading: "Updating situation awareness",
        paragraph:
          "Most interventions are not urgent. In most cases skilful and experienced pilots will draw others’ attention to the critical issue or parameters in a way that specifically updates situation awareness without aggravating, shocking, or startling the other pilot, in order to help maintain the cockpit dynamic (obviously this may be inappropriate in very critical cases).",
      },
      {
        heading: "Early enough",
        paragraph:
          "Since the problem is often that one pilot has not noticed something, the specific need is to draw that pilot’s attention to the critical parameter to update their situation awareness. If done early enough, such an intervention need not be assertive or challenging. It could take the form of a hint or question.",
      },
      {
        heading: "Saving face",
        paragraph:
          "The questioning method communicates what the pilot is thinking (providing situation awareness) and encourages the other pilot to share his plan. This can have the effect of saving face for the receiver, who does not have to confront the possible discomfort of feeling ‘caught-out’.",
      },
    ],
    rightCards: [
      {
        heading: "The situation",
        paragraph: "The aircraft was hot and high (had more energy than desirable): a stable approach is looking unlikely, and it may not make an ATC height restriction.",
      },
      {
        heading: "Hinting",
        bullets: ["<strong>F/O:</strong> 'Looks like a bit of a tail wind'", "<strong>Captain:</strong> 'Yes, let’s use a bit of speed brake'"],
      },
      {
        heading: "Questioning",
        bullets: ["<strong>F/O:</strong> 'Looks like we are getting high - what's the plan?'", "<strong>Captain:</strong> 'I'm going to take the gear early'", "<strong>FO:</strong> 'Thanks'"],
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.11: Urgent interventions",
    eyebrow: EYEBROW,
    title: "13.11 Intervenciones urgentes",
    subtitle: "CAP 737 · Application - Assertiveness and intervention",
    leftPct: 50,
    leftTitle: "WHEN AN INTERVENTION IS REALLY URGENT",
    rightTitle: "WHEN THE VERBAL INTERVENTION FAILS",
    sourceRef: src("ch. 16 Application - Assertiveness and intervention (pp. 184–185)"),
    cards: [
      {
        heading: "The communication matters more than the manner",
        paragraph:
          "When an intervention is really urgent or critical, the communication or action is far more important than the manner in which it is communicated. In such cases the momentary cockpit dynamic should be more resilient in any case (because of the shared threat).",
      },
      {
        heading: "De-personal and specific",
        paragraph:
          "If an urgent verbal intervention is required, an assertive comment should be de-personal, specific, and may contain brief information to update the others’ situation awareness. It will often contain an instruction or solution.",
      },
    ],
    alert: {
      level: "NOTE",
      text: "“We’re not within the ATC height restriction, we need speed brake immediately”",
    },
    rightCards: [
      {
        heading: "Action",
        paragraph:
          "It would be hoped that an earlier intervention would have prevented the necessity for such an intervention. It is role-dependent and a matter of organizational choice (through procedures) whether such a communication should be accompanied by action (e.g. the monitoring pilot raising the speed brake).",
      },
      {
        heading: "Critical phrases",
        paragraph:
          "Occasionally, even with direct and assertive comment of this kind, the verbal intervention may fail. The most likely reasons are that the other pilot’s workload is high or situation awareness is poor, or a very poor crew relationship exists (for example where a captain has lost confidence in a first officer). These situations would be particularly difficult if the intervention was from the first officer to the captain. Some airlines have critical phrases (prefixes) to be used in such instances, such as “Captain you must listen…”. These can be very effective, but is important that they are only used in exceptional situations.",
      },
      {
        heading: "Early, low-level intervention",
        paragraph:
          "Most situations require low-level intervention (drawing attention to something) so that it can be resolved, and this can and should be done early. Leaving interventions late, risks a more difficult and potentially disruptive verbal intervention.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.12: Speaking up and receiving an assertion",
    eyebrow: EYEBROW,
    title: "13.12 Hablar claro y saber recibirlo",
    subtitle: "CAP 737 · Application - Assertiveness and intervention",
    leftPct: 50,
    leftTitle: "THE ASSERTIVENESS OF FIRST OFFICERS",
    rightTitle: "TWO SIDES TO ASSERTIVENESS",
    sourceRef: src("ch. 16 Application - Assertiveness and intervention (pp. 185–186)"),
    cards: [
      {
        heading: "Role modelling",
        paragraph:
          "The assertiveness of first officers has almost certainly increased since the widespread use of HF/CRM training. This is probably due to role modelling as much as training. The formal role of the first officer (especially in Western cultures) is now strongly perceived to include speaking-up and sharing opinions, whereas this was not the case prior to CRM.",
      },
      {
        heading: "Not a flatter cockpit gradient",
        paragraph:
          "Although probably a good thing, there is a danger that some pilots equate FOs speaking up and sharing decisions, to a flatter cockpit gradient. First officers can speak up and share opinions, contribute to joint decisions and be responsible for part-tasks, but the commander must accept and be accepted as the leader and the final arbiter.",
      },
    ],
    rightCards: [
      {
        heading: "The recipient",
        paragraph:
          "As well as encouraging crewmembers to speak up when appropriate, pilots (particularly captains) should understand that their behaviour when acting as the recipient of that assertion sends a strong message about the expected role. There have been many cases of inexperienced pilots speaking up and being either admonished, ignored or patronized. These individuals are less likely to speak up in future.",
      },
      {
        heading: "Acknowledge it",
        paragraph:
          "If the captain does not agree with the assertion, then he or she should still acknowledge it (if and where possible). In later debriefing they could show some appreciation of the communication (even if just to show that they value the other pilot making a sensible input). Such behaviour, particularly from a respected captain, can be very valuable in giving tacit information to junior pilots about how to appropriately carry out their role, and will pay dividends in the future.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.13: Case study - Washington, 13 January 1982 (NTSB AAR-82-08)",
    eyebrow: EYEBROW,
    title: "13.13 Caso: Washington, 13 de enero de 1982",
    subtitle: "NTSB · Aircraft Accident Report AAR-82-08",
    leftPct: 50,
    leftTitle: "B737-200 · TAKEOFF FROM WASHINGTON NATIONAL AIRPORT",
    rightTitle: "ANALYSIS: FLIGHTCREW PERFORMANCE",
    sourceRef: "Source: NTSB AAR-82-08 (1982), Synopsis and Analysis 2.5–2.6 (pp. 63, 68) (public domain) | KSA 100 02 01 00",
    cards: [
      {
        heading: "Summary",
        paragraph:
          "On January 13, 1982, [a] Boeing 737-222 [...] was a scheduled flight to Fort Lauderdale, Florida, from Washington National Airport, Washington, D.C. There were 74 passengers, including 3 infants, and 5 crewmembers on board. Following takeoff from runway 36, which was made with snow and/or ice adhering to the aircraft, the aircraft crashed at 1601 e.s.t. into the barrier wall of the northbound span of the 14th Street Bridge [...] and plunged into the ice-covered Potomac River. Four passengers and one crewmember survived the crash.",
      },
      {
        heading: "Probable cause",
        paragraph:
          "The flightcrew's failure to use engine anti-ice during ground operation and takeoff, their decision to take off with snow/ice on the airfoil surfaces of the aircraft, and the captain's failure to reject the takeoff during the early stage when his attention was called to anomalous engine instrument readings.",
      },
    ],
    rightCards: [
      {
        heading: "No detailed takeoff briefing",
        paragraph:
          "Even though the first officer appeared to be seeking advice when he commented, \"Slushy runway, do you want me to do anything special for this or just go for it,\" the captain's response was noncommital, and no detailed takeoff briefing was given.",
      },
      {
        heading: "Not assertive",
        paragraph:
          "With regard to the first officer, while he clearly expressed his view that something was not right during the takeoff roll, his comments were not assertive. Had he been more assertive in stating his opinion that the takeoff should be rejected, the captain might have been prompted to take positive action.",
      },
      {
        heading: "Training",
        paragraph:
          "The Safety Board strongly believes that pilot training programs as well as initial selection and upgrading criteria should include considerations for command decision, resource management, role performance, and assertiveness.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-13.14: Case study - Cove Neck, New York, 25 January 1990 (NTSB AAR-91-04)",
    eyebrow: EYEBROW,
    title: "13.14 Caso: Cove Neck (Nueva York), 25 de enero de 1990",
    subtitle: "NTSB · Aircraft Accident Report AAR-91-04",
    leftPct: 50,
    leftTitle: "B707-321B · FUEL EXHAUSTION APPROACHING JFK",
    rightTitle: "FINDINGS",
    sourceRef: "Source: NTSB AAR-91-04 (1991), Executive Summary (date as amended by Errata) and Findings 12, 14 (public domain) | KSA 100 02 01 00",
    cards: [
      {
        heading: "Summary",
        paragraph:
          "On July 19, 1989 [January 25, 1990], at approximately 2134 eastern standard time, [a] Boeing 707-321B [...] crashed in a wooded residential area in Cove Neck, Long Island, New York. Of the 158 persons aboard, 73 were fatally injured. Because of poor weather conditions in the northeastern part of the United States, the flightcrew was placed in holding three times by air traffic control for a total of about 1 hour and 17 minutes. During the third period of holding, the flightcrew reported that the airplane could not hold longer than 5 minutes, that it was running out of fuel, and that it could not reach its alternate airport, Boston-Logan International.",
      },
      {
        heading: "Probable cause",
        paragraph:
          "The failure of the flightcrew to adequately manage the airplane's fuel load, and their failure to communicate an emergency fuel situation to air traffic control before fuel exhaustion occurred. [...] Also contributing to the accident was inadequate traffic flow management by the Federal Aviation Administration and the lack of standardized understandable terminology for pilots and controllers for minimum and emergency fuel states.",
      },
    ],
    rightCards: [
      {
        heading: "Priority is not emergency",
        paragraph:
          "The first officer incorrectly assumed that his request for priority handling by air traffic control had been understood as a request for emergency handling. The captain experienced difficulties in monitoring communications between the flight and air traffic control.",
      },
      {
        heading: "Controllers",
        paragraph:
          "The controllers' actions in response to [the flight’s] requests were proper and responsive to a request for priority handling. They did not understand that an emergency situation existed.",
      },
      {
        heading: "The word \"Emergency\"",
        paragraph:
          "The first officer, who made all recorded radio transmissions in English, never used the word \"Emergency,\" even when he radioed that two engines had flamed out, and he did not use the appropriate phraseology published in United States aeronautical publications to communicate to air traffic control the flight's minimum fuel status.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_13_VIDEOS: MccVideoInsert[] = [
  {
    after: "13.8",
    suffix: "b",
    title: "Vídeo: comunicación (CASA Australia)",
    video: { youtubeId: "ZEPngQzXWe0", title: "Human factors for pilots - Communication", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 931 },
  },
  {
    after: "13.12",
    suffix: "b",
    title: "Vídeo: la competencia de comunicación (CBTA)",
    video: { youtubeId: "PqGWzRRYOZc", title: "CBTA Overview: Communication", channel: "Boeing", durationSeconds: 510 },
  },
];

const CRM_13_SLIDES = insertVideoSlides(CRM_13_BASE_SLIDES, CRM_13_VIDEOS);

export const MCC_CRM_13: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000513",
  course_id: MCC_COURSE_ID,
  title: "CRM-13. Comunicación y asertividad",
  slug: "crm-13-comunicacion-asertividad",
  sequence_order: 49,
  lesson_order: 49,
  min_seconds: mccLessonMinSeconds(CRM_13_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_13_SLIDES),
};

export const CRM_13_SLIDE_COUNT = CRM_13_SLIDES.length;
