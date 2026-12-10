#!/usr/bin/env python3
"""
Marktaanbod naar CSV voor AutoWaardeRapport (Beheer > Waardes > Importeren).

Haalt per model de openbare overzichtspagina's met tweedehands aanbod op, leest per advertentie
bouwjaar, kilometerstand, prijs en brandstof, en schrijft een CSV in het importformaat:
merk;model;bouwjaar;km;prijs;soort;bron;url;datum;brandstof

Gebruik (op je eigen computer):
    pip install requests beautifulsoup4
    python3 marktaanbod_naar_csv.py                 # alle modellen
    python3 marktaanbod_naar_csv.py peugeot/205/gti # alleen dit model

Werkwijze en grenzen:
- Alleen paden onder /nl-nl/gebruikte-auto/, zonder zoek- of sorteerfilters (s[...]), zoals robots.txt vraagt.
- Eén pagina per 4 seconden, maximaal MAX_PAGINAS pagina's per model.
- Bouwjaarfilter doen we zelf, achteraf.
- Geeft een model 0 advertenties of een 404: pas het pad aan in MODELLEN hieronder (de schrijfwijze van merk en model op de site).
Niet getest tegen de live site (vanuit mijn omgeving niet bereikbaar). Draai eerst één model en kijk of de CSV klopt.
"""
import csv
import datetime as dt
import json
import re
import sys
import time

import requests
from bs4 import BeautifulSoup

BASIS = "https://www.autouncle.nl"
WACHT = 4.0
MAX_PAGINAS = 8
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; AutoWaardeRapport-marktonderzoek/1.0; +https://autowaarderapport.nl)", "Accept-Language": "nl-NL"}

# sleutel op autowaarderapport.nl: (pad op de marktsite, merk, model zoals bij ons, bouwjaar vanaf, tot, optioneel woord dat in de titel moet staan)
MODELLEN = {
    "mercedes-benz/w123": ("Mercedes-Benz/E-Klasse", "Mercedes-Benz", "W123", 1976, 1986, None),
    "mercedes-benz/sl/r107": ("Mercedes-Benz/SL", "Mercedes-Benz", "SL", 1971, 1989, None),
    "mercedes-benz/190/w201": ("Mercedes-Benz/190", "Mercedes-Benz", "190", 1982, 1993, None),
    "mercedes-benz/e-klasse/w124": ("Mercedes-Benz/E-Klasse", "Mercedes-Benz", "E-klasse", 1985, 1997, None),
    "porsche/911/g-model": ("Porsche/911", "Porsche", "911", 1973, 1989, None),
    "porsche/911/964": ("Porsche/911", "Porsche", "911", 1989, 1994, None),
    "porsche/911/993": ("Porsche/911", "Porsche", "911", 1994, 1998, None),
    "bmw/3-serie/e30": ("BMW/3-Serie", "BMW", "3-serie", 1982, 1994, None),
    "volkswagen/kever": ("Volkswagen/Kever", "Volkswagen", "Kever", 1938, 2003, None),
    "volvo/240": ("Volvo/240", "Volvo", "240", 1974, 1993, None),
    "mazda/mx-5/na": ("Mazda/MX-5", "Mazda", "MX-5", 1989, 1998, None),
    "land-rover/defender": ("Land-Rover/Defender", "Land Rover", "Defender", 1983, 2016, None),
    "mercedes-benz/s-klasse/w126": ("Mercedes-Benz/S-Klasse", "Mercedes-Benz", "S-klasse", 1979, 1991, None),
    "mercedes-benz/g-klasse/w460-w463": ("Mercedes-Benz/G-Klasse", "Mercedes-Benz", "G-klasse", 1979, 2011, None),
    "porsche/944": ("Porsche/944", "Porsche", "944", 1982, 1991, None),
    "porsche/928": ("Porsche/928", "Porsche", "928", 1977, 1995, None),
    "porsche/boxster/986": ("Porsche/Boxster", "Porsche", "Boxster", 1996, 2004, None),
    "bmw/3-serie/e36": ("BMW/3-Serie", "BMW", "3-serie", 1991, 1998, None),
    "bmw/3-serie/e46": ("BMW/3-Serie", "BMW", "3-serie", 1999, 2005, None),
    "bmw/5-serie/e34": ("BMW/5-Serie", "BMW", "5-serie", 1988, 1995, None),
    "bmw/5-serie/e39": ("BMW/5-Serie", "BMW", "5-serie", 1996, 2003, None),
    "bmw/z3": ("BMW/Z3", "BMW", "Z3", 1995, 2002, None),
    "volkswagen/golf/mk1": ("Volkswagen/Golf", "Volkswagen", "Golf", 1974, 1983, None),
    "volkswagen/golf/mk2": ("Volkswagen/Golf", "Volkswagen", "Golf", 1984, 1991, None),
    "volvo/940": ("Volvo/940", "Volvo", "940", 1990, 1998, None),
    "volvo/p1800": ("Volvo/P1800", "Volvo", "P1800", 1961, 1973, None),
    "citroen/ds": ("Citroen/DS", "Citroën", "DS", 1955, 1975, None),
    "citroen/2cv": ("Citroen/2CV", "Citroën", "2CV", 1948, 1990, None),
    "alfa-romeo/gt/bertone-105": ("Alfa-Romeo/GT", "Alfa Romeo", "GT", 1963, 1977, None),
    "alfa-romeo/spider/105-115": ("Alfa-Romeo/Spider", "Alfa Romeo", "Spider", 1966, 1993, None),
    "saab/900/classic": ("Saab/900", "Saab", "900", 1978, 1993, None),
    "jaguar/e-type": ("Jaguar/E-Type", "Jaguar", "E-type", 1961, 1975, None),
    "jaguar/xj/series": ("Jaguar/XJ", "Jaguar", "XJ", 1968, 1992, None),
    "fiat/500/klassiek": ("Fiat/500", "Fiat", "500", 1957, 1975, None),
    "toyota/land-cruiser/j40-j60-j70": ("Toyota/Land-Cruiser", "Toyota", "Land Cruiser", 1960, 2008, None),
    "ford/mustang/eerste-generatie": ("Ford/Mustang", "Ford", "Mustang", 1964, 1973, None),
    "ford/escort/mk1-mk2": ("Ford/Escort", "Ford", "Escort", 1968, 1980, None),
    "opel/manta/b": ("Opel/Manta", "Opel", "Manta", 1975, 1988, None),
    "opel/gt": ("Opel/GT", "Opel", "GT", 1968, 1973, None),
    "peugeot/205/gti": ("Peugeot/205/t-GTi", "Peugeot", "205", 1984, 1994, None),
    "lancia/fulvia": ("Lancia/Fulvia", "Lancia", "Fulvia", 1963, 1976, None),
    "mg/b": ("MG/MGB", "MG", "B", 1962, 1980, None),
    "triumph/spitfire": ("Triumph/Spitfire", "Triumph", "Spitfire", 1962, 1980, None),
    "saab/96": ("Saab/96", "Saab", "96", 1960, 1980, None),
    "toyota/celica/a20-a30": ("Toyota/Celica", "Toyota", "Celica", 1970, 1977, None),
    "audi/quattro/ur-quattro": ("Audi/Quattro", "Audi", "Quattro", 1980, 1991, None),
    "renault/4": ("Renault/4", "Renault", "4", 1961, 1992, None),
    "volkswagen/corrado": ("Volkswagen/Corrado", "Volkswagen", "Corrado", 1988, 1995, None),
    "mini/classic": ("Mini/Mini", "Mini", "Classic", 1959, 2000, None),
}

GETAL = re.compile(r"[\d.]+")


def getal(s):
    if s is None:
        return None
    if isinstance(s, (int, float)):
        return int(s)
    m = GETAL.search(str(s).replace(" ", ""))
    return int(m.group(0).replace(".", "")) if m else None


def uit_jsonld(soup):
    """Advertenties uit schema.org-blokken (Car, Vehicle, Product met offers)."""
    uit = []

    def loop(o):
        if isinstance(o, list):
            for x in o:
                loop(x)
        elif isinstance(o, dict):
            t = o.get("@type")
            t = t if isinstance(t, list) else [t]
            if any(x in ("Car", "Vehicle", "Product") for x in t if x):
                offers = o.get("offers") or {}
                if isinstance(offers, list):
                    offers = offers[0] if offers else {}
                prijs = getal(offers.get("price"))
                jaar = getal(o.get("vehicleModelDate") or o.get("productionDate") or o.get("modelDate") or o.get("dateVehicleFirstRegistered"))
                km = o.get("mileageFromOdometer")
                km = getal(km.get("value") if isinstance(km, dict) else km)
                if prijs and jaar:
                    uit.append({"titel": o.get("name", ""), "jaar": jaar, "km": km, "prijs": prijs, "brandstof": o.get("fuelType", "")})
            for v in o.values():
                if isinstance(v, (dict, list)):
                    loop(v)

    for blok in soup.find_all("script", type="application/ld+json"):
        try:
            loop(json.loads(blok.string or ""))
        except Exception:
            pass
    return uit


def uit_tekst(soup):
    """Terugval: advertentiekaarten op tekst lezen (bouwjaar 19xx/20xx, '123.456 km', '€ 12.345')."""
    uit = []
    for kaart in soup.select("article, li, div"):
        t = kaart.get_text(" ", strip=True)
        if len(t) > 400 or "€" not in t or " km" not in t:
            continue
        jaar = re.search(r"\b(19[3-9]\d|20[0-2]\d)\b", t)
        km = re.search(r"([\d.]+)\s*km\b", t)
        prijs = re.search(r"€\s*([\d.]+)", t)
        if jaar and prijs:
            uit.append({"titel": t[:80], "jaar": int(jaar.group(1)), "km": getal(km.group(1)) if km else None, "prijs": getal(prijs.group(1)), "brandstof": ""})
    # dubbele (geneste elementen) eruit
    gezien, uniek = set(), []
    for a in uit:
        k = (a["jaar"], a["km"], a["prijs"])
        if k not in gezien:
            gezien.add(k)
            uniek.append(a)
    return uniek


def haal(sessie, pad, pagina):
    url = f"{BASIS}/nl-nl/gebruikte-auto/{pad}" + (f"?page={pagina}" if pagina > 1 else "")
    r = sessie.get(url, headers=HEADERS, timeout=30)
    time.sleep(WACHT)
    return url, r


def main():
    keuze = sys.argv[1:] or list(MODELLEN)
    vandaag = dt.date.today().isoformat()
    naam = f"marktaanbod-{vandaag}.csv"
    sessie = requests.Session()
    totaal = 0
    with open(naam, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["merk", "model", "bouwjaar", "km", "prijs", "soort", "bron", "url", "datum", "brandstof"])
        for sleutel in keuze:
            if sleutel not in MODELLEN:
                print(f"? onbekend model {sleutel}")
                continue
            pad, merk, model, van, tot, woord = MODELLEN[sleutel]
            gezien, n = set(), 0
            for pagina in range(1, MAX_PAGINAS + 1):
                url, r = haal(sessie, pad, pagina)
                if r.status_code != 200:
                    print(f"  {sleutel}: status {r.status_code} op {url}")
                    break
                soup = BeautifulSoup(r.text, "html.parser")
                ads = uit_jsonld(soup) or uit_tekst(soup)
                nieuw = [a for a in ads if (a["jaar"], a["km"], a["prijs"]) not in gezien]
                if not nieuw:
                    break
                for a in nieuw:
                    gezien.add((a["jaar"], a["km"], a["prijs"]))
                    if not (van <= a["jaar"] <= tot) or not (500 <= a["prijs"] <= 2_000_000):
                        continue
                    if woord and woord.lower() not in a["titel"].lower():
                        continue
                    # De import herkent dubbele waarnemingen aan de url: maak die per advertentie uniek.
                    uniek = f"{url}#{a['jaar']}-{a['km'] or 0}-{a['prijs']}"
                    w.writerow([merk, model, a["jaar"], a["km"] or "", a["prijs"], "advertentie", "marktaanbod", uniek, vandaag, a["brandstof"]])
                    n += 1
            print(f"{sleutel}: {n} advertenties binnen {van} tot {tot}")
            totaal += n
    print(f"\nKlaar: {totaal} regels in {naam}. Importeer via autowaarderapport.nl/beheer/waardes.")


if __name__ == "__main__":
    main()
