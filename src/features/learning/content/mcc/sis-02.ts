/**
 * SIS-02 — Pantallas: EIS, EFIS y ECAM.
 *
 * Reparto del 3-dic-2026: una lección por sistema. Diapositivas 1.5–1.15 de la antigua SIS-01,
 * sin cambios de texto. Fuente: FCOM 23MAR26 DSC-31 (Indicating/Recording Systems).
 * Etapa 6 (3-dic-2026): nuevas 2.7–2.10 (resto del PFD), 2.13 (ROSE LS/VOR), 2.16 (memos de despegue y
 * aterrizaje), 2.17 (avisos de configuración), 2.19 (reloj) y 2.20 (registradores); las antiguas 2.7–2.11
 * pasan a 2.11, 2.12, 2.14, 2.15 y 2.18.
 * Lo opcional tapado en las figuras: CABIN … CHECK de los memos y la QAR del diagrama de registradores.
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Sustituye a CTA-1. Fuentes: FCOM A320 DSC-20 (Aircraft General) y DSC-31 (Indicating/Recording
 * Systems), solo bloques aplicables a la variante de referencia (su grupo de aplicabilidad).
 *
 * Criterio de redacción: a la derecha, la figura del propio FCOM (imagen incrustada, sin cabecera ni
 * marcas); a la izquierda, el texto FCOM literal en inglés que la explica.
 * Correcciones respecto a CTA-1: altura 11.755 m y envergadura 34.1 m de la figura del FCOM; DUs de tubo
 * de rayos catódicos y DMC con canal EFIS y canal ECAM en esta variante; sin Golden Rules (ya en INT-03),
 * sin contenedores LD3 ni otros datos sin fuente. La clasificación de avisos, los botones del ECP y la
 * página STATUS están en SOP-11 y no se repiten.
 * Arquitectura: docs/mcc/08_ARQUITECTURA_PDP.md.
 */
import { MCC_MODULES, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-02";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795630001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_02_SLIDES: MccSlideSpec[] = [
  // ── B. EIS (ATA 31-05) ───────────────────────────────────────────────────
  {
    comment: "SLIDE SIS-02.1: EIS introduction and cockpit arrangement",
    eyebrow: EYEBROW,
    title: "2.1 EIS: introducción y disposición en cabina",
    subtitle: "ATA 31 · EIS General",
    leftPct: 45,
    leftTitle: "INTRODUCTION (DSC-31-05-10)",
    rightTitle: "COCKPIT ARRANGEMENT",
    image: fig("cockpit_arrangement"),
    imageAlt: "Cockpit arrangement of PFDs, NDs, E/WD, SD, ECAM control panel and switching panel",
    sourceRef: src("DSC-31-05-10 Introduction / DSC-31-05-20 Cockpit Arrangement"),
    cards: [
      {
        heading: "The Electronic Instrument System (EIS) presents data on six identical Display Units (DUs):",
        bullets: [
          "The Electronic Flight Instrument System (EFIS) displays mostly flight parameters and navigation data on the Primary Flight Displays (PFDs) and Navigation Displays (NDs).",
          "The Electronic Centralized Aircraft Monitor (ECAM) presents data on the Engine/Warning Display (E/WD) and System Display (SD): primary engine indications, fuel quantity, flap and slat position; warning and caution alerts, or memos; synoptic diagrams of aircraft systems, and status messages; permanent flight data.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.2: EIS architecture",
    eyebrow: EYEBROW,
    title: "2.2 Arquitectura del EIS",
    subtitle: "ATA 31 · EIS Architecture",
    leftPct: 50,
    leftTitle: "ARCHITECTURE (DSC-31-05-30)",
    rightTitle: "EIS BLOCK DIAGRAM",
    image: fig("eis_block_diagram"),
    imageAlt: "EIS block diagram with three DMCs, two FWCs, two SDACs and the six display units",
    sourceRef: src("DSC-31-05-30 Architecture"),
    cards: [
      {
        heading: "Display Unit (DU)",
        paragraph: "The instrument panels have six identical units. These DUs are full-color cathode ray tubes.",
      },
      {
        heading: "Display Management Computer (DMC)",
        paragraph:
          "Three identical Display Management Computers acquire and process all the signals received from sensors and other computers to generate the images to be displayed. Each DMC has two independent channels: an EFIS channel and an ECAM channel. Each DMC is able to simultaneously drive one PFD, one ND, and either one of the ECAMs.",
      },
      {
        heading: "System Data Acquisition Concentrator (SDAC)",
        paragraph:
          "The two identical SDACs acquire data, then generate signals. Some of these signals go to the three DMCs, which use them to generate displays of system pages and engines parameters. Others go to the flight warning computers, which use them to generate ECAM messages and aural alerts.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.3: Switching panel",
    eyebrow: EYEBROW,
    title: "2.3 Panel SWITCHING",
    subtitle: "ATA 31 · Controls and Switching",
    leftPct: 45,
    leftTitle: "SWITCHING PANEL (DSC-31-30 · DSC-31-05-40)",
    rightTitle: "SWITCHING PANEL",
    image: fig("switching_panel"),
    imageAlt: "Switching panel with ATT HDG, AIR DATA, EIS DMC and ECAM/ND XFR selectors",
    sourceRef: src("DSC-31-30 Switching Panel / DSC-31-05-40 Controls and Switching"),
    cards: [
      {
        heading: "EIS DMC rotsel",
        bullets: [
          "NORM: DMC 1 drives the CAPT's PFD, the CAPT's ND, and the upper ECAM DU. DMC 2 drives the F/O's PFD and the F/O's ND, and the lower ECAM DU.",
          "CAPT 3: DMC 3 replaces DMC 1. F/O 3: DMC 3 replaces DMC 2.",
          "If a DMC fails, each of its associated DUs displays a diagonal line.",
        ],
      },
      {
        heading: "ECAM/ND XFR rotsel",
        paragraph:
          "Transfers the system/status display to either the Captain's or the First Officer's ND. If both ECAM DUs (E/WD and SD) fail, the flight crew can use this switch to transfer the E/WD display to either navigation display.",
      },
      {
        heading: "EFIS switching",
        paragraph: "A PFD/ND XFR pushbutton on each side console enables the pilot to swap displays to the respective onside DUs.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.4: DU reconfiguration",
    eyebrow: EYEBROW,
    title: "2.4 Reconfiguración de pantallas",
    subtitle: "ATA 31 · Reconfiguring DUs",
    leftPct: 50,
    leftTitle: "RECONFIGURING DUs (DSC-31-05-60)",
    rightTitle: "DU RECONFIGURATION",
    image: fig("du_reconfig"),
    imageAlt: "Automatic and manual transfer of PFD, ND, E/WD and SD images after a display unit failure",
    sourceRef: src("DSC-31-05-60 Reconfiguring DUs"),
    cards: [
      {
        heading: "Failure of upper ECAM DU",
        paragraph:
          "The engine/warning page automatically replaces the system/status page on the lower ECAM DU. The flight crew can display the system/status page by using the \"ECAM/ND XFR\" switch to move it to a Navigation Display Unit (NDU), or pushing and holding (for a maximum of 3 min) the related system page pushbutton on the ECAM control panel.",
      },
      {
        heading: "Failure of lower ECAM DU",
        paragraph:
          "The flight crew can display the system/status page by using the \"ECAM/ND XFR\" switch to display it on the NDU, or pushing and holding (for a maximum of 3 min) the related system page pushbutton to temporarily display it on the upper ECAM DU.",
      },
      {
        heading: "PFDU/NDU reconfiguration",
        paragraph:
          "If a PFDU fails, the system automatically transfers the PFD image to the NDU. The pilot can also make this transfer manually by turning the PFD ON-OFF/brightness control OFF, or pressing the PFD/ND XFR pushbutton. If an NDU fails, the pilot can use the PFD/ND XFR pushbutton to transfer the ND image to the PFDU.",
      },
    ],
  },
  // ── C. PFD, ND y panel EFIS ──────────────────────────────────────────────
  {
    comment: "SLIDE SIS-02.5: PFD general and attitude data",
    eyebrow: EYEBROW,
    title: "2.5 PFD: actitud",
    subtitle: "ATA 31 · Indications on PFD",
    leftPct: 50,
    leftTitle: "PFD GENERAL · ATTITUDE DATA (DSC-31-40)",
    rightTitle: "ATTITUDE DATA",
    image: fig("pfd_attitude"),
    imageAlt: "Attitude data: aircraft symbol, roll scale and index, pitch scale, protection symbols and sideslip index",
    sourceRef: src("DSC-31-40 General / Attitude Data"),
    cards: [
      {
        heading: "The PFD provides:",
        paragraph:
          "Attitude and guidance · airspeed · altitude (BARO and radio) and vertical speed · heading and track · FMGS modes (Flight Mode Annunciator) · vertical and lateral deviations · radio navigation information (ILS, DME).",
      },
      {
        heading: "Attitude data",
        bullets: [
          "Roll index: when the bank angle exceeds 45 °, all the PFD symbols, except those for attitude, speed, heading, altitude, and vertical speed, disappear. The display returns to normal when the bank angle decreases below 40 °.",
          "Pitch scale: beyond 30 °, large red arrowheads indicate that the attitude has become excessive and show the direction to move the nose in order to reduce it.",
          "Flight control protection symbols (=) in green; an amber x replaces these symbols if the corresponding protection is lost.",
          "Sideslip index (yellow): in case of engine failure at takeoff or go around, it changes from yellow to blue (β target).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.6: PFD airspeed scale",
    eyebrow: EYEBROW,
    title: "2.6 PFD: escala de velocidad",
    subtitle: "ATA 31 · Airspeed",
    leftPct: 50,
    leftTitle: "AIRSPEED (DSC-31-40)",
    rightTitle: "AIRSPEED",
    image: fig("pfd_airspeed"),
    imageAlt: "Airspeed scale in normal law and alternate/direct law: VMAX, VLS, Alpha Prot, Alpha MAX and VSW",
    sourceRef: src("DSC-31-40 Airspeed"),
    cards: [
      {
        heading: "Speed indications",
        bullets: [
          "Speed trend: the tip indicates the speed that the aircraft will reach in 10 s if its acceleration remains constant.",
          "Target airspeed: managed (magenta triangle) or selected on the FCU (blue triangle).",
          "VLS: the top of the amber strip; the lowest selectable speed providing an appropriate margin to the stall speed. Inhibited from touchdown until 10 s after liftoff.",
          "Alpha protection speed (black and amber strip) and alpha max speed (red strip): displayed when in pitch normal law. In alternate and direct law, stall warning speed (VSW, red and black strip) replaces alpha protection.",
          "VMAX: the lower end of a red and black strip; the lowest of VMO (or the speed corresponding to MMO), VLE and VFE.",
          "F and S: minimum flap and slat retraction speeds. VFE next: amber = for the next flap lever position.",
        ],
      },
    ],
  },
  // Etapa 6 (3-dic-2026): 2.7–2.10 nuevas, resto del PFD (DSC-31-40).
  {
    comment: "SLIDE SIS-02.7: PFD altitude scale",
    eyebrow: EYEBROW,
    title: "2.7 PFD: escala de altitud",
    subtitle: "ATA 31 · Altitude",
    leftPct: 55,
    leftTitle: "ALTITUDE (DSC-31-40)",
    rightTitle: "ALTITUDE",
    image: fig("pfd_altitude"),
    imageAlt: "PFD altitude scale: altitude reference, vertical deviation, target altitude and barometric reference",
    sourceRef: src("DSC-31-40 Altitude"),
    cards: [
      {
        heading: "Altitude indications (figure)",
        bullets: [
          "(1) Altitude indication: a white moving scale, and a green digital readout on a grey background. The altitude window changes from yellow to amber, if the aircraft deviates from the FCU-selected altitude or flight level. On any approach for which an MDA (MDH) is entered in the FMGS, the altitude numbers change from green to amber, when the aircraft goes below the MDA (MDH).",
          "(2) Vertical deviation (magenta): next to the altitude corresponding to the theoretical vertical profile computed by the FMGC, from the top of descent down to the MAP altitude. The range is ±500 ft; beyond, the symbol stays at the range limit and the PROG page displays the exact value.",
          "(3) Target altitude or selected flight level (blue): the FCU selected altitude (QNH) or flight level (STD). Magenta if it represents a flight plan altitude constraint that the FMGC will follow, in vertical managed mode. Off the scale, the numerical value appears above or underneath the scale.",
          "(4) Barometric reference: \"STD\", or \"QNH\" and the setting in hectoPascals or inches of mercury. It pulses when the selection is not correct (STD not selected above transition altitude in climb or STD still selected in approach below transition level).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.8: PFD radio height, landing elevation and ground reference",
    eyebrow: EYEBROW,
    title: "2.8 PFD: radioaltura, elevación de aterrizaje y referencia de suelo",
    subtitle: "ATA 31 · Altitude (cont'd)",
    leftPct: 50,
    leftTitle: "ALTITUDE (CONT'D) (DSC-31-40)",
    rightTitle: "RADIO HEIGHT · LDG ELEVATION · GROUND REFERENCE",
    image: fig("pfd_radio_height"),
    imageAlt: "PFD with radio height, landing elevation bar and red ground reference ribbon on the altitude scale",
    sourceRef: src("DSC-31-40 Altitude (Cont'd)"),
    cards: [
      {
        heading: "(1) Radio height — appears when it is less than 2 500 ft",
        bullets: [
          "If a DH has been entered: in green, when DH +100 ft < RA < 2 500 ft; in amber, when RA < DH +100 ft. When the aircraft reaches the decision height selected on the MCDU, DH letters flash amber for 3 s, then remain amber above the radio height indication.",
          "If no DH has been entered, or if both FMGCs fail: in green, when 400 ft < RA < 2 500 ft; in amber, when RA ≤ 400 ft.",
          "The radio height indication changes every 10 ft down to 50 ft, then every 5 ft down to 10 ft, then every foot.",
        ],
      },
      {
        heading: "(2) Landing elevation (blue) · (3) Ground reference",
        bullets: [
          "The horizontal bar shows the landing elevation at the flight-planned destination: during flight phases 7 and 8, if the QNH reference mode is selected.",
          "A red ribbon on the right of the altitude scale represents the field elevation, driven by the radio altimeter signal, displayed below 570 ft. When the aircraft has touched down, the top of this ribbon is at the middle of the altitude window.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.9: PFD vertical speed and heading",
    eyebrow: EYEBROW,
    title: "2.9 PFD: velocidad vertical y rumbo",
    subtitle: "ATA 31 · Vertical Speed · Heading",
    leftPct: 50,
    leftTitle: "VERTICAL SPEED · HEADING (DSC-31-40)",
    rightTitle: "VERTICAL SPEED · HEADING (HDG-V/S AND TRK-FPA)",
    image: fig("pfd_vs_heading"),
    imageAlt: "PFD vertical speed scale with analog pointer and digital indication, and heading scale with selected heading and actual track in HDG-V/S and TRK-FPA",
    sourceRef: src("DSC-31-40 Vertical Speed / Heading"),
    cards: [
      {
        heading: "Vertical speed (left figure)",
        bullets: [
          "Normally based on both inertial and barometric data. If inertial data is not available, it is automatically replaced by barometric information: the window around the numerical value becomes amber.",
          "(1) Analog pointer: normally green, on a white scale graduated at intervals of 500 ft/min. (2) Digital indication: vertical speed in hundreds of feet per minute; it disappears, if the vertical speed is less than 200 ft/min.",
          "Amber if: V/S is greater than 6 000 ft/min · greater than 2 000 ft/min, during descent when 1 000 ft < RA < 2 500 ft · greater than 1 200 ft/min, during descent and RA < 1 000 ft.",
        ],
      },
      {
        heading: "Heading (right figure)",
        bullets: [
          "(1) A white scale moves in front of a fixed yellow reference line to indicate the actual magnetic heading. \"TRU\" appears, when the display indicates the true heading.",
          "(2) Selected heading or track index (blue): the heading or track displayed on the FCU HDG-TRK window.",
          "(3) Actual track symbol: a small green diamond.",
        ],
      },
    ],
  },
  {
    // Criterio 4-dic: curso general. El Tailstrike Pitch Limit Indicator es opcional (en el grupo de referencia
    // GEN-IFIT-00016588 dice «No»), pero es relevante para el aterrizaje: se mantiene marcado como opcional.
    comment: "SLIDE SIS-02.10: Altitude alert and tailstrike pitch limit",
    eyebrow: EYEBROW,
    title: "2.10 PFD: alerta de altitud y límite de cabeceo por tailstrike",
    subtitle: "ATA 31 · Altitude Alert · Tailstrike Pitch Limit (opcional, si está instalado)",
    leftPct: 45,
    leftTitle: "ALTITUDE ALERT · TAILSTRIKE PITCH LIMIT (DSC-31-40)",
    rightTitle: "ALTITUDE ALERT · TAILSTRIKE PITCH LIMIT",
    image: fig("pfd_alert_tailstrike"),
    imageAlt: "Altitude alert logic around the FCU selected altitude (yellow, flashing amber, pulsing yellow, C chord), and tailstrike pitch limit symbol on the PFD",
    sourceRef: src("DSC-31-40 Altitude Alert / Tailstrike Pitch Limit Indicator"),
    cards: [
      {
        heading: "Altitude alert",
        bullets: [
          "The FWC generates an altitude warning (C chord sound and PFD's altitude window pulses in yellow or flashes in amber), when the aircraft approaches a preselected altitude or flight level, or when it deviates from its selected altitude or flight level.",
          "Selecting a new altitude, or pushing the ECAM's EMER CANC pushbutton, or pressing either MASTER WARN pushbutton, cancels the continuous C chord.",
          "Inhibited: when the slats are out, with the landing gear selected down · in approach after the aircraft captures the glideslope · when the landing gear is locked down.",
        ],
      },
      {
        heading: "Tailstrike pitch limit (opcional, si está instalado)",
        paragraph:
          "The pitch limit indicates the maximum pitch attitude to avoid the tailstrike risk at landing. The indication is a fixed value corresponding to the main landing gear compressed. It appears at 400 ft radio height and disappears, when there is no longer a risk of tailstrike.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.11: ND general and ROSE modes",
    eyebrow: EYEBROW,
    title: "2.11 ND: modos ROSE",
    subtitle: "ATA 31 · Indications on ND",
    leftPct: 45,
    leftTitle: "ND GENERAL · ROSE MODES (DSC-31-45)",
    rightTitle: "ROSE MODES",
    image: fig("nd_rose"),
    imageAlt: "ROSE mode symbols: heading, selected heading, track, GS and TAS, wind, navaids and range marks",
    sourceRef: src("DSC-31-45 General / ROSE Modes"),
    cards: [
      {
        heading: "General",
        paragraph:
          "There are five different displays: ROSE LS, ROSE VOR, ROSE NAV, ARC and PLAN. The ND can provide a weather radar image in all modes, except PLAN.",
      },
      {
        heading: "ROSE modes",
        bullets: [
          "Aircraft heading: the fixed yellow lubber line points to the aircraft magnetic heading on the moving white compass rose. \"TRU\" appears when it is displaying true heading.",
          "Selected heading or track (blue); actual aircraft track (small green diamond).",
          "Ground speed and true air speed (green), from ADIRS.",
          "Wind direction and speed: the digital direction reflects the true north reference, the green arrow the magnetic north reference; the arrow only appears if the wind speed is above two knots.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.12: ND ROSE NAV and ARC modes",
    eyebrow: EYEBROW,
    title: "2.12 ND: ROSE NAV y ARC",
    subtitle: "ATA 31 · ROSE NAV Mode / ARC Mode",
    leftPct: 40,
    leftTitle: "ROSE NAV MODE / ARC MODE (DSC-31-45)",
    rightTitle: "ARC MODE",
    image: fig("nd_arc"),
    imageAlt: "ND in ARC mode with flight plan, waypoints and range arcs",
    sourceRef: src("DSC-31-45 ROSE NAV Mode/ARC Mode"),
    cards: [
      {
        heading: "ROSE NAV and ARC",
        paragraph: "ROSE NAV and ARC modes provide the same information to the flight crew, but ARC mode limits it to the forward 90 ° sector.",
      },
      {
        heading: "Range marks and values",
        bullets: [
          "ROSE NAV mode: 1/4 of the selected range for the inner circle; 1/2 of the selected range for the heading scale circle.",
          "ARC mode: 1/4, 1/2 and 3/4 of the selected range for the first, second and third inner arcs.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.13: ND ROSE LS and ROSE VOR modes",
    eyebrow: EYEBROW,
    title: "2.13 ND: ROSE LS y ROSE VOR",
    subtitle: "ATA 31 · ROSE LS Mode / ROSE VOR Mode",
    leftPct: 58,
    leftTitle: "ROSE LS MODE · ROSE VOR MODE (DSC-31-45)",
    rightTitle: "ROSE LS (TOP) · ROSE VOR (BOTTOM)",
    image: fig("nd_rose_ls_vor"),
    imageAlt: "ND in ROSE LS mode with ILS course pointer, localizer and glide deviation, and in ROSE VOR mode with VOR course pointer and lateral deviation",
    sourceRef: src("DSC-31-45 ROSE LS Mode / ROSE VOR Mode"),
    cards: [
      {
        heading: "ROSE LS",
        bullets: [
          "(1) ILS course pointer (magenta): the ILS is either selected by the FMGC (autotuned or manually) or manually selected by the flight crew via the RMP backup mode.",
          "(2) Localizer deviation bar (magenta): two white dots on each side; each dot ≈ ±0.8 °. If the lateral deviation exceeds 1/4 dot (0.2 °) above 15 ft RA, both the bar and the scale flash.",
          "(3) Glide deviation (magenta): each dot ≈ ±0.4 °. If the deviation exceeds one dot above 100 ft RA, both the scale and the diamond flash.",
          "(4) ILS frequency, selected course and identification · (5) ILS message (green): the full runway name of the selected approach. ILS 1 information appears on PFD 1 and ND 2; ILS 2 information appears on PFD 2 and ND 1.",
        ],
      },
      {
        heading: "ROSE VOR",
        bullets: [
          "(1) VOR course pointer (cyan): automatically selected by the FMGC or manually selected via the MCDU pages or the RMP backup mode.",
          "(2) Lateral deviation bar (cyan): each dot corresponds to 5 ° of lateral deviation. The arrow on the bar provides the TO/FROM indication.",
          "(3) Frequency and identification in white, selected course in cyan · (4) VOR or GPS message (green) when the flight crew selects a VOR or GPS approach on the MCDU.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.14: EFIS control panel",
    eyebrow: EYEBROW,
    title: "2.14 Panel de control EFIS",
    subtitle: "ATA 31 · EFIS Controls",
    leftPct: 50,
    leftTitle: "EFIS CONTROL PANEL (DSC-31-50)",
    rightTitle: "EFIS CONTROL PANEL",
    image: fig("efis_cp"),
    imageAlt: "EFIS control panel: barometer reference, FD and LS pushbuttons, mode and range selectors, ADF/VOR switches, option pushbuttons",
    sourceRef: src("DSC-31-50 EFIS Control Panel / DSC-31-45 PLAN Mode"),
    cards: [
      {
        heading: "Barometer reference",
        bullets: [
          "The minimum QNH value that can be selected is 745 hPa (22.00 inHg) and the maximum is 1 100 hPa (32.48 inHg).",
          "When the flight crew pulls the barometric reference knob, the barometric reference value is set to STD; when it pushes it, the barometric reference is set to QNH.",
        ],
      },
      {
        heading: "Other controls",
        bullets: [
          "FD pb: the PFD displays the FD bars (or the FPD symbol if the TRK FPA reference is selected).",
          "LS pb: the PFD displays the landing system data: deviation scales, deviation signals, course pointer, information.",
          "Range selector: if the mode or the range data fails, the default selection is the ROSE NAV mode and 80 NM range.",
          "Optional data display pushbuttons (CSTR, WPT, VOR.D, NDB, ARPT): only one option can be activated at a time. In PLAN mode the ND does not display terrain, weather, or traffic information.",
        ],
      },
    ],
  },
  // ── D. ECAM (ATA 31-10/20) ───────────────────────────────────────────────
  {
    comment: "SLIDE SIS-02.15: ECAM DU arrangement, colour code and FWC",
    eyebrow: EYEBROW,
    title: "2.15 ECAM: disposición y código de colores",
    subtitle: "ATA 31 · ECAM Description",
    leftPct: 50,
    leftTitle: "COLOR CODE · FWC (DSC-31-10 · DSC-31-05-30)",
    rightTitle: "ECAM DU ARRANGEMENT",
    image: fig("ecam_du_arrangement"),
    imageAlt: "Engine/warning display and system display contents: engine indications, fuel, flaps, memos, warnings, synoptics, status and permanent data",
    sourceRef: src("DSC-31-10 ECAM DU Arrangement / Color Code / DSC-31-05-30 Flight Warning Computer"),
    cards: [],
    table: {
      headers: ["Color", "Meaning"],
      rows: [
        ["RED", "The configuration or failure requires immediate action."],
        ["AMBER", "The flight crew should be aware of the configuration or failure, but need not take immediate action."],
        ["GREEN", "The item is operating normally."],
        ["WHITE", "These titles and remarks guide the flight crew, as they execute various procedures."],
        ["BLUE", "These are actions to be carried out, or limitations."],
        ["MAGENTA", "Particular messages that apply to particular pieces of equipment or situations (inhibition messages, for example)."],
      ],
    },
    alert: {
      level: "NOTE",
      text: "The two identical FWCs generate alert messages, memos, aural alerts, and synthetic voice messages: directly from aircraft sensors, or systems, to generate red warnings; through the SDACs to generate amber cautions. They also generate radio height callouts, decision height callouts, and landing distance and landing speed increments.",
    },
  },
  {
    // Avisos de configuración: la tabla del FCOM no lleva cabecera; las dos columnas siguen el orden de la frase
    // introductoria (T.O CONFIG pb, luego potencia de despegue), coherente con CONFIG PARK BRK ON (solo con potencia).
    // Solo filas ALL o del grupo de referencia; el CABIN … CHECK de los memos (opcional) está tapado en la figura.
    comment: "SLIDE SIS-02.16: E/WD memos, TO and LDG memos",
    eyebrow: EYEBROW,
    title: "2.16 E/WD: memos de despegue y aterrizaje",
    subtitle: "ATA 31 · Indications on E/WD",
    leftPct: 55,
    leftTitle: "MEMOS · TO AND LDG MEMOS (DSC-31-15)",
    rightTitle: "T.O MEMO (TOP) · LDG MEMO (BOTTOM)",
    image: fig("ewd_memos_all"),
    imageAlt: "Takeoff memo (AUTO BRK, SIGNS, SPLRS, FLAPS, T.O CONFIG) and landing memo (LDG GEAR, SIGNS, SPLRS, FLAPS) on the E/WD",
    sourceRef: src("DSC-31-15 Memos / TO and LDG Memos"),
    cards: [
      {
        heading: "Memos",
        bullets: [
          "Memos appear in the lower part of the E/WD. They are normally in green, but may be amber in abnormal situations. Memos list functions or systems that are temporarily used in normal operations.",
          "During the takeoff and landing phases, the right side of the memo area displays specific TO INHIBIT or LDG INHIBIT (magenta) memos.",
          "T.O CONFIG … TEST: this line disappears when the test is completed. It is replaced by \"TO CONFIG NORMAL\", if aircraft configuration is correct. The test is requested again, if the configuration becomes abnormal.",
          "\"CONF 3\" is displayed in alternate or direct law, or if the GPWS LDG FLAP 3 pushbutton is ON. After a go-around, if the aircraft does not climb above 2 200 ft RA, the landing memo appears only below 800 ft RA during the subsequent approach.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.17: Takeoff configuration warnings",
    eyebrow: EYEBROW,
    title: "2.17 E/WD: avisos de configuración de despegue",
    subtitle: "ATA 31 · Configuration Warnings",
    leftPct: 60,
    leftTitle: "CONFIGURATION WARNINGS (DSC-31-15)",
    rightTitle: "T.O MEMO — T.O CONFIG … TEST",
    image: fig("ewd_memos"),
    imageAlt: "Takeoff memo on the E/WD with the T.O CONFIG TEST line",
    sourceRef: src("DSC-31-15 Configuration Warnings"),
    cards: [
      {
        heading: "Configuration warnings",
        paragraph:
          "The following warnings and cautions appear in the lower part of the E/WD if the aircraft is not in takeoff configuration when the flight crew presses the T.O CONFIG pb on the ECAM control panel or applies takeoff power.",
      },
    ],
    table: {
      headers: ["Triggered when the flight crew…", "Warnings and cautions"],
      rows: [
        ["…presses the T.O CONFIG pb or applies takeoff power", "BRAKES HOT · CONFIG FLAPS / SLATS NOT IN T.O CONFIG · CONFIG L(R) SIDESTICK FAULT · CONFIG PITCH TRIM / RUD TRIM NOT IN T.O RANGE · CONFIG SPD BRK NOT RETRACTED · DOOR · ENG 1(2) REVERSE UNLOCKED · F/CTL PITCH TRIM/MCDU/CG DISAGREE · FWS OEB/FWC DISCREPANCY · HYD G ENG 1 / HYD Y ENG 2 PUMP LO PR"],
        ["…applies takeoff power only", "CONFIG PARK BRK ON · ENG THR LEVERS NOT SET · VENT SKIN VALVE FAULT"],
        ["…presses the T.O CONFIG pb only", "ELEC GEN 1(2) FAULT, GEN 1(2) OFF, IDG 1(2) DISCONNECTED (if the two GENs are inoperative) · FUEL L(R) TK PUMP 1+2 LO PR · HYD G(B)(Y) SYS LO PR"],
      ],
    },
  },
  {
    comment: "SLIDE SIS-02.18: SD system pages and permanent data",
    eyebrow: EYEBROW,
    title: "2.18 SD: páginas de sistema y datos permanentes",
    subtitle: "ATA 31 · Indications on SD",
    leftPct: 50,
    leftTitle: "INDICATIONS ON SD (DSC-31-20)",
    rightTitle: "SYSTEM PAGE AND PERMANENT DATA",
    image: fig("sd_page"),
    imageAlt: "ELEC system page with a pulsing parameter and the permanent data line",
    sourceRef: src("DSC-31-20 System Pages / Permanent Data / Amber Crosses and Dashes"),
    cards: [
      {
        heading: "System pages",
        bullets: [
          "12 system pages: ENGINE, BLEED, CAB PRESS, ELEC, HYD, FUEL, APU, COND, DOOR/OXY, WHEEL, F/CTL, CRUISE.",
          "Manually: any system page, except the CRUISE page; a failure-related or advisory display automatically replaces a page the flight crew has manually called up.",
          "Automatically, related to an advisory: the value (shown in green) pulses, as long as it is outside its limits.",
        ],
      },
      {
        heading: "Permanent data",
        bullets: [
          "TAT and SAT in green.",
          "G LOAD in amber, when the value is above 1.4 g or below 0.7 g for more than 2 s.",
          "UTC, and GW in green as soon as the first engine is started (last two digits dashed, if accuracy is degraded).",
        ],
      },
      {
        heading: "Amber crosses and dashes",
        paragraph:
          "If a parameter value is not available for display, amber crosses \"XX\" appear instead of the value. If its accuracy is degraded, amber dashes are displayed over the last digits.",
      },
    ],
  },
  // ── E. Reloj y registradores (ATA 31-55/60) — etapa 6 ───────────────────
  {
    comment: "SLIDE SIS-02.19: Clock",
    eyebrow: EYEBROW,
    title: "2.19 Reloj de cabina",
    subtitle: "ATA 31 · Clock",
    leftPct: 52,
    leftTitle: "CLOCK (DSC-31-55)",
    rightTitle: "CLOCK — CONTROLS AND INDICATORS",
    image: fig("clock"),
    imageAlt: "Cockpit clock with CHR counter, UTC counter, elapsed time counter, RST, CHR and DATE/SET pushbuttons, UTC and ET selectors",
    sourceRef: src("DSC-31-55 Clock - General / Controls and Indicators"),
    cards: [
      {
        heading: "General",
        paragraph:
          "A fully independent clock sends time to the centralized fault data interface unit, the flight data interface unit, and the flight management and guidance computer. The clock has two electrical supplies, one of which is a direct connection to the aircraft battery hot bus.",
      },
      {
        heading: "Counters and controls (figure)",
        bullets: [
          "UTC (GMT) counter: the present time in 24 h format. ET counter: elapsed time (from engine startup) up to 99 h and 59 min; ET selector RUN / STP / spring loaded RST.",
          "CHR counter: from 0 to 99 min 59 s. CHR pushbutton: first push starts the CHR counter; second push stops it, keeps the display at its last indication. RST pushbutton: the CHR counter restarts from 0 provided that the chrono has been first stopped.",
          "UTC selector — GPS: time (or date) synchronized on GPS information; if the signal is not detected, dashes are displayed. INT: internal time (or date), initialized with the latest valid GPS information. SET: allows the internal time and date to be initialized.",
          "GPS synchronization in internal mode: set the UTC selector to the GPS mode and keep this setting during at least 10 seconds, then reset it to INT mode.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-02.20: Flight data recording system",
    eyebrow: EYEBROW,
    title: "2.20 Registradores de datos de vuelo",
    subtitle: "ATA 31 · Flight Recorders",
    leftPct: 52,
    leftTitle: "FLIGHT DATA RECORDING SYSTEM (DSC-31-60)",
    rightTitle: "FDIU INPUTS · RCDR GND CTL PB-SW",
    image: fig("recorders_all"),
    imageAlt: "Flight data recording system block diagram (LA, SDAC, DMC, FWC, FCDC, BSCU, clock, GND CTL and DFDR EVENT pushbuttons to the FDIU and the DFDR) and the RCDR GND CTL pushbutton switch on the overhead panel",
    sourceRef: src("DSC-31-60 Flight Data Recording System / Controls and Indicators"),
    cards: [
      {
        heading: "Description",
        bullets: [
          "The Flight Data Recording System, which records the mandatory parameters, consists of a Flight Data Interface Unit (FDIU), a Digital Flight Data Recorder (DFDR) and a three-axis Linear Accelerometer (LA).",
          "The DFDR can store the last 25 h data, at least, on a fireproof and shockproof device. An underwater locator beacon is attached to the DFDR.",
          "The recording system is automatically active: on the ground, during the first five minutes after the aircraft electric network is energized · on the ground, after the first engine start · in flight. On the ground, it stops automatically five minutes after the second engine shuts down.",
        ],
      },
      {
        heading: "Controls",
        bullets: [
          "GND CTL pb-sw — AUTO: the CVR and DFDR automatically operate according to the logic. ON: the flight crew manually starts the CVR and DFDR. After engine start, the ON light goes off and the recorders automatically operate.",
          "DFDR EVENT pushbutton (pedestal): pressing this button (briefly) sets an event mark on the Flight Data records.",
        ],
      },
    ],
  },
];

export const MCC_SIS_02: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000207",
  course_id: MCC_COURSE_ID,
  title: "SIS-02. Pantallas: EIS, EFIS y ECAM",
  slug: "sis-02-eis-ecam",
  sequence_order: 19,
  lesson_order: 19,
  min_seconds: mccLessonMinSeconds(SIS_02_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_02_SLIDES),
};

export const SIS_02_SLIDE_COUNT = SIS_02_SLIDES.length;
