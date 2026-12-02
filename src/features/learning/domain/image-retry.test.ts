import { describe, expect, it } from "vitest";

import { IMAGE_RETRY_MAX, buildImageRetryUrl, imageRetryDelayMs } from "./image-retry";

describe("buildImageRetryUrl", () => {
  const base = "https://www.blueteam.es/elearning/media/mcc/pdp/p421_management_of_abnormal_operations.webp";

  it("adds _r to a URL with a version and keeps the version", () => {
    expect(buildImageRetryUrl(`${base}?v=1795626001`, 1)).toBe(`${base}?v=1795626001&_r=1`);
  });

  it("adds _r to a URL without query", () => {
    expect(buildImageRetryUrl(base, 1)).toBe(`${base}?_r=1`);
  });

  it("replaces a previous _r instead of piling them up", () => {
    expect(buildImageRetryUrl(`${base}?v=1&_r=1`, 2)).toBe(`${base}?v=1&_r=2`);
  });

  it("keeps the hash fragment", () => {
    expect(buildImageRetryUrl(`${base}?v=1#x`, 1)).toBe(`${base}?v=1&_r=1#x`);
  });
});

describe("image retry policy", () => {
  it("retries twice, waiting 3 s and then 8 s", () => {
    expect(IMAGE_RETRY_MAX).toBe(2);
    expect(imageRetryDelayMs(1)).toBe(3000);
    expect(imageRetryDelayMs(2)).toBe(8000);
  });
});
