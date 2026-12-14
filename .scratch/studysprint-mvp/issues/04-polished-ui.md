# 04: Polished UI with the frontend-design skill

**What to build:** Give the three pages (home, deck, study) a deliberate, consistent look using the `frontend-design` skill, with no change in behaviour. The study screen should feel focused: one big card, clear "Show answer" / "Got it" / "Missed it" buttons and visible progress. Box levels should be easy to scan in the card list, for example with a small badge per box. Everything must work on a phone screen.

Spec: `.scratch/studysprint-mvp/spec.md`

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] Run the `frontend-design` skill and apply one consistent visual direction across all three pages
- [ ] Every page is usable at 375px width with no horizontal scrolling
- [ ] Buttons and inputs have visible focus states and usable tap targets
- [ ] Error messages ("Front is required", etc.) appear next to the field they belong to
- [ ] Only Tailwind is used, no new UI packages (ask before adding any npm package)
- [ ] AC1–AC21 still pass, with no change to the text or behaviour they specify, and `npm test` still passes
