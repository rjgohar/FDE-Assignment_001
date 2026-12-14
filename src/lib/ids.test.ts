import { describe, expect, it } from "vitest";
import { isUuid } from "./ids";

describe("isUuid", () => {
  it("accepts a well-formed uuid", () => {
    expect(isUuid("3f2b8c1e-9a4d-4e6f-8b7a-1c2d3e4f5a6b")).toBe(true);
  });

  it("accepts an uppercase uuid", () => {
    expect(isUuid("3F2B8C1E-9A4D-4E6F-8B7A-1C2D3E4F5A6B")).toBe(true);
  });

  it("rejects a non-uuid deck url segment", () => {
    expect(isUuid("not-a-uuid")).toBe(false);
  });

  it("rejects a uuid with extra characters", () => {
    expect(isUuid("3f2b8c1e-9a4d-4e6f-8b7a-1c2d3e4f5a6b1")).toBe(false);
  });
});
