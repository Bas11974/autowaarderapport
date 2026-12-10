-- 22-11: dossier per betaald rapport: vragenlijst, foto's en beoordeling door de taxateur

create table if not exists public.dossiers (
  id uuid primary key default gen_random_uuid(),
  token text unique not null,
  aangemaakt_op timestamptz not null default now(),
  product text not null check (product in ('basis','uitgebreid')),
  email text not null,
  voertuig jsonb not null,
  kilometerstand int,
  status text not null default 'open' check (status in ('open','ingediend','meer_info','goedgekeurd','geannuleerd')),
  antwoorden jsonb not null default '{}'::jsonb,
  ingediend_op timestamptz,
  bericht text,
  waarde jsonb,
  beoordeeld_door text,
  beoordeeld_op timestamptz
);
create index if not exists dossiers_status on public.dossiers (status, aangemaakt_op desc);

create table if not exists public.dossier_fotos (
  id uuid primary key default gen_random_uuid(),
  dossier_id uuid not null references public.dossiers(id) on delete cascade,
  aangemaakt_op timestamptz not null default now(),
  soort text not null,
  pad text not null,
  bytes int
);
create index if not exists dossier_fotos_dossier on public.dossier_fotos (dossier_id);

alter table public.dossiers enable row level security;
alter table public.dossier_fotos enable row level security;

-- Privé opslagmap voor de foto's (alleen de server kan erbij)
insert into storage.buckets (id, name, public) values ('dossierfotos', 'dossierfotos', false) on conflict (id) do nothing;

-- Gegevens uit Autotelex, opgehaald door de taxateur
alter table public.dossiers add column if not exists autotelex jsonb;
