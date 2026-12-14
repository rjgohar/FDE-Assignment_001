# Spec: StudySprint MVP

Status: ready-for-agent

## Problem Statement

**Users:** students and self-learners who want quick, free flashcard practice on a laptop or phone, without creating an account.

I want to memorise facts with flashcards, but going through a pile of cards in a fixed order wastes time on cards I already know and doesn't give enough repetition to the ones I keep getting wrong. I need a simple place to keep decks of question/answer cards and a study mode that puts my weakest cards first, without signing up for an account.

## Solution

StudySprint is a small web app with no login. Anyone who opens it can create decks, add cards (front = question, back = answer) and study a deck. Studying uses Leitner boxes. Every card starts in box 1. Getting a card right moves it up one box (to a maximum of 5), and getting it wrong sends it back to box 1. A study session goes through every card in the deck once, lowest box first, so weak cards come up before well-known ones. Progress is saved after each answer, and the session ends with a short summary.

## User Stories

1. As a learner, I want to see a list of all decks on the home page, so that I can pick one to work on.
2. As a learner, I want to create a deck by entering a name, so that I can group related cards.
3. As a learner, I want new decks to appear in the list right after I create them, so that I know the deck was saved.
4. As a learner, I want to be stopped from creating a deck with an empty name, so that I don't end up with unlabelled decks.
5. As a learner, I want to delete a deck, so that I can remove decks I no longer need.
6. As a learner, I want deleting a deck to also delete its cards, so that no orphaned cards are left behind.
7. As a learner, I want to open a deck and see all its cards, so that I can review what it contains.
8. As a learner, I want to add a card by entering a front (question) and a back (answer), so that I can build up the deck.
9. As a learner, I want to be stopped from adding a card with an empty front or back, so that every card can actually be studied.
10. As a learner, I want new cards to start in box 1, so that they are treated as unlearned.
11. As a learner, I want to see each card's current box in the deck view, so that I can tell how well I know it.
12. As a learner, I want to delete a single card, so that I can remove mistakes or cards I no longer need. (To fix a typo, I delete the card and add it again.)
13. As a learner, I want a Study button on a deck that has cards, so that I can start a session.
14. As a learner, I want a deck with no cards to show "Add cards first" instead of a Study button, so that I don't start an empty session.
15. As a learner, I want the study session to show cards from lower boxes before higher boxes, so that I practise my weakest cards first.
16. As a learner, I want cards in the same box ordered by the time they were last reviewed, oldest first and never-reviewed cards ahead of everything else, so that every card gets a turn.
17. As a learner, I want to see only the front of a card at first, so that I can try to recall the answer.
18. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
19. As a learner, I want "Got it" and "Missed it" buttons after the answer is revealed, so that I can grade myself honestly.
20. As a learner, I want "Got it" to move the card up one box, so that I see cards I know less often in priority.
21. As a learner, I want a card already in box 5 to stay in box 5 when I get it right, so that boxes never go past the maximum.
22. As a learner, I want "Missed it" to send the card back to box 1 from any box, so that forgotten cards get more practice.
23. As a learner, I want each answer saved right away, so that I keep my progress if I close the tab in the middle of a session.
24. As a learner, I want each card to be shown only once per session, even if I miss it, so that a session has a clear end.
25. As a learner, I want to see how far through the session I am (e.g. "3 / 10"), so that I know how much is left.
26. As a learner, I want a summary at the end showing how many I got right and how many I missed, so that I can see how the session went.
27. As a learner, I want a link from the summary back to the deck, so that I can add cards or study again.
28. As a learner, I want progress to persist between visits, so that the boxes reflect everything I have studied so far.

## Leitner Rules

1. There are exactly 5 boxes, numbered 1 to 5. Every card is in exactly one box.
2. A new card starts in box 1.
3. **Correct ("Got it"):** the card moves up one box: 1→2, 2→3, 3→4, 4→5. A card in box 5 stays in box 5.
4. **Wrong ("Missed it"):** the card goes to box 1 from any box, including box 1.
5. Every answer, right or wrong, sets the card's `last_reviewed_at` to the current time.
6. **Order cards appear in:** the study queue holds every card in the deck, sorted by:
   1. `box` ascending (box 1 first);
   2. then, within the same box, never-reviewed cards (`last_reviewed_at` is null) first;
   3. then by `last_reviewed_at` ascending (oldest first);
   4. then by `created_at` ascending, as a final tie-breaker so the order is stable.
7. The queue is built once when the session starts and doesn't change during it. Each card appears exactly once per session, and a missed card doesn't come back in the same session, even though its box is now 1.
8. There's no time-based scheduling: every card in the deck is in every session, whatever its box.

## Acceptance Criteria

**Decks**

- AC1: On the home page, entering "Biology" and submitting creates a deck named "Biology", and it appears in the deck list without reloading the page.
- AC2: Submitting the deck form with an empty or whitespace-only name creates no deck and shows "Deck name is required".
- AC3: With no decks, the home page shows "No decks yet. Create one above."
- AC4: Clicking Delete on a deck removes it from the list. Its cards are deleted from the database too, and opening its URL afterwards shows "Deck not found".

**Cards**

- AC5: On a deck page, entering front "2+2" and back "4" and submitting adds the card to the list, showing front, back and "Box 1".
- AC6: Saving a card with an empty or whitespace-only front creates no card and shows "Front is required".
- AC7: Saving a card with an empty or whitespace-only back creates no card and shows "Back is required".
- AC8: Clicking Delete on a card removes it from the deck's list and from the database.
- AC9: A deck with 0 cards shows "Add cards first" and no Study button. A deck with 1 or more cards shows a Study button that opens the study page.

**Study session**

- AC10: For a deck with cards in boxes 3, 1, 2 (created in that order, never reviewed), the session shows them in the order box 1, box 2, box 3.
- AC11: Within one box, a never-reviewed card is shown before a reviewed card, and a card reviewed yesterday is shown before one reviewed today.
- AC12: Each card first shows only the front and a "Show answer" button. Clicking it reveals the back and shows "Got it" and "Missed it", and nothing else.
- AC13: Clicking "Got it" on a box-2 card sets the card to box 3 in the database. Reloading the deck page shows "Box 3".
- AC14: Clicking "Got it" on a box-5 card leaves it at box 5.
- AC15: Clicking "Missed it" on a box-4 card sets it to box 1.
- AC16: After any answer, the card's `last_reviewed_at` is set to the time of the answer.
- AC17: A progress label shows "Card N / Total" (e.g. "Card 3 / 10").
- AC18: A card answered "Missed it" isn't shown again in the same session.
- AC19: After the last card, the page shows "Session complete: X correct, Y missed", where X + Y equals the number of cards, plus a "Back to deck" link.
- AC20: Closing the tab after answering 3 of 10 cards keeps those 3 box changes. Reloading the deck page shows the updated boxes.
- AC21: Opening the study page for a deck with no cards shows "Add cards first" and a link back to the deck.

**Leitner module (automated, Vitest)**

- AC22: `nextBox(1, true) = 2`, `nextBox(4, true) = 5`, `nextBox(5, true) = 5`.
- AC23: `nextBox(b, false) = 1` for every b in 1–5.
- AC24: `orderStudyQueue` returns cards ordered as in Leitner Rule 6 and doesn't change its input array.

## Implementation Decisions

- **Stack:** Next.js App Router deployed on Vercel, with Supabase Postgres for storage and Tailwind for styling. No authentication and no AI features.
- **Shared data:** there is one shared global dataset. Every visitor sees and changes the same decks, cards and box values. This is a deliberate MVP simplification.
- **Schema:**
  - `decks`: id, name (required, non-empty), created_at.
  - `cards`: id, deck_id (foreign key to decks, cascade on delete), front (required), back (required), box (small integer, not null, default 1, constrained to 1–5), last_reviewed_at (nullable timestamp, null means never reviewed), created_at.
  - Box and review state are stored directly on the card. There is no separate progress or review-history table.
- **Data access is server-only:** Server Components read the data and Server Actions do all writes (create/delete deck, create/delete card, record answer). The Supabase key lives in a server-only environment variable. The browser never calls Supabase directly, and anon access is denied at the database level.
- **Leitner module:** a pure module with no I/O holds all study rules:
  - `nextBox(box, correct) → box`: correct gives min(box + 1, 5); wrong gives 1.
  - `orderStudyQueue(cards) → cards`: sorts exactly as in Leitner Rule 6 (box, then never-reviewed first, then oldest review, then created_at). It returns a new array and doesn't mutate its input.
  - The constants (min box 1, max box 5) are defined in this module.
- **Record-answer action:** takes a card id and a correct/wrong flag. It reads the card's current box, applies `nextBox`, and writes the new box together with last_reviewed_at = now. Concurrent sessions on the same deck are last-write-wins.
- **Study session:** the queue is built once when the session page loads, using `orderStudyQueue`, and stays fixed for the rest of the session. Progress through the queue and the running correct/missed counts are client state on the study page. Each answer calls the record-answer action and then moves to the next card. Once the last card is answered, the summary is shown.
- **Pages:** the home page (deck list, create deck, delete deck); the deck page (card list with boxes, add card, delete card, Study button or "Add cards first"); the study page (one-pass session and summary).
- **Validation:** empty deck names and empty card fronts/backs are rejected on the server, with matching required inputs in the form.

## Testing Decisions

- A good test checks external behaviour through the module's public interface (inputs in, outputs out), not internal implementation details, so tests keep passing when the internals are refactored.
- **The only seam is the pure Leitner module**, tested with Vitest unit tests:
  - `nextBox`: correct moves up one box (1→2, 4→5); correct at 5 stays at 5; wrong from any box (1–5) goes to 1.
  - `orderStudyQueue`: lower boxes come first; within a box, never-reviewed cards come first and then the oldest review; the input array is not mutated.
- Server Actions, pages and the database are not tested automatically. They are thin glue around the tested module, and they are checked by hand in the browser.
- No end-to-end or component tests.
- **Prior art:** none. The repo is new, and these are its first tests.

## Out of Scope

- Accounts, login, or per-user or per-browser data.
- Editing decks or cards (delete and re-create instead).
- Resetting progress.
- Time-based Leitner scheduling (box N due every N days).
- Typed answers or automatic answer checking.
- Repeating missed cards within the same session.
- Review history or statistics beyond the end-of-session summary.
- Handling concurrent study sessions (last write wins).
- Any AI features.
- End-to-end or component tests.

## Further Notes

- The shared global dataset and last-write-wins behaviour should be listed in the README as known limitations.
- This is a 2-hour assignment. Keep the code minimal, and prefer the simple path over extensibility.
- Supabase credentials go in `.env.local` (already gitignored) and in the Vercel project's environment variables. They are never committed.
