/**
 * SIS-13 — Uso del FMS: FMGS y MCDU.
 *
 * Reparto del 3-dic-2026: una lección por sistema. Diapositivas 6.1–6.28 de la antigua SIS-06,
 * sin cambios de texto. Fuente: FCOM 23MAR26 DSC-22_20 (MCDU - Page Description).
 * Etapa 7 (3-dic-2026): 11 páginas nuevas (FIX INFO, AIRWAYS, ALTERNATE/ROUTE SELECTION, STEP ALTS, RTA,
 * elementos guardados, A/C STATUS, POSITION MONITOR/SELECTED NAVAIDS, IRS/GPS MONITOR, CLOSEST AIRPORTS,
 * EQUI-TIME POINT); todas del grupo de referencia. Renumeradas 13.1–13.39. OFFSET sigue en SOP-06.
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Fuente: FCOM 23MAR26 DSC-22_20-20-10-25 (Controls and Indicators - MCDU - Page Description), solo bloques del
 * grupo de la variante de referencia. La variante de cada figura se ha comprobado con `scratch/fcom_fig_applic.py`; en ARRIVAL
 * se han eliminado GLS07 y LPV-LP/(SLS) (equipos opcionales no relevantes).
 * Criterio 4-dic: curso general; los opcionales relevantes para el MCC se incluyen marcados «opcional, si está
 * instalado». RADIO NAV vuelve a mostrar ADF/BFO (el simulador Entrol A32 lleva ADF) y PERF APPR las casillas BARO/RADIO.
 * Sin repetir: la secuencia de preparación del FMGS (orden de entrada de datos y comprobaciones) está en SOP-03; el
 * briefing de salida, en SOP-06. Aquí se explica qué muestra cada página del MCDU y para qué sirve.
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-13";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795638001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis6_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 DSC-22_20-20-10-25 ${sections}`;

const SIS_13_BASE_SLIDES: MccSlideSpec[] = [
  // ── A. MCDU y páginas de inicialización ─────────────────────────────────
  {
    comment: "SLIDE SIS-13.1: MCDU page types",
    eyebrow: EYEBROW,
    title: "13.1 El MCDU: tipos de páginas",
    subtitle: "ATA 22 · MCDU Page Description",
    leftPct: 50,
    leftTitle: "MCDU - PAGE DESCRIPTION",
    rightTitle: "SCROLLING AND SUCCESSIVE PAGES",
    image: fig("mcdu"),
    imageAlt: "Two types of MCDU pages: pages scrolled with the slew keys and successive pages called with NEXT PAGE",
    sourceRef: src("General"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The Flight Management and Guidance System (FMGS) displays information on various “pages”. When a page cannot display all of the assigned information, it cues the pilot to call up additional information.",
      },
      {
        heading: "Three types of pages",
        bullets: [
          "When this page cannot simultaneously display all the information on the screen, the pilot can scroll the page up or down. The screen displays a ↑↓ symbol in the bottom righthand corner (F-PLN pages, secondary F-PLN page, departure/arrival pages,...).",
          "When the information is on successive pages, the pilot presses the “NEXT PAGE” key to sequentially call up these pages. An arrow is displayed in the top righthand corner of the screen (INIT pages).",
          "When different types of information are on successive pages, the pilot calls up these pages by pressing the key adjacent to the prompts >, < or *.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.2: MCDU MENU page",
    eyebrow: EYEBROW,
    title: "13.2 Página MCDU MENU",
    subtitle: "ATA 22 · MCDU MENU Page",
    leftPct: 50,
    leftTitle: "MCDU MENU PAGE",
    rightTitle: "MCDU MENU",
    image: fig("menu"),
    imageAlt: "MCDU MENU page listing FMGC, DATA LINK, AIDS and CFDS",
    sourceRef: src("MCDU MENU Page"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "This page lists the various systems which the pilot can access via the MCDU.",
          "The pilot selects a system by pressing the key adjacent to the name of that system. The name of the selected system is displayed in green, all others in white.",
          "If the MCDU cannot establish communication with the selected system, it displays “OUT”.",
          "When a system calls for the pilot's attention, the MCDU displays “REQ” next to the system's name, and the “MCDU MENU” annunciator lights up.",
          "When the pilot presses the key next to the name of the system requiring attention, the “MCDU MENU” annunciator light goes out.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.3: INIT A page (left fields)",
    eyebrow: EYEBROW,
    title: "13.3 Página INIT A: ruta, vuelo y crucero",
    subtitle: "ATA 22 · INIT A Page",
    leftPct: 55,
    leftTitle: "INIT A PAGE",
    rightTitle: "INIT A",
    image: fig("init_a"),
    imageAlt: "INIT A page before and after initialization: CO RTE, FROM/TO, FLT NBR, COST INDEX, CRZ FL/TEMP",
    sourceRef: src("INIT A Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The flight crew uses the INIT A page to initialize the flight plan and align the inertial reference system. The flight crew accesses to this page by pressing the INIT key on the MCDU.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[1L] CO RTE: if the flight crew enters a company route number, the screen displays all data associated with that route.",
          "[2L] ALTN/CO RTE: if a preferred alternate is associated with the primary destination, it is displayed in this field with the company route identification.",
          "[5L] COST INDEX: usually stored in the database along with the company route. The flight crew may modify it, or enter a new value here.",
          "[6L] CRZ FL/TEMP: if no cruise flight level is entered, the system will not furnish predictions, while the aircraft is on the ground. Without the temperature, predictions are computed for ISA conditions.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.4: INIT A page (right fields)",
    eyebrow: EYEBROW,
    title: "13.4 Página INIT A: FROM/TO, IRS INIT, WIND y TROPO",
    subtitle: "ATA 22 · INIT A Page",
    leftPct: 55,
    leftTitle: "INIT A PAGE",
    rightTitle: "INIT A",
    image: fig("init_a"),
    imageAlt: "INIT A page: right-hand fields FROM/TO, INIT REQUEST, IRS INIT, WIND and TROPO",
    sourceRef: src("INIT A Page"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "[1R] FROM/TO: allows the pilot to enter a city pair (ICAO codes). This entry automatically deletes any previously entered company route and calls up the route selection page.",
          "[2R] INIT REQUEST: selecting this prompt sends the ground a request for active flight plan initialization (downlink message). After engine start, the uplink flight plan is sent to the secondary flight plan and manually inserted or rejected.",
          "[3R] IRS INIT: the flight crew presses this key to access the IRS INIT page.",
          "[5R] WIND: the pilot presses this key in order to gain access to the climb wind page, unless a temporary flight plan exists.",
          "[6R] TROPO: the default tropopause altitude is 36 090 ft.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.5: IRS INIT page",
    eyebrow: EYEBROW,
    title: "13.5 Página IRS INIT: alineación de los IRS",
    subtitle: "ATA 22 · IRS INIT Page",
    leftPct: 52,
    leftTitle: "IRS INIT PAGE",
    rightTitle: "IRS INIT",
    image: fig("irs_init"),
    imageAlt: "IRS INIT page: FM reference position, GPS position, IRS 1-2-3 aligning on GPS and ALIGN ON REF prompt",
    sourceRef: src("IRS INIT Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The flight crew uses the IRS INIT page to align the inertial reference system. The crew accesses this page, by pressing the IRS INIT key on the INIT A page.",
      },
      {
        heading: "Key fields",
        bullets: [
          "Line 1 LAT-REFERENCE-LONG: latitude and longitude of the FM reference position, extracted from the navigation database. Only when it matches the origin airport position, the airport identifier is displayed in green.",
          "Line 2 LAT-GPS POSITION-LONG: displays the GPS position latitude and longitude.",
          "Line 3 to 5: IRS 1-2-3 alignment state, source and latitude/longitude. The alignment status can be ALIGNING ON XXX, or ALIGNED ON XXX or IN ATT. XXX can be GPS or CDU or REF.",
          "[6R] ALIGN ON REF → is replaced by CONFIRM ALIGN* in amber when pressed. Pressing again enables the transmission of the FM reference position displayed in line 1.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.6: Wind pages",
    eyebrow: EYEBROW,
    title: "13.6 Páginas de viento",
    subtitle: "ATA 22 · WIND Pages",
    leftPct: 55,
    leftTitle: "WIND PAGES",
    rightTitle: "HISTORY WIND",
    image: fig("wind"),
    imageAlt: "HISTORY WIND page with wind vectors at five flight levels and CLIMB WIND / INSERT prompts",
    sourceRef: src("WIND Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "Winds in climb, cruise, descent and approach are necessary to provide the pilot with reliable predictions and performance. Wind pages enable the pilot to enter and/or review the winds propagated by the FMGS or sent by ACARS for the various flight phases.",
      },
      {
        heading: "Key fields",
        bullets: [
          "CLIMB WIND: up to 5 different levels. Upon sequencing the top of climb, the climb winds are deleted.",
          "HISTORY WIND: displayed in preflight phase only. Not modifiable, but can be inserted into the CLIMB WIND page by using the 6R key.",
          "CRZ WIND: the entered winds are propagated at the same altitude to the downpath cruise waypoints, if no other winds are entered.",
          "DESCENT WIND: enables the pilot to define and display the winds used for computing the descent profile.",
        ],
      },
    ],
    alert: { level: "NOTE", text: "On WIND pages, wind direction is always true-referenced." },
  },
  {
    comment: "SLIDE SIS-13.7: INIT B page",
    eyebrow: EYEBROW,
    title: "13.7 Página INIT B: pesos y combustible",
    subtitle: "ATA 22 · INIT B Page",
    leftPct: 55,
    leftTitle: "INIT B PAGE",
    rightTitle: "INIT B · INIT FUEL PLANNING",
    image: fig("init_b"),
    imageAlt: "INIT B page and INIT FUEL PLANNING page: TAXI, TRIP, RTE RSV, ALTN, FINAL, MIN DEST FOB, ZFW/ZFWCG, BLOCK",
    sourceRef: src("INIT B Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The pilot uses this page to initialize the gross weight and center of gravity, before starting the engines. This page automatically reverts to the FUEL PRED page after the first engine is started.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[1R] ZFW/ZFWCG: the flight crew must enter the ZFW/ZFWCG values (as appropriate) to obtain a speed profile and predictions.",
          "[2R] BLOCK: the block fuel in this field is a mandatory entry.",
          "[3R] FUEL PLANNING: initiates an FMGC block fuel computation using current hypothesis and extra = 0. BLOCK CONFIRM* replaces the prompt when the block fuel is computed by the FMGC.",
          "[3L] RTE RSV/%: contingency fuel for the route and the corresponding percentage of trip fuel.",
          "[6L] MIN DEST FOB: expected minimum fuel at destination. It is equal by default to the ALTN + FINAL fuel.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.8: FUEL PRED page",
    eyebrow: EYEBROW,
    title: "13.8 Página FUEL PRED",
    subtitle: "ATA 22 · FUEL PREDICTION Page",
    leftPct: 52,
    leftTitle: "FUEL PREDICTION PAGE",
    rightTitle: "FUEL PRED",
    image: fig("fuel_pred"),
    imageAlt: "FUEL PRED page: destination and alternate predictions, RTE RSV, ALTN, FINAL, MIN DEST FOB, ZFW/ZFWCG, FOB, GW/CG, EXTRA",
    sourceRef: src("FUEL PREDICTION Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The pilot presses the FUEL PRED key on the MCDU console to display fuel prediction information at destination and alternate, as well as fuel management data after the engines are started.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[1L]-[1R]: time and fuel predictions to the primary destination. The EFOB at destination will turn to amber, if it becomes less than the MIN DEST FOB value.",
          "[4R] FOB: calculated by the FMGS and the fuel sensors (/FF+FQ, /FF or /FQ). The flight crew can modify the FOB value in flight, or modify the sensors used.",
          "[5R] GW/CG: the FMS continuously updates the Gross Weight and Center of Gravity during the flight.",
          "[6R] EXTRA/TIME: EXTRA FUEL = FOB – (TAXI + TRIP + RSV + MIN DEST FOB).",
        ],
      },
    ],
    alert: { level: "NOTE", text: "All fields are dashed before engines are started." },
  },
  // ── B. Plan de vuelo y revisiones ───────────────────────────────────────
  {
    comment: "SLIDE SIS-13.9: F-PLN A page",
    eyebrow: EYEBROW,
    title: "13.9 Plan de vuelo: página F-PLN A",
    subtitle: "ATA 22 · FLIGHT PLAN Pages",
    leftPct: 52,
    leftTitle: "FLIGHT PLAN A PAGE",
    rightTitle: "F-PLN A AND CORRESPONDING ND",
    image: fig("fpln_a"),
    imageAlt: "F-PLN A page with FROM, TO and next waypoints and the corresponding ND display",
    sourceRef: src("FLIGHT PLAN Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "These pages display all waypoints of the active and alternate flight plans, along with associated predictions. The flight crew presses the left key to revise the lateral flight plan, and the right key to revise the vertical flight plan.",
      },
      {
        heading: "Key fields",
        bullets: [
          "Line 1 to Line 5: consecutive waypoints along with associated predictions of time, speed or Mach and altitude for each.",
          "Line 6: DIST is the distance to destination along the displayed flight plan. EFOB is the estimated fuel on board at destination.",
          "The FROM waypoint (last waypoint to be overflown) is on the first line, and the TO waypoint (in white) on the second line. The FROM/TO flight plan leg is called the active leg.",
          "The AIRPORT key serves as a fast slew key. To return to the beginning of the flight plan page, the flight crew presses the F-PLN key.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.10: F-PLN B page and missed approach",
    eyebrow: EYEBROW,
    title: "13.10 Página F-PLN B y lectura del plan de vuelo",
    subtitle: "ATA 22 · FLIGHT PLAN Pages",
    leftPct: 55,
    leftTitle: "FLIGHT PLAN PAGES",
    rightTitle: "F-PLN B",
    image: fig("fpln_b"),
    imageAlt: "F-PLN B page reached with NEXT PAGE from F-PLN A: EFOB and T.WIND at each waypoint",
    sourceRef: src("FLIGHT PLAN Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The F-PLN B page displays fuel predictions (EFOB) and forecast true winds (T.WIND) at each waypoint. The flight crew calls it up by pressing the NEXT PAGE key when the F-PLN A page is displayed.",
      },
      {
        heading: "Key fields",
        bullets: [
          "The display shows the name of the leg between two waypoints, and the distance between them on a line between the lines that identify them.",
          "During an approach, this in-between line also defines the angle of the final descent path. For example, “2-3 °” indicates that the leg is two nautical miles long, and the flight path angle is -3 °.",
          "It shows track (TRK) between the waypoints shown in lines 2 and 3. This is the outbound track of the next leg.",
          "If the database contains a published missed approach procedure, the display shows it in blue after the destination runway identification. It turns green when the go-around phase becomes active.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "The predicted altitude at a waypoint is related to the QNH below the transition altitude, and is given as a flight level above the transition altitude.",
    },
  },
  {
    comment: "SLIDE SIS-13.11: Lateral revision pages",
    eyebrow: EYEBROW,
    title: "13.11 Revisión lateral (LAT REV)",
    subtitle: "ATA 22 · LATERAL REVISION Pages",
    leftPct: 55,
    leftTitle: "LATERAL REVISION PAGES",
    rightTitle: "LAT REV AT ORIGIN · AT DESTINATION",
    image: fig("lat_rev"),
    imageAlt: "LAT REV page at the origin and at the destination",
    sourceRef: src("LATERAL REVISION Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The flight crew calls up these pages from the flight plan pages (A or B) by pressing the left key adjacent to the selected waypoint. Different lateral flight plan revisions are available for different waypoints.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[1L] DEPARTURE · [1R] ARRIVAL: access to the departure and arrival pages.",
          "[2L] OFFSET · [3L] HOLD · [5R] AIRWAYS: access to the OFFSET, hold and AIRWAYS pages.",
          "[4L] ENABLE ALTN: switch to the alternate flight plan at the selected revision waypoint, and use it as a new active flight plan.",
          "[3R] NEXT WPT · [4R] NEW DEST: enter the next waypoint or a new destination.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "When the flight crew selects a lateral revision, the system creates a “Temporary F-PLN” and displays it in yellow on the MCDU, and as a dashed yellow line on the ND. As long as it is not inserted, the previous flight plan remains active.",
    },
  },
  // Etapa 7 (3-dic-2026): páginas que faltaban, desde LAT REV.
  {
    comment: "SLIDE SIS-13.12: FIX INFO page",
    eyebrow: EYEBROW,
    title: "13.12 Página FIX INFO: radial, círculo y través",
    subtitle: "ATA 22 · FIX INFO Page",
    leftPct: 55,
    leftTitle: "FIX INFO PAGE",
    rightTitle: "LAT REV → FIX INFO",
    image: fig("fix_info"),
    imageAlt: "FIX INFO page called from LAT REV: REF FIX entry, then radial, radius and abeam intercept points with time, distance and altitude",
    sourceRef: src("FIX INFO Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "This page provides access to the RADIAL, CIRCLE, and ABEAM intercept functions. The reference may be a given database fix or a pilot-defined element. If the radial, circle or abeam intercepts the active flight plan, the intersection point can be converted to a waypoint and inserted into the flight plan. The FIX INFO page may be accessed from the LAT REV page at the origin airport, or at FROM.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[1L] REF FIX: any database element (navaid, waypoint, NDB, airport, runway) or a pilot-defined element. Prior to entry, amber boxes are displayed.",
          "[2L]-[3L] RADIAL: if the radial line intersects the active flight plan, the FMGS computes the time, the along path DTG and the altitude at the intersection point. A large blue star is then displayed to insert the intersection waypoint into the flight plan.",
          "[4L] RADIUS: a circle around the REF FIX; the waypoint is labelled “DNNNXXX”. [5L] ABEAM: waypoints abeam a reference fix, identified by AB + the REF FIX ident.",
          "Four FIX INFO pages, providing the capability to define four different REF FIX elements, are available.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.13: AIRWAYS page",
    eyebrow: EYEBROW,
    title: "13.13 Página AIRWAYS",
    subtitle: "ATA 22 · AIRWAYS Page",
    leftPct: 50,
    leftTitle: "AIRWAYS PAGE",
    rightTitle: "LAT REV → AIRWAYS",
    image: fig("airways"),
    imageAlt: "AIRWAYS page called from LAT REV [5R], with VIA airways and TO waypoints and the INSERT prompt",
    sourceRef: src("AIRWAYS Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "This page allows the pilot to select up to five airways for stringing into the flight plan, after the revise waypoint. The pilot calls up this page by pressing the lateral revision page [ 5R ] key.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[1L] to [5L] VIA: the airways entered by the pilot.",
          "[1R] to [5R] TO: the end points of the corresponding airways. The ending point is displayed in large blue font, if manually-entered, in blue small font if FMGC-computed.",
          "[6L] ERASE: displayed when a temporary flight plan is created; it enables the temporary flight plan to be erased.",
          "[6R] INSERT (amber): allows the entered VIA/TO segments to be inserted into the flight plan. The display reverts to the F-PLN page.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.14: ALTERNATE page and ROUTE SELECTION page",
    eyebrow: EYEBROW,
    title: "13.14 Páginas ALTERNATE y ROUTE SELECTION",
    subtitle: "ATA 22 · ALTERNATE Page · ROUTE SELECTION Page",
    leftPct: 55,
    leftTitle: "ALTERNATE · ROUTE SELECTION PAGES",
    rightTitle: "ALTERNATES (TOP) · ROUTE SELECTION (BOTTOM)",
    image: fig("alternate_route"),
    imageAlt: "ALTERNATE page called from the LAT REV page for destination, and ROUTE SELECTION page with a company route",
    sourceRef: src("ALTERNATE Page / ROUTE SELECTION Page / ROUTE SELECTION Page for Alternate"),
    cards: [
      {
        heading: "ALTERNATE page",
        bullets: [
          "Enables the flight crew to review, in the NAV database, the alternate airports that are paired with the destination, and define additional alternates, if needed. Called up with the ALTN prompt, from the lateral revision page for the destination.",
          "[1L] ALTN: the selected alternate, in green if active, in yellow if temporary. Lines 2 to 5: up to 6 alternates, the extra fuel remaining after landing at the alternates, and the track and distances to them from the destination.",
          "[4L] OTHER ALTN: if the airport is not stored in the database, the NEW RUNWAY page appears; if it is, the ROUTE SELECTION page appears. [5L] NO ALTN option · [1R] CO RTE · [6R] INSERT.",
        ],
      },
      {
        heading: "ROUTE SELECTION page",
        paragraph:
          "Displays all the company routes, stored in the database, that are associated with the inserted city pair. Manually: the pilot presses the FROM/TO or ALTN key on the INIT A page. Automatically: when the pilot enters a city pair, or defines an alternate on the INIT A page.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.15: Departure pages",
    eyebrow: EYEBROW,
    title: "13.15 Páginas DEPARTURE: pista, SID y transición",
    subtitle: "ATA 22 · DEPARTURE Pages",
    leftPct: 58,
    leftTitle: "DEPARTURE PAGES",
    rightTitle: "RUNWAY AND SID SELECTION",
    image: fig("departure"),
    imageAlt: "From LAT REV at origin to the DEPARTURES pages: runway selection, SID selection and typical page after insertion",
    sourceRef: src("DEPARTURE Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "These pages allow the pilot to review departure procedures (RWY, SID, TRANS) and enter them into the active flight plan. Three pages are available: RWY, and SIDS and TRANS (if any).",
      },
      {
        heading: "Key fields",
        bullets: [
          "Line 1: the RWY, SID, and TRANS in green after they have been inserted into the active flight plan, or in yellow if selected but not yet inserted.",
          "[2L] to [5L]: selectable RWYs and SIDs are displayed in blue with an arrow. The display shows the length, heading, and, if available, the ILS ident and frequency for each runway.",
          "[6R] INSERT: inserts the temporary procedure into the flight plan.",
          "[6M] EOSID: once a runway is inserted, this field displays any ENG OUT SID for that runway. If there is none, it displays NONE.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.16: Arrival pages",
    eyebrow: EYEBROW,
    title: "13.16 Páginas ARRIVAL: aproximación, STAR y VIA",
    subtitle: "ATA 22 · ARRIVAL Pages",
    leftPct: 58,
    leftTitle: "ARRIVAL PAGES",
    rightTitle: "APPROACH AND STAR SELECTION",
    image: fig("arrival"),
    imageAlt: "From LAT REV at destination to the ARRIVAL pages: approach selection and STAR selection",
    sourceRef: src("ARRIVAL Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "These pages enable the flight crew to review arrival procedures (approaches, VIAs, STARs, TRANS) and enter them into the active flight plan. The flight crew presses the [1R] key from the LAT REV page for the destination.",
      },
      {
        heading: "Key fields",
        bullets: [
          "Line 1: the APPR, VIA, STAR, and TRANS in green, if they are inserted in the flight plan, and in yellow, as a temporary flight plan, if they are selected but not yet inserted.",
          "[2L] APPR VIAS: transitions from the last point of the STAR to the first point of the approach.",
          "[3L] to [5L]: the FMS displays the APPRs, STARs, and VIAs that are available for selection in blue with an arrow.",
          "For each approach, the display shows runway length, heading, and the frequency and identifier of the ILS.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.17: Hold pages",
    eyebrow: EYEBROW,
    title: "13.17 Páginas HOLD: esperas",
    subtitle: "ATA 22 · HOLD Pages",
    leftPct: 52,
    leftTitle: "HOLD PAGES",
    rightTitle: "COMPUTED HOLD · HOLD MODIFIED",
    image: fig("hold3"),
    imageAlt: "COMPUTED HOLD page and HOLD page modified by the flight crew with REVERT TO COMPUTED prompt",
    sourceRef: src("HOLD Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The flight crew calls up these pages by pressing the HOLD key on the LAT REV page for the waypoint. The flight crew can insert database hold, holds computed by the FMS or holds that they manually define.",
      },
      {
        heading: "Key fields",
        bullets: [
          "A computed hold has the following default parameters: inbound track of the F-PLN leg leading to the revised waypoint; turn direction right (R); outbound leg 1.5 min above 14 000 ft, 1 min below 14 000 ft.",
          "[3L] TIME/DIST: time and distance cannot be entered simultaneously.",
          "[2R] REVERT TO...: deletes manual modifications and reverts to the database (or computed) holding data.",
          "LAST EXIT UTC FUEL: the time at which the aircraft must leave the holding pattern in order to meet fuel policy criteria (extra fuel = 0).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.18: Direct to page",
    eyebrow: EYEBROW,
    title: "13.18 Página DIR TO",
    subtitle: "ATA 22 · DIRECT TO Page",
    leftPct: 52,
    leftTitle: "DIRECT TO PAGE",
    rightTitle: "DIR TO · ABEAM · RADIAL IN",
    image: fig("dir_to"),
    imageAlt: "DIR TO page initial selection and with intercept radial in, and the resulting F-PLN A pages",
    sourceRef: src("DIRECT TO Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "Pressing the “DIR” key under the MCDU screen brings up the DIR TO page. The pilot presses [1L] to modify the flight plan by creating a direct leg from the aircraft's present position to any selected waypoint. When in NAV mode, the pilot must use this key to modify the active leg or the TO waypoint.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[2L] ABEAM PTS: projects the flight plan waypoints perpendicularly on the DIR TO leg.",
          "[1R] RADIAL IN and [2R] RADIAL OUT: activate the DIR TO/INTERCEPT TO and DIR TO/INTERCEPT FROM functions.",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "It is not recommended to use the DIR TO function when the aircraft is on the ground. It may result in the loss of all departure data: the takeoff speeds and the derated level, or the flexible temperature.",
    },
  },
  {
    comment: "SLIDE SIS-13.19: Vertical revision pages",
    eyebrow: EYEBROW,
    title: "13.19 Revisión vertical (VERT REV)",
    subtitle: "ATA 22 · VERTICAL REVISION Pages",
    leftPct: 58,
    leftTitle: "VERTICAL REVISION PAGES",
    rightTitle: "VERT REV",
    image: fig("vert_rev"),
    imageAlt: "VERT REV page at origin, at a cruise waypoint and at a climb waypoint with altitude constraint and ALT ERROR",
    sourceRef: src("VERTICAL REVISION Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The pilot calls up these pages from the flight plan A or B pages by pressing the right hand key next to the selected revised waypoint: speed limit, speed constraint, altitude constraint, time constraint, wind page and STEP ALTS page.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[2L] CLB/DES SPD: speed limit applicable to the climb or descent phase.",
          "[3L] SPD CSTR · [3R] ALT CSTR: large font when inserted manually, small font when from the database. A CLR action reverts it to brackets.",
          "ALT CSTR may be “At” (FL 180), “At or above” (+ XXXXX) or “At or below” (– XXXXX). The crew cannot manually enter a “window” constraint.",
          "[4R] ALT ERROR: when the aircraft misses a predicted altitude constraint, the difference between the altitude constraint and the predicted altitude.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.20: STEP ALTS page",
    eyebrow: EYEBROW,
    title: "13.20 Página STEP ALTS: escalones de crucero",
    subtitle: "ATA 22 · STEP ALTS Page",
    leftPct: 55,
    leftTitle: "STEP ALTS PAGE",
    rightTitle: "STEP ALTS",
    image: fig("step_alts"),
    imageAlt: "STEP ALTS page empty and with one step filled in but not inserted, with optimum step savings and INSERT prompt",
    sourceRef: src("STEP ALTS Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "This page allows the pilot to insert up to four geographic step points and one optimal step point into the flight plan. This page also displays the fuel/time savings associated with the optional step. The flight crew calls it up from the vertical revision page.",
      },
      {
        heading: "Key fields",
        bullets: [
          "ALT/WPT (blue): the waypoint identifier and the altitude to step. When an entry is made, a temporary F-PLN is created. DIST/TIME: distance to go, and time to the step point.",
          "Messages: ABOVE MAX, if the step altitude exceeds the MAX altitude · “IGNORED”, if the step point is less than 50 NM from the top of descent, prior to the top of climb or after the top of descent · “STEP AHEAD”, within 20 NM of the start step point.",
          "[5L] OPT STEP · [5R] SAVINGS: fuel and time savings prior to the insertion of the optimal step point (“–” saving, “+” additional cost).",
          "[6R] INSERT*: inserts the optimal step point; OPT is displayed in line 1L, and the UPDATE* prompt enables the computation of another optimal step point.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.21: RTA page",
    eyebrow: EYEBROW,
    title: "13.21 Página RTA: hora requerida de llegada",
    subtitle: "ATA 22 · RTA Page",
    leftPct: 55,
    leftTitle: "RTA PAGE",
    rightTitle: "RTA",
    image: fig("rta"),
    imageAlt: "RTA page with time constraint at a waypoint, managed speed, active speed mode, ETA and RTA error",
    sourceRef: src("RTA Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The Required Time of Arrival (RTA) page allows the entry and display of a waypoint identifier, with associated time constraints, and the Estimated Takeoff Time (ETT); predicted ETA, performance adjusted SPD target, time error, distance and active speed mode. The flight crew calls up this page with the RTA prompt from the vertical revision page.",
      },
      {
        heading: "Key fields",
        bullets: [
          "Line 1 AT WPT / RTA: the time constraint is entered as “HHMMSS”, preceded by “-” for at or before, “+” for at or after, no sign for at.",
          "[2L] MANAGED: the FMGS-computed ECON speed/Mach. [3L] ACT MODE: MANAGED or SELECTED/NNN; the pilot cannot modify it through this field.",
          "[2R] ETA · [3R] RTA ERROR: blank when the RTA is predicted as made; if predicted as missed, the time error between ETA and RTA in small amber font.",
          "[6R] ETT: available in the preflight phase; once available, the ETT is displayed in magenta.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.22: Secondary flight plan",
    eyebrow: EYEBROW,
    title: "13.22 Plan de vuelo secundario (SEC F-PLN)",
    subtitle: "ATA 22 · SECONDARY Pages",
    leftPct: 55,
    leftTitle: "SECONDARY PAGES",
    rightTitle: "SEC INDEX",
    image: fig("sec_index"),
    imageAlt: "SEC INDEX page: COPY ACTIVE, SEC F-PLN, DELETE SEC, ACTIVATE SEC, INIT and PERF",
    sourceRef: src("SECONDARY Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The SEC F-PLN key on the MCDU console allows the flight crew to call up the secondary index page and the secondary flight plan page. The secondary flight plan is generally for a diversion, for predictable runway changes for takeoff or landing, or for training.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[1L] COPY ACTIVE: copies the active flight plan into the secondary flight plan and deletes the previous secondary plan.",
          "[4L] ACTIVATE SEC: activates the secondary flight plan as the active flight plan. If the NAV mode is active, it appears only if the active and secondary flight plans have a common active leg.",
          "A lateral or vertical revision of the secondary flight plan does not create a temporary flight plan.",
          "SEC INIT pages use blue brackets, instead of amber boxes.",
        ],
      },
    ],
  },
  // ── C. Performance por fase ─────────────────────────────────────────────
  {
    comment: "SLIDE SIS-13.23: PERF pages and flight phases",
    eyebrow: EYEBROW,
    title: "13.23 Páginas PERF y fases de vuelo del FMGS",
    subtitle: "ATA 22 · PERF Page",
    leftPct: 52,
    leftTitle: "PERF PAGE",
    rightTitle: "PERF PAGES BY PHASE",
    image: fig("perf_idx"),
    imageAlt: "Sequence of PERF pages TAKE OFF, CLB, CRZ, DES, APPR and GO AROUND linked by PREV PHASE and NEXT PHASE",
    sourceRef: src("PERF Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The flight plan is divided into the following phases: PREFLIGHT, TAKEOFF, CLIMB, CRUISE, DESCENT, APPROACH, GO-AROUND, DONE. Each phase, except for the preflight and done phases, has a performance (PERF) page.",
      },
      {
        heading: "Key fields",
        bullets: [
          "Pressing the PERF key on the MCDU console calls up the performance page for the current active phase. Performance pages, relating to phases already flown, are not available.",
          "In the preflight and done phases, pressing the PERF key brings up the takeoff performance page.",
          "[6L] ACTIVATE APPR: to activate, then confirm, the APPR phase. Available only on the page corresponding to the active phase.",
          "The FMGS flight phases are not related to the FWC flight phases.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.24: PERF TAKEOFF page",
    eyebrow: EYEBROW,
    title: "13.24 Página PERF TAKE OFF",
    subtitle: "ATA 22 · PERF TAKEOFF Page",
    leftPct: 55,
    leftTitle: "PERF TAKEOFF PAGE",
    rightTitle: "TAKE OFF",
    image: fig("perf_to"),
    imageAlt: "PERF TAKE OFF page before and after entry of V1, VR, V2, FLAPS/THS and FLX TO TEMP",
    sourceRef: src("PERF TAKEOFF Page"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "[1L] V1 [2L] VR [3L] V2: the boxes remain amber, as long as the pilot does not make entries in them. If the flight crew does not enter V2, the SRS mode will be unavailable at takeoff.",
          "[5L] THR RED: altitude at which the pilot should reduce the thrust from TOGA/FLX to MAX CLIMB. ACC: altitude at which the climb phase is triggered. Both default to 1 500 ft above runway elevation; minimum 400 ft.",
          "[2R] TO SHIFT: when taking off from an intersection, the flight crew should insert this value to ensure a correct update of the FM position.",
          "[3R] FLAPS/THS: flight crew entry for the positions of the flaps and the THS at takeoff.",
          "[4R] FLX TO TEMP: the system sends it to the FADEC and displays the entered data on the upper ECAM display.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "If the takeoff shift, or the flaps/THS, or the runway is changed after V1, VR or V2 insertion, the MCDU “CHECK TAKE OFF DATA” message appears.",
    },
  },
  {
    comment: "SLIDE SIS-13.25: PERF CLIMB page",
    eyebrow: EYEBROW,
    title: "13.25 Página PERF CLB",
    subtitle: "ATA 22 · PERF CLIMB Page",
    leftPct: 52,
    leftTitle: "PERF CLIMB PAGE",
    rightTitle: "CLB",
    image: fig("perf_clb"),
    imageAlt: "PERF CLB page with climb phase not active (managed) and active (speed manually selected)",
    sourceRef: src("PERF CLIMB Page"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "[1L] ACT MODE: the preselected or active speed mode: SELECTED or MANAGED.",
          "[2L] CI: the cost index, as initialized on the INIT A or defaulted from the database, or inserted in this field by the pilot.",
          "[3L] MANAGED: the FMGS computed ECON speed/Mach.",
          "[4L] PRESEL: as long as the climb phase is not active, the pilot can enter a preselected speed only.",
          "[5L] EXPEDITE: time and distance required to reach the altitude displayed in the 2R field, in case of climb at green dot.",
          "[2R] PRED TO...: target altitude for the predictions. It defaults to FCU altitude.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.26: PERF CRUISE page",
    eyebrow: EYEBROW,
    title: "13.26 Página PERF CRZ",
    subtitle: "ATA 22 · PERF CRUISE Page",
    leftPct: 52,
    leftTitle: "PERF CRUISE PAGE",
    rightTitle: "CRZ",
    image: fig("perf_crz"),
    imageAlt: "PERF CRZ page with cruise phase not active and active: DES CABIN RATE and STEP ALTS",
    sourceRef: src("PERF CRUISE Page"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "[1R] TIME/UTC DES: after takeoff, the predicted arrival time at destination (UTC) and the remaining fuel on board (DEST EFOB).",
          "[2R] STEP TO FL XX, DRIFT DOWN TO FL XX, or TO T/D: with 3R, predictions for the step point and the step altitude, the drift down altitude, or the Top of Descent.",
          "[4R] DES CABIN RATE: the pilot may modify the value: the FM recomputes then the top of descent in order to match this value. A clear action reverts to the default value (-350 ft/min).",
          "[5R] STEP ALTS: calls up the STEP ALTS page.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "If the pilot activates the approach phase inadvertently, it can reselect the cruise flight level into the progress page to reactivate the cruise phase.",
    },
  },
  {
    comment: "SLIDE SIS-13.27: PERF DESCENT page",
    eyebrow: EYEBROW,
    title: "13.27 Página PERF DES",
    subtitle: "ATA 22 · PERF DESCENT Page",
    leftPct: 52,
    leftTitle: "PERF DESCENT PAGE",
    rightTitle: "DES",
    image: fig("perf_des"),
    imageAlt: "PERF DES page with descent phase not active (managed speed) and active (selected speed)",
    sourceRef: src("PERF DESCENT Page"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "[3L] MANAGED: if the descent phase is not active, the crew may overwrite the ECON descent Mach or speed. The system uses the pilot entry to compute the descent profile.",
          "[3L] MANAGED: if the descent phase is active, the flight crew cannot make an entry in this field.",
          "[4L]: if the descent phase is active and the active speed mode is SELECTED, the field displays the speed or Mach target manually selected by the pilot.",
          "[5L] EXPEDITE: time and distance required to reach the altitude displayed in the 2R field at MMO/VMO speed.",
          "[2R] PRED TO...: defaults to the altitude selected on the FCU.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.28: PERF APPR page",
    eyebrow: EYEBROW,
    title: "13.28 Página PERF APPR",
    subtitle: "ATA 22 · PERF APPR Page",
    leftPct: 55,
    leftTitle: "PERF APPR PAGE",
    rightTitle: "APPR",
    image: `${IMG_BASE}/fcom_a320_sis6_perf_appr.webp?v=1795800002`,
    imageAlt: "PERF APPR page for an ILS and a VOR approach: QNH, TEMP, MAG WIND, TRANS ALT, VAPP, F, S, green dot, VLS, MDA, DH and LDG CONF, or BARO and RADIO fields (optional, marked by Airbus)",
    sourceRef: src("PERF APPR Page"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "[1L] QNH: brackets when the aircraft is more than 180 NM from the destination. Inside 180 NM, mandatory amber boxes appear.",
          "[3L] MAG WIND: the magnetic wind in knots at the destination.",
          "[5L] VAPP = VLS + 5 + 1/3 of the headwind components (1/3 of the headwind component is limited to 15 kt).",
          "[2R] MDA · [3R] DH: for a CAT II or CAT III approach, the flight crew inserts the decision height. The system will accept an entry of NO, NODH or NO DH.",
          "[2R] MDA/MDH or BARO · [3R] DH or RADIO (BARO/RADIO opcional, si está instalado): the DH or RADIO range is 0 to 700 ft.",
          "[4R] CONF 3 · [5R] FULL: CONF FULL is the default landing configuration.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "An erroneous entry of an OAT or BARO minimum in QNH field is accepted by the system. The CPC then computes an erroneous cabin pressurization segment during descent.",
    },
  },
  {
    comment: "SLIDE SIS-13.29: PERF GO AROUND page",
    eyebrow: EYEBROW,
    title: "13.29 Página PERF GO AROUND",
    subtitle: "ATA 22 · PERF GO AROUND Page",
    leftPct: 52,
    leftTitle: "PERF GO AROUND PAGE",
    rightTitle: "GO AROUND",
    image: fig("perf_ga"),
    imageAlt: "PERF GO AROUND page with go-around phase not active and active: THR RED/ACC and ENG OUT ACC",
    sourceRef: src("PERF GO AROUND Page"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "[5L] THR RED: altitude at which thrust must be reduced from takeoff/go-around thrust to maximum climb thrust. Defaults to 1 500 ft above destination runway elevation, or to the altitude set by the airline.",
          "[5L] ACC: altitude at which target speed jumps to green-dot speed. Always equal to (or higher than) the thrust reduction altitude.",
          "[6L] ACTIVATE APPR: displayed if the go-around phase is active. Pressing it once makes “CONFIRM APPR” appear; a second press activates the approach phase.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "When the go-around phase is active, if the pilot enables ALTN or inserts a new destination and a new cruise flight level on the progress page, the go-around phase shifts automatically into the climb phase.",
    },
  },
  // ── D. Navegación y datos ───────────────────────────────────────────────
  {
    comment: "SLIDE SIS-13.30: PROG page",
    eyebrow: EYEBROW,
    title: "13.30 Página PROG",
    subtitle: "ATA 22 · PROG Pages",
    leftPct: 55,
    leftTitle: "PROG PAGES",
    rightTitle: "PROG",
    image: fig("prog"),
    imageAlt: "PROG page in takeoff and climb phases: CRZ, OPT, REC MAX, position update, BRG/DIST and GPS PRIMARY",
    sourceRef: src("PROG Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The progress page is a multifunction page that enables the pilot to select a new cruise flight level, crosscheck the navigation accuracy of the FM system and validate it, update the FM position and monitor the descent.",
      },
      {
        heading: "Key fields",
        bullets: [
          "Line 1: CRZ (blue), the optimum flight level (OPT, green) and the recommended maximum altitude (REC MAX, magenta), with a 0.3 g buffet margin.",
          "[2R] VDEV: during descent and approach, the vertical deviation between the aircraft's current altitude and the FMS-computed vertical profile.",
          "Line 3 UPDATE AT: the flight crew confirms the update when the aircraft overflies the inserted position.",
          "Line 4 BRG/DIST: FMGC-computed bearing and distance to the site from the aircraft's present position.",
          "Line 5–6 GPS PRIMARY · REQUIRED / ACCUR / ESTIMATED: displays GPS PRIMARY when active and compares required vs estimated navigation accuracy (HIGH or LOW).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.31: RADIO NAV page",
    eyebrow: EYEBROW,
    title: "13.31 Página RADIO NAV",
    subtitle: "ATA 22 · RADIO NAV Page",
    leftPct: 52,
    leftTitle: "RADIO NAV PAGE",
    rightTitle: "RADIO NAV",
    image: `${IMG_BASE}/fcom_a320_sis6_rad_nav.webp?v=1795800002`,
    imageAlt: "RADIO NAV page: VOR1 and VOR2 identifiers, frequencies and courses, LS ident and frequency, CRS and SLOPE, ADF1 and ADF2 frequencies and ADF1 BFO prompt (optional, marked by Airbus)",
    sourceRef: src("RADIO NAV Page"),
    cards: [
      {
        heading: "General",
        paragraph: "This page enables the flight crew to select or verify the radio NAVAIDs, tuned for display purposes only.",
      },
      {
        heading: "Key fields",
        bullets: [
          "Line 1 VOR1/FREQ - FREQ/VOR2: to manually tune a VOR, the flight crew inserts the ident or frequency. A “clear” action reverts the selection to the autotuned NAVAID.",
          "[3L] LS/FREQ: autotuned, if the ILS is associated with the departure runway, or if the flight plan contains an ILS approach. When the manually entered ILS differs, RWY/LS MISMATCH appears.",
          "[4L] CRS SLOPE: if the flight crew manually tunes an ILS by its frequency and does not enter the course, the flight crew will not be able to arm approach modes.",
          "When tuning manually, the operator should use the ident, rather than the frequency, unless the NAVAID is not in the database.",
        ],
      },
      {
        heading: "ADF (opcional, si está instalado; lo tiene el simulador)",
        paragraph:
          "Line 5 ADF1/FREQ - FREQ/ADF2: the flight crew can use the ident or the frequency to manually tune the ADF. Line 6 ADF1 BFO - BFO ADF2: one press puts the ADF in BFO mode.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.32: DATA INDEX pages",
    eyebrow: EYEBROW,
    title: "13.32 Páginas DATA INDEX",
    subtitle: "ATA 22 · DATA INDEX Pages",
    leftPct: 50,
    leftTitle: "DATA INDEX PAGES",
    rightTitle: "DATA INDEX 1/2 · 2/2",
    image: fig("data_index"),
    imageAlt: "DATA INDEX 1/2 and 2/2 pages accessed with the DATA key",
    sourceRef: src("DATA INDEX Pages"),
    cards: [
      {
        heading: "Key fields",
        bullets: [
          "The DATA INDEX 1/2 page gives access to various pages devoted to navigation.",
          "The DATA INDEX 2/2 page lists the navigation data, entered in the FMGS. The pilot enters those items labeled “stored” and can modify them. The pilot can call up the others, but cannot modify them.",
          "[1L] POSITION MONITOR - [2L] IRS MONITOR: the display shows all essential navigation data.",
          "[3L] GPS MONITOR · [4L] A/C STATUS · [5L] CLOSEST AIRPORTS · [6L] EQUITIME POINT.",
          "[6R] ACARS/PRINT: calls up the PRINT function pages and the ACARS function pages.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.33: Pilot-stored waypoints, navaids, runways and routes",
    eyebrow: EYEBROW,
    title: "13.33 Elementos guardados por el piloto: waypoints, ayudas, pistas y rutas",
    subtitle: "ATA 22 · WAYPOINT / NAVAID / RUNWAY / ROUTE Pages",
    leftPct: 55,
    leftTitle: "STORED / NEW ELEMENT PAGES",
    rightTitle: "DATA INDEX 2/2 → WAYPOINT · STORED · NEW WAYPOINT",
    image: fig("stored_wpt"),
    imageAlt: "DATA INDEX 2/2 page leading to the WAYPOINT, STORED WAYPOINT and NEW WAYPOINT pages, with a new waypoint stored by latitude/longitude",
    sourceRef: src("WAYPOINT/STORED WAYPOINT/NEW WAYPOINT Pages / NAVAID / RUNWAY / ROUTE Pages"),
    cards: [
      {
        heading: "Waypoints",
        bullets: [
          "WAYPOINT page: waypoint information associated with the identifier inserted in [1L], including any waypoint of the active, temporary, or secondary flight plan.",
          "STORED WAYPOINT page: waypoints defined and stored by the pilot, with the relative order of insertion (“1/20” = the first of 20 stored). Latitude/Longitude crossing points and Abeam/Radial Intercept points are never included.",
          "NEW WAYPOINT page: the flight crew enters the ident, then the position in the amber boxes (LAT/LONG, PLACE/BRG/DIST or PLACE-BRG/PLACE-BRG); the STORE prompt appears next to 6R. If an additional waypoint is entered beyond the maximum, the first one is deleted.",
        ],
      },
      {
        heading: "Navaids, runways and routes",
        bullets: [
          "STORED NAVAID / STORED RUNWAY pages: display or delete defined and stored NAVAIDs and runways. NEW RUNWAY: up to 10 runways. STORED ROUTE: up to 5 routes stored by the pilot.",
          "DELETE ALL and CONFIRM: erases all the stored elements, except those currently used in the active or secondary flight plan (“F-PLN ELEMENT RETAINED”).",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.34: AIRCRAFT STATUS page",
    eyebrow: EYEBROW,
    title: "13.34 Página A/C STATUS: base de datos y factores IDLE/PERF",
    subtitle: "ATA 22 · AIRCRAFT STATUS Page",
    leftPct: 55,
    leftTitle: "AIRCRAFT STATUS PAGE",
    rightTitle: "A/C STATUS (EXAMPLE)",
    image: fig("ac_status"),
    imageAlt: "Example A/C STATUS page with engine type, active and second navigation database, stored elements, change code and IDLE/PERF factors",
    sourceRef: src("AIRCRAFT STATUS Page"),
    cards: [
      {
        heading: "General",
        bullets: [
          "The system automatically displays this page at power up, but the pilot may also call it up by pressing the DATA key on the MCDU console.",
          "Nota: la figura es un ejemplo del FCOM con motor CFM56-5A1; en el avión del curso, [1L] muestra CFM56-5B.",
        ],
      },
      {
        heading: "Key fields",
        bullets: [
          "[1L] ENGINE TYPE: the system uses this to calculate predictions.",
          "[2L] ACTIVE: the validity period and part number of the active database, in large font. [3L] SECOND: the pilot can press the 3L key to switch to the second database as the active database.",
          "[5L] CHG CODE · [6L] IDLE/PERF: it is only possible to modify these factors when the aircraft is on ground, after entering a valid change code.",
          "[4R] STORED: pilot-stored data. [5R] DELETE ALL: deletes all pilot-stored data, except data that is part of the active and secondary flight plans. [6R] STATUS/XLOAD: P/N STATUS and P/N XLOAD pages.",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "Cycling the database erases the primary and secondary flight plans, as well as the stored data. The flight crew must never do this in flight.",
    },
  },
  {
    comment: "SLIDE SIS-13.35: POSITION MONITOR and SELECTED NAVAIDS pages",
    eyebrow: EYEBROW,
    title: "13.35 Páginas POSITION MONITOR y SELECTED NAVAIDS",
    subtitle: "ATA 22 · POSITION MONITOR Page · SELECTED NAVAIDS Page",
    leftPct: 50,
    leftTitle: "POSITION MONITOR · SELECTED NAVAIDS",
    rightTitle: "DATA INDEX → POSITION MONITOR → SELECTED NAVAIDS",
    image: fig("pos_monitor"),
    imageAlt: "DATA INDEX page leading to the POSITION MONITOR, POSITION FROZEN, SELECTED NAVAIDS and GPS MONITOR pages",
    sourceRef: src("POSITION MONITOR Page / POSITION MONITOR and POSITION FROZEN Page / SELECTED NAVAIDS Page"),
    cards: [
      {
        heading: "POSITION MONITOR",
        bullets: [
          "Displays all the different positions that the FMGC has computed with the various available methods of navigation (the positions should be almost identical). Called up with the 1L key on the data index page.",
          "Lines 1–2 FMGC 1/FMGC 2: latitude and longitude, and the navigation method used (e.g. “3 IRS/DME/DME”). Line 3: position from selected NAVAIDs, GPS or GPIRS. Line 4 MIX IRS: weighted mean IRS position.",
          "Line 5 IRS 1,2,3: deviation in nautical miles of each IRS position from the onside FMGC position, and the IRS mode (INVAL, ALIGN, NAV or ATT). [6L] FREEZE/UNFREEZE · [6R] SEL NAVAIDS.",
        ],
      },
      {
        heading: "SELECTED NAVAIDS",
        bullets: [
          "Line 1: the NAVAID tuned for display purposes, and the tuning mode (AUTO, MAN, or RMP). Lines 2–3: the NAVAIDs tuned for the calculation of the FMGC position.",
          "[1R] to [4R] DESELECT: once deselected, the NAVAID can no longer be tuned manually, nor autotuned for the rest of the flight; cleared by CLR or upon transition to the done or preflight phase. [6L]: select or deselect the GPS for position computation. (Nota: en la figura del FCOM, SELECT *GPS aparece en [5L] y RETURN en [6L].)",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.36: IRS MONITOR and GPS MONITOR pages",
    eyebrow: EYEBROW,
    title: "13.36 Páginas IRS MONITOR y GPS MONITOR",
    subtitle: "ATA 22 · IRS MONITOR Page · GPS MONITOR Page",
    leftPct: 50,
    leftTitle: "IRS MONITOR · GPS MONITOR",
    rightTitle: "IRS MONITOR (NAV · ALIGN/ATT) · GPS MONITOR",
    image: fig("irs_gps_monitor"),
    imageAlt: "IRS MONITOR page with IRS in NAV and drift at destination, IRS in ALIGN or ATT with SET HDG, and GPS MONITOR page with GPS 1 and 2 data",
    sourceRef: src("IRS MONITOR Page / IRS 1 (2)(3) Page / GPS MONITOR Page"),
    cards: [
      {
        heading: "IRS MONITOR",
        bullets: [
          "[1L] to [3L] IRS 1(2)(3): the mode (NAV, ALIGN, ATT or INVAL), the average drift (upon transition to DONE phase), and the Time To NAV (if IRS in align). They give access to the IRS pages (position, true track and heading, wind, GPIRS position and accuracy, GS, magnetic heading).",
          "[1R] to [3R]: status message: CHECK C/B, DELAYED MAINT, ENTER HEADING, EXCESS MOTION, SYS BELOW -15 °.",
          "[5R] SET HDG: displayed if at least one IRS is in ATT mode; allows initialization of a heading.",
        ],
      },
      {
        heading: "GPS MONITOR",
        bullets: [
          "GPS 1 and 2 positions, true tracks, UTC, ground speeds, figures of merit and number of satellites tracked. GPS ALT is displayed for information purposes. It is not used by the FMGS.",
          "The absence of GPS data (dashes) indicates that the GPS source is not valid or that the GPS data is rejected by the ADIRS.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.37: CLOSEST AIRPORTS pages",
    eyebrow: EYEBROW,
    title: "13.37 Páginas CLOSEST AIRPORTS",
    subtitle: "ATA 22 · CLOSEST AIRPORTS Pages",
    leftPct: 50,
    leftTitle: "CLOSEST AIRPORTS PAGES",
    rightTitle: "CLOSEST AIRPORTS 1 · 2",
    image: fig("closest"),
    imageAlt: "CLOSEST AIRPORTS page 1 with bearing, distance and time, and page 2 with EFOB and effective wind, list frozen",
    sourceRef: src("CLOSEST AIRPORTS Pages"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The system automatically selects the closest 4 airports from the current aircraft position. A fifth one can be selected by the pilot. Page 1 displays the bearing, distance, and time to go to each airport; page 2 displays the EFOB and allows the crew to enter an effective wind to be flown to each airport. Page 1 is accessed with the 5L key from the DATA INDEX A page.",
      },
      {
        heading: "Key fields",
        bullets: [
          "TIME or UTC: computed using the current wind or a wind vector entered on page 2, and the speed according to the current mode (managed or selected). The time and the EFOB are only computed in cruise phase.",
          "EFF WIND: an anticipated headwind (-, H, HD) or tailwind (+, T, TL) along the bearing to the airport.",
          "[6L] FREEZE/UNFREEZE the list of four airports. [6R] EFOB/WIND gives access to page 2 and automatically freezes the list.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-13.38: EQUI-TIME POINT page",
    eyebrow: EYEBROW,
    title: "13.38 Página EQUI-TIME POINT",
    subtitle: "ATA 22 · EQUI-TIME POINT Page",
    leftPct: 50,
    leftTitle: "EQUI-TIME POINT PAGE",
    rightTitle: "EQUI-TIME POINT (NO REF · COMPUTED)",
    image: fig("etp"),
    imageAlt: "EQUI-TIME POINT page with no defaulted reference and with a computed equi-time point between two airports",
    sourceRef: src("EQUI-TIME POINT Page"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The pilot uses this page to require an equitime point computation between two different points (airport, NAVAID, runway, NDB or waypoint). This pseudo-waypoint (ETP) is displayed on the navigation display along the F-PLN. The page is accessed by pressing the 6L key from the DATA INDEX page.",
      },
      {
        heading: "Key fields",
        bullets: [
          "[1L] and [3L] A/C TO: reference waypoints 1 and 2 (origin and destination by default). [1R] and [3R]: bearing, distance and time from the aircraft's current position.",
          "[2L] and [4L] TRU WIND: the wind at the reference waypoint and the CRZ FL, used to locate the equitime point. If no entry is made, it reads zero.",
          "[2R]/[4R] ETP TO XXX · [5R] ETP LOCATION: next waypoint following the ETP · [6L]-[6R] A/C TO (ETP): distance and time to the equitime point.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "The assumptions for the equitime point computation include the cost index, speed managed (with SPD LIM), and winds. In case of engine-out, the EO LRC speed is considered.",
    },
  },
  // ── Práctica voluntaria (recurso externo) ───────────────────────────────
  {
    comment: "SLIDE SIS-13.39: Optional practice - external MCDU trainer",
    eyebrow: EYEBROW,
    title: "13.39 Práctica voluntaria: entrenador de MCDU en el navegador",
    subtitle: "Recurso externo · Práctica de la MCDU",
    leftPct: 50,
    leftTitle: "PRÁCTICA VOLUNTARIA",
    rightTitle: "MCDU",
    image: fig("mcdu"),
    imageAlt: "MCDU with its display and keyboard",
    sourceRef:
      "Source: FCOM A320 DSC-22_20-20-10-25 General (figure) · External practice link: SimTuts A320 MCDU Trainer (https://simtuts.com/mcdu-tutor), free, not company material",
    cards: [
      {
        heading: "Entrenador de MCDU (externo)",
        paragraph:
          '<a href="https://simtuts.com/mcdu-tutor" target="_blank" rel="noopener noreferrer" data-glossary-skip="true" class="font-bold text-[#1a80ff] underline">Abrir el entrenador de MCDU de SimTuts</a> (se abre en otra pestaña). Es gratuito, funciona en el navegador y no necesita registro ni instalación.',
      },
      {
        heading: "Cómo usarlo",
        bullets: [
          "Practica la navegación por las páginas vistas en esta lección: INIT A/B, F-PLN, revisiones laterales y verticales, PERF y PROG.",
          "Repite la secuencia de preparación del FMGS de SOP-03 antes de la sesión de simulador.",
        ],
      },
    ],
    alert: {
      level: "CAUTION",
      text: "Recurso externo de práctica, no material de la compañía. Si algo difiere del FCOM o del SOP, prevalecen el FCOM y el SOP.",
    },
  },
];

// Etapa 10 (4-dic-2026): vídeos propuestos en docs/mcc/17_PLAN_AMPLIACION_CONTENIDO.md, privados hasta la aprobación del HT.
const SIS_13_SLIDES = insertVideoSlides(SIS_13_BASE_SLIDES, [
  { after: "13.10", suffix: "b", title: "Vídeo: preparación del MCDU", video: { youtubeId: "DP8soiH_4jE", title: "A320 FMS - MCDU Preparation in 5 Minutes", channel: "FlyJV", durationSeconds: 425 } },
  { after: "13.38", suffix: "b", title: "Vídeo: mensajes del MCDU", video: { youtubeId: "yjj8YJkiLG8", title: "A320 MCDU Messages Explained: What They Mean & What To Do", channel: "Airbus Cockpit Coach", durationSeconds: 1022 } },
]);

export const MCC_SIS_13: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000206",
  course_id: MCC_COURSE_ID,
  title: "SIS-13. Uso del FMS: FMGS y MCDU",
  slug: "sis-13-fms-fmgs-mcdu",
  sequence_order: 30,
  lesson_order: 30,
  min_seconds: mccLessonMinSeconds(SIS_13_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_13_SLIDES),
};

export const SIS_13_SLIDE_COUNT = SIS_13_SLIDES.length;
