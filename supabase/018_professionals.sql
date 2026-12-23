-- 22-12: klantenkaart voor professionals, met provisieafspraken, status, prullenbak en gespreksnotities.
alter table public.aanbrengers
  add column if not exists straat text,
  add column if not exists postcode text,
  add column if not exists plaats text,
  add column if not exists website text,
  add column if not exists btw_nummer text,
  add column if not exists provisie_fysiek numeric(8,2),   -- per uitgevoerde taxatie op locatie; leeg = standaard € 10
  add column if not exists provisie_afspraken text,
  add column if not exists actief boolean not null default true,
  add column if not exists verwijderd_op timestamptz,
  add column if not exists verwijderd_door text;

create table if not exists public.professional_notities (
  id uuid primary key default gen_random_uuid(),
  aanbrenger_id uuid not null references public.aanbrengers(id) on delete cascade,
  aangemaakt_op timestamptz not null default now(),
  auteur text not null,
  tekst text not null
);
create index if not exists professional_notities_aanbrenger on public.professional_notities (aanbrenger_id, aangemaakt_op desc);
alter table public.professional_notities enable row level security;
