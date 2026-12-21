import type { ModelInfo } from "./types";

export const BMW_3_SERIE_E90: ModelInfo = {
  sleutel: "bmw/3-serie/e90",
  weergave: "BMW 3-serie E90",
  bijgewerkt: "2026-12-14",
  kop: "Geschiedenis van de BMW 3-serie E90",
  intro: [
    "De E90 is de vijfde generatie van de BMW 3-serie. De sedan werd in het voorjaar van 2005 gepresenteerd op de autosalon van Genève en kwam op 5 maart 2005 op de markt. De generatie werd gebouwd van december 2004 tot oktober 2013. Kort na de introductie werd de E90 verkozen tot World Car of the Year.",
    "Voor het eerst kreeg elke carrosserievorm een eigen typecode: E90 voor de sedan, E91 voor de Touring, E92 voor de coupé en E93 voor de cabriolet. Voor de waarde tellen vooral de motor (bij sommige motoren is de onderhoudshistorie extra belangrijk), de kilometerstand en de staat van onderstel en carrosserie.",
  ],
  kerncijfers: [
    ["Bouwperiode", "December 2004 tot oktober 2013"],
    ["Voorganger", "3-serie E46"],
    ["Opvolger", "3-serie F30 en F31; coupé en cabriolet werden de 4-serie"],
    ["Carrosserie", "Sedan (E90), Touring (E91), coupé (E92) en cabriolet (E93)"],
    ["Facelift", "September 2008 (sedan en Touring), 2010 (coupé en cabriolet)"],
    ["M3", "65.985 gebouwd, met een V8 (volgens BMWBLOG en Mdataworks)"],
  ],
  historie: [
    {
      kop: "Vier carrosserievormen, vier typecodes",
      tekst: [
        "De sedan kwam als eerste, op 5 maart 2005. In september 2005 volgde de Touring. De coupé kwam in 2006 en de cabriolet in 2007; die laatste twee waren vierzitters.",
        "De E93 cabriolet had geen stoffen kap meer maar een opvouwbaar stalen dak.",
      ],
    },
    {
      kop: "Nieuwe techniek: turbo, iDrive en runflat",
      tekst: [
        "Met de E90 kwamen runflatbanden in de 3-serie. Het was ook de eerste 3-serie met het bedieningssysteem iDrive voor navigatie, infotainment en voertuigfuncties.",
        "In 2006 kwam de 335i met een zescilinder met twee turbo's (de N54). Het was de eerste 3-serie met een benzinemotor met turbo. Later verving BMW deze motor door de N55 met één turbo. De E90-familie was ook de laatste 3-serie die nog met motoren zonder turbo leverbaar was.",
      ],
    },
    {
      kop: "Facelift en de M3 met V8",
      tekst: [
        "In september 2008 kregen de sedan en de Touring een facelift (BMW noemt dat een Life Cycle Impulse) met nieuwe motoren. Die werd gepresenteerd op de autosalon van Parijs. Volgens de ADAC scoren de modellen vanaf deze facelift duidelijk beter in de pechstatistiek.",
        "De M3 van deze generatie is de enige M3 met een V8: de S65, een motor zonder turbo. Volgens BMWBLOG, op basis van Mdataworks, werden er van juli 2006 tot oktober 2013 65.985 gebouwd: 40.092 coupés, 16.219 cabriolets en 9.674 sedans.",
      ],
    },
    {
      kop: "De E90 als youngtimer",
      tekst: [
        "De eerste E90's zijn inmiddels oud genoeg om onder de youngtimerregeling te vallen. Rijdt u een E90 als auto van de zaak, dan berekent u de bijtelling dan over de waarde in het economisch verkeer (WEV) in plaats van over de nieuwprijs. Lees hoe dat werkt op de pagina over de youngtimerregeling. Voor de Belastingdienst heeft u een onderbouwde waarde nodig; zie de taxatie voor de Belastingdienst.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1998 tot 2006", titel: "3-serie E46", tekst: "De voorganger." },
    { jaar: "2005", titel: "E90 sedan en E91 Touring", tekst: "Sedan vanaf 5 maart; Touring vanaf september." },
    { jaar: "2006", titel: "E92 coupé en 335i", tekst: "Eerste 3-serie met turbobenzinemotor." },
    { jaar: "2007", titel: "E93 cabriolet en M3", tekst: "Cabriolet met stalen klapdak; M3 met V8." },
    { jaar: "2008", titel: "Facelift sedan en Touring", tekst: "Gepresenteerd in Parijs, in de verkoop vanaf september." },
    { jaar: "2010", titel: "Facelift coupé en cabriolet", tekst: "De coupé en cabriolet kregen hun facelift later." },
    { jaar: "2012", titel: "Opvolger: F30", tekst: "Sedan en Touring vervangen; coupé en cabriolet liepen tot 2013." },
  ],
  carrosserie: [
    ["Sedan (E90)", "Vierdeurs vijfzitter, vanaf maart 2005."],
    ["Touring (E91)", "Stationwagen, vanaf september 2005."],
    ["Coupé (E92)", "Tweedeurs vierzitter, vanaf 2006."],
    ["Cabriolet (E93)", "Vierzitter met opvouwbaar stalen dak, vanaf 2007."],
  ],
  motoren: [
    { naam: "325i (N52, zescilinder van 2,5 liter)", jaren: "vanaf 2005" },
    { naam: "330i (N52, zescilinder van 3,0 liter)", jaren: "vanaf 2005" },
    { naam: "335i (N54, 3,0 liter met twee turbo's)", pk: "306", jaren: "vanaf 2006", opmerking: "Later vervangen door de N55 met één turbo." },
    { naam: "318i", pk: "143", jaren: "facelift vanaf 2008" },
    { naam: "320i", pk: "170", jaren: "facelift vanaf 2008" },
    { naam: "325i", pk: "218", jaren: "facelift vanaf 2008" },
    { naam: "330i", pk: "272", jaren: "facelift vanaf 2008" },
    { naam: "318d", pk: "143", jaren: "facelift vanaf 2008" },
    { naam: "320d", pk: "177", jaren: "facelift vanaf 2008" },
  ],
  facelifts: [
    { jaar: "2005 tot 2008", titel: "Eerste serie sedan en Touring", tekst: "Nieren in de grille met een chromen strip aan de bovenkant." },
    { jaar: "vanaf september 2008", titel: "Facelift sedan en Touring", tekst: "Nieuwe motoren en weer een grille uit één stuk." },
    { jaar: "vanaf 2010", titel: "Facelift coupé en cabriolet", tekst: "De coupé en cabriolet kregen hun update later dan sedan en Touring." },
  ],
  actiemodellen: [
    { naam: "M3 GTS (E92)", jaar: "2010", aantal: "138", tekst: "4,4 liter V8 met 450 pk; volgens Mdataworks 113 met het stuur links en 25 rechts." },
    { naam: "M3 CRT (E90)", jaar: "2011", aantal: "67 (aangekondigd door BMW)", tekst: "Sedan met de 4,4 liter V8 van 450 pk." },
    { naam: "M3 coupé (E92)", jaar: "2007 tot 2013", aantal: "40.092", tekst: "Inclusief de GTS, volgens BMWBLOG en Mdataworks." },
  ],
  mijlpalen: [
    { jaar: "2006", titel: "World Car of the Year", tekst: "Kort na de introductie in Genève." },
    { jaar: "2006", titel: "Eerste turbobenzinemotor", tekst: "De 335i met twee turbo's." },
    { jaar: "2007", titel: "Enige M3 met V8", tekst: "De S65 zonder turbo." },
    { jaar: "2008", titel: "1,75 miljoen afgeleverd", tekst: "Wereldwijd afgeleverd eind 2008, volgens GoAuto." },
  ],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1683638287438-7710b87ffb41?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zwarte BMW 3-serie coupé (E92) voor een gebouw",
        fotograaf: "Václav Pechar",
        fotograafUrl: "https://unsplash.com/@venajeborec?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-black-car-parked-in-front-of-a-building-e2KEAD6uAck?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A black car parked in front of a building",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een zilveren BMW 3-serie E90 sedan op een Nederlandse polderweg",
      prompt:
        "2007 BMW 3 Series E90 sedan in titanium silver, 17-inch alloy wheels, parked on a narrow polder road in the Netherlands with a canal and a row of pollard willows, soft evening light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een BMW E91 Touring in een Nederlandse woonstraat",
      prompt:
        "dark blue 2009 BMW 3 Series E91 Touring estate parked in a quiet Dutch residential street with brick terraced houses and bicycles, overcast daylight, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De achterlichten van een BMW E92 coupé",
      prompt:
        "close-up of the rear lights and boot lid of a white BMW 3 Series E92 coupe, wet street reflections, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Waar let ik op bij een E90 met een 320d of 318d van na 2007?",
      "Vanaf medio 2007 zit in elke viercilinder diesel van de E90 de N47. Daarbij kan de distributieketting problemen geven. Volgens Auto Bild schrijft BMW bij N47's van vóór januari 2009 bij reparatie ook een nieuwe krukas voor; dat kost rond 4.000 euro. Vraag naar facturen van een eventuele reparatie.",
    ],
    [
      "Welke E90 is de eerste 3-serie met een turbobenzinemotor?",
      "De 335i uit 2006, met de N54: een zescilinder met twee turbo's. Later kreeg de 335i de N55 met één turbo.",
    ],
    [
      "Hoeveel M3's van de E90-generatie zijn er gebouwd?",
      "Volgens BMWBLOG, op basis van Mdataworks, 65.985: 40.092 coupés (E92), 16.219 cabriolets (E93) en 9.674 sedans (E90).",
    ],
    [
      "Is de facelift betrouwbaarder dan de eerste serie?",
      "Volgens de ADAC scoren de modellen vanaf de facelift van 2008 duidelijk beter in de pechstatistiek.",
    ],
  ],
  bronnen: [
    { titel: "Wikipedia: BMW 3 Series (E90)", url: "https://en.wikipedia.org/wiki/BMW_3_Series_(E90)" },
    { titel: "BMW Ireland: geschiedenis van de 3-serie", url: "https://bmw.ie/en/all-models/3-series.html" },
    { titel: "BMW UK: The new BMW 3 Series (persbericht 14 juli 2008)", url: "https://www.press.bmwgroup.com/united-kingdom/article/attachment/T0020029EN_GB/38683" },
    { titel: "BMWBLOG: BMW Built 65,985 V8 M3s (10 december 2026)", url: "https://www.bmwblog.com/2026/12/10/e9x-bmw-m3-production-numbers/" },
    { titel: "BMWBLOG: BMW E90 3 Series", url: "https://www.bmwblog.com/?p=459620" },
    { titel: "Auto Bild: BMW 3er E90 Gebrauchtwagen-Test", url: "https://www.autobild.de/artikel/bmw-3er-e90-gebrauchtwagen-test-5593425.html" },
    { titel: "Auto Bild: Gebrauchtwagen-Test BMW 3er Touring (E91)", url: "https://www.autobild.de/artikel/bmw-3er-touring-e91-gebrauchtwagen-test-3369258.html" },
    { titel: "ADAC: BMW 3er-Reihe (E90-E93) gebrauchtwageninfo", url: "https://www.adac.de/rund-ums-fahrzeug/auto-kaufen-verkaufen/gebrauchtwagenkauf/gebrauchtwageninfos/bmw-3er-reihe-7/" },
    { titel: "Auto Bild: BMW 3er Facelift (Parijs 2008)", url: "https://www.autobild.de/artikel/bmw-3er-facelift_739284.html" },
    { titel: "M-Flight: geschiedenis van de E90, E91, E92 en E93 (bouwperiodes)", url: "https://m-flight-europe.com/en/everything-about-the-3-series-bmw-e90-e91-e92-and-e93/the-history-of-the-3-series-bmw-of-the-series-e90-e91-e92-and-e92-construction-period-2005-to-2013" },
    { titel: "Paultan.org: 2009 BMW 335i en 330d LCI", url: "https://paultan.org/2009/04/06/2009-bmw-335i-and-330d-lci-review/" },
    { titel: "Carsales: BMW 3 Series update (320d 130 kW)", url: "https://www.carsales.com.au/editorial/details/bmw-3-series-update-15384" },
    { titel: "GoAuto: BMW's facelifted 3 Series offers more for more", url: "https://goauto.com.au/amp/3227/bmw-039-s-facelifted-3-series-offers-more-for-more.html" },
  ],
};
