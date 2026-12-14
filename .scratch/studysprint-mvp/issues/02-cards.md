# 02: Add cards to a deck, with validation

**What to build:** Clicking a deck opens its page. It shows the deck name and a list of its cards, each with front, back and current box. A form adds a card with a front (question) and a back (answer). The server rejects an empty or too-long field and shows a clear message. Cards can be deleted. A deck with cards shows a Study button, and an empty deck shows "Add cards first" instead.

Spec: `.scratch/studysprint-mvp/spec.md`

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] AC5: Front "2+2" and back "4" adds a card that shows "2+2", "4" and "Box 1"
- [ ] AC6: An empty or whitespace-only front creates no card and shows "Front is required"
- [ ] AC7: An empty or whitespace-only back creates no card and shows "Back is required"
- [ ] A front over 200 characters creates no card and shows "Front must be 200 characters or fewer"
- [ ] A back over 200 characters creates no card and shows "Back must be 200 characters or fewer"
- [ ] All validation runs on the server. Form attributes only mirror it
- [ ] AC8: Deleting a card removes it from the list and the database
- [ ] AC9: A deck with 0 cards shows "Add cards first" and no Study button. A deck with 1 or more cards shows a Study button linking to the study page
- [ ] Validation logic has unit tests, written first
