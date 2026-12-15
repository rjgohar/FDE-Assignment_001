import { describe, expect, it } from "vitest";
import { cardCountLabel } from "./format";

describe("cardCountLabel", () => {
  it("uses the singular for one card", () => {
    expect(cardCountLabel(1)).toBe("1 card");
  });

  it("uses the plural for zero or several cards", () => {
    expect(cardCountLabel(0)).toBe("0 cards");
    expect(cardCountLabel(3)).toBe("3 cards");
  });
});
