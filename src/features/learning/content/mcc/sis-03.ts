/**
 * SIS-03 — Sistema eléctrico.
 *
 * Reparto del 3-dic-2026: una lección por sistema. 3.1, 3.2, 3.5, 3.6, 3.10 y 3.13 son las diapositivas 2.1–2.6
 * de la antigua SIS-02, sin cambios de texto. Ampliación del 3-dic-2026 (3.3, 3.4, 3.7–3.9, 3.11, 3.12): fuentes en
 * tierra y MAINT BUS, baterías sin generadores y en tierra, panel EMER ELEC PWR (prueba del EMER GEN y GEN 1 LINE)
 * y lógica de los pulsadores BAT, IDG, GEN, APU GEN y BUS TIE.
 *
 * Alcance: Curso APS MCC — Airbus A320ceo CFM56-5B (simulador Entrol A32).
 * Fuente: FCOM 23MAR26 DSC-24 (Electrical), solo bloques ALL o del grupo de la variante de referencia.
 *
 * Criterio de redacción: a la derecha, la figura del propio FCOM (imagen incrustada, sin cabecera ni
 * marcas); a la izquierda, el texto FCOM literal en inglés que la explica.
 * Sin equipos opcionales: DC BUS Ent / TR Entertainment (IFE) tapados en los esquemas (scratch/mk_sis03_mask_ent.py),
 * sin COMMERCIAL pb ni galley pb en los recortes del panel, y sin in-seat power ni IFE en el texto del galley.
 * Criterio 4-dic: la tabla de 3.10 añade COMMERCIAL pb (opcional, la figura completa ya lo muestra); para que quepa, la
 * fila IDG se acorta (la protección y el aviso de los 3 s se quitan aquí; «guarded» sigue en 3.12).
 * Sin repetir: la generación de emergencia (RAT, EMER GEN, MAN ON y FAULT) está en SOP-12 y la configuración de humo
 * en SOP-13; aquí solo la arquitectura y las reconfiguraciones que esas lecciones no tratan.
 * Arquitectura: docs/mcc/08_ARQUITECTURA_PDP.md.
 */
import { MCC_MODULES, insertVideoSlides, joinSlides, mccLessonMinSeconds, type MccLesson, type MccSlideSpec } from "./slide-builder.ts";

const MCC_COURSE_ID = "a3200000-0000-0000-0000-000000000320";
const IMG_BASE = "https://www.blueteam.es/elearning/media/mcc/pdp";
const EYEBROW = "APS MCC · A320 · SIS-03";

/** Versión común de caché de las figuras FCOM de esta lección. */
const IMG_VERSION = 1795631001;
const fig = (name: string) => `${IMG_BASE}/fcom_a320_sis_${name}.webp?v=${IMG_VERSION}`;
const src = (sections: string) => `Source: FCOM A320 ${sections}`;

const SIS_03_BASE_SLIDES: MccSlideSpec[] = [
  // ── A. Eléctrico (ATA 24) ────────────────────────────────────────────────
  {
    comment: "SLIDE SIS-03.1: Electrical system general and generation",
    eyebrow: EYEBROW,
    title: "3.1 Sistema eléctrico: generalidades y generación",
    subtitle: "ATA 24 · Electrical",
    leftPct: 50,
    leftTitle: "GENERAL / GENERATION (DSC-24-10)",
    rightTitle: "ELECTRICAL SYSTEM SCHEMATIC",
    image: fig("elec_overview"),
    imageAlt: "Schematic of the electrical network: generators, AC and DC buses, transformer rectifiers and batteries",
    sourceRef: src("DSC-24-10-10 General / DSC-24-10-20 Generation of Electrical Power"),
    cards: [
      {
        heading: "General",
        paragraph:
          "The electrical power system consists of a three-phase 115/200 V 400 Hz constant-frequency AC system and a 28 V DC system.",
      },
      {
        heading: "AC generation",
        bullets: [
          "Two AC generators (GEN 1, GEN 2), one driven by each main engine through an integrated drive. Each generator can supply up to 90 KVA.",
          "A third generator (APU GEN) can replace either or both main engine generators at any time.",
          "The blue hydraulic circuit drives an emergency generator (5 KVA), if all main generators fail.",
        ],
      },
      {
        heading: "DC generation",
        bullets: [
          "TR 1 and TR 2 supply the aircraft's electrical system, with up to 200 A of DC current.",
          "The ESS TR can power the essential DC circuit from the emergency generator, or if TR 1 or TR 2 fails.",
          "Two main batteries, each with a normal capacity of 23 Ah, are permanently connected to the two hot buses.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.2: Normal configuration and priorities",
    eyebrow: EYEBROW,
    title: "3.2 Configuración normal y prioridades",
    subtitle: "ATA 24 · Normal Configuration",
    leftPct: 45,
    leftTitle: "OPERATIONS (DSC-24-10-30)",
    rightTitle: "ELEC PAGE · NORMAL IN FLIGHT",
    image: fig("elec_normal_flight"),
    imageAlt: "ELEC system page in the normal in-flight configuration, both engine generators supplying",
    sourceRef: src("DSC-24-10-30-10 General / DSC-24-10-30-20 Normal Configuration"),
    cards: [
      {
        heading: "General",
        bullets: [
          "GEN 1 and 2 when operating have priority over the APU generator and over external power.",
          "External power has priority over the APU generator when the EXT PWR pb switch is ON.",
          "The APU generator or external power can supply the entire network.",
          "The generators cannot be connected in parallel.",
        ],
      },
      {
        heading: "In flight",
        bullets: [
          "Each engine-driven generator supplies its associated AC BUS (1 and 2) via its generator line contactor (GLC 1 and GLC 2).",
          "AC BUS 1 normally supplies the AC ESS BUS via a contactor.",
          "TR 1 normally supplies DC BUS 1, DC BAT BUS, and DC ESS BUS. TR 2 normally supplies DC BUS 2.",
          "The two batteries are connected to the DC BAT BUS, if they need charging.",
        ],
      },
      {
        heading: "On ground",
        paragraph: "Either the APU generator, or external power, may supply the complete system.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.3: On ground - APU generator and external power",
    eyebrow: EYEBROW,
    title: "3.3 En tierra: APU GEN y alimentación exterior",
    subtitle: "ATA 24 · On Ground",
    leftPct: 55,
    leftTitle: "APU GEN / EXT PWR (DSC-24-10-20 / DSC-24-20)",
    rightTitle: "ELEC PAGE · ON GROUND",
    image: fig("elec_ground_sources"),
    imageAlt: "ELEC page on ground in three cases: external power only, APU GEN with GEN 2, and APU GEN only",
    sourceRef: src("DSC-24-10-20 AC Generators / DSC-24-20 Overhead Panel (EXT PWR pb, GALLEY pb)"),
    cards: [
      {
        heading: "External power",
        paragraph: "A ground power connector near the nosewheel allows ground power to be supplied to all busbars.",
      },
      {
        heading: "EXT PWR pb",
        bullets: [
          "AVAIL: external power is plugged in, and external power parameters are normal.",
          "The ON light stays on, even when the engine generators supply the aircraft.",
        ],
      },
      {
        heading: "GALLEY pb · the main galley is automatically shed",
        bullets: [
          "In flight: When only one generator is operating.",
          "On ground: When only one engine generator is operating. (All galleys are available when the APU GEN or EXT PWR is supplying power.)",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.4: Ground servicing - MAINT BUS and external power panel",
    eyebrow: EYEBROW,
    title: "3.4 Servicio en tierra: MAINT BUS",
    subtitle: "ATA 24 · On Ground",
    leftPct: 55,
    leftTitle: "ON GROUND / FORWARD CABIN / EXTERNAL POWER PANEL",
    rightTitle: "AC AND DC GND/FLT BUSES",
    image: fig("elec_maint_bus"),
    imageAlt: "External power supplying the AC and DC GND/FLT buses through TR 2 when MAINT BUS is on",
    sourceRef: src("DSC-24-10-30-20 On Ground / DSC-24-20 External Power Panel / Forward Cabin"),
    cards: [
      {
        heading: "On ground",
        paragraph:
          "On ground, when only ground services are required, external power can supply the AC and DC GND/FLT BUSES directly without supplying the entire aircraft network. Personnel select this configuration with the MAINT BUS switch in the forward entrance area.",
      },
      {
        heading: "Forward cabin · MAINT BUS SW",
        paragraph:
          "This switch allows personnel to energize electrical circuits for ground servicing without energizing the entire aircraft electrical system.",
      },
      {
        heading: "External power panel",
        bullets: [
          "EXT PWR NOT IN USE: this white light comes on to inform ground personnel that the ground power unit is not supplying the aircraft network and can be removed.",
          "EXT PWR AVAIL: this amber light comes on to indicate that external power is available and the voltage is correct.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.5: Failure of one engine generator and of AC BUS 1",
    eyebrow: EYEBROW,
    title: "3.5 Fallo de un generador y de AC BUS 1",
    subtitle: "ATA 24 · Abnormal Configurations",
    leftPct: 45,
    leftTitle: "ABNORMAL CONFIGURATIONS (DSC-24-10-30-30)",
    rightTitle: "ELEC PAGE · GEN 1 FAILED",
    image: fig("elec_gen_failure"),
    imageAlt: "ELEC system page with GEN 1 off and GEN 2 supplying both AC buses, galley shed",
    sourceRef: src("DSC-24-10-30-30 Failure of One Engine Generator / Failure of AC BUS 1"),
    cards: [
      {
        heading: "Failure of one engine generator",
        bullets: [
          "The system automatically replaces the failed generator, with the APU GEN, if available, or other engine generator.",
          "Part of the galley load is automatically shed.",
        ],
      },
      {
        heading: "Failure of AC BUS 1",
        bullets: [
          "AC BUS 2 can supply AC ESS BUS, and ESS TR can supply DC ESS BUS, both via the AC ESS FEED pb.",
          "DC BUS 2 supplies DC BUS 1 and DC BAT BUS automatically after 5 s.",
        ],
      },
      {
        heading: "BUS TIE pb · AUTO",
        bullets: [
          "One contactor is closed, when one engine generator supplies the associated AC BUS, and the APU generator, or external power supplies the other side.",
          "Both contactors are closed during single-engine operation, or operation on the APU generator, or external power supply.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "One engine generator can supply the entire network.",
    },
  },
  {
    comment: "SLIDE SIS-03.6: TR failures and batteries only",
    eyebrow: EYEBROW,
    title: "3.6 Fallo de TR y vuelo con solo baterías",
    subtitle: "ATA 24 · Abnormal Configurations",
    leftPct: 50,
    leftTitle: "ABNORMAL CONFIGURATIONS (DSC-24-10-30-30)",
    rightTitle: "ELEC PAGE · TR 1 FAILED",
    image: fig("elec_tr_failure"),
    imageAlt: "ELEC system page with TR 1 at 0 V and the ESS TR supplying the DC ESS BUS",
    sourceRef: src("DSC-24-10-30-30 Failure of One TR / Failure of TR 1 and TR 2 / DSC-24-10-20 Static Inverter"),
    cards: [
      {
        heading: "Failure of one TR",
        bullets: [
          "The contactor of each TR opens automatically, in case of overheat or minimum current.",
          "The other TR automatically replaces the faulty one. The ESS TR supplies the DC ESS BUS.",
        ],
      },
      {
        heading: "Failure of TR 1 and TR 2",
        paragraph:
          "If TR 1 and TR 2 are lost, DC BUS 1, DC BUS 2, and DC BAT BUS are lost. The DC ESS BUS is supplied by the ESS TR.",
      },
      {
        heading: "Batteries only (static inverter)",
        bullets: [
          "When the aircraft speed is above 50 kt, the inverter is automatically activated, if only the batteries are supplying electrical power to the aircraft, regardless of the BAT 1 and BAT 2 pushbutton positions.",
          "When the aircraft speed is below 50 kt, the inverter is activated, if only the batteries are supplying electrical power to the aircraft, and both BAT 1 and BAT 2 pushbuttons are on.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.7: Flight with batteries only - essential network",
    eyebrow: EYEBROW,
    title: "3.7 Sin generadores: las baterías alimentan la red esencial",
    subtitle: "ATA 24 · Flight with Batteries Only",
    leftPct: 55,
    leftTitle: "BATTERIES / AC ESS FEED / C/Bs (DSC-24)",
    rightTitle: "FLIGHT WITH BATTERIES ONLY",
    image: fig("elec_flight_batteries"),
    imageAlt: "Electrical network in flight with batteries only: static inverter, AC ESS BUS and DC ESS BUS supplied",
    sourceRef: src("DSC-24-10-30-30 Flight with Batteries Only / DSC-24-20 BAT pb-sw, AC ESS FEED pb / DSC-24-10-20 Circuit Breakers"),
    cards: [
      {
        heading: "If AC BUS 1 and 2 are not energized and the EMER GEN is not supplying",
        bullets: [
          "Battery 1 supplies the AC STAT INV BUS, and, if speed is greater than 50 kt, the AC ESS BUS.",
          "Battery 2 supplies the DC ESS BUS.",
        ],
      },
      {
        heading: "AC ESS FEED pb · FAULT",
        paragraph:
          "The FAULT light comes on, when the AC ESS BUS is not electrically-supplied. In case of a total loss of the main generators, the AC ESS BUS is automatically supplied by the emergency generator, or by the static inverter, if the emergency generator is not available.",
      },
      {
        heading: "Circuit breakers (C/Bs)",
        bullets: [
          "Monitored (green): When out for more than 1 min, the C/B TRIPPED warning is triggered on the ECAM. Non-monitored (black).",
          "There are yellow rings on the C/B's, which must be pulled when flying on batteries only.",
          "The Wing Tip Brake (WTB) C/Bs have red caps on them to prevent them from being reset.",
        ],
      },
    ],
    alert: {
      level: "NOTE",
      text: "In normal configuration the batteries are disconnected most of the time.",
    },
  },
  {
    comment: "SLIDE SIS-03.8: On ground with batteries only",
    eyebrow: EYEBROW,
    title: "3.8 En tierra solo con baterías",
    subtitle: "ATA 24 · On Ground, Batteries Only (Speed < 50 kt)",
    leftPct: 55,
    leftTitle: "EMERGENCY NETWORK ON GROUND / BATTERY CUT-OFF",
    rightTitle: "ON GROUND, BATTERIES ONLY (SPEED < 50 KT)",
    image: fig("elec_ground_batteries"),
    imageAlt: "Electrical network on ground with batteries only below 50 kt: DC BAT BUS supplied, AC ESS BUS shed",
    sourceRef: src("DSC-24-10-30-30 Emergency Generation after Loss of All Main Generators / On Ground, Batteries Only / DSC-24-20 BAT pb-sw"),
    cards: [
      {
        heading: "When the aircraft is on ground",
        bullets: [
          "Below 100 kt, DC BAT BUS is automatically connected to the batteries.",
          "Below 50 kt, AC ESS BUS is automatically shed, leading to the loss of all display units.",
          "On ground, if only the batteries are powering the emergency generation network, APU start is only available when the speed is below 100 kt.",
        ],
      },
      {
        heading: "Battery automatic cut-off (parking)",
        paragraph:
          "A battery automatic cut-off logic prevents the batteries from discharging completely when the aircraft is on the ground (parking). Automatic battery contactors open when: the aircraft is on the ground, the BAT pb switches are at AUTO, the main power supply (EXT PWR + GEN) is cut off, battery voltage is low. The flight crew can reset the contactors by switching the BAT pb-sw to OFF then to AUTO.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.9: EMER ELEC PWR panel - EMER GEN TEST and GEN 1 LINE",
    eyebrow: EYEBROW,
    title: "3.9 Panel EMER ELEC PWR: prueba del EMER GEN y GEN 1 LINE",
    subtitle: "ATA 24 · Overhead Panel (Cont'd)",
    leftPct: 55,
    leftTitle: "EMER GEN / EMER ELEC PWR PANEL (DSC-24)",
    rightTitle: "EMER ELEC PWR PANEL",
    image: fig("elec_emer_elec_pwr"),
    imageAlt: "EMER ELEC PWR panel: EMER GEN TEST, GEN 1 LINE, RAT and EMER GEN FAULT light and MAN ON pushbutton",
    sourceRef: src("DSC-24-10-20 AC Generators (Emergency Generator) / DSC-24-20 Overhead Panel (Cont'd)"),
    cards: [
      {
        heading: "Emergency generator control unit",
        paragraph:
          "A Generator Control Unit (GCU) keeps the emergency generator at a constant speed, controls the generator's output voltage, protects the network by controlling the emergency generator line contactor, and controls the emergency generator start-up.",
      },
      {
        heading: "(3) EMER GEN TEST pb (guarded) · pressed and held",
        bullets: [
          "If AC NORMAL BUSES are supplied: the EMER GEN is driven hydraulically if the blue electric pump is running. The AC ESS BUS and the DC ESS BUS are connected to the emergency generator. (The DC ESS SHED and AC ESS SHED buses are not powered.) ECAM displays the ELEC page automatically (only on the ground).",
          "If only the batteries supply the aircraft: the static inverter powers the AC ESS BUS.",
        ],
      },
      {
        heading: "(4) GEN 1 LINE pb-sw · OFF",
        paragraph:
          "GEN 1 line contactor opens. The AC BUS 1 channel is supplied from GEN 2 through bus tie contactors. This is used for smoked drill.",
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.10: ELEC overhead panel",
    eyebrow: EYEBROW,
    title: "3.10 Panel ELEC del techo",
    subtitle: "ATA 24 · Controls and Indicators",
    leftPct: 45,
    leftTitle: "OVERHEAD PANEL (DSC-24-20)",
    rightTitle: "ELEC PANEL (35VU)",
    image: fig("elec_overhead"),
    imageAlt: "ELEC overhead panel with battery indications, IDG, GEN, APU GEN, BUS TIE, EXT PWR and AC ESS FEED pushbuttons",
    sourceRef: src("DSC-24-20 Overhead Panel"),
    cards: [],
    table: {
      headers: ["Control", "Function"],
      rows: [
        ["BAT 1(2) pb-sw", "Controls the operation of the corresponding battery charge limiter."],
        ["IDG 1(2) pb-sw", "Disconnects the IDG: only maintenance can reconnect it."],
        ["GEN 1(2) pb-sw", "The generator field is energized and the line contactor closes if electrical parameters are normal."],
        ["APU GEN pb-sw", "The line contactor closes if parameters are normal and the EXT PWR line contactor is open."],
        ["BUS TIE pb", "The bus tie contactors automatically open or close to maintain power supply to both AC BUS 1 and 2."],
        ["AC ESS FEED pb", "Normal: AC ESS BUS supplied by AC BUS 1. ALTN: supplied by AC BUS 2."],
        ["GALLEY / GALY & CAB pb", "FAULT: the load on any generator is more than 100 % of rated output."],
        ["EXT PWR pb", "When pressed, the external power line contactor closes."],
        ["COMMERCIAL pb", "(Opcional) OFF: switches off all commercial loads."],
      ],
    },
  },
  {
    comment: "SLIDE SIS-03.11: BAT pushbuttons - battery connection",
    eyebrow: EYEBROW,
    title: "3.11 Pulsadores BAT: cuándo se conectan las baterías",
    subtitle: "ATA 24 · Controls and Indicators",
    leftPct: 55,
    leftTitle: "BAT 1(2) pb-sw (DSC-24-20)",
    rightTitle: "BAT 1(2) IND. AND BAT 1(2) PB-SW",
    image: fig("elec_overhead_bat"),
    imageAlt: "Battery voltage indications and BAT 1 and BAT 2 pushbuttons on the ELEC overhead panel",
    sourceRef: src("DSC-24-20 Overhead Panel (BAT 1(2) IND., BAT 1(2) pb-sw)"),
    cards: [
      {
        heading: "AUTO",
        paragraph:
          "The battery charge limiter controls automatically the connection and the disconnection of the corresponding battery to the DC BAT BUS (3 PP) by closing and opening of the battery line contactor. The batteries are connected to the DC BAT BUS in the following cases:",
        bullets: [
          "APU starting (MASTER SW pb-sw at ON and N less than 95 %). The connection is limited to 3 min when the emergency generator is running.",
          "Battery voltage below 26.5 V (battery charge). The charging cycle ends when battery charge current goes below 4 A. On ground, immediately. In flight, after a time delay of 30 min.",
          "Loss of AC BUS 1 and 2 when below 100 kt (EMER GEN not supplying).",
        ],
      },
      {
        heading: "OFF / FAULT",
        bullets: [
          "OFF: the battery charge limiter is not operating: the battery line contactor is open. The DC BAT BUS is supplied. Hot buses remain supplied.",
          "FAULT: the battery charge limiter is in fault. It is accompanied by an ECAM alert, when the charging current for the corresponding battery is outside limits. In this case the battery contactor opens.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.12: IDG, GEN and APU GEN pushbuttons",
    eyebrow: EYEBROW,
    title: "3.12 IDG, GEN y APU GEN: lógica y avisos FAULT",
    subtitle: "ATA 24 · Controls and Indicators",
    leftPct: 58,
    leftTitle: "GCU / OVERHEAD PANEL (DSC-24-10-20 / DSC-24-20)",
    rightTitle: "GEN, IDG AND APU GEN",
    image: fig("elec_overhead_gen"),
    imageAlt: "ELEC overhead panel with the APU GEN, BUS TIE, EXT PWR, AC ESS FEED, GEN 2 and IDG 2 pushbuttons",
    sourceRef: src("DSC-24-10-20 AC Generators / DSC-24-20 Overhead Panel (IDG, GEN, APU GEN)"),
    cards: [
      {
        heading: "Generator Control Units (GCU)",
        paragraph:
          "Two GCUs control the output of their respective generator: they control the frequency and voltage of the generator output, and protect the network by controlling the associated generator line contactor.",
      },
      {
        heading: "IDG 1(2) pb-sw (guarded)",
        bullets: [
          "CAUTION: Disconnect the IDG only when the engine is running or windmilling. If not, the IDG will be damaged when starting the engine.",
          "FAULT: IDG oil outlet overheats (above 180 °C), or IDG oil pressure is low (inhibited at low engine speed: N2 below 14 %). It extinguishes when the IDG is disconnected.",
          "An automatic thermal disconnection of the IDG will occur if the temperature reaches 200 °C.",
        ],
      },
      {
        heading: "GEN 1(2) and APU GEN pb-sw · FAULT",
        bullets: [
          "The associated generator control unit (GCU) trips it. If a differential fault trips the protection, reset action has no effect after two attempts.",
          "Opening of the line contactor (except if the GEN pb-sw is selected OFF).",
          "The APU GEN FAULT light is inhibited when APU speed is too low, or the APU GEN line contactor opens after EXT PWR or ENG GEN takes over.",
        ],
      },
    ],
  },
  {
    comment: "SLIDE SIS-03.13: ECAM ELEC page",
    eyebrow: EYEBROW,
    title: "3.13 Página ECAM ELEC",
    subtitle: "ATA 24 · ECAM ELEC Page",
    leftPct: 50,
    leftTitle: "ECAM ELEC PAGE (DSC-24-20)",
    rightTitle: "ECAM ELEC PAGE",
    image: fig("ecam_elec"),
    imageAlt: "ECAM ELEC page with numbered callouts for batteries, buses, TRs, EMER GEN, generators and IDGs",
    sourceRef: src("DSC-24-20 ECAM ELEC Page"),
    cards: [],
    table: {
      headers: ["Callout · Indication", "Abnormal / threshold"],
      rows: [
        ["(1)-(2) BAT 1(2) & current", "Voltage < 25 V or > 31 V; discharge current > 5 A."],
        ["(3) DC BAT", "Voltage ≤ 25 V."],
        ["(4) Bus bars", "Bus bar not powered. SHED appears when AC or DC SHED ESS BUS is shed."],
        ["(5)-(6) TR 1(2) & ESS TR", "Voltage < 25 V or > 31 V; current ≤ 5 A; ESS TR contactor open."],
        ["(7) EMER GEN", "Voltage < 110 V or > 120 V; frequency < 390 Hz or > 410 Hz."],
        ["(8)-(9) GEN 1(2) & APU GEN", "Load > 100 %; voltage < 110 V or > 120 V; frequency < 390 Hz or > 410 Hz."],
        ["(10) EXT PWR", "Voltage < 110 V or > 120 V; frequency < 390 Hz or > 410 Hz."],
        ["(11) IDG 1(2)", "Oil outlet temp > 147 °C (pulsing advisory) or > 180 °C (OVHT); LO PR; DISC."],
        ["(12) GALLEY SHED", "GALLEY pb-sw OFF, or main galleys shed (1 gen in flight, or 1 eng gen on ground)."],
      ],
    },
  },
];

// Etapa 9 (3-dic-2026): vídeos propuestos en docs/mcc/18_VIDEOS_ETAPA9.md, privados hasta la aprobación del HT.
const SIS_03_SLIDES = insertVideoSlides(SIS_03_BASE_SLIDES, [
  { after: "3.2", suffix: "b", title: "Vídeo: el sistema eléctrico", video: { youtubeId: "951U1CnyXpo", title: "A320 - Electrical", channel: "Planes Over Head (POH)", durationSeconds: 801 } },
]);

export const MCC_SIS_03: MccLesson = {
  id: "a3200000-0000-0000-0000-000000000202",
  course_id: MCC_COURSE_ID,
  title: "SIS-03. Sistema eléctrico",
  slug: "sis-03-electrico",
  sequence_order: 20,
  lesson_order: 20,
  min_seconds: mccLessonMinSeconds(SIS_03_SLIDES),
  module_title: MCC_MODULES.SYSTEMS,
  content_html: joinSlides(SIS_03_SLIDES),
};

export const SIS_03_SLIDE_COUNT = SIS_03_SLIDES.length;
