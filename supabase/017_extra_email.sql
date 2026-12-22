-- 22-12: tweede e-mailadres per beheergebruiker. Inloglinks en meldingen gaan naar beide adressen.
alter table public.beheer_gebruikers add column if not exists extra_email text;
