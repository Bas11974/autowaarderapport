-- Waardemodel voor het gratis rapport (dagwaarde-indicatie).
-- Uitvoeren in de SQL-editor van Supabase.

-- Brandstof bij de prijswaarnemingen, zodat we alleen auto's met dezelfde brandstof vergelijken.
alter table public.prijs_waarnemingen add column if not exists brandstof text;
create index if not exists prijs_waarnemingen_soort_idx on public.prijs_waarnemingen (merk, soort, jaar, datum);

-- Instellingen die we zonder nieuwe deploy willen aanpassen.
create table if not exists public.instellingen (
  sleutel text primary key,
  waarde text not null,
  gewijzigd_op timestamptz not null default now()
);
alter table public.instellingen enable row level security;
insert into public.instellingen (sleutel, waarde) values ('waardemodel_korting_pct', '10')
  on conflict (sleutel) do nothing;

-- Elke berekening van het waardemodel, ook als er te weinig vergelijkbare auto's waren.
create table if not exists public.waarde_berekeningen (
  id uuid primary key default gen_random_uuid(),
  berekend_op timestamptz not null default now(),
  kenteken text,
  merk text not null,
  model text not null,
  bouwjaar smallint,
  brandstof text,
  km integer,
  aantal integer not null,          -- aantal vergelijkbare auto's
  p25 integer,                      -- 25e percentiel van de vraagprijzen
  p75 integer,                      -- 75e percentiel van de vraagprijzen
  korting_pct numeric not null,     -- verschil vraag- en verkoopprijs
  laag integer,                     -- getoonde bandbreedte (afgerond op 500), leeg bij te weinig auto's
  hoog integer,
  model_actief boolean not null,    -- stond het waardemodel aan (werd het in het rapport getoond)?
  bron text                         -- gratis_rapport, wachtrij_rdw
);
create index if not exists waarde_berekeningen_tijd_idx on public.waarde_berekeningen (berekend_op desc);
alter table public.waarde_berekeningen enable row level security;
