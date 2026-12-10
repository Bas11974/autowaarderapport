-- 10-12: beveiligde links in de mail van het gratis autorapport.
-- In de URL staat alleen een willekeurig token (32 bytes). Hier bewaren we uitsluitend de SHA-256-hash
-- daarvan, zodat een gelekte database de links niet prijsgeeft.

create table if not exists public.rapport_links (
  token_hash text primary key,                       -- sha-256 (hex) van het token
  soort text not null check (soort in ('gratis_pdf', 'bestellen')),
  aangemaakt_op timestamptz not null default now(),
  verloopt_op timestamptz not null,
  email text not null,
  kenteken text,
  kilometerstand int,
  voertuig jsonb not null,                           -- merk, model, bouwjaar, brandstof, bron
  indicatie jsonb,                                   -- laag, hoog, datum (alleen voor de pdf)
  dossier_id uuid                                    -- bij 'bestellen': het dossier dat ermee is aangemaakt
);
create index if not exists rapport_links_verloopt on public.rapport_links (verloopt_op);
alter table public.rapport_links enable row level security;

-- Rate limiting per (gehashte) IP en route, in vensters van een paar minuten.
create table if not exists public.rapport_link_hits (
  sleutel text not null,
  venster timestamptz not null,
  aantal int not null default 1,
  primary key (sleutel, venster)
);
alter table public.rapport_link_hits enable row level security;

create or replace function public.tel_rapport_link_hit(p_sleutel text, p_venster timestamptz)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare n int;
begin
  insert into rapport_link_hits (sleutel, venster, aantal) values (p_sleutel, p_venster, 1)
  on conflict (sleutel, venster) do update set aantal = rapport_link_hits.aantal + 1
  returning aantal into n;
  delete from rapport_link_hits where venster < now() - interval '1 day';
  return n;
end;
$$;
revoke all on function public.tel_rapport_link_hit(text, timestamptz) from public, anon, authenticated;
grant execute on function public.tel_rapport_link_hit(text, timestamptz) to service_role;
