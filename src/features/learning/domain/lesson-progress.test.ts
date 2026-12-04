import { describe, expect, it } from "vitest";
import {
  canCompleteLesson,
  estimateSlideSeconds,
  formatLessonSeconds,
  getSlideRealMinSeconds,
  getSlideRealMinSecondsForIndex,
  getSlideTargetSecondsList,
  getSlideVideoSeconds,
  getSlideWordCount,
  hasSlideImage,
  remainingLessonSeconds,
  restoreSlideProgressFromActiveSeconds,
} from "./lesson-progress";
describe("server acknowledged lesson time", () => {
  it("computes real per-slide durations and formats seconds cleanly", () => {
    expect(getSlideRealMinSeconds(2700, 20)).toBe(135);
    expect(getSlideRealMinSeconds(10, 2)).toBe(5);
    expect(getSlideRealMinSeconds(0, 10)).toBe(0);
    expect(formatLessonSeconds(45)).toBe("45s");
    expect(formatLessonSeconds(135)).toBe("2:15");
    expect(formatLessonSeconds(3600)).toBe("60:00");
  });
  it("restores remaining time from the persisted active seconds", () => {
    expect(
      remainingLessonSeconds(60, { active_seconds: 45, is_completed: false }),
    ).toBe(15);
    expect(remainingLessonSeconds(60, null)).toBe(60);
  });
  it("never enables completion before acknowledgement or after an error", () => {
    expect(canCompleteLesson(null, 0, true, true, false)).toBe(false);
    expect(
      canCompleteLesson(
        { active_seconds: 60, is_completed: false },
        60,
        true,
        true,
        true,
      ),
    ).toBe(false);
  });
  it("requires persisted minimum time and reading interaction", () => {
    expect(
      canCompleteLesson(
        { active_seconds: 59, is_completed: false },
        60,
        true,
        true,
        false,
      ),
    ).toBe(false);
    expect(
      canCompleteLesson(
        { active_seconds: 60, is_completed: false },
        60,
        false,
        true,
        false,
      ),
    ).toBe(false);
    expect(
      canCompleteLesson(
        { active_seconds: 60, is_completed: false },
        60,
        true,
        true,
        false,
      ),
    ).toBe(true);
  });

  it("allocates exact data-video-seconds to video slides and splits remaining budget across text slides", () => {
    const textSlide = '<div class="lesson-slide-container"><p>Text</p></div>';
    const videoSlide =
      '<div class="lesson-slide-container"><div class="lesson-video-wrapper" data-video-seconds="452"></div></div>';
    const slidesNoVideo = Array.from({ length: 15 }, () => textSlide);
    expect(getSlideRealMinSecondsForIndex(2400, slidesNoVideo, 0)).toBe(
      getSlideRealMinSeconds(2400, 15),
    );

    const slidesOneVideo = slidesNoVideo.map((s, idx) => (idx === 4 ? videoSlide : s));
    expect(getSlideVideoSeconds(videoSlide)).toBe(452);
    expect(getSlideRealMinSecondsForIndex(2700, slidesOneVideo, 0)).toBe(161);
    expect(getSlideRealMinSecondsForIndex(2700, slidesOneVideo, 4)).toBe(452);

    const secondVideoSlide =
      '<div class="lesson-slide-container"><div class="lesson-video-wrapper" data-video-seconds="300"></div></div>';
    const slidesTwoVideos = slidesOneVideo.map((s, idx) => (idx === 10 ? secondVideoSlide : s));
    expect(getSlideRealMinSecondsForIndex(3000, slidesTwoVideos, 1)).toBe(173);
    expect(getSlideRealMinSecondsForIndex(3000, slidesTwoVideos, 4)).toBe(452);
    expect(getSlideRealMinSecondsForIndex(3000, slidesTwoVideos, 10)).toBe(300);

    expect(getSlideRealMinSecondsForIndex(300, [textSlide, videoSlide], 0)).toBe(1);
    expect(getSlideRealMinSecondsForIndex(300, [textSlide, videoSlide], 1)).toBe(452);
  });

  it("estimates slide time from word count (both columns), image presence, or full video duration", () => {
    const makeSlide = (words: number, withImg = false) =>
      `<div class="lesson-slide-container"><div class="grid" data-left-pct="50"><div>${Array.from({ length: words }, (_, i) => `w${i}`).join(" ")}</div>${withImg ? '<img src="fig.webp" alt="fig" />' : ""}</div></div>`;
    const shortSlide = makeSlide(54);
    const mediumSlide = makeSlide(110);
    const mediumWithImg = makeSlide(110, true);
    const denseSlide = makeSlide(229);
    const twoColSlide = `<div class="lesson-slide-container"><h1>Header ignored</h1><div class="grid" data-left-pct="50"><div>${Array.from({ length: 100 }, (_, i) => `l${i}`).join(" ")}</div><div>${Array.from({ length: 120 }, (_, i) => `r${i}`).join(" ")}</div></div></div>`;

    expect(getSlideWordCount(shortSlide)).toBe(54);
    expect(getSlideWordCount(denseSlide)).toBe(229);
    expect(getSlideWordCount(twoColSlide)).toBe(220);
    expect(hasSlideImage(mediumSlide)).toBe(false);
    expect(hasSlideImage(mediumWithImg)).toBe(true);

    // Equilibrado: 135 ppm (~0.44 s/palabra) + 20 s por imagen, acotado a 30..160 s
    expect(estimateSlideSeconds(shortSlide)).toBe(30);
    expect(estimateSlideSeconds(mediumSlide)).toBe(49);
    expect(estimateSlideSeconds(mediumWithImg)).toBe(69);
    expect(estimateSlideSeconds(denseSlide)).toBe(102);

    const targets = getSlideTargetSecondsList(900, [shortSlide, mediumSlide, denseSlide]);
    expect(targets).toHaveLength(3);
    expect(targets[0]).toBeLessThan(targets[1]);
    expect(targets[1]).toBeLessThan(targets[2]);
    expect(targets.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(900);

    const targetsImg = getSlideTargetSecondsList(300, [mediumSlide, mediumWithImg]);
    expect(targetsImg[1]).toBeGreaterThan(targetsImg[0]);

    const withVideo = `${mediumWithImg}<div class="lesson-video-wrapper" data-video-seconds="300"></div>`;
    expect(estimateSlideSeconds(withVideo)).toBe(300);
    const targetsWithVideo = getSlideTargetSecondsList(900, [shortSlide, withVideo, denseSlide]);
    expect(targetsWithVideo[1]).toBe(300);
  });

  it("restores completed slides, partial elapsed time and resume index from active_seconds", () => {
    const targets = [90, 270, 200, 150];

    expect(restoreSlideProgressFromActiveSeconds(0, targets)).toEqual({
      completedPages: {},
      pageSecondsElapsed: {},
      resumePageIndex: 0,
    });

    expect(restoreSlideProgressFromActiveSeconds(360, targets)).toEqual({
      completedPages: { 0: true, 1: true },
      pageSecondsElapsed: { 0: 90, 1: 270 },
      resumePageIndex: 2,
    });

    expect(restoreSlideProgressFromActiveSeconds(150, targets)).toEqual({
      completedPages: { 0: true },
      pageSecondsElapsed: { 0: 90, 1: 60 },
      resumePageIndex: 1,
    });

    expect(restoreSlideProgressFromActiveSeconds(900, targets)).toEqual({
      completedPages: { 0: true, 1: true, 2: true, 3: true },
      pageSecondsElapsed: { 0: 90, 1: 270, 2: 200, 3: 150 },
      resumePageIndex: 3,
    });
  });

  it("never resumes past the slides the learner actually completed", () => {
    const targets = [90, 270, 200, 150];
    // Tiempo de sobra para las 4, pero solo completó la primera: retoma en la 2 desde cero.
    expect(restoreSlideProgressFromActiveSeconds(900, targets, 1)).toEqual({
      completedPages: { 0: true },
      pageSecondsElapsed: { 0: 90 },
      resumePageIndex: 1,
    });
    // El tiempo sigue siendo un tope: completed_slides no salta diapositivas sin tiempo.
    expect(restoreSlideProgressFromActiveSeconds(150, targets, 4)).toEqual({
      completedPages: { 0: true },
      pageSecondsElapsed: { 0: 90, 1: 60 },
      resumePageIndex: 1,
    });
    // Sin dato guardado (null): comportamiento anterior, solo por tiempo.
    expect(restoreSlideProgressFromActiveSeconds(360, targets, null)).toEqual(
      restoreSlideProgressFromActiveSeconds(360, targets),
    );
    expect(restoreSlideProgressFromActiveSeconds(900, targets, 0).resumePageIndex).toBe(0);
  });
});
