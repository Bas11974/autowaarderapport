-- 26-12: eenmalig verzoek om een Google-review, een paar dagen na een afgeronde taxatie of een verstuurd rapport.
alter table public.dossiers add column if not exists review_gevraagd_op timestamptz;
alter table public.afspraken add column if not exists review_gevraagd_op timestamptz;
