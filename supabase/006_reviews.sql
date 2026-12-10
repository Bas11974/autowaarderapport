-- Reviews van klanten over taxateurs. Alleen zichtbaar na bevestiging per e-mail en goedkeuring in het beheer.
create table if not exists public.taxateur_reviews (
  id uuid primary key,
  aangemaakt_op timestamptz not null default now(),
  taxateur text not null,
  naam text not null,
  plaats text,
  score smallint not null check (score between 1 and 5),
  tekst text not null,
  email text not null,
  token text not null unique,
  bevestigd_op timestamptz,
  status text not null default 'nieuw' check (status in ('nieuw','goedgekeurd','afgewezen'))
);
create index if not exists taxateur_reviews_taxateur_idx on public.taxateur_reviews (taxateur, status);
alter table public.taxateur_reviews enable row level security;
