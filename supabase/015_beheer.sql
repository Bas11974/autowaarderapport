-- 14-12: gebruikers van het beheer met rechten, en aanpasbare e-mailsjablonen.
-- Adressen in BEHEER_EMAILS (Vercel) blijven altijd beheerder, ook als deze tabel leeg is.

create table if not exists public.beheer_gebruikers (
  email text primary key,
  naam text not null,
  rol text not null default 'eigen',
  rechten text[] not null default '{}',
  actief boolean not null default true,
  aangemaakt_op timestamptz not null default now()
);
alter table public.beheer_gebruikers enable row level security;

create table if not exists public.email_sjablonen (
  sleutel text primary key,          -- zie src/lib/sjablonen.ts
  onderwerp text not null,
  tekst text not null,
  gewijzigd_op timestamptz not null default now(),
  gewijzigd_door text
);
alter table public.email_sjablonen enable row level security;
