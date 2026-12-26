import type { ModelInfo } from "./types";

export const BMW_E30: ModelInfo = {
  sleutel: "bmw/3-serie/e30",
  weergave: "E30",
  bijgewerkt: "2026-11-27",
  kop: "Geschiedenis van de BMW 3-serie E30",
  intro: [
    "De E30 was de tweede generatie van de BMW 3-serie en werd gebouwd van eind 1982 tot 1994. Hij verscheen als tweedeurs sedan, gevolgd door een vierdeurs, een Cabrio en de Touring. In de E30 kwamen voor het eerst een diesel en vierwielaandrijving in de 3-serie, en de eerste M3. Volgens BMW werden er 2.220.225 gebouwd.",
    "Met zoveel uitvoeringen loopt de waarde sterk uiteen. Een 316i of 318i is een betaalbare instap, een 325i of Cabrio is duidelijk duurder en een M3 is een gezochte homologatieauto. Voor de waarde tellen motor, carrosserie, roest, originaliteit en onderhoudshistorie zwaar. Ook telt of de auto van voor of na de modelwijziging van 1987 is.",
  ],
  kerncijfers: [
    ["Gebouwd", "2.220.225 volgens BMW (1982 tot 1994)"],
    ["Fabrieken", "München, Regensburg en Rosslyn (Zuid-Afrika)"],
    ["Carrosserieën", "tweedeurs, vierdeurs, Cabrio, Touring"],
    ["Motoren", "vier- en zescilinder benzine, zescilinder diesel"],
    ["Vermogen", "86 tot 238 pk"],
    ["M3 Sport Evolution", "600 stuks"],
  ],
  historie: [
    {
      kop: "Een breder programma",
      tekst: [
        "De E21, de eerste 3-serie, werd tot 1983 1.364.039 keer gebouwd. In 1982 volgde de E30, eerst als tweedeurs sedan. In 1983 kwam de vierdeurs, en in 1985 de Cabrio van BMW zelf, zonder rolbeugel. Daarvoor was er al het Baur Topcabriolet met vaste beugel.",
        "Een van de BMW-ingenieurs, Max Reisböck, bouwde in 1984 in de garage van een vriend een prototype van een stationwagen. Daaruit ontstond de Touring, vanaf 1987 de eerste in serie gebouwde 'Kombi' van BMW.",
      ],
    },
    {
      kop: "Diesel en vierwielaandrijving",
      tekst: [
        "In 1985 kwam de 324d met een zescilinder diesel, na de 524td de tweede BMW met dieselmotor. Hetzelfde jaar volgde de 325iX, de eerste civiele BMW met vierwielaandrijving. De 325i verving in 1985 de 323i als topmodel; tot 1991 werden er ongeveer 200.000 van gebouwd.",
      ],
    },
    {
      kop: "De eerste M3",
      tekst: [
        "Om de E30 te homologeren voor de Groep A-toerwagenklasse, onder meer de DTM, bouwde BMW vanaf 1986 de M3 met een hoogtoerige 2,3 liter viercilinder (S14), bredere spatborden en een eigen carrosserie. Er volgden Evolution-versies en in 1990 de Sport Evolution met 2,5 liter en 238 pk, gebouwd in 600 exemplaren. Er bestond ook een met de hand gebouwde M3 Cabrio.",
      ],
    },
    {
      kop: "Modelwijzigingen en einde",
      tekst: [
        "In september 1985 kreeg de E30 een eerste kleine wijziging. De grote modelwijziging volgde in september 1987 voor modeljaar 1988, met een nieuwe voorschort, kunststof bumpers in plaats van chroom en zonder chromen sierlijsten. Er kwamen ook nieuwe viercilinders, en in 1989 de 318is met 16 kleppen.",
        "In 1990 verscheen de opvolger E36 als sedan. Cabrio en Touring van de E30 bleven nog enkele jaren in productie, de Touring tot 1994. Ook de roadster BMW Z1 uit 1987 was gebaseerd op de techniek van de E30.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1975 tot 1983", titel: "Voorganger: E21", tekst: "De eerste 3-serie, 1.364.039 gebouwd." },
    { jaar: "1982 tot 1987", titel: "E30 eerste serie", tekst: "Chromen bumpers; tweedeurs vanaf 1982, vierdeurs vanaf 1983." },
    { jaar: "1985 tot 1993", titel: "E30 Cabrio", tekst: "Cabrio van BMW zonder rolbeugel." },
    { jaar: "1986 tot 1991", titel: "M3", tekst: "Homologatiemodel met S14-viercilinder." },
    { jaar: "1987 tot 1994", titel: "E30 Touring", tekst: "De eerste stationwagen van BMW in serie." },
    { jaar: "1987 tot 1994", titel: "E30 na modelwijziging", tekst: "Kunststof bumpers, nieuwe viercilinders." },
    { jaar: "1990 tot 2000", titel: "Opvolger: E36", tekst: "De derde generatie 3-serie." },
  ],
  carrosserie: [
    ["Tweedeurs sedan", "De eerste carrosserie, vanaf 1982. Ook de basis van de M3 en de 318is."],
    ["Vierdeurs sedan", "Vanaf 1983."],
    ["Cabrio", "Van BMW zelf vanaf 1985, zonder beugel. Daarvoor het Baur Topcabriolet met vaste beugel."],
    ["Touring", "Stationwagen vanaf 1987, gebouwd tot 1994."],
  ],
  motoren: [
    { naam: "316", pk: "90", jaren: "1982 tot 1987", opmerking: "1,8 liter viercilinder (M10)." },
    { naam: "316i", pk: "100", jaren: "1987 tot 1994", opmerking: "1,6 liter viercilinder (M40)." },
    { naam: "318i", pk: "105", jaren: "1983 tot 1987", opmerking: "1,8 liter (M10)." },
    { naam: "318i", pk: "113", jaren: "1987 tot 1994", opmerking: "1,8 liter (M40)." },
    { naam: "318is", pk: "136", jaren: "1989 tot 1991", opmerking: "1,8 liter met 16 kleppen (M42), alleen tweedeurs." },
    { naam: "320i", pk: "125, later 129", jaren: "1982 tot 1992", opmerking: "2,0 liter zescilinder (M20)." },
    { naam: "323i", pk: "139, later 150", jaren: "1982 tot 1985", opmerking: "2,3 liter zescilinder." },
    { naam: "325e", pk: "122", jaren: "1985 tot 1988", opmerking: "2,7 liter zescilinder met laag toerental." },
    { naam: "325i en 325iX", cc: 2494, pk: "170", jaren: "1985 tot 1993", opmerking: "2,5 liter zescilinder (M20); iX met vierwielaandrijving." },
    { naam: "324d", cc: 2443, pk: "86", jaren: "1985 tot 1990", opmerking: "Zescilinder diesel." },
    { naam: "324td", cc: 2443, pk: "115", jaren: "1987 tot 1991", opmerking: "Zescilinder turbodiesel." },
    { naam: "M3", pk: "195 tot 220", jaren: "1986 tot 1991", opmerking: "2,3 liter viercilinder (S14), ook als Evolution." },
    { naam: "M3 Sport Evolution", cc: 2467, pk: "238", jaren: "1990", opmerking: "2,5 liter (S14), 600 stuks." },
  ],
  facelifts: [
    { jaar: "1982 tot 1985", titel: "Eerste versie", tekst: "Chromen bumpers en sierlijsten." },
    { jaar: "september 1985", titel: "Eerste wijziging", tekst: "Kleine aanpassingen; komst van 325i, 324d en 325iX." },
    { jaar: "september 1987", titel: "Grote modelwijziging", tekst: "Nieuwe voorschort, kunststof bumpers in plaats van chroom, geen chromen sierlijsten meer. Nieuwe viercilinders (M40)." },
  ],
  actiemodellen: [
    { naam: "M3", jaar: "1986 tot 1991", aantal: "ruim 17.000", tekst: "Homologatiemodel voor de toerwagenracerij, altijd linksgestuurd. Origineel en ongeschonden het meest gezocht." },
    { naam: "M3 Sport Evolution", jaar: "1990", aantal: "600", tekst: "2,5 liter met 238 pk. Het duurste E30-model op veilingen." },
    { naam: "M3 Cabrio", jaar: "tot 1991", aantal: "786", tekst: "Met de hand gebouwd bij BMW Motorsport in Garching." },
    { naam: "325iX", jaar: "1985 tot 1991", tekst: "De eerste civiele BMW met vierwielaandrijving, ook als Touring." },
    { naam: "318is", jaar: "1989 tot 1991", tekst: "Sportieve tweedeurs met 16-klepsmotor." },
  ],
  mijlpalen: [
    { jaar: "1982", titel: "Debuut", tekst: "De E30 als tweedeurs." },
    { jaar: "1985", titel: "Diesel en 4x4", tekst: "324d en 325iX; ook de Cabrio." },
    { jaar: "1986", titel: "M3", tekst: "De eerste M3." },
    { jaar: "1987", titel: "Touring", tekst: "Eerste stationwagen van BMW; grote modelwijziging." },
    { jaar: "1990", titel: "Sport Evolution", tekst: "600 stuks." },
    { jaar: "1994", titel: "Einde", tekst: "Laatste Touring." },
  ],
  veilingen: [
    {
      datum: "8 juli 2026",
      auto: "M3 Sport Evolution uit 1990 met 4.503 km",
      bedrag: "€ 473.000", origineel: "£ 404.375",
      veiling: "RM Sotheby's, Woodcote Park (Engeland)",
      bron: "https://rmsothebys.com/auctions/wp26/lots/r0021-1990-bmw-m3-sport-evolution",
    },
    {
      datum: "maart 2024",
      auto: "M3 Sport Evolution uit 1990",
      bedrag: "€ 247.000", origineel: "$ 268.800",
      veiling: "RM Sotheby's, Miami",
      bron: "https://rmsothebys.com/auctions/mi24/lots/r0017-1990-bmw-m3-sport-evolution",
    },
  ],
  autokopen: { pad: "/auto/bmw/3-serie?year_min=1982&year_max=1994" },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1641423377216-a0d7ffd333d4?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Rode BMW 3-serie coupé (E30) op een bosweg",
        fotograaf: "Juan Manuel Sanchez",
        fotograafUrl: "https://unsplash.com/@juanman61?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-red-car-parked-on-the-side-of-a-road-m_VGbzbpnss?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A red car parked on the side of a road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een witte BMW E30 tweedeurs in een straat met herenhuizen",
      prompt:
        "1988 BMW E30 325i two-door sedan, alpine white paint, cross-spoke alloy wheels, plastic bumpers, parked on a quiet Dutch brick-paved street lined with 1930s terraced houses, late afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een zilveren E30 Cabrio met gesloten kap bij een ophaalbrug",
      prompt:
        "two classic BMW E30 cars side by side: a dark green 318i Touring station wagon and a silver 325i convertible with the roof down, parked by a canal in a Dutch village with a drawbridge, overcast summer day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De ronde koplampen van een donkerblauwe E30",
      prompt:
        "close-up detail of the front of a classic 1980s BMW E30 sedan, four round headlights, narrow kidney grille, chrome bumper, dark blue paint, soft morning light, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel BMW E30's zijn er gebouwd?", "Volgens BMW 2.220.225, van eind 1982 tot 1994, in München, Regensburg en Zuid-Afrika. Elders noemt BMW 'meer dan 2,3 miljoen verkocht'."],
    ["Hoe herkent u een E30 van na de modelwijziging?", "Vanaf september 1987 (modeljaar 1988) heeft de E30 kunststof bumpers in plaats van chroom, een nieuwe voorschort en geen chromen sierlijsten meer."],
    ["Welke E30 is het meest waard?", "De M3, en vooral de M3 Sport Evolution (600 stuks). Een goed bewaarde Sport Evolution bracht in 2026 bij RM Sotheby's omgerekend zo'n € 473.000 op (£ 404.375). Bij de gewone modellen zijn 325i, Cabrio en Touring gewild."],
    ["Waar let een taxateur op bij een E30?", "Op roest aan dorpels, wielkasten, achterpanelen en rond de ruiten, aanpassingen of ombouw (veel E30's zijn verlaagd of gemodificeerd), het onderhoud van de distributieriem bij de zescilinders, en of uitvoering en motor overeenkomen met de papieren."],
  ],
  bronnen: [
    { titel: "BMW Group Classic: BMW 3-serie (E30)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-3-0.bmw-3-series-e30.html" },
    { titel: "BMW Group Classic: BMW 325i (E30)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-110-1.bmw-325i-e30.html" },
    { titel: "BMW Group PressClub: geschiedenis van de 3-serie", url: "https://www.press.bmwgroup.com/united-kingdom/article/attachment/T0012689EN_GB/29676" },
    { titel: "BMW Group PressClub: de tweede generatie (1982)", url: "https://www.press.bmwgroup.com/global/article/detail/T0101574EN" },
    { titel: "BMW M: de BMW M3 E30", url: "https://www.bmw-m.com/de/topics/magazine-article-pool/bmw-m3-e30-portraet.html" },
    { titel: "Autohaus: 40 jaar BMW 3-serie E30", url: "https://www.autohaus.de/mediathek/bmw-3er-e30-40-jahre-3200802" },
    { titel: "M-Flight: geschiedenis van de BMW E30", url: "https://m-flight-europe.com/en/all-about-the-bmw-e30/the-history-of-the-bmw-e30" },
    { titel: "Car & Classic: BMW E30, modellen en specificaties", url: "https://www.carandclassic.com/buyer-guides/bmw-3-series-e30-1982-1994-models-and-specs" },
    { titel: "Driven: M3 Sport Evolution verkocht voor £ 404.375", url: "https://www.drivencarguide.co.nz/news/low-mile-bmw-m3-sport-evolution-sells-big-at-auction/" },
    { titel: "Wikipedia: BMW 3 Series (E30)", url: "https://en.wikipedia.org/wiki/BMW_3_Series_(E30)" },
  ],
};
