-- 22-12: prullenbak voor aanvragen. Verwijderde aanvragen blijven bewaard tot een beheerder ze definitief verwijdert.
alter table public.afspraken add column if not exists verwijderd_op timestamptz, add column if not exists verwijderd_door text;
alter table public.dossiers add column if not exists verwijderd_op timestamptz, add column if not exists verwijderd_door text;
alter table public.portaal_verzoeken add column if not exists verwijderd_op timestamptz, add column if not exists verwijderd_door text;
