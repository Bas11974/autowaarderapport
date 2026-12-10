-- Herstel: Supabase blokkeert DELETE zonder WHERE (pg_safeupdate). Voer dit één keer uit in de SQL-editor.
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
