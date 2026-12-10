-- AutoWaardeRapport: basistabellen
-- RLS staat aan zonder policies: alleen de server (secret key) kan lezen en schrijven.

create table if not exists public.aanvragen (
  id uuid primary key default gen_random_uuid(),
  aangemaakt_op timestamptz not null default now(),
  product text not null check (product in ('gratis','basis','uitgebreid','fysiek')),
  status text not null default 'nieuw',
  email text not null,
  nieuwsbrief boolean not null default false,
  kenteken text,
  merk text,
  model text,
  bouwjaar int,
  kilometerstand int,
  bron text check (bron in ('rdw','handmatig'))
);

create table if not exists public.wachtrij_rdw (
  id uuid primary key default gen_random_uuid(),
  aangemaakt_op timestamptz not null default now(),
  kenteken text not null,
  email text not null,
  kilometerstand int not null,
  nieuwsbrief boolean not null default false,
  status text not null default 'wacht_op_rdw' check (status in ('wacht_op_rdw','verwerkt','mislukt')),
  pogingen int not null default 0,
  laatste_poging timestamptz,
  verwerkt_op timestamptz
);
create index if not exists wachtrij_rdw_status_idx on public.wachtrij_rdw (status);

create table if not exists public.nieuwsbrief (
  email text primary key,
  aangemeld_op timestamptz not null default now(),
  bron text
);

alter table public.aanvragen enable row level security;
alter table public.wachtrij_rdw enable row level security;
alter table public.nieuwsbrief enable row level security;

-- Toegevoegd 22-11: doorverwijzingen in de vergelijker
create table if not exists public.doorverwijzingen (
  id bigint generated always as identity primary key,
  aangemaakt_op timestamptz not null default now(),
  taxateur text not null,
  dienst text
);
alter table public.doorverwijzingen enable row level security;
