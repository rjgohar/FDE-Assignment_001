import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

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
      error: "Deck name must be 200 characters or fewer",
    });
  });
});

describe("validateCard", () => {
  it("rejects an empty front", () => {
    expect(validateCard("", "4")).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a whitespace-only front", () => {
    expect(validateCard("   ", "4")).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a whitespace-only back", () => {
    expect(validateCard("2+2", "   ")).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("reports both errors when front and back are empty", () => {
    expect(validateCard("", "")).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("rejects a front longer than 200 characters", () => {
    expect(validateCard("a".repeat(201), "4")).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects a back longer than 200 characters", () => {
    expect(validateCard("2+2", "b".repeat(201))).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("accepts front and back of exactly 200 characters", () => {
    const front = "a".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard(front, back)).toEqual({
      ok: true,
      value: { front, back },
    });
  });

  it("accepts a valid card and trims both fields", () => {
    expect(validateCard(" 2+2 ", "\t4\n")).toEqual({
      ok: true,
      value: { front: "2+2", back: "4" },
    });
  });
});
