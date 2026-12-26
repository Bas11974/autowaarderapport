-- Bewijs van toestemming voor de nieuwsbrief (art. 7 lid 1 AVG): wanneer en met welke tekst.
alter table nieuwsbrief add column if not exists toestemming_op timestamptz;
alter table nieuwsbrief add column if not exists toestemming_tekst text;
