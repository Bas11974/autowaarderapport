-- Eigen waardedatabase: prijswaarnemingen (advertenties, veilingresultaten, taxaties)
-- en daaruit afgeleide waarde per merk, model en bouwjaar.
create table if not exists public.prijs_waarnemingen (
  id uuid primary key default gen_random_uuid(),
  merk text not null,
  model text not null,
  jaar smallint not null,
  km integer,
  prijs integer not null check (prijs > 0),
  soort text not null check (soort in ('advertentie','veiling','verkocht','taxatie')),
  bron text,
  url text,
  datum date not null default current_date,
  dossier_id uuid,
  toegevoegd_op timestamptz not null default now()
);
create unique index if not exists prijs_waarnemingen_url_idx on public.prijs_waarnemingen (url);
create index if not exists prijs_waarnemingen_model_idx on public.prijs_waarnemingen (merk, jaar);
alter table public.prijs_waarnemingen enable row level security;

-- Waarde per merk, model en bouwjaar uit de waarnemingen van de laatste twee jaar.
create or replace view public.waarde_per_model with (security_invoker = true) as
select merk, model, jaar,
  count(*)::int as waarnemingen,
  round(percentile_cont(0.25) within group (order by prijs))::int as laag,
  round(percentile_cont(0.5) within group (order by prijs))::int as midden,
  round(percentile_cont(0.75) within group (order by prijs))::int as hoog,
  max(datum) as laatste
from public.prijs_waarnemingen
where datum >= current_date - interval '24 months'
group by merk, model, jaar;
