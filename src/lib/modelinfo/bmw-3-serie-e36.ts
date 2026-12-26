import type { ModelInfo } from "./types";

export const BMW_3_SERIE_E36: ModelInfo = {
  sleutel: "bmw/3-serie/e36",
  weergave: "BMW 3-serie E36",
  bijgewerkt: "2026-12-04",
  kop: "Geschiedenis van de BMW 3-serie E36",
  intro: [
    "De E36 is de derde generatie van de BMW 3-serie. BMW presenteerde hem eind 1990 als vierdeurs sedan; tot 2000 werd hij stap voor stap vervangen door de E46. Volgens BMW Group Classic had de E36 een ongekende modelvariatie: sedan (1990), coupé (1991), cabriolet (1993), Compact (1994) en Touring (1995).",
    "De E36 is nu een betaalbare youngtimer, met de M3 als gezocht topmodel. Voor de waarde tellen vooral de uitvoering (M3, 328i en cabriolet zijn het meest gewild), roest, de staat van het interieur, de onderhoudshistorie en of de auto nog origineel is. Veel E36's zijn omgebouwd of als circuitauto gebruikt.",
  ],
  kerncijfers: [
    ["Bouwperiode", "1990 tot 2000"],
    ["Voorganger", "3-serie E30"],
    ["Opvolger", "3-serie E46"],
    ["Carrosserie", "Sedan, coupé, cabriolet, Touring en Compact"],
    ["Vermogen", "102 pk (316i Compact) tot 321 pk (M3 3.2)"],
    ["M3 gebouwd", "71.242 (volgens BMW Group Classic)"],
  ],
  historie: [
    {
      kop: "Een nieuwe sedan",
      tekst: [
        "De E36 kwam in het najaar van 1990 eerst als vierdeurs sedan op de markt, met een sterk verbeterde aerodynamica. Volgens BMW Group Classic was de sedan de best verkochte carrosserievorm en werd hij vooral in de fabriek in München gebouwd.",
        "De 318i met 113 pk was de best verkochte sedan. De 320i had een zescilinder van 150 pk en werd de best verkochte zescilinder. De 325i met 192 pk was in het begin het sportiefste model.",
      ],
    },
    {
      kop: "Coupé, cabriolet, Compact en Touring",
      tekst: [
        "In 1991 kwam de coupé, als zelfstandige uitvoering naast de sedan, die er nu alleen nog als vierdeurs was. In 1993 volgde het cabriolet, naast het Topcabriolet van Baur dat al langer leverbaar was.",
        "Eind 1993 presenteerde BMW de Compact, een driedeurs hatchback op basis van de E36; vanaf april 1994 stond hij bij de dealers. Volgens BMW Group Classic werden er bijna 400.000 verkocht. De Touring kwam in 1995 en werd tot 1999 gebouwd.",
      ],
    },
    {
      kop: "De M3",
      tekst: [
        "De M3 E36 werd gebouwd van maart 1992 tot augustus 1999. Het was de eerste M3 met een zescilinder. Eerst had hij een 3,0 liter met 286 pk; vanaf 1995 kwam een 3,2 liter met 321 pk.",
        "De M3 was er als coupé, cabriolet en sedan. Volgens BMW Group Classic werden er wereldwijd 71.242 gebouwd, waarvan 46.525 coupés en 12.114 cabriolets.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1975", titel: "3-serie E21", tekst: "De eerste 3-serie." },
    { jaar: "1982 tot 1994", titel: "3-serie E30", tekst: "De voorganger van de E36." },
    { jaar: "1990", titel: "E36 sedan", tekst: "Eerst alleen als vierdeurs." },
    { jaar: "1991", titel: "Coupé", tekst: "Tweedeurs als eigen uitvoering." },
    { jaar: "1992", titel: "M3", tekst: "Met zescilinder van 286 pk." },
    { jaar: "1993", titel: "Cabriolet", tekst: "Volledig cabriolet." },
    { jaar: "1994", titel: "Compact", tekst: "Driedeurs hatchback." },
    { jaar: "1995", titel: "Touring en M3 3.2", tekst: "Stationwagen en 321 pk voor de M3." },
    { jaar: "tot 2000", titel: "Opvolger: 3-serie E46", tekst: "De E46 verving de E36 stap voor stap." },
  ],
  carrosserie: [
    ["Sedan", "Vierdeurs, van 1990 tot 1998. De best verkochte vorm."],
    ["Coupé", "Tweedeurs, vanaf 1991."],
    ["Cabriolet", "Vanaf 1993, tot 1999."],
    ["Compact", "Driedeurs hatchback, van 1994 tot 2000."],
    ["Touring", "Stationwagen, van 1995 tot 1999."],
  ],
  motoren: [
    { naam: "316i Compact", cc: 1596, pk: "102", jaren: "1994 tot 2000" },
    { naam: "318i", cc: 1796, pk: "113", jaren: "1990 tot 1998" },
    { naam: "318i Compact (140 pk)", pk: "140", jaren: "1994 tot 2000" },
    { naam: "320i", cc: 1991, pk: "150", jaren: "1990 tot 1998" },
    { naam: "325td (diesel)", pk: "115", jaren: "1991 tot 1998" },
    { naam: "325i", cc: 2494, pk: "192", jaren: "1990 tot 1995" },
    { naam: "M3 3.0", pk: "286", jaren: "1992 tot 1995" },
    { naam: "M3 3.2", cc: 3201, pk: "321", jaren: "1995 tot 1999" },
  ],
  facelifts: [
    { jaar: "1990 tot 1991", titel: "Alleen sedan", tekst: "Vierdeurs." },
    { jaar: "vanaf 1991", titel: "Coupé", tekst: "Tweedeurs erbij." },
    { jaar: "vanaf 1993 en 1994", titel: "Cabriolet en Compact", tekst: "Cabriolet vanaf 1993, Compact vanaf 1994." },
    { jaar: "vanaf 1995", titel: "Touring", tekst: "Stationwagen erbij; M3 met 3,2 liter." },
  ],
  actiemodellen: [
    { naam: "M3 sedan 3.2", jaar: "1995 tot 1998", aantal: "2.690 (buiten Noord-Amerika)", tekst: "Volgens BMW Group Classic." },
    { naam: "M3 cabriolet", jaar: "1993 tot 1999", aantal: "12.114", tekst: "Gebouwd in Regensburg." },
  ],
  mijlpalen: [
    { jaar: "1992", titel: "Zescilinder-M3", tekst: "Eerste M3 met zes cilinders." },
    { jaar: "1994", titel: "Compact", tekst: "Eerste 3-serie als hatchback." },
    { jaar: "1999", titel: "Einde M3", tekst: "71.242 M3's gebouwd." },
  ],
  veilingen: [
    {
      datum: "24 januari 2025",
      auto: "M3 uit 1995",
      bedrag: "€ 85.600", origineel: "$ 89.600",
      veiling: "RM Sotheby's Arizona",
      bron: "https://classic.com/a/rm-sothebys-arizona-2025-knXe91W/lots/1995-bmw-m3-4Zl6M9W",
    },
    {
      datum: "9 april 2025",
      auto: "M3 Evolution cabriolet uit 1999 met 43.000 mijl",
      bedrag: "€ 21.600", origineel: "£ 18.675",
      veiling: "H&H Classics, Duxford",
      bron: "https://www.handh.co.uk/auction/lot/104-1999-bmw-m3-evolution-convertible/?lot=61637",
    },
  ],
  autokopen: { pad: "/auto/bmw/3-serie?year_min=1991&year_max=1997", momentopname: { aantal: 51, datum: "2026-12-04" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1776231659087-d8b47d375175?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Groene BMW 3-serie sedan (E36) op een circuit",
        fotograaf: "Maria Sime",
        fotograafUrl: "https://unsplash.com/@mph_?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-green-sports-car-with-a-spoiler-on-a-racetrack-rGn1fvLsUdg?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A green sports car with a spoiler on a racetrack",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een paarse BMW M3 E36 coupé op een Nederlandse dijk",
      prompt:
        "1996 BMW M3 E36 coupe in deep violet metallic paint, five-spoke alloy wheels, parked on a quiet dike road in the Dutch countryside with a row of willows, low autumn sun, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een BMW 318i Touring E36 in een Nederlandse woonwijk",
      prompt:
        "dark green 1997 BMW 318i Touring E36 estate parked in a 1990s Dutch residential street with brick terraced houses, overcast daylight, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De dubbele ronde koplampen achter glas van een E36",
      prompt:
        "close-up of the twin round headlights under a single glass cover and kidney grille of a white BMW E36, light rain on the paint, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel BMW M3 E36's zijn er gebouwd?", "Volgens BMW Group Classic 71.242, van maart 1992 tot augustus 1999."],
    ["Welke carrosserievormen had de E36?", "Sedan (vanaf 1990), coupé (1991), cabriolet (1993), Compact (1994) en Touring (1995)."],
    ["Wat is het verschil tussen de M3 3.0 en 3.2?", "De eerste M3 E36 had een 3,0 liter met 286 pk. Vanaf 1995 kreeg hij een 3,2 liter met 321 pk."],
    ["Was de E36 Compact een echte 3-serie?", "Ja, de Compact was een driedeurs hatchback op basis van de E36 en volgens BMW Group Classic na de sedan en de coupé de best verkochte uitvoering."],
  ],
  bronnen: [
    { titel: "BMW Group Classic: BMW 3 Series (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-4-1.bmw-3-series-e36.html" },
    { titel: "BMW Group Classic: BMW 3 Series Sedan (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-464-0.bmw-3-series-sedan-e36.html" },
    { titel: "BMW Group Classic: BMW 320i Touring (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-465-3.bmw-320i-touring-e36.html" },
    { titel: "BMW Group Classic: BMW 3 Series Compact (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-74-0.bmw-3-series-compact-e36.html" },
    { titel: "BMW Group Classic: BMW 3 Series Convertible (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-462-0.bmw-3er-cabrio-e36.content.html" },
    { titel: "BMW Group Classic: BMW M3 (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1559-1.bmw-m3-e36.html" },
    { titel: "BMW Group Classic: BMW M3 Coupé (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1564-1.bmw-m3-coupe-e36.html" },
    { titel: "BMW Group Classic: BMW M3 (E36), 321 hp", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1519-1.bmw-m3-e36-321-hp.html" },
    { titel: "Wikipedia: BMW 3 Series (E36)", url: "https://en.wikipedia.org/wiki/BMW_3_Series_(E36)" },
    { titel: "Autokopen.nl: BMW 3-serie bouwjaar 1991 tot 1997 te koop", url: "https://autokopen.nl/auto/bmw/3-serie?year_min=1991&year_max=1997" },
  ],
};
