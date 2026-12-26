import type { ModelInfo } from "./types";

export const MERCEDES_SL_R107: ModelInfo = {
  sleutel: "mercedes-benz/sl/r107",
  weergave: "SL R107",
  bijgewerkt: "2026-11-26",
  kop: "Geschiedenis van de Mercedes-Benz SL R107",
  intro: [
    "In april 1971 stelde Mercedes-Benz de 350 SL voor, de eerste SL met een V8 en het eerste model van de serie R 107. De R staat voor roadster. Achttien jaar later, in 1989, stopte de productie in Sindelfingen na 237.287 exemplaren. Alleen de G-Klasse bleef langer in productie.",
    "De R107 kreeg in die tijd zes- en achtcilinders van 2,8 tot 5,6 liter, twee grote modelwijzigingen (1980 en 1985) en een vierzitscoupé als zusje, de SLC. In Duitsland is het een van de meest geregistreerde klassieke cabrio's. Voor de waarde tellen motor, bouwjaar, roest, onderhoudshistorie en de staat van kap en hardtop zwaar mee.",
  ],
  kerncijfers: [
    ["Gebouwd", "237.287 roadsters (1971 tot 1989)"],
    ["Coupé SLC (C 107)", "62.888 stuks"],
    ["Fabriek", "Sindelfingen"],
    ["Motoren", "zescilinder 2,8 en 3,0 liter, V8 van 3,5 tot 5,6 liter"],
    ["Vermogen", "185 tot 245 pk"],
    ["Lengte", "4,39 meter"],
  ],
  historie: [
    {
      kop: "De eerste SL met een V8",
      tekst: [
        "In april 1971 volgde de 350 SL de 280 SL uit de W 113-serie op, de Pagode. Technisch had hij weinig gemeen met zijn voorganger. Hij was meer gericht op comfort en veiligheid, met een stevigere carrosserie, kreukelzones, een benzinetank boven de achteras en een veiligheidsstuur.",
        "De 3,5 liter V8 leverde 200 pk. Vanaf de herfst van 1971 kwam de 450 SL met 225 pk naar Noord-Amerika; in Europa was hij leverbaar vanaf het voorjaar van 1973. Nog in 1971 volgde de SLC, een coupé met vier zitplaatsen op een langere bodemplaat.",
      ],
    },
    {
      kop: "Oliecrisis en zescilinder",
      tekst: [
        "Na de oliecrisis bracht Mercedes-Benz in 1974 de 280 SL met een zescilinder van 185 pk. Zo was de SL voor het eerst met drie motoren leverbaar. De blijvende vraag in de Verenigde Staten was een belangrijke reden dat de R107 zo lang in productie bleef; de ontwikkeling van de opvolger liep bovendien vertraging op.",
      ],
    },
    {
      kop: "Lichtmetalen V8 en moderne veiligheid",
      tekst: [
        "In 1980 kreeg de SL nieuwe V8-motoren met een blok van lichtmetaal. De 380 SL (218 pk) verving de 350 SL, de 500 SL (240 pk) de 450 SL. De 500 SL kreeg een aluminium kofferdeksel met zwarte spoiler van de SLC 5.0. Binnen kwamen onderdelen van de S-Klasse W 126.",
        "Vanaf maart 1980 was de hardtop standaard en ABS als optie leverbaar. Vanaf januari 1982 kon de SL ook worden besteld met een airbag voor de bestuurder en gordelspanners.",
      ],
    },
    {
      kop: "De laatste modelwijziging",
      tekst: [
        "In 1985 kwam de laatste grote modelwijziging. De 300 SL (188 pk) volgde de 280 SL op en de 420 SL de 380 SL. De 500 SL kreeg 245 pk. Voor Noord-Amerika, Japan en Australië kwam de 560 SL met een 5,6 liter V8. Nieuw waren ook 15-inch velgen, een andere voorspoiler, een verbeterde voorwielophanging en een geregelde katalysator.",
        "In de zomer van 1989 liep de laatste R107 van de band in Sindelfingen. De opvolger was de R 129.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1963 tot 1971", titel: "Voorganger: W 113 Pagode", tekst: "230, 250 en 280 SL met zescilinder." },
    { jaar: "1971 tot 1980", titel: "350 SL", tekst: "De eerste SL met V8, 200 pk." },
    { jaar: "1971 tot 1981", titel: "SLC (C 107)", tekst: "Coupé met vier zitplaatsen, 62.888 gebouwd." },
    { jaar: "1973 tot 1980", titel: "450 SL", tekst: "In Europa vanaf het voorjaar van 1973, 225 pk." },
    { jaar: "1974 tot 1985", titel: "280 SL", tekst: "Zescilinder met 185 pk." },
    { jaar: "1980 tot 1985", titel: "380 SL", tekst: "Lichtmetalen V8 met 218 pk." },
    { jaar: "1980 tot 1989", titel: "500 SL", tekst: "Het topmodel voor Europa." },
    { jaar: "1985 tot 1989", titel: "300 SL, 420 SL en 560 SL", tekst: "Laatste modelwijziging; de 560 SL alleen voor export." },
    { jaar: "1989 tot 2001", titel: "Opvolger: R 129", tekst: "De volgende generatie SL." },
  ],
  carrosserie: [
    ["Roadster (R 107)", "Tweezitter met stoffen kap die helemaal wegklapt en een afneembare hardtop. De hardtop is standaard sinds maart 1980."],
    ["Coupé SLC (C 107)", "Vierzitter op een 36 centimeter langere bodemplaat, gebouwd tot 1981. Daarna vervangen door de SEC op basis van de S-Klasse."],
  ],
  motoren: [
    { naam: "280 SL", cc: 2746, pk: "185", jaren: "1974 tot 1985", opmerking: "Zescilinder met twee nokkenassen." },
    { naam: "300 SL", pk: "188", jaren: "1985 tot 1989", opmerking: "Zescilinder." },
    { naam: "350 SL", cc: 3499, pk: "200", jaren: "1971 tot 1980", opmerking: "V8." },
    { naam: "380 SL", pk: "218", jaren: "1980 tot 1985", opmerking: "V8 van lichtmetaal." },
    { naam: "420 SL", pk: "218, met katalysator 204", jaren: "1985 tot 1989", opmerking: "V8." },
    { naam: "450 SL", pk: "225", jaren: "1973 tot 1980", opmerking: "V8; in Noord-Amerika al vanaf 1971." },
    { naam: "500 SL", cc: 4973, pk: "240, vanaf 1985 245", jaren: "1980 tot 1989", opmerking: "V8 van lichtmetaal; niet officieel in de VS geleverd." },
    { naam: "560 SL", cc: 5547, jaren: "1985 tot 1989", opmerking: "V8, alleen voor Noord-Amerika, Japan en Australië." },
  ],
  facelifts: [
    { jaar: "1971 tot 1980", titel: "Eerste versie", tekst: "350 SL, 450 SL en vanaf 1974 280 SL. Vanaf 1972 buitenspiegels met rubberen rand." },
    { jaar: "1980", titel: "Eerste modelwijziging", tekst: "Nieuwe V8's (380 en 500 SL), aluminium motorkap en voorspoiler; de 500 SL heeft een aluminium kofferdeksel met zwarte spoiler. Interieuronderdelen van de W 126." },
    { jaar: "1985", titel: "Laatste modelwijziging", tekst: "15-inch velgen, één voorspoiler voor alle versies en een verbeterde voorwielophanging. Typen 300, 420, 500 en 560 SL." },
  ],
  actiemodellen: [
    { naam: "500 SL", jaar: "1980 tot 1989", tekst: "Het sterkste Europese model, met 240 en later 245 pk. Werd niet officieel in de Verenigde Staten verkocht." },
    { naam: "560 SL", jaar: "1985 tot 1989", tekst: "Exportmodel voor Noord-Amerika, Japan en Australië." },
  ],
  mijlpalen: [
    { jaar: "1971", titel: "Premiere", tekst: "April: de 350 SL, eerste SL met V8." },
    { jaar: "1974", titel: "Zescilinder", tekst: "De 280 SL na de oliecrisis." },
    { jaar: "1980", titel: "Modelwijziging", tekst: "380 en 500 SL; hardtop standaard, ABS leverbaar." },
    { jaar: "1982", titel: "Airbag", tekst: "Vanaf januari als optie." },
    { jaar: "1985", titel: "Laatste modelwijziging", tekst: "300, 420, 500 en 560 SL." },
    { jaar: "1989", titel: "Einde", tekst: "Na 237.287 roadsters; de laatste, een rode 500 SL, staat in het Mercedes-Benz Museum." },
  ],
  veilingen: [
    {
      datum: "augustus 2024",
      auto: "560 SL uit 1989 met 122 mijl (196 km) op de teller",
      bedrag: "€ 236.000", origineel: "$ 260.400",
      veiling: "Broad Arrow, Monterey",
      bron: "https://www.hagerty.co.uk/articles/market-analysis/a-122-mile-mercedes-pushes-the-envelope-on-the-value-of-low-mileage",
    },
    {
      datum: "2022",
      auto: "560 SL uit 1989 met minder dan 10.000 mijl",
      bedrag: "€ 140.000", origineel: "$ 145.600",
      veiling: "RM Sotheby's, Arizona",
      bron: "https://rmsothebys.com/auctions/az22/lots/r0057-1989-mercedesbenz-560-sl/",
    },
  ],
  autokopen: { pad: "/auto/mercedes-benz/sl-klasse?year_min=1971&year_max=1989", momentopname: { aantal: 201, datum: "2026-11-26" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1698612769032-498c185cb333?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zwarte Mercedes-Benz SL (R107) in een smalle straat",
        fotograaf: "alex",
        fotograafUrl: "https://unsplash.com/@ax4w?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-black-car-parked-on-the-side-of-the-road-HIgaNrzWpQI?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A black car parked on the side of the road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode SL met open kap op een duinweg aan zee",
      prompt:
        "1985 Mercedes-Benz 500 SL R107 roadster, signal red paint, soft top folded, chrome details, driving along a coastal road through Dutch dunes near the North Sea, golden hour light, shot on Kodak Portra 400, 35mm, realistic, no people visible, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Twee SL's met hardtop voor een landhuis",
      prompt:
        "two classic 1970s Mercedes-Benz cars side by side: a silver R107 SL roadster with its hardtop fitted and a dark blue C107 SLC coupé with louvred rear side windows, parked in front of a Dutch country estate with gravel driveway and tall trees, soft overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het geribbelde achterlicht van de R107",
      prompt:
        "close-up detail of the ribbed rear tail light of a classic Mercedes-Benz R107 SL, ivory paint, chrome bumper, reflections of autumn leaves, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel R107's zijn er gebouwd?", "237.287 roadsters van 1971 tot 1989 in Sindelfingen. Daarnaast werden er 62.888 coupés van het type SLC (C 107) gebouwd."],
    ["Wat is het verschil tussen een 500 SL en een 560 SL?", "De 500 SL was het topmodel voor Europa. De 560 SL (vanaf 1985) had een 5,6 liter V8 en was alleen bedoeld voor Noord-Amerika, Japan en Australië."],
    ["Hoe herkent u een R107 van na 1985?", "Aan de 15-inch velgen en de voorspoiler die alle versies vanaf 1985 kregen. De typen heten dan 300, 420, 500 of 560 SL."],
    ["Waar let een taxateur op bij een R107?", "Op roest (ook bij latere exemplaren), de staat van kap en hardtop, onderhoudshistorie van motor en distributieketting, en of een geïmporteerde Amerikaanse auto is aangepast of omgebouwd."],
  ],
  bronnen: [
    { titel: "Mercedes-Benz: mijlpalen, SL R 107", url: "https://www.mercedes-benz.com/en/innovation/milestones/mercedes-benz-sl-r-107/" },
    { titel: "mbpassion: premiere van de SL R 107 in april 1971", url: "https://mbpassion.de/2021/04/premiere-im-april-1971-der-sl-der-baureihe-r-107/" },
    { titel: "Motor1: einde productie R 107, 35 jaar geleden", url: "https://de.motor1.com/news/704631/mercedes-sl-107-produktionsende-35jahre/" },
    { titel: "Auto motor und sport: R107 kopen", url: "https://www.auto-motor-und-sport.de/kaufberatung/mercedes-benz-r107-kaufberatung-juenger-ist-besser-beim-mercedes-sl/" },
    { titel: "Auto Bild: Mercedes 300 SL R 107", url: "https://www.autobild.de/klassik/artikel/mercedes-benz-300-sl-1215358.html" },
    { titel: "Mobile.de: Mercedes SL R107, historie", url: "https://www.mobile.de/magazin/artikel/mercedes-sl-r107-historie-51960" },
    { titel: "Mercedes-Benz Classic archief: 107 series SL Roadsters", url: "https://mercedes-benz-publicarchive.com/marsClassic/en/instance/ko/107-series-SL-Roadsters-1971---1985.xhtml?oid=4663" },
    { titel: "Wikipedia: Mercedes-Benz R107 and C107", url: "https://en.wikipedia.org/wiki/Mercedes-Benz_R107_and_C107" },
    { titel: "Hagerty: 560 SL met 122 mijl", url: "https://www.hagerty.co.uk/articles/market-analysis/a-122-mile-mercedes-pushes-the-envelope-on-the-value-of-low-mileage" },
    { titel: "Autokopen.nl: Mercedes-Benz SL (1971 tot 1989) te koop", url: "https://autokopen.nl/auto/mercedes-benz/sl-klasse?year_min=1971&year_max=1989" },
  ],
};
