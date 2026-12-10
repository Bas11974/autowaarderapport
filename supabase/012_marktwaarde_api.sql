-- Marktwaarde-API van autokopen.nl: extra kolommen in waarde_berekeningen.
alter table public.waarde_berekeningen add column if not exists methode text not null default 'eigen_model'; -- eigen_model of autokopen_api
alter table public.waarde_berekeningen add column if not exists marktwaarde integer;      -- vraagprijs bij autobedrijf volgens de API, incl. btw
alter table public.waarde_berekeningen add column if not exists nauwkeurigheid smallint;  -- 1 tot en met 4
alter table public.waarde_berekeningen add column if not exists courantheid smallint;     -- 0 tot en met 5
alter table public.waarde_berekeningen add column if not exists waarschuwingen text[];
alter table public.waarde_berekeningen add column if not exists api_status text;          -- waarde, geen_waarde, onbekend of fout
create index if not exists waarde_berekeningen_kenteken_idx on public.waarde_berekeningen (kenteken, berekend_op desc);
