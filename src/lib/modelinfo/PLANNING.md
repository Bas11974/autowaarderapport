# Informatiepagina's klassiekers: planning en werkwijze

Afgesproken met Bas op 25 november 2026: de modelpagina's (/dagwaarde/...) stap voor stap uitbreiden tot informatiepagina's,
beginnend bij de populairste klassiekers. 5 pagina's per dag, met telkens een uur ertussen (eerste van de dag rond 09:13).

## Werkwijze per pagina (één per run)

1. Neem de eerste regel met status `open` hieronder.
2. Onderzoek met WebSearch/WebFetch (voorkeur: persomgeving en museum van het merk, Wikipedia als aanvulling, gespecialiseerde clubs,
   Auto motor und sport, Auto Bild, Hagerty, Classic Driver, Bring a Trailer voor veilingen). Alleen feiten die je bij een bron vindt;
   twijfel = weglaten. Productieaantallen en veilingbedragen altijd met bron.
   Veilingbedragen in euro: `bedrag` in euro (afgerond op € 100, vanaf € 100.000 op € 1.000), omgerekend met de ECB-koers
   van de veilingdatum (pip-pakket CurrencyConverter bevat de ECB-reeks), en het originele bedrag in `origineel`.
   Ook in lopende tekst en FAQ's een veilingbedrag in euro noemen, met het origineel tussen haakjes.
3. Schrijf `src/lib/modelinfo/{sleutel-met-streepjes}.ts` volgens `types.ts` en het voorbeeld `volkswagen-kever.ts`
   en registreer het in `index.ts`. Op de site "u", natuurlijk Nederlands, geen em dashes, geen superlatieven.
   - kerncijfers, historie (3 tot 5 delen), tijdlijn van oud naar nieuw (inclusief latere generaties of opvolgers),
     carrosserievormen, motoren (cc, pk, bouwjaren), herkenning per bouwjaar (facelifts), actiemodellen met aantallen,
     mijlpalen, veilingrecords (alleen met bron en datum), 3 tot 4 extra FAQ's, bronnenlijst.
   - autokopen: controleer in de ingebouwde browser https://autokopen.nl/auto/{merk}/{model} (zo nodig ?year_min=&year_max=
     om andere generaties uit te sluiten, zoals de nieuwe Fiat 500). Lees aantal (h1) en mediaan (JSON-LD Dataset).
     Alleen opnemen als er minimaal 2 te koop staan; zet de momentopname met datum.
   - video: alleen een YouTube-video van een officieel kanaal (merk, museum, Volkswagen Classic enz.) waarvan je de
     watch-URL in zoekresultaten vindt. Niet gevonden: veld weglaten en melden.
   - beelden: 3 Midjourney-prompts (Engels, `--ar 16:9 --style raw --v 7`, Nederlandse omgeving, geen mensen, geen tekst of
     logo's). Slot 1 = hoofdbeeld, 2 = bij carrosserie, 3 = detail.
   - Optioneel bij slot 1: `foto` met een gratis Unsplash-foto (geen Unsplash+) en volledige bronvermelding (zie
     `Stockfoto` in `types.ts`). Alleen als je de foto zelf hebt bekeken en zeker weet dat het dit model en deze generatie
     is; twijfel = weglaten. Een geüpload eigen beeld gaat altijd voor. Licentie op de bronpagina controleren en de foto
     toevoegen aan `FOTOLICENTIES.md` (regels per bron staan daar ook).
4. Controleer of de generatie in `modellen.ts` staat en of `RDW_ZOEK` klopt; nieuw model: toevoegen (batch 3) met RDW-patroon.
5. `npx tsc --noEmit`, `npx next build`, lokaal de pagina bekijken (Playwright, geen pageerrors, alle secties zichtbaar),
   deploy met `NODE_USE_ENV_PROXY=1 vercel deploy --prod --yes`, controleer de live pagina.
6. Zet hieronder de status op `klaar JJJJ-MM-DD` en stuur Bas een kort bericht: pagina-link, wat erin staat,
   twijfelpunten die zijn weggelaten, of er een video is, en dat de prompts klaarstaan in /beheer/modelinfo.
7. Plan de volgende run met send_later: over 60 minuten als er vandaag minder dan 5 klaar zijn, anders morgen 09:13
   (Europe/Amsterdam). Is de lijst leeg: niets meer plannen en Bas melden.

## Volgorde

| # | Sleutel | Status |
|---|---------|--------|
| 1 | volkswagen/kever | klaar 2026-11-25 |
| 2 | fiat/500/klassiek | klaar 2026-11-25 |
| 3 | citroen/2cv | klaar 2026-11-25 |
| 4 | volkswagen/transporter/t1 | klaar 2026-11-25 |
| 5 | citroen/ds | klaar 2026-11-25 |
| 6 | mercedes-benz/w123 | klaar 2026-11-26 |
| 7 | porsche/911/g-model | klaar 2026-11-26 |
| 8 | volkswagen/transporter/t2 | klaar 2026-11-26 |
| 9 | volkswagen/golf/mk1 | klaar 2026-11-26 |
| 10 | mercedes-benz/sl/r107 | klaar 2026-11-26 |
| 11 | land-rover/defender | klaar 2026-11-27 |
| 12 | volvo/p1800 | klaar 2026-11-27 |
| 13 | mazda/mx-5/na | klaar 2026-11-27 |
| 14 | bmw/3-serie/e30 | klaar 2026-11-27 |
| 15 | alfa-romeo/spider/105-115 | klaar 2026-11-27 |
| 16 | mg/b | klaar 2026-11-28 |
| 17 | ford/mustang/eerste-generatie | klaar 2026-11-28 |
| 18 | jaguar/e-type | klaar 2026-11-28 |
| 19 | renault/4 | klaar 2026-11-28 |
| 20 | volvo/240 | klaar 2026-11-28 |
| 21 | mercedes-benz/g-klasse/w460-w463 | klaar 2026-11-29 |
| 22 | porsche/911/964 | klaar 2026-11-29 |
| 23 | porsche/911/993 | klaar 2026-11-29 |
| 24 | mercedes-benz/e-klasse/w124 | klaar 2026-11-29 |
| 25 | mercedes-benz/190/w201 | klaar 2026-11-29 |
| 26 | opel/manta/b | klaar 2026-11-30 |
| 27 | saab/900/classic | klaar 2026-11-30 |
| 28 | peugeot/205/gti | klaar 2026-11-30 |
| 29 | triumph/spitfire | klaar 2026-11-30 |
| 30 | volkswagen/transporter/t3 | klaar 2026-11-30 |
| 31 | toyota/land-cruiser/j40-j60-j70 | klaar 2026-12-01 |
| 32 | alfa-romeo/gt/bertone-105 | klaar 2026-12-01 |
| 33 | volkswagen/golf/mk2 | klaar 2026-12-01 |
| 34 | mercedes-benz/s-klasse/w126 | klaar 2026-12-01 |
| 35 | porsche/944 | klaar 2026-12-01 |
| 36 | lancia/fulvia | klaar 2026-12-02 |
| 37 | saab/96 | klaar 2026-12-02 |
| 38 | ford/escort/mk1-mk2 | klaar 2026-12-02 |
| 39 | opel/gt | klaar 2026-12-02 |
| 40 | jaguar/xj/series | klaar 2026-12-02 |
| 41 | audi/quattro/ur-quattro | klaar 2026-12-03 |
| 42 | porsche/928 | klaar 2026-12-03 |
| 43 | toyota/celica/a20-a30 | klaar 2026-12-03 |
| 44 | volvo/940 | klaar 2026-12-03 |
| 45 | volkswagen/corrado | klaar 2026-12-03 |
| 46 | bmw/5-serie/e34 | klaar 2026-12-04 |
| 47 | bmw/3-serie/e36 | klaar 2026-12-04 |
| 48 | bmw/z3 | klaar 2026-12-04 |
| 49 | porsche/boxster/986 | klaar 2026-12-04 |
| 50 | bmw/3-serie/e46 | klaar 2026-12-04 |
| 51 | bmw/5-serie/e39 | klaar 2026-12-05 |
| 52 | mini/classic (nieuw) | klaar 2026-12-05 |
| 53 | nieuw: Volvo Amazon | open |
| 54 | nieuw: Volkswagen Karmann Ghia | open |
| 55 | nieuw: DAF 33/44/55 | open |
| 56 | nieuw: Porsche 356 | open |

---

# Fase 2 (vanaf 14 december 2026): categorieën en gedoseerd publiceren

Afgesproken met Bas op 13 december 2026: de modelpagina's krijgen categorieën (segmenten) met een eigen overzicht:
oldtimers, youngtimers, greentimers, klassieke motoren en klassieke bedrijfswagens. Nieuwe pagina's komen
gedoseerd online, zodat het geen massa dunne AI-content wordt.

## Ritme
- **4 nieuwe pagina's per werkdag** (maandag t/m vrijdag), één pagina per run, verspreid over kantooruren
  (Europe/Amsterdam): rond 09:13, 11:07, 13:41 en 15:52. Gewijzigd op 13-12-2026 (was 2 per dag). Niet meer, ook niet om
  achterstand in te halen. Weekend en feestdagen (25 en 26 december, 1 januari) overslaan.
- Volgorde van de segmenten per pagina, steeds doorschuivend: youngtimer, klassieke-motor, greentimer,
  klassieke-bedrijfswagen, (oldtimer zolang er hierboven nog rijen `open` staan). Elke run neemt het segment na dat van de vorige
  run (de laatst afgeronde rij in segmenten.json).
- Binnen een segment: de eerste rij met status `open` in `segmenten.json` (op rang, dus de meest geregistreerde eerst).

## Werkwijze per pagina
Volg de werkwijze van fase 1 hierboven (stap 2 tot 5), met deze aanvullingen:
1. **Generatie kiezen.** De lijst noemt een model; de pagina gaat over één generatie die binnen het segment valt
   (youngtimer: eerste toelating 2001-2010, klassiek: voor 2002, greentimer: tot en met 2021). Voorbeeld: "BMW 3-serie"
   wordt de E90 (2005-2012), omdat de E46 al een pagina heeft. Bestaat de generatie al als pagina: neem de volgende
   generatie binnen het segment, of zet de rij op `overgeslagen (al aanwezig)` en neem de volgende rij.
2. **Rij in `modellen.ts`** met expliciet segment als 11e veld, batch 3 (al vrijgegeven), categorie `motor` voor motoren
   en `auto` voor de rest. Voeg een `RDW_ZOEK`-patroon toe als de RDW-namen dat betrouwbaar toelaten.
3. **Inhoud per segment** (alles met bron, twijfel = weglaten):
   - youngtimer: generatie, motoren, uitvoeringen, facelifts, bekende zwakke punten, en een korte alinea over de
     youngtimerregeling (bijtelling over de WEV; verwijs naar /youngtimerregeling en /taxatie/belastingdienst; geen
     grenzen of percentages noemen die niet in src/lib/fiscaal.ts staan).
   - greentimer: batterijcapaciteit (bruto/netto), WLTP- of NEDC-actieradius per uitvoering, laadvermogen AC/DC,
     batterijgarantie van de fabrikant, bekende updates. Noem de greentimerregeling alleen zoals op /greentimer.
   - klassieke motor: bouwjaren, motor (cc, pk), uitvoeringen, herkenning per bouwjaar, waar u op let.
   - klassieke bedrijfswagen: generatie, carrosserievarianten (gesloten bestel, pick-up, kipper, dubbele cabine),
     motoren, waar u op let (roest, ombouw tot camper, originaliteit). Vrachtwagens alleen als er genoeg bronnen zijn.
4. **3 tot 4 FAQ's** in `faq` van de modelinfo: echte vragen van kopers en eigenaren over dit model. Ze komen
   automatisch als FAQPage (schema.org JSON-LD) op de pagina. Geen vragen die op elke modelpagina hetzelfde zijn.
5. **`bijgewerkt`** op de echte datum van schrijven; de sitemap gebruikt die als lastModified.
6. Zet de rij in `segmenten.json` op `klaar JJJJ-MM-DD` met het pad, bijvoorbeeld `klaar 2026-12-14 bmw/3-serie/e90`.
7. Bouwen, lokaal controleren (geen pageerrors, FAQ en JSON-LD aanwezig), deployen, naar GitHub pushen, live controleren.
8. Na elke pagina: een kort bericht aan Bas met de link, wat er niet in staat omdat de bron ontbrak, en de prompts in
   /beheer/modelinfo. Plan daarna met send_later de volgende run op het volgende tijdstip uit het ritme (na 15:52 de
   eerstvolgende werkdag 09:13). Zijn alle lijsten leeg: niets meer plannen en Bas melden.

## Overzichtspagina's
`/dagwaarde/oldtimers`, `/youngtimers`, `/greentimers`, `/klassieke-motoren`, `/klassieke-bedrijfswagens`.
Een overzicht verschijnt (en komt in de sitemap) vanaf 3 pagina's in dat segment (`MIN_PER_SEGMENT` in modellen.ts).

### RDW_ZOEK voor jonge en elektrische modellen (21-12-2026)
- Modellen jonger dan 15 jaar (greentimers) staan niet in de wekelijkse RDW-import. Geef ze in RDW_ZOEK een `live`-voorwaarde (SoQL op handelsbenaming), dan haalt de pagina de aantallen rechtstreeks bij de RDW.
- Registreert de RDW elektrisch en hybride/benzine onder één naam (Kia NIRO, Hyundai KONA), zet dan ook `elektrisch: true`: dan tellen alleen voertuigen zonder cilinders en koppelt een kentekenopzoeking alleen bij brandstof Elektriciteit.
- Motoren staan ook niet in de wekelijkse RDW-import (alleen personenauto's). Geef motorpagina's dus altijd een `live`-voorwaarde, anders toont de pagina "niet bekend".
