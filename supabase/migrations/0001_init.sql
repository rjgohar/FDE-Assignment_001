-- StudySprint schema: decks and their cards (Leitner boxes 1-5).
-- Safe to run more than once.

create table if not exists decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 200),
  created_at timestamptz not null default now()
);

create table if not exists cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks (id) on delete cascade,
  front text not null check (length(trim(front)) between 1 and 200),
  back text not null check (length(trim(back)) between 1 and 200),
  box smallint not null default 1 check (box between 1 and 5),
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists cards_deck_id_idx on cards (deck_id);

-- No policies: anon and authenticated roles get no access.
-- The app talks to the database only from the server with the secret key.
alter table decks enable row level security;
alter table cards enable row level security;

-- Newer Supabase projects don't auto-grant table access to API roles.
-- Only the server (secret key = service_role) may touch the tables.
grant select, insert, update, delete on table decks, cards to service_role;
revoke all on table decks, cards from anon, authenticated;
