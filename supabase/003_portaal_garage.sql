-- 22-11: portaal voor professionals en Mijn Garage (eerste versie)

create table if not exists public.inloglinks (
  token text primary key,
  email text not null,
  doel text not null check (doel in ('portaal','garage')),
  aangemaakt_op timestamptz not null default now(),
  verloopt_op timestamptz not null,
  gebruikt_op timestamptz
);

create table if not exists public.sessies (
  token text primary key,
  email text not null,
  aangemaakt_op timestamptz not null default now(),
  verloopt_op timestamptz not null
);

create table if not exists public.aanbrengers (
  id uuid primary key default gen_random_uuid(),
  aangemaakt_op timestamptz not null default now(),
  email text unique not null,
  naam text not null,
  kantoor text not null,
  soort text not null,
  telefoon text,
  kvk text
);

create table if not exists public.portaal_verzoeken (
  id uuid primary key default gen_random_uuid(),
  token text unique not null,
  aangemaakt_op timestamptz not null default now(),
  aanbrenger_id uuid not null references public.aanbrengers(id) on delete cascade,
  klant_naam text not null,
  klant_email text not null,
  kenteken text,
  dienst text not null check (dienst in ('fysiek','uitgebreid','basis')),
  notitie text,
  status text not null default 'verstuurd' check (status in ('verstuurd','geopend','geboekt','uitgevoerd','geannuleerd')),
  postcode text,
  telefoon text,
  voorkeur text,
  geboekt_op timestamptz
);
create index if not exists portaal_verzoeken_aanbrenger on public.portaal_verzoeken (aanbrenger_id, aangemaakt_op desc);

create table if not exists public.garage_autos (
  id uuid primary key default gen_random_uuid(),
  aangemaakt_op timestamptz not null default now(),
  email text not null,
  kenteken text,
  merk text not null,
  model text not null,
  bouwjaar int,
  kilometerstand int,
  laatste_taxatie date,
  notities text
);
create index if not exists garage_autos_email on public.garage_autos (email);

alter table public.inloglinks enable row level security;
alter table public.sessies enable row level security;
alter table public.aanbrengers enable row level security;
alter table public.portaal_verzoeken enable row level security;
alter table public.garage_autos enable row level security;
