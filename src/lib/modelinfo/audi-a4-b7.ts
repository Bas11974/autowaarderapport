import type { ModelInfo } from "./types";

export const AUDI_A4_B7: ModelInfo = {
  sleutel: "audi/a4/b7",
  weergave: "Audi A4 (B7)",
  bijgewerkt: "2026-12-21",
  kop: "Geschiedenis van de Audi A4 B7",
  intro: [
    "De Audi A4 B7 kwam eind 2004 op de markt en werd gebouwd tot 2008; de cabriolet nog tot eind 2008. Het was de derde A4. Technisch bouwde hij voort op de B6, met nieuwe motoren en een vernieuwd stuur, stoelen en instrumenten.",
    "Er was een sedan, een stationwagen (Avant) en een cabriolet, met motoren van 102 tot 420 pk. Bovenin stonden de S4 en de RS4 met V8. Inmiddels zijn alle A4 B7's oud genoeg voor de youngtimerregeling. Voor de waarde tellen vooral motor en versnellingsbak, het onderhoud en de uitvoering.",
  ],
  kerncijfers: [
    ["Bouwperiode", "Eind 2004 tot 2008 (cabriolet tot november 2008)"],
    ["Typecodes", "8EC (sedan), 8ED (Avant), 8HE (cabriolet)"],
    ["Voorganger", "A4 B6 (2000 tot 2004)"],
    ["Opvolger", "A4 B8 (vanaf 2007/2008)"],
    ["Vermogen", "102 tot 420 pk"],
    ["Topmodellen", "S4 (344 pk) en RS4 (420 pk)"],
  ],
  historie: [
    {
      kop: "2004: de derde A4",
      tekst: [
        "Eind 2004 presenteerde Audi de vernieuwde A4 met de interne code B7. De typecodes 8E en 8H van de B6 bleven, met een toevoeging per carrosserie. De verschillen met de B6 waren zo beperkt dat Auto Bild het eerder een facelift noemde. Binnen veranderden vooral het stuur, de stoelen en de instrumenten.",
        "Er kwamen nieuwe motoren bij, waaronder de 2.0 TFSI met directe inspuiting en turbo, een 3.2 FSI V6 met 255 pk en een 3.0 TDI V6. De 2.0 TFSI was er in drie vermogens: 170, 200 en 220 pk.",
      ],
    },
    {
      kop: "S4 en RS4",
      tekst: [
        "De S4 had een 4.2 V8 met 344 pk. Vanaf eind 2005 kwam de RS4 met een hoogtoerige 4.2 V8 FSI van 420 pk bij 7.800 toeren en een handbak met zes versnellingen. De RS4 was er als sedan, Avant en cabriolet; de sedan en Avant werden in Neckarsulm gebouwd, de cabriolet bij Karmann in Rheine. De RS4 B7 geldt inmiddels als gezochte youngtimer.",
      ],
    },
    {
      kop: "Versnellingsbakken",
      tekst: [
        "Naast handbakken bood Audi de traploze Multitronic aan, alleen bij voorwielaandrijving. Auto's met quattro-vierwielaandrijving hadden een Tiptronic-automaat. De Multitronic vraagt om regelmatig olie verversen; een ontbrekende onderhoudshistorie is bij deze bak een risico.",
      ],
    },
    {
      kop: "De A4 B7 als youngtimer",
      tekst: [
        "Alle A4 B7's zijn oud genoeg voor de youngtimerregeling. Rijdt u er zakelijk in, dan berekent u de bijtelling over de waarde in het economisch verkeer (WEV) in plaats van over de nieuwprijs. Daarvoor heeft u een onderbouwde waarde nodig, zoals een taxatierapport voor de Belastingdienst.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "2000 tot 2004", titel: "A4 B6", tekst: "De voorganger." },
    { jaar: "eind 2004", titel: "A4 B7", tekst: "Sedan, Avant en cabriolet." },
    { jaar: "eind 2005", titel: "RS4", tekst: "4.2 V8 FSI met 420 pk." },
    { jaar: "2006", titel: "Roetfilter standaard", tekst: "Bij de 2.0 TDI standaard vanaf 2006." },
    { jaar: "2007/2008", titel: "A4 B8", tekst: "Opvolger; de B7-cabriolet loopt tot eind 2008." },
  ],
  carrosserie: [
    ["Sedan (8EC)", "Vierdeurs."],
    ["Avant (8ED)", "Stationwagen, ook als S4 en RS4."],
    ["Cabriolet (8HE)", "Gebouwd tot november 2008; als nieuwe auto een nicheproduct."],
  ],
  motoren: [
    { naam: "1.6", pk: "102", jaren: "2004 tot 2008", opmerking: "Benzine; volgens de ANWB wat mager voor dit gewicht." },
    { naam: "1.8 T", pk: "163", jaren: "2004 tot 2008", opmerking: "Benzine met turbo." },
    { naam: "2.0 TFSI", pk: "170, 200 of 220", jaren: "2004 tot 2008", opmerking: "Directe inspuiting met turbo." },
    { naam: "3.2 FSI V6", pk: "255", jaren: "2004 tot 2008" },
    { naam: "2.0 TDI", pk: "140", jaren: "2004 tot 2008", opmerking: "Roetfilter vanaf 2005 leverbaar, vanaf 2006 standaard." },
    { naam: "3.0 TDI V6", pk: "204 / 233", jaren: "2004 tot 2008", opmerking: "Vanaf januari 2005 233 pk." },
    { naam: "S4 4.2 V8", pk: "344", jaren: "2004 tot 2008" },
    { naam: "RS4 4.2 V8 FSI", pk: "420", jaren: "eind 2005 tot 2008", opmerking: "Cabriolet tot eind 2008." },
  ],
  facelifts: [],
  actiemodellen: [
    { naam: "RS4", jaar: "2005 tot 2008", aantal: "onbekend", tekst: "Het topmodel met 420 pk, als sedan, Avant en cabriolet." },
    { naam: "2.0 TFSI DTM Edition", jaar: "", aantal: "onbekend", tekst: "De sterkste 2.0 TFSI, met 220 pk." },
  ],
  mijlpalen: [],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_A4_(B7)_Limousine_in_Tiefgr%C3%BCn_Perleffekt,_Ickelheim,_Bad_Windsheim.jpg?width=1600",
        onderschrift: "Donkergroene Audi A4 (B7) sedan in een Duitse straat",
        fotograaf: "Kai Kemmann",
        fotograafUrl: "https://commons.wikimedia.org/wiki/User:KaiKemmann",
        pagina: "https://commons.wikimedia.org/wiki/File:Audi_A4_(B7)_Limousine_in_Tiefgr%C3%BCn_Perleffekt,_Ickelheim,_Bad_Windsheim.jpg",
        bron: "Wikimedia Commons",
        licentie: "CC BY-SA 4.0",
        licentieUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        titel: "Audi A4 (B7) Limousine in Tiefgrün Perleffekt, Ickelheim, Bad Windsheim",
        gecontroleerd: "2026-12-23",
      },
      onderschrift: "Een zwarte Audi A4 Avant B7 in een Nederlandse straat",
      prompt:
        "2007 Audi A4 Avant B7 estate in black metallic, parked in a quiet Dutch residential street with brick houses, soft overcast light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een A4 Cabriolet van de B7-generatie",
      prompt:
        "silver 2006 Audi A4 Cabriolet B7 with soft top down, parked along a Dutch canal in summer, late afternoon light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Waar moet ik op letten bij een Audi A4 B7?",
      "Bij de 2.0 TFSI op olieverbruik; Auto Bild waarschuwt dat dit tot dure vervolgschade kan leiden. De ANWB noemt bij de 2.0 TDI en 2.0 TFSI mogelijke problemen met de oliedruk. Bij een Multitronic-automaat telt het onderhoud van de versnellingsbak zwaar. Verder geldt de A4 als degelijk gebouwd.",
    ],
    [
      "Wat is het verschil tussen Multitronic en Tiptronic?",
      "De Multitronic is een traploze automaat die Audi alleen bij voorwielaandrijving leverde. Auto's met quattro-vierwielaandrijving hebben een Tiptronic, een automaat met zes versnellingen.",
    ],
    [
      "Valt een A4 B7 onder de youngtimerregeling?",
      "Ja. Alle A4 B7's zijn oud genoeg. Rijdt u er zakelijk in, dan betaalt u bijtelling over de dagwaarde (WEV) in plaats van over de nieuwprijs. Die waarde onderbouwt u met een rapport dat is ondertekend door een taxateur.",
    ],
  ],
  bronnen: [
    { titel: "Auto Bild: Audi A4 B7 (2004 tot 2008)", url: "https://www.autobild.de/marken-modelle/audi/a4/b7/" },
    { titel: "Auto Bild: Gebrauchtes Audi A4 Cabrio (B7) im Test", url: "https://www.autobild.de/artikel/audi-a4-cabrio-b7-gebrauchtwagen-test-5861673.html" },
    { titel: "mobile.de: Audi A4 (2004-2008) Gebrauchtwagen-Kaufberatung", url: "https://www.mobile.de/magazin/artikel/audi-a4-2004-2008-gebrauchtwagen-kaufberatung-test-1808" },
    { titel: "AutoScout24: Gebrauchtwagen-Kaufberater Audi A4", url: "https://www.autoscout24.de/informieren/testberichte/audi/a4/gebrauchtwagen-kaufberater-audi-a4/" },
    { titel: "AutoScout24: Audi RS4 B7 im Gebrauchtwagen-Check", url: "https://www.autoscout24.at/informieren/testberichte/audi/rs4/auf-dem-weg-zum-klassiker-der-audi-rs4-b7-im-gebrauchtwagen-check/" },
    { titel: "ANWB: Audi A4, Deze auto rijden?", url: "https://www.anwb.nl/auto/informatie/audi/a4/ii-b6/b0e542c4-25e8-df11-a731-000c29d2a1e4" },
    { titel: "ANWB: Auto Review Audi A4", url: "https://www.anwb.nl/auto/tests/auto-reviews/detail/d2490fe9ff938c15d05fac1c85ebadab" },
    { titel: "Wikipedia: Audi RS4", url: "https://en.wikipedia.org/wiki/Audi_RS4" },
    { titel: "RDW Open Data: gekentekende voertuigen", url: "https://opendata.rdw.nl/" },
  ],
};
