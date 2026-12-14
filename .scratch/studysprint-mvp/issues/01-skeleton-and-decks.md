# 01: App skeleton + create and list decks

**What to build:** A visitor opens StudySprint and lands on the home page. It lists every deck stored in Supabase. They can create a deck by name and delete one. This ticket also sets up the project the other tickets build on: Next.js (App Router, TypeScript), Tailwind, Vitest, the full Supabase schema (`decks` and `cards`, as in the spec's data model), and a server-only Supabase client that reads `SUPABASE_SECRET_KEY` from `process.env`. Keep the styling plain; ticket 04 polishes it.

Spec: `.scratch/studysprint-mvp/spec.md`

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all succeed
- [ ] The schema is committed as a SQL migration: `cards.box` defaults to 1 with a check of 1–5, `cards.deck_id` cascades on delete, and `last_reviewed_at` is nullable
- [ ] The Supabase key is used only in server code and never reaches a client component
- [ ] AC1: Entering "Biology" and submitting creates the deck, and it appears in the list without reloading the page
- [ ] AC2: An empty or whitespace-only name creates no deck and shows "Deck name is required" (checked on the server)
- [ ] AC3: With no decks, the page shows "No decks yet. Create one above."
- [ ] AC4: Deleting a deck removes it from the list and deletes its cards. Opening its URL afterwards shows "Deck not found"
