import { describe, expect, it } from "vitest";
import { isStaleBuildError } from "./client-route-loader";

describe("isStaleBuildError", () => {
  it("detects errors from a tab that still runs the previous deploy", () => {
    expect(isStaleBuildError(new TypeError("i[e] is not a function"))).toBe(true);
    expect(isStaleBuildError(Object.assign(new Error("x"), { name: "ChunkLoadError" }))).toBe(true);
    expect(isStaleBuildError(new Error("Loading chunk 2402 failed."))).toBe(true);
  });

  it("detects the dynamic import messages of Chrome, Firefox and Safari", () => {
    expect(isStaleBuildError(new TypeError("Failed to fetch dynamically imported module: https://x/_next/a.js"))).toBe(true);
    expect(isStaleBuildError(new TypeError("error loading dynamically imported module"))).toBe(true);
    expect(isStaleBuildError(new TypeError("Importing a module script failed."))).toBe(true);
    expect(isStaleBuildError(new TypeError("i[e] is not a function. (In 'i[e](t)', 'i[e]' is undefined)"))).toBe(true);
  });

  it("ignores ordinary application errors", () => {
    expect(isStaleBuildError(new Error("No se pudieron cargar los datos académicos. Inténtalo de nuevo."))).toBe(false);
    expect(isStaleBuildError(new TypeError("lesson.title.trim is not a function"))).toBe(false);
    expect(isStaleBuildError(null)).toBe(false);
  });
});
