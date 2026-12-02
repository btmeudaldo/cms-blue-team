import { describe, expect, it } from "vitest";

import {
  MAX_PLAYBACK_STEP_SECONDS,
  VIDEO_WATCH_THRESHOLD,
  countWatchedSeconds,
  createWatchedSeconds,
  mergeSavedBits,
  recordPlayback,
  requiredWatchSeconds,
  watchedToBits,
} from "./video-watch";

describe("video watch tracking", () => {
  it("marks the seconds played between two samples", () => {
    const watched = createWatchedSeconds(10);
    expect(recordPlayback(watched, 0, 1)).toBe(1);
    expect(recordPlayback(watched, 1, 2.5)).toBe(2);
    expect(countWatchedSeconds(watched)).toBe(3);
  });

  it("does not count a forward seek or going backwards", () => {
    const watched = createWatchedSeconds(100);
    expect(recordPlayback(watched, 5, 5 + MAX_PLAYBACK_STEP_SECONDS + 1)).toBe(0);
    expect(recordPlayback(watched, 50, 40)).toBe(0);
    expect(countWatchedSeconds(watched)).toBe(0);
  });

  it("does not count the same stretch twice when rewatched", () => {
    const watched = createWatchedSeconds(10);
    recordPlayback(watched, 2, 3);
    expect(recordPlayback(watched, 2, 3)).toBe(0);
    expect(countWatchedSeconds(watched)).toBe(1);
  });

  it("never marks beyond the video duration", () => {
    const watched = createWatchedSeconds(5);
    recordPlayback(watched, 4, 6);
    expect(countWatchedSeconds(watched)).toBe(1);
  });

  it("converts the watched map to bits and merges saved progress", () => {
    const watched = createWatchedSeconds(5);
    recordPlayback(watched, 0, 2);
    expect(watchedToBits(watched)).toBe("11000");
    expect(mergeSavedBits(watched, "00011")).toBe(true);
    expect(watchedToBits(watched)).toBe("11011");
    expect(mergeSavedBits(watched, "11011")).toBe(false);
  });

  it("ignores saved progress of a different length or malformed", () => {
    const watched = createWatchedSeconds(5);
    expect(mergeSavedBits(watched, "111")).toBe(false);
    expect(mergeSavedBits(watched, "1x111")).toBe(false);
    expect(mergeSavedBits(watched, null)).toBe(false);
    expect(countWatchedSeconds(watched)).toBe(0);
  });

  it("requires 90 % of the video to advance", () => {
    expect(VIDEO_WATCH_THRESHOLD).toBe(0.9);
    expect(requiredWatchSeconds(364)).toBe(328);
    expect(requiredWatchSeconds(0)).toBe(0);
  });
});
