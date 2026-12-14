-- 14-12: afspraken voor een taxatie op locatie.
-- De klant laat naam, telefoon, woonplaats en e-mail achter en kiest daarna via een persoonlijke link
-- een voorkeursdatum en dagdeel. Beheer plant de afspraak in, bevestigt hem en het systeem stuurt herinneringen.

create table if not exists public.afspraken (
  id uuid primary key default gen_random_uuid(),
  token text unique not null,
  aangemaakt_op timestamptz not null default now(),
  status text not null default 'open' check (status in ('open','aangevraagd','bevestigd','uitgevoerd','geannuleerd')),
  naam text not null,
  email text not null,
  telefoon text not null,
  woonplaats text not null,
  voertuig jsonb not null,                       -- kenteken, merk, model, bouwjaar, bron
  voorkeur_datum date,
  voorkeur_dagdeel text check (voorkeur_dagdeel in ('ochtend','middag')),
  adres jsonb,                                   -- straat, postcode, plaats van de klant
  taxatie_adres jsonb,                           -- alleen als de auto ergens anders staat
  extra_voertuigen jsonb not null default '[]'::jsonb,
  toelichting text,
  prijs numeric(8,2),                            -- prijs eerste voertuig op de gekozen dag, incl. btw
  totaal numeric(8,2),                           -- inclusief extra voertuigen met korting
  aangevraagd_op timestamptz,
  datum date,                                    -- ingepland door beheer
  tijd_van text,
  tijd_tot text,
  notities_intern text,
  eigenaar text,                                 -- e-mail van de gebruiker die de afspraak oppakt
  bevestigd_op timestamptz,
  herinnering_dag_op timestamptz,
  herinnering_uur_op timestamptz
);
create index if not exists afspraken_status on public.afspraken (status, aangemaakt_op desc);
create index if not exists afspraken_datum on public.afspraken (datum) where status = 'bevestigd';
alter table public.afspraken enable row level security;
