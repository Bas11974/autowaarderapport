-- 22-11: keuze voor wekelijks of maandelijks
alter table public.nieuwsbrief add column if not exists frequentie text not null default 'week'
  check (frequentie in ('week','maand'));
alter table public.aanvragen add column if not exists frequentie text;
