# 03: Study mode with Leitner boxes

**What to build:** Clicking Study runs one pass through every card in the deck, weakest first. Each card shows its front, then "Show answer" reveals the back, then the learner clicks "Got it" or "Missed it". The new box is saved right away. After the last card, a summary shows how the session went.

The Leitner rules (spec, "Leitner Rules") live in one pure module, built test first:
- `nextBox(box, correct)`: correct gives min(box + 1, 5); wrong gives 1
- `orderStudyQueue(cards)`: box ascending, then never-reviewed cards first, then oldest `last_reviewed_at`, then `created_at`. It returns a new array

The queue is built once when the session starts and never changes during it.

Spec: `.scratch/studysprint-mvp/spec.md`

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] AC22: `nextBox(1, true) = 2`, `nextBox(4, true) = 5`, `nextBox(5, true) = 5` (Vitest, written first)
- [ ] AC23: `nextBox(b, false) = 1` for every b in 1–5
- [ ] AC24: `orderStudyQueue` follows Leitner Rule 6 and doesn't change its input
- [ ] AC10: Cards in boxes 3, 1, 2 are shown in the order box 1, box 2, box 3
- [ ] AC11: Within a box, never-reviewed cards come first, then the oldest review
- [ ] AC12: Each card shows the front and "Show answer" first. After clicking it, the back plus "Got it" and "Missed it" are shown
- [ ] AC13–AC15: "Got it" on box 2 gives box 3; "Got it" on box 5 stays at 5; "Missed it" on box 4 gives box 1. All are saved in the database
- [ ] AC16: Every answer sets `last_reviewed_at` to the time of the answer
- [ ] AC17: A progress label shows "Card N / Total"
- [ ] AC18: A missed card isn't shown again in the same session
- [ ] AC19: The end screen shows "Session complete: X correct, Y missed" and a "Back to deck" link
- [ ] AC20: Box changes already answered are kept if the tab is closed mid-session
- [ ] AC21: The study page for an empty deck shows "Add cards first" and a link back to the deck
