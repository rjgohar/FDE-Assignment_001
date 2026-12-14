import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    expect(validateDeckName("")).toEqual({
      ok: false,
      error: "Deck name is required",
    });
  });

  it("rejects a whitespace-only name", () => {
    expect(validateDeckName("   \t\n")).toEqual({
      ok: false,
      error: "Deck name is required",
    });
  });

  it("rejects a missing form field", () => {
    expect(validateDeckName(null)).toEqual({
      ok: false,
      error: "Deck name is required",
    });
  });

  it("accepts a name and trims surrounding whitespace", () => {
    expect(validateDeckName("  Biology ")).toEqual({
      ok: true,
      value: "Biology",
    });
  });

  it("accepts a name of exactly 200 characters", () => {
    const name = "a".repeat(200);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("rejects a name longer than 200 characters", () => {
    expect(validateDeckName("a".repeat(201))).toEqual({
      ok: false,
      error: "Deck name must be 200 characters or less",
    });
  });
});
