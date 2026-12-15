import { describe, expect, it } from "vitest";
import { nextBox, orderStudyQueue } from "./leitner";

type TestCard = {
  id: string;
  box: number;
  last_reviewed_at: string | null;
  created_at: string;
};

function card(
  id: string,
  box: number,
  created_at: string,
  last_reviewed_at: string | null = null,
): TestCard {
  return { id, box, last_reviewed_at, created_at };
}

const ids = (cards: TestCard[]) => cards.map((c) => c.id);

describe("nextBox", () => {
  it("moves a correct card up one box", () => {
    expect(nextBox(1, true)).toBe(2);
    expect(nextBox(4, true)).toBe(5);
  });

  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("keeps a correct card in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("sends a missed card from box %i to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

describe("orderStudyQueue", () => {
  it("shows lower boxes first", () => {
    const cards = [
      card("box3", 3, "2026-01-01T10:00:00Z"),
      card("box1", 1, "2026-01-01T10:01:00Z"),
      card("box2", 2, "2026-01-01T10:02:00Z"),
    ];
    expect(ids(orderStudyQueue(cards))).toEqual(["box1", "box2", "box3"]);
  });

  it("given cards in boxes 3, 1, 2, the next card is the box-1 card", () => {
    const cards = [
      card("box3", 3, "2026-01-01T10:00:00Z"),
      card("box1", 1, "2026-01-01T10:01:00Z"),
      card("box2", 2, "2026-01-01T10:02:00Z"),
    ];
    expect(orderStudyQueue(cards)[0].id).toBe("box1");
  });

  it("within a box, shows never-reviewed cards first, then the oldest review", () => {
    const cards = [
      card("today", 2, "2026-01-01T10:00:00Z", "2026-03-02T09:00:00Z"),
      card("yesterday", 2, "2026-01-01T10:01:00Z", "2026-03-01T09:00:00Z"),
      card("never", 2, "2026-01-01T10:02:00Z"),
    ];
    expect(ids(orderStudyQueue(cards))).toEqual(["never", "yesterday", "today"]);
  });

  it("breaks ties by creation time, oldest first", () => {
    const reviewed = "2026-03-01T09:00:00Z";
    const cards = [
      card("newer-never", 1, "2026-01-03T10:00:00Z"),
      card("newer-reviewed", 1, "2026-01-02T10:00:00Z", reviewed),
      card("older-never", 1, "2026-01-01T10:00:00Z"),
      card("older-reviewed", 1, "2026-01-01T09:00:00Z", reviewed),
    ];
    expect(ids(orderStudyQueue(cards))).toEqual([
      "older-never",
      "newer-never",
      "older-reviewed",
      "newer-reviewed",
    ]);
  });

  it("compares review times as moments, not text", () => {
    const cards = [
      card("9am-utc", 1, "2026-01-01T10:00:00Z", "2026-03-01T09:00:00Z"),
      card("8am-utc", 1, "2026-01-01T10:01:00Z", "2026-03-01T10:00:00+02:00"),
    ];
    expect(ids(orderStudyQueue(cards))).toEqual(["8am-utc", "9am-utc"]);
  });

  it("does not change its input array", () => {
    const cards = [
      card("b", 2, "2026-01-01T10:00:00Z"),
      card("a", 1, "2026-01-01T10:01:00Z"),
    ];
    const before = [...cards];
    const result = orderStudyQueue(cards);
    expect(cards).toEqual(before);
    expect(result).not.toBe(cards);
  });
});
