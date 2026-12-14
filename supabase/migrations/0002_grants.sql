-- Only the server (secret key = service_role) may touch the tables.
-- Newer Supabase projects don't auto-grant table access to API roles.

grant select, insert, update, delete on table decks, cards to service_role;

revoke all on table decks, cards from anon, authenticated;
