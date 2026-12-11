import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  isVideoSlideHtml,
  mccNarrationText,
  mccNarrationUrl,
  mccSlideId,
  readSlideNarration,
  speakableText,
} from "./mcc/narration";
import { MCC_NARRATION } from "./mcc/narration-manifest";

import { MCC_CRM_LESSONS, MCC_EOA_LESSONS, MCC_LESSONS, MCC_PDP_LESSONS, clampLeftPct } from "./mcc-course-data";
import {
  MCC_MODULES,
  MCC_SECONDS_PER_SLIDE,
  buildMccSlide,
  mccLessonMinSeconds,
  mccBlockTargetSeconds,
  mccMinSeconds,
  mccVideoSeconds,
  youtubeEmbedUrl,
} from "./mcc/slide-builder";
import { sanitizeLessonHtml } from "../domain/sanitize-html";
import { INT_01_SLIDE_COUNT, MCC_INT_01 } from "./mcc/int-01";
import { INT_02_SLIDE_COUNT, MCC_INT_02 } from "./mcc/int-02";
import { INT_03_SLIDE_COUNT, MCC_INT_03 } from "./mcc/int-03";
import { MCC_SOP_01, SOP_01_SLIDE_COUNT } from "./mcc/sop-01";
import { MCC_SOP_02, SOP_02_SLIDE_COUNT } from "./mcc/sop-02";
import { MCC_SOP_03, SOP_03_SLIDE_COUNT } from "./mcc/sop-03";
import { MCC_SOP_04, SOP_04_SLIDE_COUNT } from "./mcc/sop-04";
import { MCC_SOP_05, SOP_05_SLIDE_COUNT } from "./mcc/sop-05";
import { MCC_SOP_06, SOP_06_SLIDE_COUNT } from "./mcc/sop-06";
import { MCC_SOP_07, SOP_07_SLIDE_COUNT } from "./mcc/sop-07";
import { MCC_SOP_08, SOP_08_SLIDE_COUNT } from "./mcc/sop-08";
import { MCC_SOP_09, SOP_09_SLIDE_COUNT } from "./mcc/sop-09";
import { MCC_SOP_10, SOP_10_SLIDE_COUNT } from "./mcc/sop-10";
import { MCC_SOP_11, SOP_11_SLIDE_COUNT } from "./mcc/sop-11";
import { MCC_SOP_12, SOP_12_SLIDE_COUNT } from "./mcc/sop-12";
import { MCC_SOP_13, SOP_13_SLIDE_COUNT } from "./mcc/sop-13";
import { MCC_SOP_14, SOP_14_SLIDE_COUNT } from "./mcc/sop-14";
import { MCC_SIS_01, SIS_01_SLIDE_COUNT } from "./mcc/sis-01";
import { MCC_SIS_02, SIS_02_SLIDE_COUNT } from "./mcc/sis-02";
import { MCC_SIS_03, SIS_03_SLIDE_COUNT } from "./mcc/sis-03";
import { MCC_SIS_04, SIS_04_SLIDE_COUNT } from "./mcc/sis-04";
import { MCC_SIS_05, SIS_05_SLIDE_COUNT } from "./mcc/sis-05";
import { MCC_SIS_06, SIS_06_SLIDE_COUNT } from "./mcc/sis-06";
import { MCC_SIS_07, SIS_07_SLIDE_COUNT } from "./mcc/sis-07";
import { MCC_SIS_08, SIS_08_SLIDE_COUNT } from "./mcc/sis-08";
import { MCC_SIS_09, SIS_09_SLIDE_COUNT } from "./mcc/sis-09";
import { MCC_SIS_10, SIS_10_SLIDE_COUNT } from "./mcc/sis-10";
import { MCC_SIS_11, SIS_11_SLIDE_COUNT } from "./mcc/sis-11";
import { MCC_SIS_12, SIS_12_SLIDE_COUNT } from "./mcc/sis-12";
import { MCC_SIS_13, SIS_13_SLIDE_COUNT } from "./mcc/sis-13";
import { MCC_VAAF_T1, VAAF_T1_SLIDE_COUNT } from "./mcc/vaaf-t1";
import { MCC_VAAF_T2, VAAF_T2_SLIDE_COUNT } from "./mcc/vaaf-t2";
import { MCC_VAAF_T3, VAAF_T3_SLIDE_COUNT } from "./mcc/vaaf-t3";
import { MCC_VAAF_T4, VAAF_T4_SLIDE_COUNT } from "./mcc/vaaf-t4";
import { MCC_VAAF_T5, VAAF_T5_SLIDE_COUNT } from "./mcc/vaaf-t5";
import { MCC_VAAF_T6, VAAF_T6_SLIDE_COUNT } from "./mcc/vaaf-t6";
import { CRM_01_SLIDE_COUNT, MCC_CRM_01 } from "./mcc/crm-01";
import { CRM_02_SLIDE_COUNT, MCC_CRM_02 } from "./mcc/crm-02";
import { CRM_03_SLIDE_COUNT, MCC_CRM_03 } from "./mcc/crm-03";
import { CRM_04_SLIDE_COUNT, MCC_CRM_04 } from "./mcc/crm-04";
import { CRM_05_SLIDE_COUNT, MCC_CRM_05 } from "./mcc/crm-05";
import { CRM_06_SLIDE_COUNT, MCC_CRM_06 } from "./mcc/crm-06";
import { CRM_07_SLIDE_COUNT, MCC_CRM_07 } from "./mcc/crm-07";
import { CRM_08_SLIDE_COUNT, MCC_CRM_08 } from "./mcc/crm-08";
import { CRM_09_SLIDE_COUNT, MCC_CRM_09 } from "./mcc/crm-09";
import { CRM_10_SLIDE_COUNT, MCC_CRM_10 } from "./mcc/crm-10";
import { CRM_11_SLIDE_COUNT, MCC_CRM_11 } from "./mcc/crm-11";
import { CRM_12_SLIDE_COUNT, MCC_CRM_12 } from "./mcc/crm-12";
import { CRM_13_SLIDE_COUNT, MCC_CRM_13 } from "./mcc/crm-13";
import { CRM_14_SLIDE_COUNT, MCC_CRM_14 } from "./mcc/crm-14";


describe("clampLeftPct", () => {
  it("defaults to a 50/50 split", () => {
    expect(clampLeftPct()).toBe(50);
  });

  it("uses the same 15–85 range as the lesson editor", () => {
    expect(clampLeftPct(60)).toBe(60);
    expect(clampLeftPct(5)).toBe(15);
    expect(clampLeftPct(95)).toBe(85);
    expect(clampLeftPct(62.4)).toBe(62);
  });
});

describe("MCC lessons", () => {
  it("keep the 50/50 grid for slides without leftPct", () => {
    const html = buildMccSlide({
      comment: "SLIDE 1.1: Default split test",
      eyebrow: "APS MCC · A320",
      title: "1.1 Test Slide",
      subtitle: "Default Grid",
      leftTitle: "LEFT",
      rightTitle: "RIGHT",
      image: "https://www.blueteam.es/elearning/media/mcc/pdp/x.webp",
      sourceRef: "Source: test",
      cards: [],
    });
    expect(html).toContain('data-left-pct="50"');
    expect(html).toContain("grid-template-columns: minmax(0px, 50fr) minmax(0px, 50fr) !important;");
    expect(html).not.toContain("undefined");
  });

  it("never shows a registration or the airline name in any lesson (text, alt texts or source comments)", () => {
    for (const lesson of MCC_LESSONS) {
      const htmlNoUrls = lesson.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
      expect(htmlNoUrls, lesson.slug).not.toMatch(/\bEC-[A-Z]{3}\b/i);
      expect(htmlNoUrls, lesson.slug).not.toMatch(/\biberia\b|\bIB ?EXPRESS\b|\bIBS\b|\bvueling\b/i);
      expect(`${lesson.title} ${lesson.slug}`, lesson.slug).not.toMatch(/\bEC-[A-Z]{3}\b|\biberia\b|\bIBS\b/i);
    }
  });

  it("expose the 36 PDP lessons plus the CRM block in continuous module order without legacy archive lessons", () => {
    // Mismas lecciones y orden; solo cambia min_seconds (ritmo proporcional del Anexo 10).
    const strip = ({ min_seconds: _m, ...rest }: (typeof MCC_LESSONS)[number]) => rest;
    expect(MCC_LESSONS.map(strip)).toEqual([...MCC_PDP_LESSONS, ...MCC_CRM_LESSONS, ...MCC_EOA_LESSONS].map(strip));
    expect(MCC_PDP_LESSONS).toHaveLength(36);
    const orders = MCC_LESSONS.map((l) => l.sequence_order);
    expect(orders).toEqual(Array.from({ length: MCC_LESSONS.length }, (_, i) => i + 1));
    expect(Math.max(...MCC_PDP_LESSONS.map((l) => l.sequence_order))).toBe(36);
    expect(MCC_SOP_02.sequence_order).toBe(MCC_SOP_01.sequence_order + 1);
    expect(
      [
        MCC_INT_01,
        MCC_INT_02,
        MCC_INT_03,
      ].every((l) => l.module_title === MCC_MODULES.INTRO),
    ).toBe(true);
    expect(
      [
        MCC_SOP_01,
        MCC_SOP_02,
        MCC_SOP_03,
        MCC_SOP_04,
        MCC_SOP_05,
        MCC_SOP_06,
        MCC_SOP_07,
        MCC_SOP_08,
        MCC_SOP_09,
        MCC_SOP_10,
      ].every((l) => l.module_title === MCC_MODULES.NORMAL_SOP),
    ).toBe(true);
    expect(
      [MCC_SOP_11, MCC_SOP_12, MCC_SOP_13, MCC_SOP_14].every(
        (l) => l.module_title === MCC_MODULES.ABNORMAL_SOP,
      ),
    ).toBe(true);
    expect(MCC_SIS_01.module_title).toBe(MCC_MODULES.SYSTEMS);
    expect(MCC_SIS_02.module_title).toBe(MCC_MODULES.SYSTEMS);
    expect(new Set(MCC_LESSONS.map((l) => l.id)).size).toBe(MCC_LESSONS.length);
    expect(new Set(MCC_LESSONS.map((l) => l.sequence_order)).size).toBe(MCC_LESSONS.length);
  });
});

/** Segundos de vídeo y número de diapositivas con vídeo de una lección ya construida. */
const lessonVideoSeconds = (html: string) =>
  [...html.matchAll(/data-video-seconds="(\d+)"/g)].reduce((s, m) => s + Number(m[1]), 0);
const lessonVideoCount = (html: string) => (html.match(/<iframe /g) ?? []).length;

describe("MCC video embeds", () => {
  const video = { youtubeId: "abcDEF123_-", title: 'Briefing "demo"', channel: "Canal de prueba", durationSeconds: 245, start: 30 };
  const spec = {
    comment: "SLIDE TEST.1: video",
    eyebrow: "E",
    title: "T",
    subtitle: "S",
    leftTitle: "L",
    rightTitle: "R",
    image: "https://www.blueteam.es/elearning/media/mcc/pdp/x.webp",
    sourceRef: "Source: test",
    cards: [],
    video,
  };

  it("renders a privacy-enhanced YouTube iframe instead of the image", () => {
    const html = buildMccSlide(spec);
    expect(html).toContain('src="https://www.youtube-nocookie.com/embed/abcDEF123_-?rel=0&enablejsapi=1&start=30"');
    expect(html).toContain('referrerpolicy="strict-origin-when-cross-origin"');
    expect(html).toContain('data-video-seconds="245"');
    expect(html).toContain('title="Briefing &quot;demo&quot;"');
    expect(html).toContain('data-glossary-skip="true">Video: Canal de prueba (YouTube)</p>');
    expect(html).not.toContain("<img ");

    const escaped = buildMccSlide({ ...spec, video: { ...video, channel: "A&B <Channel>" } });
    expect(escaped).toContain("Video: A&amp;B &lt;Channel> (YouTube)");
  });

  it("survives the lesson HTML sanitizer", () => {
    const clean = sanitizeLessonHtml(buildMccSlide(spec));
    expect(clean).toContain("<iframe");
    expect(clean).toContain("youtube-nocookie.com/embed/abcDEF123_-?rel=0&enablejsapi=1&start=30");
  });

  it("embeds the proposed videos (pending HT approval) in their lessons, privacy-enhanced", () => {
    const expected: [string, string][] = [
      [MCC_INT_02.content_html, "DquDO2RRyoo"],
      [MCC_INT_02.content_html, "csprlxip1WE"],
      [MCC_INT_02.content_html, "pNL1h9BRTVk"],
      [MCC_INT_02.content_html, "Q9RNqbDEb0A"],
      // Anormales (30-nov-2026)
      ...["7LItvhSOitU", "_3s9P7On55Y", "VkWHrJIrC1U", "O8sNLe1yH4c", "-yDnbXFrEio", "nKk9lbytQlg", "rh68T6Qyuck", "zMdgieZa-pE", "w3fGEWaNzFc", "g8eLDJVQkUE"].map(
        (id): [string, string] => [MCC_SOP_12.content_html, id],
      ),
      ...["mSoTZo6WgvA", "d1NmOKplQCE", "jgQunsKRLlY", "oI_LMAAe2yQ", "WzVKjd46U_w"].map(
        (id): [string, string] => [MCC_SOP_13.content_html, id],
      ),
      ...["0LmVp6LCW8o", "vPdY8CMpsNo", "Z-ptBJD326M"].map((id): [string, string] => [MCC_SOP_14.content_html, id]),
      ...["LJMR32VH1Jw", "Fb1jpRvIlIU"].map((id): [string, string] => [MCC_SOP_10.content_html, id]),
      ...["WfErm0rvCXA", "Q74yiAStZ2o"].map((id): [string, string] => [MCC_SIS_08.content_html, id]),
      [MCC_SOP_11.content_html, "1YhNBeTBr5U"],
      [MCC_INT_03.content_html, "fxlJtiAfk0E"],
      [MCC_SOP_11.content_html, "8aFtIpZGKFA"],
      [MCC_SOP_13.content_html, "jrDFrrhvnKw"],
    ];
    for (const [html, id] of expected) {
      expect(html).toContain(`https://www.youtube-nocookie.com/embed/${id}?rel=0`);
    }
    const all = MCC_PDP_LESSONS.map((l) => l.content_html).join("\n");
    expect(lessonVideoCount(all)).toBeGreaterThanOrEqual(expected.length);
    expect(all).not.toContain("www.youtube.com/embed");
    // Pasaron a ser solo para miembros de pago del canal (1-dic-2026): nadie puede verlos.
    for (const id of ["cIXeIzDwNW4", "WbfPZckhbUY"]) expect(all).not.toContain(id);
  });

  it("rejects invalid IDs or negative starts and adds the video time to the lesson time", () => {
    expect(() => youtubeEmbedUrl({ ...video, youtubeId: "https://youtu.be/x" })).toThrow();
    expect(() => youtubeEmbedUrl({ ...video, start: -5 })).toThrow();
    expect(mccVideoSeconds([spec, { ...spec, video: undefined }])).toBe(245);
    expect(mccMinSeconds(20, 245)).toBe(2700);
  });
});

describe("MCC pacing", () => {
  it("computes min_seconds from per-slide words + image (135 wpm + 20 s) or full video duration, rounded to 1 min", () => {
    expect(MCC_SECONDS_PER_SLIDE).toBe(120);
    expect(mccMinSeconds(20)).toBe(2400);
    for (const lesson of MCC_PDP_LESSONS) {
      expect(lesson.min_seconds).toBe(mccLessonMinSeconds(lesson.content_html));
      expect(lesson.min_seconds % 60).toBe(0);
    }
  });

  it("paces each Annex 10 block to its proportional share of the 30 h online (hours × 30/35)", () => {
    expect(mccBlockTargetSeconds("CTA")).toBe(55_543);
    expect(mccBlockTargetSeconds("VAAF")).toBe(9_257);
    expect(mccBlockTargetSeconds("CRM")).toBe(37_029);
    expect(mccBlockTargetSeconds("EOA")).toBe(6_171);
    const sum = (prefix: RegExp) =>
      MCC_LESSONS.filter((l) => prefix.test(l.slug)).reduce((s, l) => s + l.min_seconds, 0);
    expect(Math.abs(sum(/^(?:int|sop|sis)-/) - mccBlockTargetSeconds("CTA"))).toBeLessThanOrEqual(300);
    expect(Math.abs(sum(/^vaaf-/) - mccBlockTargetSeconds("VAAF"))).toBeLessThanOrEqual(300);
    expect(Math.abs(sum(/^crm-/) - mccBlockTargetSeconds("CRM"))).toBeLessThanOrEqual(300);
    expect(Math.abs(sum(/^eoa-/) - mccBlockTargetSeconds("EOA"))).toBeLessThanOrEqual(300);
    // Las cuatro partes suman las 30 h online.
    const total = MCC_LESSONS.reduce((s, l) => s + l.min_seconds, 0);
    expect(Math.abs(total - 108_000)).toBeLessThanOrEqual(600);
  });

  it("never paces a lesson below its video time nor above its content time", () => {
    const raw = new Map([...MCC_PDP_LESSONS, ...MCC_CRM_LESSONS, ...MCC_EOA_LESSONS].map((l) => [l.id, l]));
    for (const lesson of MCC_LESSONS) {
      const video = lesson.content_html
        .split("<!-- pagebreak -->")
        .reduce((s, slide) => s + Number(/data-video-seconds="(\d+)"/.exec(slide)?.[1] ?? 0), 0);
      expect(lesson.min_seconds, lesson.slug).toBeGreaterThanOrEqual(Math.floor(video / 60) * 60);
      expect(lesson.min_seconds, lesson.slug).toBeLessThanOrEqual(raw.get(lesson.id)!.min_seconds);
      expect(lesson.min_seconds % 60).toBe(0);
    }
  });
});

describe("INT-01", () => {
  const slides = MCC_INT_01.content_html.split("<!-- pagebreak -->");

  it("opens the course in the introduction module, before SOP-01", () => {
    expect(MCC_PDP_LESSONS[0]).toBe(MCC_INT_01);
    expect(MCC_INT_01.sequence_order).toBe(1);
    expect(MCC_INT_01.module_title).toBe(MCC_MODULES.INTRO);
    expect(slides).toHaveLength(INT_01_SLIDE_COUNT);
    expect(MCC_INT_01.min_seconds).toBe(mccLessonMinSeconds(MCC_INT_01.content_html));
  });

  it("uses FCOM/FCTM figures hosted on Hostalia and keeps the FCTM source in the comment", () => {
    const images = [...MCC_INT_01.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(INT_01_SLIDE_COUNT - 1);
    for (const url of images) {
      expect(url).toMatch(/^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/fcom_a320_[a-z0-9_]+\.webp(\?v=\d+)?$/);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE INT-01\.\d+: [^>]*\| Source: FCTM A320 AOP-10[^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes optional equipment, airlines, other types and registrations", () => {
    const htmlNoUrls = MCC_INT_01.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:HUD|DCDU)\b/);
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

describe("INT-02", () => {
  const slides = MCC_INT_02.content_html.split("<!-- pagebreak -->");

  it("follows INT-01 in the introduction module, before SOP-01", () => {
    expect(MCC_INT_02.sequence_order).toBe(MCC_INT_01.sequence_order + 1);
    expect(MCC_INT_02.module_title).toBe(MCC_MODULES.INTRO);
    expect(slides).toHaveLength(INT_02_SLIDE_COUNT);
    expect(MCC_INT_02.min_seconds).toBe(mccLessonMinSeconds(MCC_INT_02.content_html));
  });

  it("uses hosted FCOM figures or PDP briefing slides and keeps the FCTM source in the comment", () => {
    const images = [...MCC_INT_02.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(INT_02_SLIDE_COUNT - lessonVideoCount(MCC_INT_02.content_html));
    for (const url of images) {
      // Hostalia PDP/FCOM figures, or an image cropped from the web editor (Supabase Storage).
      expect(url).toMatch(
        /^(https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/(fcom_a320_[a-z0-9_]+|p\d{3}_[a-z_]+)\.webp(\?v=\d+)?|https:\/\/wkxylgsauhruoopclfwm\.supabase\.co\/storage\/v1\/object\/public\/course-covers\/[0-9a-f-]+\/lessons\/[0-9a-f-]+\.webp)$/,
      );
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE INT-02\.\d+[bc]?: [^>]*\| Source: FCTM A320 AOP-20[^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("includes the TEM briefing structure and excludes airlines, other types and registrations", () => {
    const htmlNoUrls = MCC_INT_02.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).toContain("MITIGATIONS");
    expect(htmlNoUrls).toContain("shared mental model");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

describe("INT-03", () => {
  const slides = MCC_INT_03.content_html.split("<!-- pagebreak -->");

  it("closes the introduction module, right before SOP-01", () => {
    expect(MCC_INT_03.sequence_order).toBe(MCC_INT_02.sequence_order + 1);
    expect(MCC_SOP_01.sequence_order).toBe(MCC_INT_03.sequence_order + 1);
    expect(MCC_INT_03.module_title).toBe(MCC_MODULES.INTRO);
    expect(slides).toHaveLength(INT_03_SLIDE_COUNT);
    expect(MCC_INT_03.min_seconds).toBe(mccLessonMinSeconds(MCC_INT_03.content_html));
  });

  it("uses hosted figures and keeps the FCTM source in the comment", () => {
    const images = [...MCC_INT_03.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(INT_03_SLIDE_COUNT - lessonVideoCount(MCC_INT_03.content_html));
    for (const url of images) {
      expect(url).toMatch(/^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/(fcom_a320_[a-z0-9_]+|p\d{3}_[a-z0-9_]+)\.webp(\?v=\d+)?$/);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE INT-03\.\d+b?: [^>]*\| Source: FCTM A320 AOP-(30|40)[^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("owns the Golden Rules (moved out of SOP-01) and excludes airlines, other types and registrations", () => {
    expect(MCC_INT_03.content_html).toContain("Golden Rules for Pilots");
    expect(MCC_SOP_01.content_html).not.toMatch(/Golden Rule/);
    const htmlNoUrls = MCC_INT_03.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

describe("SOP-01", () => {
  const slides = MCC_SOP_01.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide)", () => {
    expect(MCC_SOP_01.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_01.content_html));
    expect(slides).toHaveLength(SOP_01_SLIDE_COUNT);
  });

  it("only uses A320 Hostalia images, hides sources cleanly and excludes airlines/registrations", () => {
    const imgs = [...MCC_SOP_01.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(imgs).toHaveLength(SOP_01_SLIDE_COUNT);
    for (const src of imgs) {
      expect(src).toMatch(/^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/(?:p\d{3}|fcom_a320_fcu)_[a-z0-9_]+\.webp(?:\?v=\d+)?$/);
    }
    for (const slide of slides) {
      // La fuente se conserva solo en el comentario HTML, nunca como texto visible.
      expect(slide).toMatch(/<!-- SLIDE SOP-01\.\d+: [^>]*\| (Source|Fuente): [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
    const htmlNoUrls = MCC_SOP_01.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a321|ops\s*2\.2|callouts fcu|ec-[a-z]{3})\b/i);
  });

  it("does not include the First FFS, navigation or PIR slides", () => {
    expect(MCC_SOP_01.content_html).not.toMatch(/First FFS|p01[1-7]_|Navigation buttons/);
  });
});

describe("SOP-02", () => {
  const slides = MCC_SOP_02.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) with one flow image per slide", () => {
    expect(MCC_SOP_02.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_02.content_html));
    expect(slides).toHaveLength(SOP_02_SLIDE_COUNT);
    // 2.1: recorte del índice (p.23) hecho desde el editor web y guardado en Supabase Storage.
    expect(slides[0]).toMatch(
      /<img src="https:\/\/wkxylgsauhruoopclfwm\.supabase\.co\/storage\/v1\/object\/public\/course-covers\/[0-9a-f-]+\/lessons\/[0-9a-f-]+\.webp"/,
    );
    for (const slide of slides.slice(1)) {
      expect(slide).toMatch(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p0[2-4]\d_flow_patterns\.webp"/);
    }
    for (const slide of slides) {
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("covers every flow pattern page of the PDP (p.24–41; p.23 is the web crop on 2.1)", () => {
    const pages = [...MCC_SOP_02.content_html.matchAll(/p0(\d\d)_flow_patterns/g)].map((m) => Number(m[1]));
    expect(new Set(pages)).toEqual(new Set(Array.from({ length: 18 }, (_, i) => 24 + i)));
  });
});

describe("SOP-03", () => {
  const slides = MCC_SOP_03.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-02", () => {
    expect(MCC_SOP_03.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_03.content_html));
    expect(slides).toHaveLength(SOP_03_SLIDE_COUNT);
    expect(MCC_SOP_03.sequence_order).toBe(MCC_SOP_02.sequence_order + 1);
  });

  it("uses only cockpit preparation images from the PDP (p.138–155) and hides sources", () => {
    const pages = [...MCC_SOP_03.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p(\d{3})_cockpit_preparation\.webp(?:\?v=\d+)?"/g)].map((m) => Number(m[1]));
    expect(pages.length).toBeGreaterThan(0);
    for (const p of pages) {
      expect(p).toBeGreaterThanOrEqual(138);
      expect(p).toBeLessThanOrEqual(155);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-03\.\d+[a-z]?: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_03.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a321|ec-[a-z]{3})\b/i);
  });
});

describe("SOP-04", () => {
  const slides = MCC_SOP_04.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-03", () => {
    expect(MCC_SOP_04.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_04.content_html));
    expect(slides).toHaveLength(SOP_04_SLIDE_COUNT);
    expect(MCC_SOP_04.sequence_order).toBe(MCC_SOP_03.sequence_order + 1);
  });

  it("uses only A320 pages of the PDP chapter (p.156–171) or FCOM diagrams and hides sources", () => {
    const files = [...MCC_SOP_04.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/((?:p(\d{3})|fcom_a320)_[a-z0-9_]+)\.webp(?:\?v=\d+)?"/g)];
    expect(files).toHaveLength(SOP_04_SLIDE_COUNT);
    // Única lámina de fuera del capítulo: el flujo After Start solo A320 (Flow Patterns p.30) en lugar de p.171;
    // el resto son láminas p.156–170 o diagramas oficiales FCOM A320 (`fcom_a320_*`).
    const pages = files
      .filter((m) => m[1] !== "p030_flow_patterns" && !m[1].startsWith("fcom_a320_"))
      .map((m) => Number(m[2]));
    expect(pages).not.toContain(171);
    for (const p of pages) {
      expect(p).toBeGreaterThanOrEqual(156);
      expect(p).toBeLessThanOrEqual(171);
      // 164, 166 y 169 son láminas solo de A330.
      expect([164, 166, 169]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-04\.\d+: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_04.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a321|ec-[a-z]{3})\b/i);
  });
});

describe("SOP-05", () => {
  const slides = MCC_SOP_05.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-04", () => {
    expect(MCC_SOP_05.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_05.content_html));
    expect(slides).toHaveLength(SOP_05_SLIDE_COUNT);
    expect(MCC_SOP_05.sequence_order).toBe(MCC_SOP_04.sequence_order + 1);
  });

  it("uses one taxi/takeoff PDP image per slide (p.172–197) and hides sources", () => {
    const pages = [...MCC_SOP_05.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p(\d{3})_(?:taxi_before_takeoff|takeoff)\.webp(?:\?v=\d+)?"/g)].map((m) => Number(m[1]));
    expect(pages).toHaveLength(SOP_05_SLIDE_COUNT);
    for (const p of pages) {
      expect(p).toBeGreaterThanOrEqual(172);
      expect(p).toBeLessThanOrEqual(197);
      // Flujos ya usados en SOP-02, lámina ya usada en SOP-01 y callouts de SOP-01.
      expect([180, 188, 191, 194, 195, 197]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-05\.\d+: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_05.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a321|ec-[a-z]{3})\b/i);
  });
});

describe("SOP-06", () => {
  const slides = MCC_SOP_06.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-05", () => {
    expect(MCC_SOP_06.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_06.content_html));
    expect(slides).toHaveLength(SOP_06_SLIDE_COUNT);
    expect(MCC_SOP_06.sequence_order).toBe(MCC_SOP_05.sequence_order + 1);
  });

  it("uses climb/cruise/descent PDP images (p.198–227) or FCOM diagrams without A330-only or SOP-02 duplicate pages", () => {
    const files = [...MCC_SOP_06.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/((?:p(\d{3})_(?:climb|cruise|descent)|fcom_a320)[a-z0-9_]*)\.webp(?:\?v=\d+)?"/g)];
    expect(files).toHaveLength(SOP_06_SLIDE_COUNT);
    const pages = files
      .filter((m) => !m[1].startsWith("fcom_a320_"))
      .map((m) => Number(m[2]));
    expect(pages.length).toBeGreaterThan(0);
    for (const p of pages) {
      expect(p).toBeGreaterThanOrEqual(198);
      expect(p).toBeLessThanOrEqual(227);
      expect([198, 200, 202, 217, 218, 225, 227]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-06\.\d+: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_06.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a321|ec-[a-z]{3})\b/i);
  });
});

describe("SOP-07", () => {
  const slides = MCC_SOP_07.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-06", () => {
    expect(MCC_SOP_07.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_07.content_html));
    expect(slides).toHaveLength(SOP_07_SLIDE_COUNT);
    expect(MCC_SOP_07.sequence_order).toBe(MCC_SOP_06.sequence_order + 1);
  });

  it("uses 2D/3D approach PDP images (p.228–263) or FCOM diagrams without SOP-01 duplicates, A330 values or repeated pages", () => {
    const files = [...MCC_SOP_07.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/((?:p(\d{3})_(?:2d|3d)_approach(?:_a320)?|fcom_a320_[a-z0-9_]+))\.webp(?:\?v=\d+)?"/g)];
    expect(files.length).toBeGreaterThan(0);
    expect(MCC_SOP_07.content_html).not.toMatch(/\/(?:p239_2d|p244_2d|p261_3d)_approach\.webp/);
    const pages = files
      .filter((m) => !m[1].startsWith("fcom_a320_"))
      .map((m) => Number(m[2]));
    expect(pages.length).toBeGreaterThan(0);
    for (const p of pages) {
      expect(p).toBeGreaterThanOrEqual(228);
      expect(p).toBeLessThanOrEqual(263);
      expect([233, 237, 239, 242, 245, 248, 249, 250, 251, 253, 258, 263]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-07\.\d+: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_07.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a321|ec-[a-z]{3})\b/i);
  });
});

describe("SOP-08", () => {
  const slides = MCC_SOP_08.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-07", () => {
    expect(MCC_SOP_08.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_08.content_html));
    expect(slides).toHaveLength(SOP_08_SLIDE_COUNT);
    expect(MCC_SOP_08.sequence_order).toBe(MCC_SOP_07.sequence_order + 1);
  });

  it("uses go-around/landing/parking PDP images (p.264–298) or FCOM diagrams without SOP-01/02 duplicates or A330 lines", () => {
    const files = [...MCC_SOP_08.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/((?:p(\d{3})_(?:go_around|landing|after_landing_parking_securing_the_a_c)(?:_a320)?|fcom_a320_[a-z0-9_]+))\.webp(?:\?v=\d+)?"/g)];
    expect(files.length).toBeGreaterThan(0);
    expect(MCC_SOP_08.content_html).not.toMatch(/\/p267_go_around\.webp/);
    const pages = files
      .filter((m) => !m[1].startsWith("fcom_a320_"))
      .map((m) => Number(m[2]));
    expect(pages.length).toBeGreaterThan(0);
    for (const p of pages) {
      expect(p).toBeGreaterThanOrEqual(264);
      expect(p).toBeLessThanOrEqual(298);
      expect([268, 271, 273, 274, 275, 278, 286, 287, 294, 295]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-08\.\d+: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_08.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a321|ec-[a-z]{3})\b/i);
  });
});

describe("SOP-09", () => {
  const slides = MCC_SOP_09.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-08", () => {
    expect(MCC_SOP_09.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_09.content_html));
    expect(slides).toHaveLength(SOP_09_SLIDE_COUNT);
    expect(MCC_SOP_09.sequence_order).toBe(MCC_SOP_08.sequence_order + 1);
  });

  it("uses normal procedures PDP images (p.299–318, 400–419) without SOP-01 duplicates or A330/neo pages", () => {
    const pages = [...MCC_SOP_09.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p(\d{3})_(?:ap_fd_and_a_thr_engagement_disengagement|circling|glide_slope_interception_from_above|ground_speed_mini_function|normal_law_protections|use_of_bird|visual_pattern)(?:_a320)?\.webp(?:\?v=\d+)?"/g)].map((m) => Number(m[1]));
    expect(pages).toHaveLength(SOP_09_SLIDE_COUNT);
    expect(MCC_SOP_09.content_html).not.toMatch(/\/(?:p311_glide_slope_interception_from_above|p314_ground_speed_mini_function|p316_ground_speed_mini_function|p317_ground_speed_mini_function)\.webp/);
    for (const p of pages) {
      expect((p >= 299 && p <= 318) || (p >= 400 && p <= 419)).toBe(true);
      expect([300, 307, 308, 315, 407]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-09\.\d+: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names, other types and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_09.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a321|a320neo|neo|ec-[a-z]{3})\b/i);
  });
});
describe("SOP-10", () => {
  const slides = MCC_SOP_10.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-09", () => {
    expect(MCC_SOP_10.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_10.content_html));
    expect(slides).toHaveLength(SOP_10_SLIDE_COUNT);
    expect(MCC_SOP_10.sequence_order).toBe(MCC_SOP_09.sequence_order + 1);
  });

  it("uses ILS raw data / LVO PDP images (p.341–399) without multi-type or duplicated pages", () => {
    const pages = [...MCC_SOP_10.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p(\d{3})_(?:ils_raw_data|low_visibility_operations)(?:_a320)?\.webp(?:\?v=\d+)?"/g)].map((m) => Number(m[1]));
    expect(pages).toHaveLength(SOP_10_SLIDE_COUNT - lessonVideoCount(MCC_SOP_10.content_html));
    expect(MCC_SOP_10.content_html).not.toMatch(/\/(?:p353_ils_raw_data|p368_ils_raw_data|p397_low_visibility_operations)\.webp/);
    for (const p of pages) {
      expect(p).toBeGreaterThanOrEqual(341);
      expect(p).toBeLessThanOrEqual(399);
      expect([341, 370, 371, 372, 374, 376, 377, 378, 380, 392, 398, 399]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-10\.\d+[bc]?: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names, other types, options not fitted and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_10.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|fls|bxl|hud|ec-[a-z]{3})\b/i);
  });
});
describe("SOP-11", () => {
  const slides = MCC_SOP_11.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-10", () => {
    expect(MCC_SOP_11.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_11.content_html));
    expect(slides).toHaveLength(SOP_11_SLIDE_COUNT);
    expect(MCC_SOP_11.sequence_order).toBe(MCC_SOP_10.sequence_order + 1);
  });

  it("uses abnormal operations / summary PDP images (p.420–442) without the multi-type covers", () => {
    const pages = [...MCC_SOP_11.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p(\d{3})_(?:management_of_abnormal_operations|use_of_summary)(?:_a320)?\.webp(?:\?v=\d+)?"/g)].map((m) => Number(m[1]));
    expect(pages).toHaveLength(SOP_11_SLIDE_COUNT - lessonVideoCount(MCC_SOP_11.content_html));
    expect(MCC_SOP_11.content_html).not.toMatch(/\/(?:p424|p425)_management_of_abnormal_operations\.webp/);
    for (const p of pages) {
      expect(p).toBeGreaterThanOrEqual(420);
      expect(p).toBeLessThanOrEqual(442);
      expect([420, 436]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-11\.\d+[bc]?: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names, other types and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_11.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});
describe("SOP-12", () => {
  const slides = MCC_SOP_12.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-11", () => {
    expect(MCC_SOP_12.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_12.content_html));
    expect(slides).toHaveLength(SOP_12_SLIDE_COUNT);
    expect(MCC_SOP_12.sequence_order).toBe(MCC_SOP_11.sequence_order + 1);
  });

  it("uses emergency PDP images without covers, multi-type pages, SOP-02 flows or ROPS", () => {
    const pages = [...MCC_SOP_12.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p(\d{3})_(?:all_engine_flameout|emergency_evacuation|engine_failure_after_v1|engine_failure_in_cruise|low_energy_aural_alert|rejected_takeoff)\.webp(?:\?v=\d+)?"/g)].map((m) => Number(m[1]));
    expect(pages).toHaveLength(SOP_12_SLIDE_COUNT - lessonVideoCount(MCC_SOP_12.content_html));
    for (const p of pages) {
      expect((p >= 443 && p <= 450) || (p >= 492 && p <= 511) || (p >= 522 && p <= 529)).toBe(true);
      expect([446, 447, 492, 494, 500, 505, 522, 524, 529]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-12\.\d+[bc]?: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names, other types, options not fitted and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_12.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|rops|ec-[a-z]{3})\b/i);
  });
});
describe("SOP-13", () => {
  const slides = MCC_SOP_13.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-12", () => {
    expect(MCC_SOP_13.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_13.content_html));
    expect(slides).toHaveLength(SOP_13_SLIDE_COUNT);
    expect(MCC_SOP_13.sequence_order).toBe(MCC_SOP_12.sequence_order + 1);
  });

  it("uses emergency PDP images without covers, multi-type pages or equipment not fitted", () => {
    const pages = [...MCC_SOP_13.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p(\d{3})_(?:dual_fmgc_failure|emergency_descent|flight_control_laws|flight_crew_incapacitation|smoke|unreliable_speed_indication)\.webp(?:\?v=\d+)?"/g)].map((m) => Number(m[1]));
    expect(pages).toHaveLength(SOP_13_SLIDE_COUNT - lessonVideoCount(MCC_SOP_13.content_html));
    for (const p of pages) {
      expect((p >= 451 && p <= 460) || (p >= 483 && p <= 491) || (p >= 512 && p <= 521) || (p >= 534 && p <= 540) || (p >= 557 && p <= 563)).toBe(true);
      expect([451, 454, 458, 460, 483, 491, 512, 513, 516, 534, 535, 539, 563]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-13\.\d+[bc]?: [^>]*\| Source: [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names, other types, options not fitted and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_13.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|buss|ec-[a-z]{3})\b/i);
  });
});
describe("SOP-14", () => {
  const slides = MCC_SOP_14.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed after SOP-13", () => {
    expect(MCC_SOP_14.min_seconds).toBe(mccLessonMinSeconds(MCC_SOP_14.content_html));
    expect(slides).toHaveLength(SOP_14_SLIDE_COUNT);
    expect(MCC_SOP_14.sequence_order).toBe(MCC_SOP_13.sequence_order + 1);
  });

  it("uses EGPWS/stall/TCAS/windshear PDP images without covers, multi-type or AP/FD TCAS pages", () => {
    const pages = [...MCC_SOP_14.content_html.matchAll(/<img src="https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/p(\d{3})_(?:egpws|stall_recovery|tcas|windshear)\.webp(?:\?v=\d+)?"/g)].map((m) => Number(m[1]));
    expect(pages).toHaveLength(SOP_14_SLIDE_COUNT - lessonVideoCount(MCC_SOP_14.content_html));
    for (const p of pages) {
      expect((p >= 461 && p <= 482) || (p >= 541 && p <= 556) || (p >= 672 && p <= 685)).toBe(true);
      expect([461, 480, 481, 541, 545, 548, 549, 550, 556, 672]).not.toContain(p);
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE SOP-14\.\d+[bc]?: [^>]*\| Source: [^>]*-->/);
      const visible = slide.replace(/<!--[\s\S]*?-->/g, "");
      expect(visible).not.toMatch(/(Source|Fuente): /);
      expect(visible).not.toContain("AP/FD TCAS");
      expect(slide).not.toContain("undefined");
    }
  });

  it("excludes airline names, other types and aircraft registrations", () => {
    const htmlNoUrls = MCC_SOP_14.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});
/** Bloque de sistemas: una lección por sistema (reparto del 3-dic-2026). */
const SIS_EXCLUDED = /\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i;
const SIS_CASES: {
  code: string;
  lesson: typeof MCC_SIS_01;
  count: number;
  img: RegExp;
  check: (html: string) => void;
}[] = [
  { code: "SIS-01", lesson: MCC_SIS_01, count: SIS_01_SLIDE_COUNT, img: /fcom_a320_sis_[a-z_]+\.webp\?v=\d+$/, check: (h) => expect(h).not.toMatch(/12\.14|LD3|Golden Rule/i) },
  { code: "SIS-02", lesson: MCC_SIS_02, count: SIS_02_SLIDE_COUNT, img: /fcom_a320_sis_[a-z_]+\.webp\?v=\d+$/, check: (h) => expect(h).not.toMatch(/12\.14|LD3|Golden Rule/i) },
  { code: "SIS-03", lesson: MCC_SIS_03, count: SIS_03_SLIDE_COUNT, img: /fcom_a320_sis_[a-z_]+\.webp\?v=\d+$/, check: (h) => expect(h).not.toMatch(/DC BUS Ent/) },
  { code: "SIS-04", lesson: MCC_SIS_04, count: SIS_04_SLIDE_COUNT, img: /fcom_a320_sis_[a-z_]+\.webp\?v=\d+$/, check: () => undefined },
  {
    code: "SIS-05",
    lesson: MCC_SIS_05,
    count: SIS_05_SLIDE_COUNT,
    img: /fcom_a320_sis_[a-z_]+\.webp\?v=\d+$/,
    check: (h) => {
      // Cantidades usables del grupo de la variante de referencia, sin ACT (opcional).
      expect(h).toContain("18 729");
      expect(h).toContain("5 435");
      expect(h).not.toMatch(/\bACT\b|Additional Center Tank/);
    },
  },
  { code: "SIS-06", lesson: MCC_SIS_06, count: SIS_06_SLIDE_COUNT, img: /fcom_a320_sis3_[a-z_]+\.webp\?v=\d+$/, check: (h) => expect(h).not.toMatch(/\b(?:FTIS|ACSC|RPCU)\b|cargo heating|rain repellent/i) },
  { code: "SIS-07", lesson: MCC_SIS_07, count: SIS_07_SLIDE_COUNT, img: /fcom_a320_sis3_[a-z_]+\.webp\?v=\d+$/, check: (h) => expect(h).not.toMatch(/\b(?:FTIS|ACSC|RPCU)\b|cargo heating|rain repellent/i) },
  { code: "SIS-08", lesson: MCC_SIS_08, count: SIS_08_SLIDE_COUNT, img: /fcom_a320_sis[48]_[a-z_]+\.webp\?v=\d+$/, check: (h) => expect(h).not.toMatch(/bulk cargo/i) },
  { code: "SIS-09", lesson: MCC_SIS_09, count: SIS_09_SLIDE_COUNT, img: /fcom_a320_sis4_[a-z_]+\.webp\?v=\d+$/, check: (h) => expect(h).not.toMatch(/bulk cargo|four\)? full-face|\(or four/i) },
  {
    code: "SIS-10",
    lesson: MCC_SIS_10,
    count: SIS_10_SLIDE_COUNT,
    img: /fcom_a320_(sis5_[a-z_]+\.webp\?v=\d+|ewd_cfm\.webp)$/,
    check: (h) => {
      expect(h).toContain("CFM56-5B");
      expect(h).not.toMatch(/LEAP|PW1100/i);
    },
  },
  { code: "SIS-11", lesson: MCC_SIS_11, count: SIS_11_SLIDE_COUNT, img: /fcom_a320_(sis5_[a-z_]+\.webp\?v=\d+|ewd_cfm\.webp)$/, check: (h) => expect(h).not.toMatch(/third MCDU/i) },
  { code: "SIS-12", lesson: MCC_SIS_12, count: SIS_12_SLIDE_COUNT, img: /fcom_a320_(sis5_[a-z_]+\.webp\?v=\d+|ewd_cfm\.webp)$/, check: (h) => {
      // Criterio 4-dic: ADF/BFO e ISIS son opcionales relevantes (los lleva el simulador) y van marcados.
      expect(h).not.toMatch(/\bGLS\b|\bMLS\b|RMP3/i);
      expect(h).toMatch(/ADF key · BFO key \(optional, if installed/);
      expect(h).toMatch(/12\.8 ISIS[\s\S]*optional, if installed/);
    } },
  {
    code: "SIS-13",
    lesson: MCC_SIS_13,
    count: SIS_13_SLIDE_COUNT,
    img: /fcom_a320_sis6_[a-z0-9_]+\.webp\?v=\d+$/,
    check: (h) => {
      // Criterio 4-dic: ADF y BARO/RADIO se incluyen marcados como opcionales.
      expect(h).not.toMatch(/third MCDU|\bGLS\b|\bMLS\b|\bQFE\b|Honeywell|release/i);
      expect(h).toMatch(/ADF \(optional, if installed/);
      expect(h).toMatch(/BARO\/RADIO optional, if installed/);
    },
  },
];

describe("SIS block (one lesson per system)", () => {
  it("keeps all 13 lessons in order right after SOP-14 and before VAAF-T1", () => {
    expect(SIS_CASES.map((c) => c.lesson.title.split(".")[0])).toEqual(SIS_CASES.map((c) => c.code));
    SIS_CASES.forEach((c, i) => {
      expect(c.lesson.sequence_order).toBe(MCC_SOP_14.sequence_order + 1 + i);
      expect(c.lesson.module_title).toBe(MCC_MODULES.SYSTEMS);
    });
    expect(MCC_VAAF_T1.sequence_order).toBe(MCC_SIS_13.sequence_order + 1);
  });

  it("keeps the IDs of the six original lessons", () => {
    expect([MCC_SIS_01, MCC_SIS_03, MCC_SIS_06, MCC_SIS_08, MCC_SIS_10, MCC_SIS_13].map((l) => l.id.slice(-3))).toEqual([
      "201",
      "202",
      "203",
      "204",
      "205",
      "206",
    ]);
  });

  for (const c of SIS_CASES) {
    describe(c.code, () => {
      const slides = c.lesson.content_html.split("<!-- pagebreak -->");
      const htmlNoUrls = c.lesson.content_html.replace(/https:\/\/[^\s"'>]+/g, "");

      it("is a computable lesson", () => {
        expect(c.lesson.min_seconds).toBe(mccLessonMinSeconds(c.lesson.content_html));
        expect(slides).toHaveLength(c.count);
      });

      it("uses only FCOM figures hosted on Hostalia and keeps the source in the comment", () => {
        const images = [...c.lesson.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
        expect(images).toHaveLength(c.count - lessonVideoCount(c.lesson.content_html));
        for (const url of images) {
          expect(url.startsWith("https://www.blueteam.es/elearning/media/mcc/pdp/")).toBe(true);
          expect(url).toMatch(c.img);
        }
        const commentRe = new RegExp(`<!-- SLIDE ${c.code}\\.\\d+[bc]?: [^>]*\\| Source: FCOM A320 [^>]*-->`);
        for (const slide of slides) {
          expect(slide).toMatch(commentRe);
          expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
          expect(slide).not.toContain("undefined");
        }
      });

      it("excludes optional equipment, airlines, other types and registrations", () => {
        c.check(htmlNoUrls);
        expect(htmlNoUrls).not.toMatch(SIS_EXCLUDED);
      });
    });
  }
});

describe("VAAF-T1", () => {
  const slides = MCC_VAAF_T1.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed right after SIS-13 in the VAAF module", () => {
    expect(MCC_VAAF_T1.min_seconds).toBe(mccLessonMinSeconds(MCC_VAAF_T1.content_html));
    expect(slides).toHaveLength(VAAF_T1_SLIDE_COUNT);
    expect(MCC_VAAF_T1.sequence_order).toBe(MCC_SIS_13.sequence_order + 1);
    expect(MCC_VAAF_T1.module_title).toBe(MCC_MODULES.VAAF);
  });

  it("uses only FCOM figures hosted on Hostalia and keeps the source in the comment", () => {
    const images = [...MCC_VAAF_T1.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(VAAF_T1_SLIDE_COUNT);
    for (const url of images) {
      expect(url).toMatch(
        /^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/fcom_a320_((vaaf1|sis|sis[3-6])_[a-z0-9_]+\.webp\?v=\d+|ewd_cfm\.webp(?:\?v=\d+)?)$/,
      );
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE VAAF-T1\.\d+: [^>]*\| Source: FCOM A320 [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("uses EC-ILQ values and excludes optional equipment, airlines, other types and registrations", () => {
    const htmlNoUrls = MCC_VAAF_T1.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).toContain("73 500 kg");
    expect(htmlNoUrls).toContain("177 kt");
    // Criterio 4-dic: los brake fans (opcional relevante, también en SOP) se permiten en la limitación literal.
    expect(htmlNoUrls).not.toMatch(/\bGLS\b|\bMLS\b|\bHUD\b|DERATE|rain repellent|\bQFE\b|Thrust Bump|\bSLS\b/i);
    expect(htmlNoUrls).toContain("Maximum brake temperature for takeoff (brake fans off): 300 °C.");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

describe("VAAF-T2", () => {
  const slides = MCC_VAAF_T2.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed right after VAAF-T1", () => {
    expect(MCC_VAAF_T2.min_seconds).toBe(mccLessonMinSeconds(MCC_VAAF_T2.content_html));
    expect(slides).toHaveLength(VAAF_T2_SLIDE_COUNT);
    expect(MCC_VAAF_T2.sequence_order).toBe(MCC_VAAF_T1.sequence_order + 1);
    expect(MCC_VAAF_T2.module_title).toBe(MCC_MODULES.VAAF);
  });

  it("uses only figures hosted on Hostalia and keeps the source in the comment", () => {
    const images = [...MCC_VAAF_T2.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(VAAF_T2_SLIDE_COUNT - lessonVideoCount(MCC_VAAF_T2.content_html));
    for (const url of images) {
      expect(url).toMatch(
        /^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/(fcom_a320_(vaaf2|sis[456])_[a-z0-9_]+\.webp\?v=\d+|p\d{3}_(ifr_charts|computerized_flight_plan)\.webp\?v=\d+)$/,
      );
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE VAAF-T2\.\d+[bc]?: [^>]*\| Source: (Performance Manual|PDP Jan 2024) [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("omits operator, procedure supplier and manual references, other types and registrations", () => {
    const htmlNoUrls = MCC_VAAF_T2.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\bLido\b|\bOM ?[AB]\b|\bOMA\b|FlySmart|Marseille|Montpellier/i);
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|express|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

describe("VAAF-T3", () => {
  const slides = MCC_VAAF_T3.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed right after VAAF-T2", () => {
    expect(MCC_VAAF_T3.min_seconds).toBe(mccLessonMinSeconds(MCC_VAAF_T3.content_html));
    expect(slides).toHaveLength(VAAF_T3_SLIDE_COUNT);
    expect(MCC_VAAF_T3.sequence_order).toBe(MCC_VAAF_T2.sequence_order + 1);
    expect(MCC_VAAF_T3.module_title).toBe(MCC_MODULES.VAAF);
  });

  it("uses only figures hosted on Hostalia and keeps the source in the comment", () => {
    const images = [...MCC_VAAF_T3.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(VAAF_T3_SLIDE_COUNT - lessonVideoCount(MCC_VAAF_T3.content_html));
    for (const url of images) {
      expect(url).toMatch(
        /^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/(fcom_a320_(sis|sis4|sis6|int)_[a-z0-9_]+\.webp\?v=\d+|p5\d{2}_elements_of_aerodynamics\.webp|p600_elements_of_aerodynamics\.webp)$/,
      );
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE VAAF-T3\.\d+[bc]?: [^>]*\| Source: (PDP Jan 2024 UPRT|FCTM) [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("uses only the A320 VA figure and excludes other types, airlines and registrations", () => {
    expect(MCC_VAAF_T3.content_html).not.toMatch(/p(598|599|601|602|603|604|605)_elements_of_aerodynamics/);
    const htmlNoUrls = MCC_VAAF_T3.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a300|a310|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

describe("VAAF-T4", () => {
  const slides = MCC_VAAF_T4.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed right after VAAF-T3", () => {
    expect(MCC_VAAF_T4.min_seconds).toBe(mccLessonMinSeconds(MCC_VAAF_T4.content_html));
    expect(slides).toHaveLength(VAAF_T4_SLIDE_COUNT);
    expect(MCC_VAAF_T4.sequence_order).toBe(MCC_VAAF_T3.sequence_order + 1);
    expect(MCC_VAAF_T4.module_title).toBe(MCC_MODULES.VAAF);
  });

  it("uses only figures hosted on Hostalia and keeps the source in the comment", () => {
    const images = [...MCC_VAAF_T4.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(VAAF_T4_SLIDE_COUNT - lessonVideoCount(MCC_VAAF_T4.content_html));
    for (const url of images) {
      expect(url).toMatch(
        /^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/(fcom_a320_(sis|sis5|int)_[a-z0-9_]+\.webp\?v=\d+|p6\d{2}_(airplane_upset_recovery_techniques|extreme_attitude_training)\.webp)$/,
      );
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE VAAF-T4\.\d+[bc]?: [^>]*\| Source: (PDP Jan 2024 UPRT|FCTM) [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("keeps the stall-first rule and the 60 degree bank limit, without other types, airlines or registrations", () => {
    const htmlNoUrls = MCC_VAAF_T4.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).toContain("RECOVER FROM STALL FIRST");
    expect(htmlNoUrls).toContain("not to exceed 60 degrees");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|vueling|ibs|a300|a310|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

describe("VAAF-T5", () => {
  const slides = MCC_VAAF_T5.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed right after VAAF-T4", () => {
    expect(MCC_VAAF_T5.min_seconds).toBe(mccLessonMinSeconds(MCC_VAAF_T5.content_html));
    expect(slides).toHaveLength(VAAF_T5_SLIDE_COUNT);
    expect(MCC_VAAF_T5.sequence_order).toBe(MCC_VAAF_T4.sequence_order + 1);
    expect(MCC_VAAF_T5.module_title).toBe(MCC_MODULES.VAAF);
  });

  it("uses only figures hosted on Hostalia and keeps the source in the comment", () => {
    const images = [...MCC_VAAF_T5.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(VAAF_T5_SLIDE_COUNT);
    for (const url of images) {
      expect(url).toMatch(
        /^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/(fcom_a320_(vaaf5|sis|sis6)_[a-z0-9_]+\.webp\?v=\d+|p433_management_of_abnormal_operations\.webp)$/,
      );
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE VAAF-T5\.\d+: [^>]*\| Source: MEL REV80 [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("keeps the repair interval categories and omits the operator, its manuals and registrations", () => {
    const htmlNoUrls = MCC_VAAF_T5.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).toContain("Ten (10) consecutive calendar days");
    expect(htmlNoUrls).not.toMatch(/\bOM ?B\b|\bCAME\b|\bAESA\b/);
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|express|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

describe("VAAF-T6", () => {
  const slides = MCC_VAAF_T6.content_html.split("<!-- pagebreak -->");

  it("is a computable lesson (2 min/slide) placed right after VAAF-T5", () => {
    expect(MCC_VAAF_T6.id).toBe("a3200000-0000-0000-0000-000000000406");
    expect(MCC_VAAF_T6.slug).toBe("vaaf-t6-reactores-ala-flecha");
    expect(MCC_VAAF_T6.min_seconds).toBe(mccLessonMinSeconds(MCC_VAAF_T6.content_html));
    expect(slides).toHaveLength(VAAF_T6_SLIDE_COUNT);
    expect(MCC_VAAF_T6.sequence_order).toBe(MCC_VAAF_T5.sequence_order + 1);
    expect(MCC_VAAF_T6.module_title).toBe(MCC_MODULES.VAAF);
  });

  it("uses only figures hosted on Hostalia and keeps the FCTM source in the comment", () => {
    const images = [...MCC_VAAF_T6.content_html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
    expect(images).toHaveLength(VAAF_T6_SLIDE_COUNT - lessonVideoCount(MCC_VAAF_T6.content_html));
    for (const url of images) {
      expect(url).toMatch(
        /^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/fcom_a320_((vaaf6|sis|sis4|sis5|sis6|int)_[a-z0-9_]+|ewd_cfm)\.webp\?v=\d+$/,
      );
    }
    for (const slide of slides) {
      expect(slide).toMatch(/<!-- SLIDE VAAF-T6\.\d+[bc]?: [^>]*\| Source: FCTM [^>]*-->/);
      expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
      expect(slide).not.toContain("undefined");
    }
  });

  it("covers high altitude, swept wing stall and Dutch roll without operator, other types or registrations", () => {
    const htmlNoUrls = MCC_VAAF_T6.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
    expect(htmlNoUrls).toContain("thrust margin");
    expect(htmlNoUrls).toContain("mainly for swept wings and aft CG");
    expect(htmlNoUrls).toContain("both the AOAstall and CL MAX will decrease");
    expect(htmlNoUrls).toContain("aural stall warning");
    expect(htmlNoUrls).toContain("dutch roll oscillations");
    expect(htmlNoUrls).not.toMatch(/\b(?:iberia|express|vueling|ibs|a330|a340|a350|a380|a321|neo|ec-[a-z]{3})\b/i);
  });
});

/** Bloque CRM: texto literal del CAA CAP 737 (2023) + objetivos EASA 100 KSA; figuras CAP 737 o FAA (dominio público). */
describe("CRM block", () => {
  const counts: [typeof MCC_CRM_01, number][] = [
    [MCC_CRM_01, CRM_01_SLIDE_COUNT],
    [MCC_CRM_02, CRM_02_SLIDE_COUNT],
    [MCC_CRM_03, CRM_03_SLIDE_COUNT],
    [MCC_CRM_04, CRM_04_SLIDE_COUNT],
    [MCC_CRM_05, CRM_05_SLIDE_COUNT],
    [MCC_CRM_06, CRM_06_SLIDE_COUNT],
    [MCC_CRM_07, CRM_07_SLIDE_COUNT],
    [MCC_CRM_08, CRM_08_SLIDE_COUNT],
    [MCC_CRM_09, CRM_09_SLIDE_COUNT],
    [MCC_CRM_10, CRM_10_SLIDE_COUNT],
    [MCC_CRM_11, CRM_11_SLIDE_COUNT],
    [MCC_CRM_12, CRM_12_SLIDE_COUNT],
    [MCC_CRM_13, CRM_13_SLIDE_COUNT],
    [MCC_CRM_14, CRM_14_SLIDE_COUNT],
  ];

  it("follows VAAF-T6 in module 5 with computed pacing, outside the 30 h PDP budget", () => {
    expect(MCC_CRM_LESSONS.map((l) => l.slug)).toEqual(counts.map(([l]) => l.slug));
    MCC_CRM_LESSONS.forEach((lesson, i) => {
      expect(lesson.sequence_order).toBe(MCC_VAAF_T6.sequence_order + 1 + i);
      expect(lesson.module_title).toBe(MCC_MODULES.CRM);
      expect(lesson.slug).toMatch(/^crm-\d\d-[a-z0-9-]+$/);
      expect(lesson.id).toMatch(/^a3200000-0000-0000-0000-0000000005\d\d$/);
      expect(lesson.min_seconds).toBe(mccLessonMinSeconds(lesson.content_html));
      expect(lesson.min_seconds % 60).toBe(0);
    });
    expect(MCC_PDP_LESSONS).not.toContain(MCC_CRM_01);
  });

  it("credits the CAA CAP 737 in every source comment and only uses hosted CAP 737 or FAA figures", () => {
    for (const [lesson, count] of counts) {
      const slides = lesson.content_html.split("<!-- pagebreak -->");
      expect(slides, lesson.slug).toHaveLength(count);
      for (const slide of slides) {
        expect(slide).toMatch(/<!-- SLIDE CRM-\d\d\.\d+[bc]?: [^>]*\| Source: (CAA CAP 737 \(2023\)|EASA Easy Access Rules for Aircrew|EASA ED Decision 2015\/022\/R|Regulation \(EU\) No (?:965\/2012|376\/2014)|NTSB AAR-\d\d-\d\d|FAA-H-8083-25C)[^>]*-->/);
        expect(slide.replace(/<!--[\s\S]*?-->/g, "")).not.toMatch(/(Source|Fuente): /);
        expect(slide).not.toContain("undefined");
      }
      for (const [, url] of lesson.content_html.matchAll(/<img src="([^"]+)"/g)) {
        expect(url).toMatch(/^https:\/\/www\.blueteam\.es\/elearning\/media\/mcc\/pdp\/crm_(cap737|phak)_[a-z0-9_]+\.webp\?v=\d+$/);
      }
    }
  });

  it("adds the approved public videos (privacy-enhanced) and the NTSB Portland case", () => {
    for (const id of ["Dork7AAHLyU", "bJ1XTsOhXgM"]) expect(MCC_CRM_01.content_html).toContain(`youtube-nocookie.com/embed/${id}?rel=0`);
    for (const id of ["F84ZyIYGIrY", "R-sl95NDRmk"]) expect(MCC_CRM_02.content_html).toContain(`youtube-nocookie.com/embed/${id}?rel=0`);
    expect(MCC_CRM_01.content_html).toContain("A-79-47");
    expect(MCC_CRM_01.content_html).not.toMatch(/Flight 173|\bUAL\b/);
  });

  it("adds the phase 2 videos and the NTSB cases (Everglades 1972, Buffalo 2009, Lexington 2006, Hudson 2009)", () => {
    const videos: [typeof MCC_CRM_01, string[]][] = [
      [MCC_CRM_03, ["vJG698U2Mvo", "Hbhi3sVgNkg"]],
      [MCC_CRM_04, ["KND5py-z8yI", "XjiwSFD4gBY"]],
      [MCC_CRM_05, ["AatlDffzvE8"]],
      [MCC_CRM_06, ["fj_pfMhCR3U", "Tc-eVxV2-IQ", "LJncO9Jg6y8"]],
      [MCC_CRM_07, ["pAx1v7nQmss"]],
      [MCC_CRM_08, ["UhfA1pCImlQ", "z70mT0h8ooA"]],
    ];
    for (const [lesson, ids] of videos) {
      for (const id of ids) expect(lesson.content_html, lesson.slug).toContain(`youtube-nocookie.com/embed/${id}?rel=0`);
    }
    expect(MCC_CRM_03.content_html).toContain("Source: NTSB AAR-73-14 (1973)");
    expect(MCC_CRM_06.content_html).toContain("Source: NTSB AAR-10-01 (2010)");
    expect(MCC_CRM_07.content_html).toContain("Source: NTSB AAR-07-05 (2007)");
    expect(MCC_CRM_08.content_html).toContain("Source: NTSB AAR-10-03 (2010)");
  });

  it("adds the phase 3 videos and the NTSB cases (Guantanamo 1993, San Francisco 2013, Washington 1982, Cove Neck 1990)", () => {
    const videos: [typeof MCC_CRM_01, string[]][] = [
      [MCC_CRM_09, ["aeOlBs-XVYU", "UACJlE829Rk"]],
      [MCC_CRM_10, ["MBL1iy0V9VM", "pKNDwzZS6r8", "ijX0_xdpvLc"]],
      [MCC_CRM_11, ["1k6YxjOlUEw", "4aOi1lCOHdY"]],
      [MCC_CRM_12, ["zvfUi4kmYdw", "r4aZLOX9xFE", "2jAj-Z7_K0E"]],
      [MCC_CRM_13, ["ZEPngQzXWe0", "PqGWzRRYOZc"]],
      [MCC_CRM_14, ["qAXR4FvpG0Y", "FaRZ36DyQqI", "TfuUQZfkqpA"]],
    ];
    for (const [lesson, ids] of videos) {
      for (const id of ids) expect(lesson.content_html, lesson.slug).toContain(`youtube-nocookie.com/embed/${id}?rel=0`);
    }
    expect(MCC_CRM_09.content_html).toContain("Source: NTSB AAR-94-04 (1994)");
    expect(MCC_CRM_09.content_html).toContain("crm_cap737_hypnogram.webp");
    expect(MCC_CRM_10.content_html).toContain("Source: FAA-H-8083-25C (PHAK)");
    expect(MCC_CRM_11.content_html).toContain("Source: NTSB AAR-14-01 (2014)");
    expect(MCC_CRM_13.content_html).toContain("Source: NTSB AAR-82-08 (1982)");
    expect(MCC_CRM_13.content_html).toContain("Source: NTSB AAR-91-04 (1991)");
    expect(MCC_CRM_14.content_html).toContain("AAR-91-04");
  });

  it("applies the Gemini audit: Day 3 EASA theory, corrected dates and the Portland case in the summary", () => {
    for (const n of [12, 13, 14, 15, 16, 17, 18, 19]) expect(MCC_CRM_14.content_html).toContain(`SLIDE CRM-14.${n}:`);
    expect(MCC_CRM_14.content_html).toContain("Source: Regulation (EU) No 376/2014");
    expect(MCC_CRM_14.content_html).toContain("Source: EASA ED Decision 2015/022/R");
    expect(MCC_CRM_14.content_html).toContain("Portland, Oregon · 28 Dec 1978");
    expect(MCC_CRM_14.content_html).toContain("ACCIDENTS REVIEWED IN CRM-01 TO CRM-13");
    expect(MCC_CRM_04.content_html).toContain("In 1989 [August 1988]");
    expect(MCC_CRM_13.content_html).toContain("On July 19, 1989 [January 25, 1990]");
    expect(MCC_CRM_09.content_html).toContain("Sexual problems");
    expect(MCC_CRM_12.content_html).toContain("[the experiment ran for six days]");
    expect(MCC_CRM_11.content_html).toContain("that automation does NOT cause erosion");
    for (const lesson of [MCC_CRM_06, MCC_CRM_08, MCC_CRM_09, MCC_CRM_10, MCC_CRM_11, MCC_CRM_12, MCC_CRM_13, MCC_CRM_14]) {
      expect(lesson.content_html, lesson.slug).not.toMatch(/KSA 100 0[34] 00 00|KSA 100 02 0[67] 00/);
    }
  });

  it("shows no airline names, registrations or trainer-only CAP 737 sections", () => {
    for (const lesson of MCC_CRM_LESSONS) {
      const htmlNoUrls = lesson.content_html.replace(/https:\/\/[^\s"'>]+/g, "");
      expect(htmlNoUrls, lesson.slug).not.toMatch(/\b(?:iberia|vueling|ibs|united airlines|eastern(?! (?:standard|daylight|cultures))|colgan|continental|comair|us airways|delta|spanair|psa|air france|pan am|klm|cathay|asiana|kalitta|avianca|korean air|air florida|american international|hl7742|n814ck|ec-[a-z]{3}|g-[a-z]{4}|n\d{2,3}[a-z0-9]{1,3})\b/i);
      expect(htmlNoUrls.replace(/<!--[\s\S]*?-->/g, ""), lesson.slug).not.toMatch(/Application to Training|CRM trainer should|trainer \/ checker/i);
    }
  });
});

describe("MCC visible text in English (translated blocks)", () => {
  // Decisión 11-dic: todo el texto visible en inglés salvo el glosario, bloque a bloque (CRM, INT…).
  // Detecta acentos, ¿¡ y palabras españolas frecuentes.
  const SPANISH = /[áéíóúñÁÉÍÓÚÑ¿¡]|\b(?:de|del|la|las|los|el|y|en|con|para|por|una|qué|cómo|Vídeo|VÍDEO|Caso)\b/;
  // Todo el curso traducido (11-dic): CRM, INT, SOP, SIS y VAAF.
  const TRANSLATED = MCC_LESSONS;

  it("covers every MCC block", () => {
    expect(new Set(TRANSLATED.map((l) => l.slug.split("-")[0]))).toEqual(new Set(["int", "sop", "sis", "vaaf", "crm", "eoa"]));
  });

  it("keeps the visible slide body in English (outside the glossary)", () => {
    // En el cuerpo hay inglés literal con «de-plane», «en route»…: aquí solo palabras inequívocamente españolas.
    const SPANISH_BODY = /[áéíóúñÁÉÍÓÚÑ¿¡]|\b(?:del|los|las|una|para|que|con|por|sin|Vídeo|VÍDEO)\b/;
    for (const lesson of TRANSLATED) {
      for (const slide of lesson.content_html.split("<!-- pagebreak -->")) {
        const body = slide.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*data-glossary[^>]*>/g, "");
        for (const m of body.matchAll(/>([^<>]+)</g)) {
          const text = m[1].trim();
          if (text) expect(text, lesson.slug).not.toMatch(SPANISH_BODY);
        }
      }
    }
  });

  it("keeps lesson titles, module and course row in English", () => {
    for (const lesson of TRANSLATED) {
      expect(lesson.title, lesson.slug).not.toMatch(SPANISH);
      expect(lesson.module_title ?? "", lesson.slug).not.toMatch(SPANISH);
    }
  });

  it("keeps every slide title and video credit in English", () => {
    for (const lesson of TRANSLATED) {
      for (const m of lesson.content_html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)) {
        expect(m[1].trim(), lesson.slug).not.toMatch(SPANISH);
      }
      expect(lesson.content_html, lesson.slug).not.toContain(">Vídeo: ");
    }
  });
});

describe("MCC narration", () => {
  const slides = MCC_LESSONS.flatMap((lesson) => lesson.content_html.split("<!-- pagebreak -->"));
  const byId = new Map(slides.map((slide) => [mccSlideId(slide), slide]));

  it("keeps every generated audio in sync with its slide text (regenerate with scripts/generate_mcc_narration.mjs)", () => {
    for (const [id, entry] of Object.entries(MCC_NARRATION)) {
      const slide = byId.get(id);
      expect(slide, `${id} no existe`).toBeDefined();
      const text = mccNarrationText(slide!);
      expect(createHash("sha256").update(text, "utf8").digest("hex"), `${id}: el texto cambió; regenera su audio`).toBe(entry.sha256);
      expect(entry.seconds).toBeGreaterThan(5);
    }
  });

  it("links the audio only on narrated text slides, never on video slides", () => {
    for (const slide of slides) {
      const id = mccSlideId(slide);
      const narration = readSlideNarration(slide);
      if (id && MCC_NARRATION[id] && !isVideoSlideHtml(slide)) {
        expect(narration?.url, id!).toBe(mccNarrationUrl(id));
        expect(narration?.seconds, id!).toBe(MCC_NARRATION[id].seconds);
      } else {
        expect(narration, String(id)).toBeNull();
      }
    }
  });

  it("reads the slide body, not the title, and cleans editorial marks", () => {
    const slide = byId.get("CRM-01.2")!;
    const text = mccNarrationText(slide);
    expect(text).toContain("The introduction of cockpit voice recorders");
    expect(text).not.toContain(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(slide)![1].trim());
    expect(text).not.toContain("[...]");
    expect(speakableText("Climb to 5000ft at 250 kts, e.g. [the operator]")).toBe("Climb to 5000 feet at 250 knots, for example the operator");
  });

  it("reads card headings and alerts in slide order, but not bare references such as (a)", () => {
    const html = buildMccSlide({
      comment: "SLIDE TEST-01.1: test",
      eyebrow: "E",
      title: "1.1 Title",
      subtitle: "S",
      leftTitle: "L",
      rightTitle: "R",
      sourceRef: "Source: test",
      cards: [
        { heading: "Rest periods", paragraph: "Rest shall be adequate." },
        { heading: "(a)", bullets: ["First item"] },
      ],
      alert: { level: "NOTE", text: "Course example only." },
    });
    expect(mccNarrationText(html)).toBe("Rest periods. Rest shall be adequate. First item. Note: Course example only.");
  });

  it("reads slide ids of every block, including VAAF-T lessons", () => {
    expect(mccSlideId("<!-- SLIDE VAAF-T1.4: x -->")).toBe("VAAF-T1.4");
    expect(mccSlideId("<!-- SLIDE CRM-01.3b: x -->")).toBe("CRM-01.3b");
    expect(mccSlideId("<!-- SLIDE EOA-02.36: x -->")).toBe("EOA-02.36");
  });
});

describe("EOA block (Annex 10 §2.2.4)", () => {
  it("follows CRM-14 in module 6 with official public sources on every slide", () => {
    expect(MCC_EOA_LESSONS.map((l) => l.sequence_order)).toEqual([51, 52]);
    for (const lesson of MCC_EOA_LESSONS) {
      expect(lesson.module_title).toBe("Module 6 · Airline Operations Scenarios");
      expect(lesson.slug).toMatch(/^eoa-0\d-[a-z0-9-]+$/);
      expect(lesson.id).toMatch(/^a3200000-0000-0000-0000-0000000006\d\d$/);
      const slides = lesson.content_html.split("<!-- pagebreak -->");
      expect(slides.length, lesson.slug).toBeGreaterThanOrEqual(17);
      for (const slide of slides) {
        expect(slide).toMatch(/<!-- SLIDE EOA-0\d\.\d+[bc]?: [^>]*\| Source: (Regulation \(EU\)|EASA Easy Access Rules|Video)/);
      }
    }
  });
});
