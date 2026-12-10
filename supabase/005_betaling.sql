-- Betaalstatus en Moneybird-factuur per dossier
alter table public.dossiers add column if not exists betaling jsonb;
create index if not exists dossiers_factuur_idx on public.dossiers ((betaling->>'factuurId'));
