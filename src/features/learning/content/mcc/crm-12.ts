/**
 * CRM-12 — Grupos, equipos y liderazgo. Anexo 10 §2.2.1 Día 2 (tripulación e: trabajo en equipo, liderazgo, decisiones
 * en grupo).
 *
 * Fuente: CAA CAP 737 (2.ª ed., feb. 2023), caps. 14 «Effects of groups and teams» y 15 «Leadership», partes «Knowledge»
 * y «Application of knowledge». Se omiten «Application to Training» (TRAINER-ONLY) y «Competencies».
 * Los accidentes que el CAP 737 cita con nombre de aerolínea (Tenerife 1977, Dallas-Fort Worth 1988) se muestran por
 * lugar y año, sin el nombre (entre corchetes).
 * Competencias más relacionadas (CAP 737): C5, C6. Objetivos EASA 100 KSA: 100 02 02 00 (leadership and teamwork).
 * Vídeos: CASA Australia «Human factors for pilots - Teamwork» (12.12b), CASA «What the Experts say: Leadership» (12.18b)
 * y Boeing «CBTA Overview: Leadership and Teamwork» (12.18c).
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec, type MccVideoInsert } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const EYEBROW = "APS MCC · CRM-12";
const src = (sections: string) => `Source: CAA CAP 737 (2023) ${sections}`;

const CRM_12_BASE_SLIDES: MccSlideSpec[] = [
  {
    comment: "SLIDE CRM-12.1: Synergy, groups and cohesion",
    eyebrow: EYEBROW,
    title: "12.1 Sinergia, grupos y cohesión",
    subtitle: "CAP 737 · Chapter 14 - Effects of groups and teams",
    leftPct: 50,
    leftTitle: "SYNERGY",
    rightTitle: "GROUP DYNAMICS",
    sourceRef: src("ch. 14 Knowledge - Effects of groups and teams (p. 160) | C5, C6 | KSA 100 02 02 00"),
    cards: [
      {
        heading: "More than the sum",
        paragraph:
          "Having a crew means having spare capacity, redundancy and safety. Really effective teamwork can go further; providing synergy. Synergy is the concept that the product of the crew is more than the sum of the two pilots combined. In other words the team aspect adds something extra. Examples would be the ability to generate the best solutions or the ability to understand situations through team discussion.",
      },
      {
        heading: "Worse than one",
        paragraph:
          "In poor cases, having two individuals can be worse than one. For example, if the group becomes disruptive, political, argumentative, etc. Hence, it is important to make sure that flight crews can work together in specific roles within the operation, and contribute to the overall team.",
      },
    ],
    rightCards: [
      {
        heading: "Cohesion",
        paragraph:
          "When a number of people interact with a shared aim or experience, they are called a ‘group’ (a specific term in psychology). The interplay and ‘forces’ within groups of people is known as group dynamics. A strong group is said to be cohesive. Cohesion is the subtle bonds between group / team members at any time, caused by liking, dependence, trust, etc. Cohesive groups are said to be more functional, but also more inward looking.",
      },
      {
        heading: "Individual and group",
        paragraph:
          "The way that people act and behave is usually quite different when they are part of a group or team, compared to when they are alone. That difference may be difficult for the individual to recognize at the time.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.2: Roles",
    eyebrow: EYEBROW,
    title: "12.2 Roles",
    subtitle: "CAP 737 · Chapter 14 - Effects of groups and teams",
    leftPct: 50,
    leftTitle: "TAKING ON A ROLE",
    rightTitle: "FORMAL ROLES AND ROLE MODELLING",
    sourceRef: src("ch. 14 Knowledge - Effects of groups and teams (pp. 160–161)"),
    cards: [
      {
        heading: "A social identity",
        paragraph:
          "The essence of group behaviour (the behaviour change between ‘individual on their own’ and ‘individual in a group’) is the role that the individual takes on when in a particular social or professional context. Taking on a role usually involves taking on a subtly different identity (sometimes called a social identity or group identity) and is a bit like temporarily changing one’s personality.",
      },
      {
        heading: "Informal roles",
        paragraph:
          "In an informal group situation such as a group of friends, a person may take on a fairly permanent role, for example becoming the leader, the counsellor, the arbitrator, the antagonist, the joker, etc. These roles can become internalized and drive the way that that person acts whenever they are amongst that particular group of people. The person may feel like a ‘different person’ in certain company, compared to other company, due to the role they take on.",
      },
    ],
    rightCards: [
      {
        heading: "Captain and first officer",
        paragraph:
          "Roles can also be formal, such as an appointed captain and first officer. The internal expectations associated with a role predict the types of behaviour that people exhibit when in those roles.",
      },
      {
        heading: "Role modelling",
        paragraph:
          "This is the essence of good role modelling: so that when newcomers take on a role, they have a good model from which to anchor their behaviour.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.3: The power of roles (Zimbardo)",
    eyebrow: EYEBROW,
    title: "12.3 El poder de los roles",
    subtitle: "CAP 737 · Chapter 14 - Zimbardo, Stanford University (1970s)",
    leftPct: 50,
    leftTitle: "PRISONERS OR GUARDS",
    rightTitle: "NORMS",
    sourceRef: src("ch. 14 Knowledge - Effects of groups and teams (p. 161)"),
    cards: [
      {
        heading: "A fake but realistic prison",
        paragraph:
          "The most famous psychological observation demonstrating the power of roles was carried out by Professor Philip Zimbardo at Stanford University in the 1970s. A fake but realistic prison was set up in the university. After agreeing to take part in ‘an experiment’ student volunteers were unknowingly and randomly assigned to two groups (two roles); prisoners or guards. Guards were given sunglasses and uniforms, and told to guard the prisoners, but there was no detailed instruction of how to do so.",
      },
      {
        heading: "Called off after four days",
        paragraph:
          "Rather than the student volunteers deciding to walk away from the bizarre experiment, they became immersed in it, taking on their roles. After a minor revolt, prisoners fell into the role of prisoners, being subordinate and accepting all sorts of real punishments and bad treatment. Guards became abusive and devised such unpleasant and unnecessary treatments that Zimbardo had no choice but to call off the experiment after just four days [the experiment ran for six days].",
      },
    ],
    rightCards: [
      {
        heading: "Against their normal values",
        paragraph:
          "Afterwards (even many years later), the students who were assigned as guards were shocked by the way they had acted, and felt that their behaviour went against their normal values. They had become immersed in the role of prison guards, their actions seemingly being driven by what they felt the role of a prison guard was.",
      },
      {
        heading: "The norms of our own roles",
        paragraph:
          "In the same way, individuals’ behaviour and actions are driven by their perception of what people normally act like in those roles (called norms). It is worth considering what pilots consider the norms of their own roles to be.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.4: The presence of others (airshow flying)",
    eyebrow: EYEBROW,
    title: "12.4 La presencia de los demás",
    subtitle: "CAP 737 · Chapter 14 - Effects of groups and teams",
    leftPct: 50,
    leftTitle: "AIRSHOW FLYING",
    rightTitle: "ANECDOTE (DISPLAY TEAM PILOT)",
    sourceRef: src("ch. 14 Knowledge - Effects of groups and teams (pp. 161–162)"),
    cards: [
      {
        heading: "A crowd of passive spectators",
        paragraph:
          "Even where a social group is absent, it is possible for the simple presence or attention of others to change one’s way of behaving. In aviation, a classic example is airshow flying, where a crowd of passive spectators can influence an individual to behave in a way that seems out of character (even to themselves).",
      },
      {
        heading: "Research",
        paragraph:
          "Research by Papdakis and Jarvis (2008) showed that despite airshow pilots performing more practice flights than flights in front of an audience, they were more likely to crash when flying at an audience event. The same research project found evidence to support a view that many pilots hold seemingly inconsistent values towards their own safety. Evidence suggests that the values held by many airshow pilots towards safety, subtly changes in the presence of an audience, when their role appears to shift towards their airshow-pilot “persona” (Jarvis 2010).",
      },
    ],
    rightCards: [
      {
        heading: "An implicit demand",
        paragraph:
          "Our multi-aircraft display team was due to open the show before transiting to another display. The wind was gusty and the cloudbase was low and grey, and not particularly inviting. Frankly I didn’t want to fly but none of my team-mates seemed concerned so I thought I was having an off-morning. We taxied out past the expectant crowd line and this probably presented an implicit demand on us to fly when we really should have stayed in the pilot tent for another hour and waited for conditions to improve.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.5: Compliance and obedience (Milgram)",
    eyebrow: EYEBROW,
    title: "12.5 Conformidad y obediencia",
    subtitle: "CAP 737 · Chapter 14 - Milgram, Yale (1960s)",
    leftPct: 50,
    leftTitle: "GROUP COMPLIANCE",
    rightTitle: "OBEDIENCE",
    sourceRef: src("ch. 14 Knowledge - Effects of groups and teams (p. 162)"),
    cards: [
      {
        heading: "Hierarchy and norms",
        paragraph:
          "Within groups, roles usually demonstrate some hierarchical elements. A common characteristic of groups is the tendency of members (particularly those lower down in the social hierarchy) to follow group practices and norms. This is known as group compliance.",
      },
      {
        heading: "A fake laboratory",
        paragraph:
          "The classic experiments of Stanley Milgram carried out at Yale in the 1960s, and repeated many times since, show an extreme aspect of compliance called obedience that is important for leaders and followers to understand. Milgram set up a fake laboratory where volunteer participants had to ask questions to another person (whom they perceived to be another volunteer, but was in fact an actor) who was strapped into a chair with fake electrodes attached.",
      },
    ],
    rightCards: [
      {
        heading: "A lethal shock",
        paragraph:
          "The volunteer was instructed by the experimenter (another actor) to administer increasingly large electric shocks to the person in the chair, whenever that person answered a question wrongly. Some verbal pressure was put on the volunteer, but nevertheless almost all volunteers administered a shock and over half of volunteers administered a lethal shock despite clear labelling to that effect and the respondent apparently being in serious distress (indeed ultimately pretending to have died).",
      },
      {
        heading: "A subtly subordinate role",
        paragraph:
          "Repeated trials with many variations by many scientists have shown similar results since, and the general effect is undeniable. In essence, the effect of being in a subtly subordinate role (taking instructions from a perceived figure of authority) can lead people to take actions that they would normally not take.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.6: Group decision-making - group-think and risky-shift",
    eyebrow: EYEBROW,
    title: "12.6 Decisiones en grupo: «group-think» y «risky-shift»",
    subtitle: "CAP 737 · Chapter 14 - Group decision-making",
    leftPct: 50,
    leftTitle: "GROUP-THINK",
    rightTitle: "RISK-POLARIZATION AND RISKY-SHIFT",
    sourceRef: src("ch. 14 Knowledge - Group decision-making (pp. 162–163)"),
    cards: [
      {
        heading: "Overtly agree, even when in doubt",
        paragraph:
          "One of the best known is called group-think. This is where members of a group are reluctant to challenge the decision of a leader (or the group) and instead overtly agree, even when in doubt. There are a number of reasons why people do this. One is to maintain their own position in the group (be favoured by the leader and others), another is to maintain good group relationships.",
      },
      {
        heading: "The task is sacrificed",
        paragraph:
          "The members often recognise that group issues are more important to them than the decision outcome (the task is sacrificed for the relationships or politics). These effects have been well researched and expertly described in some famous case studies, perhaps the two best known being the J F Kennedy ‘Bay of Pigs incident’, and the space shuttle Challenger.",
      },
    ],
    rightCards: [
      {
        heading: "Extremely high or extremely low risk",
        paragraph:
          "A related effect (arguably a symptom of the group-think phenomenon) is risk-polarization. This is the tendency for group decisions to err towards extremely high or extremely low risk strategies, rather than moderate risk strategies which individuals are more likely to make alone. Risky-shift is well known, but is simply the high-risk side of group polarisation.",
      },
      {
        heading: "Diffusion of responsibility",
        paragraph:
          "This occurs because an individual’s doubts about a strategy can disappear as others show agreement. Confidence in the decision grows as agreement is perceived. The original decision then appears less risky than it did. This effect is accompanied by a diffusion of responsibility, meaning that each group member feels only partly responsible for the decision and is therefore able to accept an overall higher level of decision risk than they would alone.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.7: Temporary teams and first impressions",
    eyebrow: EYEBROW,
    title: "12.7 Equipos temporales y primeras impresiones",
    subtitle: "CAP 737 · Application of knowledge - Effects of groups and teams",
    leftPct: 50,
    leftTitle: "SETTING THE RIGHT TONE",
    rightTitle: "ANECDOTE (POLICE UNIT LINE FLYING)",
    sourceRef: src("ch. 14 Application of knowledge (pp. 163–164)"),
    cards: [
      {
        heading: "Temporary teams",
        paragraph:
          "Flight crews are usually temporary teams; pilots may not even have met until the briefing, so there is no time to develop as a crew before entering an effective working relationship. A common understanding of how the crew will work together is therefore important.",
      },
      {
        heading: "First impressions",
        paragraph:
          "Given human tendencies such role taking, anchoring, adjustment, and confirmation bias, it is important that crewmembers set the right tone straight away (to take on appropriate roles) otherwise small relationship problems can become engrained and reinforced. Good ‘first impressions’ are important for establishing the right authority gradient (the leader and follower roles), including trust and confidence in one’s colleague. It is important to use standard practices and procedures and to act within the accepted norms. This is particularly important when dealing with people from other cultures.",
      },
      {
        heading: "Familiarity",
        paragraph:
          "Pilots that act in standard, predictable ways are more likely to build confidence and trust in others, and begin the process of forming a cohesive and effective team.",
      },
    ],
    rightCards: [
      {
        heading: "Accepting vulnerability",
        paragraph:
          "A captain who shows acceptance of his own natural vulnerability and empowers the first officer by inviting their input usually sets a mutually supportive climate (as long as the first officer understands the message).",
      },
      {
        heading: "“Treat me like a fool”",
        paragraph:
          "I am acutely aware that whilst being fully qualified and current, I am not as familiar as one of their regular pilots would be with their operation. In an effort to 'highlight' and 'address' this potential problem, I always mention this at the end of the crew brief and encourage the crew to not feel shy about pointing out anything if they see me try to do something that is wrong or different to any of the other pilots, in summary: \"Treat me like a fool and I'll try not to let you down\".",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.8: Shared goals and experience gaps",
    eyebrow: EYEBROW,
    title: "12.8 Objetivo común y diferencias de experiencia",
    subtitle: "CAP 737 · Application of knowledge - Effects of groups and teams",
    leftPct: 50,
    leftTitle: "SETTING THE SCENE",
    rightTitle: "AGE AND EXPERIENCE",
    sourceRef: src("ch. 14 Application of knowledge (pp. 164–165)"),
    cards: [
      {
        heading: "Anecdote (senior trainer with a new F/O)",
        paragraph:
          "‘As we haven't flown together before let us set the scene. I am a great believer that we enjoy each other's company and the flight - and of course we will also try do things properly. So if at any stage you aren't sure of what I'm doing, if I'm not doing it properly or you have a suggestion - please say. And I will do the same - does that make sense?’",
      },
      {
        heading: "A shared goal",
        paragraph:
          "A fundamental tenet of teamwork is a ‘shared goal’. When team members perceive and desire a shared goal, they are more cohesive and supportive. It is still up to the captain to create the sense of shared goals. This can happen early on, for instance by taking opportunities to stress joint tasks and even simply by using the first person plural for shared tasks and goals (“we will / let’s do this and that first”). Asking, or showing acceptance of another crew-members’ opinion is another way of hinting at joint goals.",
      },
    ],
    rightCards: [
      {
        heading: "Reluctance to challenge",
        paragraph:
          "Large differences in age and experience between crew-members can cause issues. Younger, less experienced pilots can be reluctant to challenge or query a captain’s actions. Similarly, there may be reluctance on the part of the cabin-crew to ‘bother’ the flight-crew with concerns.",
      },
      {
        heading: "Part of the professional role",
        paragraph:
          "It is important to ensure that communication between team members is encouraged from the outset, even if that information turns out to be non-relevant or not important, or a challenge by a co-pilot proves the captain to be correct. Team members should not be afraid or embarrassed to speak up. If it is perceived as part of the professional role, then it will happen with less effort for most first officers. However, captains should still be aware of the vulnerability of some first officers to compliance or obedience.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.9: Compliance on the flight deck",
    eyebrow: EYEBROW,
    title: "12.9 Conformidad en la cabina de vuelo",
    subtitle: "CAP 737 · Application of knowledge - Effects of groups and teams",
    leftPct: 50,
    leftTitle: "ACTING IS NOT AGREEING",
    rightTitle: "ANECDOTE (OFFSHORE HELIDECK APPROACH)",
    sourceRef: src("ch. 14 Application of knowledge (p. 165)"),
    cards: [
      {
        heading: "A useful trait",
        paragraph:
          "Compliance (and even obedience) is probably a useful trait for groups in most situations. If a captain were questioned about every command then the crew would become dysfunctional. However, in critical or unusual situations where team members could feel uncomfortable with what is being done or requested, it is sensible to consider the influence of obedience and compliance.",
      },
      {
        heading: "Not necessarily agreeing",
        paragraph:
          "Captains should be conscious that a co-pilot acting on a command is not necessarily agreeing with that command, even when they act without question. In the same way, a co-pilot who does not question a course of action is not necessarily agreeing with that course of action.",
      },
    ],
    rightCards: [
      {
        heading: "Reinforcing a poor decision",
        paragraph:
          "My co-pilot had been with the company for about a year; we had flown together before and always got on well. As we planned our approach I made an error… and briefed that it would be my landing. Once on final approach my mistake was obvious, yet despite asking the co-pilot if they were happy with the approach on more than one occasion, they continued to reinforce my poor decision.",
      },
      {
        heading: "Tacit support",
        paragraph:
          "Leaders should avoid any natural temptation to take comfort from the fact that group members do not show concern or fail to speak up about a course of action that they are involved with. Many accidents have occurred where the leader later admitted feeling reassured because the follower appeared to be comfortable with the situation. Only later is it discovered that the follower was acting out of compliance or obedience.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.10: Group-think on the flight deck - open questions",
    eyebrow: EYEBROW,
    title: "12.10 «Group-think» en cabina y preguntas abiertas",
    subtitle: "CAP 737 · Application of knowledge - Group decision-making",
    leftPct: 50,
    leftTitle: "STEEP AUTHORITY GRADIENTS",
    rightTitle: "ANECDOTE (FINAL LINE CHECK, CONVERTING P2)",
    sourceRef: src("ch. 14 Application of knowledge - Group decision-making (pp. 165–166)"),
    cards: [
      {
        heading: "Sacrificing a point of view",
        paragraph:
          "Sometimes pilots will sacrifice their point of view in order to maintain relationships, give a good impression, or avoid the possibility of being wrong. This will be more likely to occur when the authority gradient is very steep (for example in a training or checking situation or whenever the captain’s opinion can affect the first officer’s prospects or confidence).",
      },
      {
        heading: "Avoid leading or suggestive questions",
        bullets: [
          "<strong>Leading question:</strong> “He said 3,000ft didn’t he?”",
          "<strong>Suggestive question:</strong> “Did he say 3,000ft?”",
          "<strong>Open question:</strong> “What height did he tell us to level off?”",
        ],
      },
      {
        heading: "Surprisingly difficult",
        paragraph:
          "Leading questions often come more naturally, and additionally can feel more polite and supportive. Open questions demand a little thought in order to suppress the piece of information that one is focussing on.",
      },
    ],
    rightCards: [
      {
        heading: "No statements",
        paragraph:
          "After pushback our ACARS load sheet didn’t come through. By now (50 minutes after push) we've burned a lot of contingency fuel but still no final figures. At what point do I return to stand for more fuel? I establish my bottom line but how do I have my calculations confirmed by a P2 who is likely to agree that the earth was flat if I said so. So I needed open questions, no statements E.g. ‘what do you reckon reserve fuel is? When airborne at what stage would you be happy dispensing with an alternate? What options do we have?’. The answers are good. I ask P2 to work out a fuel figure that he'd be comfortable departing with; “What figure have you decided upon? …Sounds good to me what have we got in tanks? ….Ok do you reckon we can go?”",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.11: Voicing a concern",
    eyebrow: EYEBROW,
    title: "12.11 Expresar la duda",
    subtitle: "CAP 737 · Application of knowledge - Group decision-making",
    leftPct: 50,
    leftTitle: "ANECDOTE (TAXIING OUT IN VERY BAD WEATHER)",
    rightTitle: "TIPPING THE BALANCE",
    sourceRef: src("ch. 14 Application of knowledge - Group decision-making (pp. 166–167)"),
    cards: [
      {
        heading: "Keeping doubts to themselves",
        paragraph:
          "Even where no decision has been discussed, it is common for pilots to keep doubts about a situation to themselves because the other pilot appears to be comfortable with proceedings. This is a group think effect, and it is not unusual for both pilots to be unaware of the other’s doubts. To voice doubt or concern (in or out of the decision making process) is to counter group-think.",
      },
      {
        heading: "“Yes, I agree”",
        paragraph:
          "As we taxied out, it was clear that the weather was very bad and might affect the take off or climb out. It became very quiet on the flight deck; perhaps we were both thinking the same thing. Aircraft from other companies ahead of us were taking off, and aircraft were queuing behind us; everything was normal: no one else seemed concerned. More silence in the flight deck. I heard myself say “I’m thinking that we should go back to the gate and wait this out”. “Yes, I agree” exhaled the first officer instantly, clearly relieved. We called our intention on the radio and took the available taxiway turn off, as the airwaves suddenly came alive with the same request from every aircraft behind us!",
      },
    ],
    rightCards: [
      {
        heading: "On two levels",
        paragraph:
          "[The above anecdote shows that] social influence effects (similar to group-think) were setting in on two levels; in the flight deck of the particular aircraft, and across the airport operation. Clearly many aircraft crews were having the same concerns, but did not want to be the only crew to return, and were doubtful because all other aircraft crews seemed to be acting normally. As soon as this captain made the radio call, it demonstrated to all the other crews that someone else had the same concerns, which dispelled the doubt. Simply voicing a concern can sometimes tip the balance.",
      },
      {
        heading: "Risky-shift",
        paragraph:
          "Commanders should be particularly aware of risky-shift. The maintenance of a positive (if shallow) gradient will help to tackle this because the captain should feel a responsibility for all critical decisions, and not allow a feeling of diffused responsibility to be of influence.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.12: The captain's discretion",
    eyebrow: EYEBROW,
    title: "12.12 La discreción del comandante",
    subtitle: "CAP 737 · Application of knowledge - Group decision-making",
    leftPct: 50,
    leftTitle: "NOT ALL DECISIONS MUST INCLUDE THE WHOLE CREW",
    rightTitle: "SCENARIO FROM A SIMULATOR CHECK DEBRIEF",
    sourceRef: src("ch. 14 Application of knowledge - Group decision-making (pp. 167–168)"),
    cards: [
      {
        heading: "Acting independently",
        paragraph:
          "It should be stressed that commanders should not feel that due to an expected role all decisions must include the whole crew (this can be inferred, and even inappropriately reinforced, by CRM and HF training). There will always be occasions when the captain uses their discretion, which might mean acting independently as the leader if the situation demands it.",
      },
    ],
    alert: {
      level: "NOTE",
      text: "In group situations, where critical decisions and actions are involved, a helpful mantra to remember is: “It doesn't matter who's right, it matters what's right”.",
    },
    rightCards: [
      {
        heading: "Examiner",
        paragraph: "Why didn't you consult the FO and share ideas before electing to immediately divert? We are meant to involve our colleague…",
      },
      {
        heading: "Captain",
        paragraph:
          "I considered involving the FO, but I noticed that he was already struggling with the high workload and was starting to make mistakes with the FMS - and I decided not to further increase his workload or distract him, especially as we were down close to minimum fuel and there were other aircraft in front of us. In this case I thought through the landing distance, weather and engineering availability.. and the diversion choice was completely obvious… so I decided not to waste time and fuel on unnecessary discussion. I do remember checking with the FO that he was comfortable with the airfield I announced and he said that he was.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.13: Leadership theories",
    eyebrow: EYEBROW,
    title: "12.13 Teorías del liderazgo",
    subtitle: "CAP 737 · Chapter 15 - Leadership",
    leftPct: 50,
    leftTitle: "FROM PLATO TO THE SOCIAL CLIMATE",
    rightTitle: "SITUATIONAL MODELS",
    sourceRef: src("ch. 15 Knowledge - Leadership (p. 172) | C5 | KSA 100 02 02 00"),
    cards: [
      {
        heading: "Expert embodied authority",
        paragraph:
          "Attempts to understand effective leadership can be traced back as far as Plato, who endorsed the theory of ‘expert embodied authority’ that stated that the most effective leader will be the person with the greatest appropriate 'expert' knowledge. Modern leadership theories understand 'expert knowledge' as just one part of one factor (the leader) determining effective leadership. For example, it is clear that the best captains are not always the most experienced pilots, and vice-versa.",
      },
      {
        heading: "Social climate",
        paragraph:
          "Researchers in the mid-twentieth century recognized that the 'social atmosphere' or 'social climate' of a group was more responsible for its overall effectiveness than the leader. Because of this, a big part of effective leadership is now understood to be about optimizing that climate. In the 1950s Bales noted that leader interactions fell into two distinct strains; those oriented towards the completion of the task, and those oriented towards the maintenance of relationships.",
      },
    ],
    rightCards: [
      {
        heading: "Situational trait approaches",
        paragraph:
          "The later part of the twentieth century saw more models of leadership emerge, such as situational trait approaches, where effective leadership was seen as a happy match of a leaders’ traits and the situation that the group was in. This predicted that where some people may be good leaders in some situations, they might be poor in others.",
      },
      {
        heading: "Situational behavioural models",
        paragraph:
          "More modern theories such as situational behavioural models describe effective leadership as being a combination of situational variables and leader behaviours (rather than simply leader traits).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.14: Leadership styles",
    eyebrow: EYEBROW,
    title: "12.14 Estilos de liderazgo",
    subtitle: "CAP 737 · Chapter 15 - Leadership",
    leftPct: 50,
    leftTitle: "AUTOCRATIC, DEMOCRATIC, LAISSEZ-FAIRE",
    rightTitle: "THE EVIDENCE",
    sourceRef: src("ch. 15 Knowledge - Leadership (pp. 172–173)"),
    cards: [
      {
        heading: "Autocratic",
        paragraph:
          "Pure autocratic leadership is where all leader interactions and behaviours are focused on productivity (effectiveness), and relationship factors such as social cohesion are effectively ignored. An autocratic leader is not necessarily one who interacts in a hostile or stern manner but this can sometimes be the characterization of a purely task-orientated leader.",
      },
      {
        heading: "Democratic",
        paragraph:
          "Democratic leadership is characterized by inclusive leader behaviour where ‘followers’ are given overt responsibility and included in steering tasks such as strategic decision-making. Democratic leadership can be roughly characterised as a balance between task-oriented and relationship-oriented leader behaviour.",
      },
      {
        heading: "Laissez-faire",
        paragraph:
          "Laissez-faire leadership is where the leader allows the group members to do what they wish (the leader may set or explain the tasks, but then does not stipulate or manage group behaviour). These leadership styles are best thought of as a continuum.",
      },
    ],
    rightCards: [
      {
        heading: "Lewin, Lippit and White",
        paragraph:
          "Early studies by Lewin, Lippit and White found strong evidence that (in classroom situations) autocratic leadership was the most effective for simple productivity, followed by democratic leadership. Laissez-faire was very poor. Democratic leadership led to more group satisfaction and therefore a more sustainable climate. In the temporary absence of the leader, productivity suffered seriously in the autocratic climates but little in democratic climates.",
      },
      {
        heading: "Balance",
        paragraph:
          "In general, a balance of task-orientated behaviour and relationship maintenance predicts more effective leadership. An imbalance in either direction can be detrimental.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.15: Authority",
    eyebrow: EYEBROW,
    title: "12.15 La autoridad",
    subtitle: "CAP 737 · Chapter 15 - Leadership",
    leftPct: 50,
    leftTitle: "IMPLICIT ‘AUTHORITY’",
    rightTitle: "THE CAPTAIN’S AUTHORITY",
    sourceRef: src("ch. 15 Knowledge - Leadership (p. 173)"),
    cards: [
      {
        heading: "Informal and formal leaders",
        paragraph:
          "In informal groups (such as groups of friends or classmates) leadership emerges ‘naturally’, whereas in formal and professional situations leaders are appointed. Either way, a balanced and effective climate is easier for a leader to produce if a leader has implicit ‘authority’ within the group.",
      },
      {
        heading: "A property of the followers",
        paragraph:
          "The term ‘authority’ is used here in a colloquial sense, as a way of describing the combined facets of the leader that make the group members implicitly consider that leader as being above them in the social hierarchy. In this sense, leader authority is a property of the followers, not the leader themselves. An informal leader who emerges has the advantage of implicit authority almost by definition (that is the reason that they are the leader), whereas a formal leader must ‘create’ that perception of authority.",
      },
    ],
    rightCards: [
      {
        heading: "Seating position, uniform",
        paragraph:
          "In the case of captains, the formalized position within the organization is an important signal of authority, reinforced by seating position, uniform, etc. These identifiers help to establish authority, but are not in themselves sufficient. Clearly, overall respect for the organisations’ command process will contribute to this.",
      },
      {
        heading: "Task and social factors",
        paragraph:
          "Beyond this, authority is helped by task factors (such as expertise, good track record, ability to achieve goals, etc.) and social factors (such as being liked, respected, attractive, feared, etc.).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.16: Flight deck authority gradients",
    eyebrow: EYEBROW,
    title: "12.16 Gradientes de autoridad en cabina",
    subtitle: "CAP 737 · Application of Knowledge - Leadership",
    leftPct: 50,
    leftTitle: "FROM AUTOCRATIC TO LAISSEZ-FAIRE",
    rightTitle: "THE DESIRED SITUATION",
    sourceRef: src("ch. 15 Application of Knowledge - Leadership (p. 174)"),
    cards: [
      {
        heading: "Autocratic gradients",
        paragraph:
          "Flight deck authority gradients align approximately with the continuum formed by the three classic types of leadership. An autocratic gradient is one where the captain makes most decisions without consulting or considering the first officer. A number of accidents have previously been partly attributed to autocratic flight deck gradients, the most notable being the [...] runway collision in Tenerife (1977).",
      },
      {
        heading: "A synergistic gradient",
        paragraph:
          "One of the early aims of CRM was to reduce authority gradients. The aim was to encourage first officers and other crew-members to speak up (be assertive), and to encourage captains to be more inclusive and exercise joint decision making where possible. In essence, CRM principles aimed to reduce the flight deck gradient to a more democratic situation (often called a synergistic gradient).",
      },
    ],
    rightCards: [
      {
        heading: "Too far",
        paragraph:
          "However in some cases the gradient reduction went too far and produced a near laissez-faire climate, where task-orientated behaviours were not properly prioritized. Such gradients lead to off-task conversation and behaviour, even at critical times. Accidents such as [the B727 take-off accident] at Dallas Fort Worth in 1988 demonstrate the effects of laissez-faire cockpits. Sterile cockpit requirements were one way of countering these sorts of problems.",
      },
      {
        heading: "Authority with good relationships",
        paragraph:
          "The desired situation is a gradient where the captain’s authority is recognised, but good relationships and synergistic working are retained. This requires a balance of task-orientated and relationship-orientated behaviours, the amount of which depends on the crew-members and the situation.",
      },
      {
        heading: "A strongly shared goal",
        paragraph:
          "In some cases, task-orientated behaviours will coincidentally be good for relationship maintenance, particularly where there is a strongly shared goal. If the crew work well as a team to attain joint overall goals, there is an extremely positive effect on relationships.",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.17: Task and relationship",
    eyebrow: EYEBROW,
    title: "12.17 Tarea y relación",
    subtitle: "CAP 737 · Application of Knowledge - Leadership",
    leftPct: 50,
    leftTitle: "NEITHER FLAT NOR STEEP",
    rightTitle: "ANECDOTE (GUSTY CROSSWIND LANDING)",
    sourceRef: src("ch. 15 Application of Knowledge - Leadership (pp. 174–175)"),
    cards: [
      {
        heading: "Being liked is not enough",
        paragraph:
          "Leaders cannot achieve an optimal working environment through use of relationship maintenance behaviours only; the usual result of such behaviour will be a laissez-faire climate, which in the long-term is unsatisfactory to everyone, as well as being unproductive. In other words, being friendly and trying to be liked is only effective (beyond the short-term) if accompanied by achieving task goals.",
      },
      {
        heading: "Positive leadership",
        paragraph:
          "Captains must therefore retain authority and executive control over the overall climate and strategy, and should be seen to be doing so. It is important to recognise that good CRM is not about establishing a flat or shallow cockpit gradient, nor a very steep one. In an ideal situation, the captain should feel sufficiently empowered to determine critical decisions in the best interests of flight safety, not in the best interests of CRM practices or crew relationships. Most effective first officers prefer positive leadership.",
      },
    ],
    rightCards: [
      {
        heading: "“I wish I was doing this”",
        paragraph:
          "The FO was flying into a demanding airfield with maximum gusty crosswinds and the aircraft was damaged after a heavy side load landing. Subsequently the Captain said that on approach he was thinking 'I wish I was doing this' and the FO was thinking 'I wish he was doing this' … but no one said anything.",
      },
      {
        heading: "An unintended consequence",
        paragraph:
          "The captain has avoided taking what he felt to be the safest course of action, in order to maintain the first officer’s contribution to the task. This may be an unintended consequence of CRM training, because the captain mistakenly felt either insufficiently empowered to take the task-related action he wanted to, or he felt that the first officer’s entitlements were more important than the captain’s task preference. It also demonstrates that effective leadership depends to a large extent on those being led (followers).",
      },
    ],
  },
  {
    comment: "SLIDE CRM-12.18: Followership and single-pilot leadership",
    eyebrow: EYEBROW,
    title: "12.18 Saber seguir y liderazgo en solitario",
    subtitle: "CAP 737 · Application of Knowledge - Leadership",
    leftPct: 50,
    leftTitle: "FOLLOWERSHIP",
    rightTitle: "SINGLE CREW OPERATIONS",
    sourceRef: src("ch. 15 Application of Knowledge - Leadership (pp. 175–176)"),
    cards: [
      {
        heading: "Good ‘followership’",
        paragraph:
          "Followers can dictate part of the situational component of effective leadership. Acceptance of the captain’s authority is an obvious requirement, helped by respect for the organization and process by which the captain was appointed. But good ‘followership’ also involves assisting in the creation of the right social and task climate. This might involve reassuring the leader of their authority and support, as well as completing tasks as required and keeping the leader informed of the status of those tasks. It also requires followers to communicate doubts and concerns about their own abilities when appropriate so that the leader can cater for these.",
      },
      {
        heading: "Not undermining the leader",
        paragraph:
          "Followership behaviour motivated by goals other than joint goals can be destructive. An example would be a first officer attempting to be seen in a better light than their captain during an observation. Good followership involves taking a supporting role that does not undermine the leader.",
      },
    ],
    rightCards: [
      {
        heading: "The wider operation",
        paragraph:
          "Good leadership skills can be helpful in single crew operations. Single pilots often have to show leadership when dealing with people who make up the wider operation. Examples might be in dealing with ATC (e.g. having to refuse an ATC request), dealing with passenger behaviour, or demonstrating authority when protecting safety interests against commercial or social interests.",
      },
      {
        heading: "Anecdote (wedding transport)",
        paragraph:
          "The couple emerged from the reception followed by an entourage carrying many heavy bags and it was immediately obvious to the commander that if he agreed to carry all the baggage he would be overweight. Resolving the conflict with the groom and bride’s father required assertiveness, tact and diplomacy, normally dismissed as irrelevant during single pilot CRM training.",
      },
    ],
  },
];

/** Vídeos públicos (youtube-nocookie), comprobados el 10-dic-2026: insertables y sin restricciones. */
const CRM_12_VIDEOS: MccVideoInsert[] = [
  {
    after: "12.12",
    suffix: "b",
    title: "Vídeo: trabajo en equipo (CASA Australia)",
    video: { youtubeId: "zvfUi4kmYdw", title: "Human factors for pilots - Teamwork", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 726 },
  },
  {
    after: "12.18",
    suffix: "b",
    title: "Vídeo: lo que dicen los expertos sobre liderazgo",
    video: { youtubeId: "r4aZLOX9xFE", title: "What the Experts say: Leadership", channel: "Civil Aviation Safety Authority - Australia", durationSeconds: 159 },
  },
  {
    after: "12.18",
    suffix: "c",
    title: "Vídeo: competencia de liderazgo y trabajo en equipo",
    video: { youtubeId: "2jAj-Z7_K0E", title: "CBTA Overview: Leadership and Teamwork", channel: "Boeing", durationSeconds: 498 },
  },
];

const CRM_12_SLIDES = insertVideoSlides(CRM_12_BASE_SLIDES, CRM_12_VIDEOS);

export const MCC_CRM_12: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000512",
  course_id: MCC_COURSE_ID,
  title: "CRM-12. Grupos, equipos y liderazgo",
  slug: "crm-12-equipos-y-liderazgo",
  sequence_order: 48,
  lesson_order: 48,
  min_seconds: mccLessonMinSeconds(CRM_12_SLIDES),
  module_title: MCC_MODULES.CRM,
  content_html: joinSlides(CRM_12_SLIDES),
};

export const CRM_12_SLIDE_COUNT = CRM_12_SLIDES.length;
