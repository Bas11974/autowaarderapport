-- 26-12: intern logboek per dossier (wie deed wat en wanneer). Alleen zichtbaar in het beheer.
create table if not exists public.dossier_log (
  id bigint generated always as identity primary key,
  dossier_id uuid not null references public.dossiers (id) on delete cascade,
  op timestamptz not null default now(),
  soort text not null,
  wie text not null,
  tekst text not null,
  link text
);
create index if not exists dossier_log_dossier on public.dossier_log (dossier_id, op desc);
alter table public.dossier_log enable row level security;
