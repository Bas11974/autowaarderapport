import type { ModelInfo } from "./types";

export const BMW_3_SERIE_E46: ModelInfo = {
  sleutel: "bmw/3-serie/e46",
  weergave: "BMW 3-serie E46",
  bijgewerkt: "2026-12-04",
  kop: "Geschiedenis van de BMW 3-serie E46",
  intro: [
    "De E46 is de vierde generatie van de BMW 3-serie. Hij kwam in mei 1998 eerst alleen als sedan op de markt en werd gebouwd van december 1997 tot november 2006. Volgens BMW Group Classic was de E46 met meer dan 3 miljoen verkochte exemplaren de best verkochte BMW-serie.",
    "De E46 was er als sedan, coupé, cabriolet, Touring en Compact. Voor de waarde tellen vooral de uitvoering (de M3 en de zescilinders zijn het meest gezocht), de kilometerstand, de onderhoudshistorie en de staat van carrosserie en interieur.",
  ],
  kerncijfers: [
    ["Verkocht", "Meer dan 3 miljoen (volgens BMW Group Classic)"],
    ["Bouwperiode", "December 1997 tot november 2006"],
    ["Voorganger", "3-serie E36"],
    ["Opvolger", "3-serie E90, E91, E92 en E93"],
    ["Carrosserie", "Sedan, coupé, cabriolet, Touring en Compact"],
    ["Vermogen", "105 pk (316i) tot 360 pk (M3 CSL)"],
  ],
  historie: [
    {
      kop: "Eerst de sedan",
      tekst: [
        "De E46 kwam in mei 1998 als sedan op de markt. De 316i was het instapmodel met eerst 105 pk; volgens BMW Group Classic werden er daarvan 188.054 verkocht. De 320i was de instap in de zescilinders, met eerst 150 pk en vanaf september 2000 170 pk.",
        "Bij de modelupdate van 2001 kregen de viercilinders variabele kleplichtsturing (VALVETRONIC). Ook was er weer vierwielaandrijving leverbaar. Volgens BMW Group Classic werden er bijna twee miljoen sedans verkocht.",
      ],
    },
    {
      kop: "Coupé, Touring, cabriolet en Compact",
      tekst: [
        "In 1998 kwam de coupé, die volledig in Regensburg werd gebouwd; het werden er bijna 450.000. De Touring stond in 1999 op de IAA in Frankfurt en kwam in oktober van dat jaar in de verkoop. Daarvan werden er meer dan 400.000 gebouwd.",
        "In 2000 volgde het vierzits cabriolet, waarvan de kap vanuit de auto of met de afstandsbediening kon worden bediend. De Compact kwam in juni 2001 en werd tot 2004 gebouwd, tot de 1-serie hem verving.",
      ],
    },
    {
      kop: "De M3 en de CSL",
      tekst: [
        "De M3 E46 werd gebouwd van maart 2000 tot augustus 2006, met een zescilinder van 3,2 liter en 343 pk. Volgens BMW Group Classic werden er wereldwijd meer dan 85.000 verkocht, waarvan 54.750 coupés.",
        "De M3 CSL was een lichtgewicht versie met 360 pk en een dak van koolstofvezel, het eerste in een M-productieauto. Er werden er 1.383 gebouwd, van september 2002 tot januari 2004. De nieuwprijs was 85.000 euro.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1975", titel: "3-serie E21", tekst: "De eerste 3-serie." },
    { jaar: "1990 tot 2000", titel: "3-serie E36", tekst: "De voorganger." },
    { jaar: "1998", titel: "E46 sedan en coupé", tekst: "Sedan vanaf mei." },
    { jaar: "1999", titel: "Touring", tekst: "Verkoop vanaf oktober." },
    { jaar: "2000", titel: "Cabriolet en M3", tekst: "Vierzits cabriolet; M3 met 343 pk." },
    { jaar: "2001", titel: "Modelupdate en Compact", tekst: "VALVETRONIC voor de viercilinders." },
    { jaar: "2003", titel: "M3 CSL", tekst: "1.383 stuks." },
    { jaar: "2005", titel: "Opvolger: E90", tekst: "De sedan werd vervangen; coupé en cabriolet liepen tot 2006." },
  ],
  carrosserie: [
    ["Sedan", "Vierdeurs, van eind 1997 tot mei 2005."],
    ["Coupé", "Tweedeurs vanaf 1998, gebouwd in Regensburg."],
    ["Touring", "Stationwagen vanaf 1999, gebouwd in Regensburg."],
    ["Cabriolet", "Vierzitter vanaf 2000, tot november 2006."],
    ["Compact", "Driedeurs hatchback, van 2001 tot 2004."],
  ],
  motoren: [
    { naam: "316i", pk: "105", jaren: "vanaf 1998" },
    { naam: "320i", cc: 1991, pk: "150", jaren: "1998 tot 2000" },
    { naam: "320i", cc: 2171, pk: "170", jaren: "2000 tot 2004" },
    { naam: "M3", cc: 3246, pk: "343", jaren: "2000 tot 2006" },
    { naam: "M3 CSL", cc: 3246, pk: "360", jaren: "2002 tot 2004" },
  ],
  facelifts: [
    { jaar: "1998 tot 2001", titel: "Eerste serie", tekst: "Sedan, coupé, Touring en cabriolet." },
    { jaar: "vanaf 2001", titel: "Modelupdate sedan en Touring", tekst: "VALVETRONIC voor de viercilinders; de Compact kwam erbij." },
  ],
  actiemodellen: [
    { naam: "M3 CSL", jaar: "2002 tot 2004", aantal: "1.383", tekst: "Lichtgewicht, 360 pk, dak van koolstofvezel." },
    { naam: "M3 coupé", jaar: "2000 tot 2006", aantal: "54.750", tekst: "Volgens BMW Group Classic." },
  ],
  mijlpalen: [
    { jaar: "2001", titel: "VALVETRONIC", tekst: "De eerste 3-serie met variabele kleplichtsturing." },
    { jaar: "2006", titel: "Einde", tekst: "Meer dan 3 miljoen verkocht, de best verkochte BMW-serie." },
  ],
  veilingen: [
    {
      datum: "18 oktober 2025",
      auto: "M3 CSL uit 2003 met 32.456 km",
      bedrag: "€ 178.250",
      veiling: "RM Sotheby's, München",
      bron: "https://www.zwischengas.com/en/classiccars/directory/BMW/M3/44ec215e512e",
    },
    {
      datum: "24 augustus 2025",
      auto: "M3 coupé uit 2002 in Titanium Silver",
      bedrag: "€ 35.100", origineel: "£ 30.375",
      veiling: "Iconic Auctioneers, Silverstone",
      bron: "https://www.iconicauctioneers.com/2002-bmw-m3-rec15313-1-silverston-0825",
    },
  ],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1607500421646-be05ba1e0341?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zilveren BMW M3 coupé (E46) voor een houten gevel",
        fotograaf: "Tim Meyer",
        fotograafUrl: "https://unsplash.com/@timmeyer?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/white-bmw-m-3-coupe-parked-beside-orange-wall-pxLfy43J_pg?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Silver BMW M3 coupe on concrete",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een blauwe BMW M3 E46 coupé op een Nederlandse polderweg",
      prompt:
        "2004 BMW M3 E46 coupe in Laguna Seca blue, power-dome bonnet, twin-spoke alloy wheels, parked on a narrow polder road in the Netherlands with a windmill and canal in the background, low evening sun, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een BMW 320d Touring E46 in een Nederlandse straat",
      prompt:
        "silver 2003 BMW 320d Touring E46 estate parked in a quiet Dutch residential street with brick houses and bicycles against a fence, overcast daylight, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De ronde luchtinlaat in de voorbumper van een M3 CSL",
      prompt:
        "close-up of the round air intake in the front bumper of a dark grey BMW M3 CSL E46, carbon fibre details, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel BMW E46's zijn er verkocht?", "Volgens BMW Group Classic meer dan 3 miljoen. Daarmee was de E46 de best verkochte BMW-serie."],
    ["Hoeveel M3 CSL's zijn er gebouwd?", "1.383, van september 2002 tot januari 2004. De CSL had 360 pk en een dak van koolstofvezel."],
    ["Welke carrosserievormen had de E46?", "Sedan (1998), coupé (1998), Touring (1999), cabriolet (2000) en Compact (2001)."],
    ["Hoe herken ik een M3 CSL?", "Onder meer aan de ronde luchtinlaat in de voorbumper, die de koolstofvezel luchtfilterkast voedt."],
  ],
  bronnen: [
    { titel: "BMW Group Classic: BMW 3 Series (E46)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-5-1.bmw-3-series-e46.html" },
    { titel: "BMW Group Classic: BMW 3 Series Sedan (E46)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-483-1.bmw-3-series-sedan-e46.html" },
    { titel: "BMW Group Classic: BMW 3 Series Coupé (E46)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-563-1.bmw-3-series-coupe-e46.html" },
    { titel: "BMW Group Classic: BMW 3 Series Touring (E46)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1039-1.bmw-3-series-touring-e46.html" },
    { titel: "BMW Group Classic: BMW 3 Series compact (E46)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-995-1.bmw-3-series-compact-e46.html" },
    { titel: "BMW Group Classic: BMW M3 (E46)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1571-1.bmw-m3-e46.html" },
    { titel: "BMW Group Classic: BMW M3 CSL (E46)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1005-1.bmw-m3-csl-e46.html" },
    { titel: "BMW M: The BMW M3 CSL", url: "https://bmw-m.com/en/topics/magazine-article-pool/the-bmw-m3-csl.html" },
    { titel: "Wikipedia: BMW 3 Series (E46)", url: "https://en.wikipedia.org/wiki/BMW_3_Series_(E46)" },
  ],
};
