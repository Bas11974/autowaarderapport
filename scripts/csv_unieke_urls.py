#!/usr/bin/env python3
"""
Maakt de url per regel uniek in een marktaanbod-CSV, zodat de import niet alles als dubbel ziet.
De import herkent dubbele waarnemingen aan de url; in de eerste versie van het script had elke advertentie
van één modelpagina dezelfde url. De eerste regel per url (die al is geïmporteerd) blijft ongewijzigd,
de andere krijgen #bouwjaar-km-prijs erachter.

Gebruik:  python3 csv_unieke_urls.py marktaanbod-2026-12-09.csv
Schrijft: marktaanbod-2026-12-09-uniek.csv
"""
import csv
import sys

bron = sys.argv[1]
doel = bron.replace(".csv", "-uniek.csv")
gezien = set()
with open(bron, newline="", encoding="utf-8") as fi, open(doel, "w", newline="", encoding="utf-8") as fo:
    r = csv.reader(fi, delimiter=";")
    w = csv.writer(fo, delimiter=";")
    kop = next(r)
    w.writerow(kop)
    n = 0
    for rij in r:
        merk, model, jaar, km, prijs, soort, b, url, datum, brandstof = (rij + [""] * 10)[:10]
        if url in gezien:
            url = f"{url}#{jaar}-{km or 0}-{prijs}"
        gezien.add(url.split("#")[0] if "#" not in url else url)
        w.writerow([merk, model, jaar, km, prijs, soort, b, url, datum, brandstof])
        n += 1
print(f"{n} regels in {doel}. Importeer dit bestand; de 96 al geïmporteerde regels worden als dubbel overgeslagen.")
