import { describe, expect, it } from "vitest";
import { isStaleBuildError } from "./client-route-loader";

describe("isStaleBuildError", () => {
  it("detects errors from a tab that still runs the previous deploy", () => {
    expect(isStaleBuildError(new TypeError("i[e] is not a function"))).toBe(true);
    expect(isStaleBuildError(Object.assign(new Error("x"), { name: "ChunkLoadError" }))).toBe(true);
    expect(isStaleBuildError(new Error("Loading chunk 2402 failed."))).toBe(true);
  });

  it("ignores ordinary application errors", () => {
    expect(isStaleBuildError(new Error("No se pudieron cargar los datos académicos. Inténtalo de nuevo."))).toBe(false);
    expect(isStaleBuildError(new TypeError("lesson.title.trim is not a function"))).toBe(false);
    expect(isStaleBuildError(null)).toBe(false);
  });
});
