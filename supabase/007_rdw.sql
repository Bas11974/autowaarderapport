-- Eigen kopie van opgevraagde RDW-gegevens, zodat de site blijft werken als de RDW onbereikbaar is.
create table if not exists public.rdw_voertuigen (
  kenteken text primary key,
  gegevens jsonb not null,
  opgehaald_op timestamptz not null default now()
);
alter table public.rdw_voertuigen enable row level security;
