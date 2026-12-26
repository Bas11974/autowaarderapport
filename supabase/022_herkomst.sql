-- 26-12: via welk kanaal een aanvraag binnenkwam (Google, Bing, LinkedIn, Google Bedrijfsprofiel, ...).
alter table public.dossiers add column if not exists herkomst jsonb;
alter table public.afspraken add column if not exists herkomst jsonb;
alter table public.aanvragen add column if not exists herkomst jsonb;
