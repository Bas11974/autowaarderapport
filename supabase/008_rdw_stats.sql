-- Aantallen personenauto's van 15 jaar en ouder per merk, model en bouwjaar (RDW Open Data).
-- Ongeveer 160.000 rijen, circa 20 MB. Wekelijks ververst; maandelijks wordt bewaard wat er veranderde.

create table if not exists public.rdw_model_stats (
  merk text not null,
  handelsbenaming text not null,
  jaar smallint not null,
  aantal integer not null,
  gem_catalogusprijs integer,
  bijgewerkt date not null default current_date,
  primary key (merk, handelsbenaming, jaar)
);
alter table public.rdw_model_stats enable row level security;

-- Tussenstation voor de wekelijkse import.
create table if not exists public.rdw_model_stats_nieuw (like public.rdw_model_stats including all);
alter table public.rdw_model_stats_nieuw enable row level security;

-- Historie: per maand alleen de aantallen die veranderden (sloop, export, import).
create table if not exists public.rdw_model_historie (
  peildatum date not null,
  merk text not null,
  handelsbenaming text not null,
  jaar smallint not null,
  aantal integer not null,
  primary key (peildatum, merk, handelsbenaming, jaar)
);
alter table public.rdw_model_historie enable row level security;

-- Zet het tussenstation over naar de actuele tabel en legt maandelijks de veranderingen vast.
create or replace function public.verwerk_rdw_stats() returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  select count(*) into n from rdw_model_stats_nieuw;
  if n < 100000 then
    raise exception 'Onvolledige import (% rijen), niets aangepast', n;
  end if;
  if not exists (select 1 from rdw_model_historie where peildatum >= date_trunc('month', current_date)) then
    insert into rdw_model_historie (peildatum, merk, handelsbenaming, jaar, aantal)
    select current_date, coalesce(n.merk, o.merk), coalesce(n.handelsbenaming, o.handelsbenaming), coalesce(n.jaar, o.jaar), coalesce(n.aantal, 0)
    from rdw_model_stats_nieuw n
    full join rdw_model_stats o using (merk, handelsbenaming, jaar)
    where n.aantal is distinct from o.aantal;
  end if;
  delete from rdw_model_stats where true;
  insert into rdw_model_stats select * from rdw_model_stats_nieuw;
  delete from rdw_model_stats_nieuw where true;
  return n;
end $$;
revoke all on function public.verwerk_rdw_stats() from public, anon, authenticated;
