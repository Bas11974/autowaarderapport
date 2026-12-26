import type { ModelInfo } from "./types";

export const MG_B: ModelInfo = {
  sleutel: "mg/b",
  weergave: "MGB",
  bijgewerkt: "2026-11-28",
  kop: "Geschiedenis van de MGB",
  intro: [
    "De MGB volgde in 1962 de MGA op en werd tot oktober 1980 gebouwd in de MG-fabriek in Abingdon. Het was een betaalbare tweezits sportwagen met zelfdragende carrosserie en een 1,8 liter viercilinder. In 1965 kwam er een coupé bij, de MGB GT. Inclusief de MGC en de MGB GT V8 werden er 523.836 verkocht. Het was de laatste MG uit Abingdon.",
    "Omdat er zoveel zijn gebouwd en bijna alle onderdelen nog leverbaar zijn, is de MGB een van de meest toegankelijke Britse klassiekers. Voor de waarde maken carrosserie (Roadster of GT), bouwperiode (chromen of rubberen bumpers), roest, originaliteit en eventuele ombouw veel uit.",
  ],
  kerncijfers: [
    ["Verkocht", "523.836 MGB, MGC en MGB GT V8 samen"],
    ["Roadster", "399.070 gebouwd"],
    ["MGB GT", "125.282 gebouwd"],
    ["Fabriek", "Abingdon, Engeland"],
    ["Motor", "1,8 liter viercilinder (B-serie), 95 bhp"],
    ["Prijs bij introductie", "£ 949 (1962, inclusief belasting)"],
  ],
  historie: [
    {
      kop: "De opvolger van de MGA",
      tekst: [
        "In 1958 begon MG met de opvolger van de MGA, onder de codenaam EX205. Anders dan zijn voorganger kreeg de MGB een zelfdragende carrosserie, wat gewicht en bouwtijd bespaarde. De productie begon in mei 1962; de officiële onthulling volgde in september op de British Motor Show in Earls Court, voor £ 949.",
        "De motor was een 1798 cc viercilinder uit de B-serie met 95 bhp, eerst met drie en vanaf 1964 met vijf krukaslagers. Volgens de MG Owners' Club rekende MG oorspronkelijk op een productieperiode van zeven jaar. Het werden er achttien.",
      ],
    },
    {
      kop: "De GT, de MGC en de Mark II",
      tekst: [
        "In oktober 1965 kwam de MGB GT, een coupé met 2+2 zitplaatsen, achterklep en een daklijn van Pininfarina. Eind 1967 volgde de Mark II met onder meer een volledig gesynchroniseerde versnellingsbak en een wisselstroomdynamo in plaats van de gewone dynamo.",
        "Van 1967 tot 1969 bestond ook de MGC met een zescilinder. In Australië werden tussen 1963 en 1972 ruim 9.000 roadsters geassembleerd.",
      ],
    },
    {
      kop: "V8 en rubberen bumpers",
      tekst: [
        "In augustus 1973 kwam de MGB GT V8 met de 3,5 liter V8 van Rover, alleen als GT. Tot 1976 werden er 2.591 gebouwd. In 1975 bracht MG ter ere van 50 jaar MG de Anniversary GT uit in British Racing Green met gouden strepen, in 750 exemplaren.",
        "Om aan Amerikaanse veiligheidseisen te voldoen, kreeg de MGB in 1974 grote zwarte bumpers en een hogere rijhoogte. Classic & Sports Car vindt dat dit de auto geen goed deed. Door strengere emissie-eisen daalde het vermogen; Amerikaanse versies uit Californië hielden eind jaren zeventig ongeveer 70 pk over. De GT werd vanaf 1974 niet meer naar de VS geëxporteerd.",
      ],
    },
    {
      kop: "Het einde in Abingdon",
      tekst: [
        "In september 1979 maakte British Leyland bekend dat de productie zou stoppen en de fabriek in Abingdon zou sluiten. Als afscheid kwamen de Limited Edition-modellen: 420 roadsters en 580 GT's. Op 22 oktober 1980 liep de laatste MGB van de band; de laatste roadster en GT staan bij de British Motor Heritage Trust.",
        "In 1988 nam British Motor Heritage de carrosserie opnieuw in productie voor restauraties. Daaruit ontstond de MG RV8, waarvan tussen 1993 en 1995 ongeveer 2.000 werden gebouwd.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "tot 1962", titel: "Voorganger: MGA", tekst: "De laatste MG voor de MGB." },
    { jaar: "1962 tot 1967", titel: "MGB Mark I", tekst: "Roadster, versnellingsbak met drie gesynchroniseerde versnellingen." },
    { jaar: "1965 tot 1980", titel: "MGB GT", tekst: "Coupé met 2+2 zitplaatsen en achterklep." },
    { jaar: "1967 tot 1969", titel: "MGC", tekst: "Met zescilinder van 3,0 liter." },
    { jaar: "1967 tot 1974", titel: "MGB Mark II en later, chroom", tekst: "Volledig gesynchroniseerde bak, chromen bumpers." },
    { jaar: "1973 tot 1976", titel: "MGB GT V8", tekst: "3,5 liter V8 van Rover, 2.591 stuks." },
    { jaar: "1974 tot 1980", titel: "MGB met rubberen bumpers", tekst: "Grote zwarte bumpers en hogere rijhoogte." },
    { jaar: "1993 tot 1995", titel: "MG RV8", tekst: "Vernieuwde MGB met V8, ongeveer 2.000 stuks." },
  ],
  carrosserie: [
    ["Roadster", "Open tweezitter, vanaf 1962. 399.070 gebouwd."],
    ["GT", "Coupé met 2+2 zitplaatsen en achterklep, vanaf 1965. Daklijn van Pininfarina."],
  ],
  motoren: [
    { naam: "1.8 B-serie (drie krukaslagers)", cc: 1798, pk: "95 bhp", jaren: "1962 tot 1964" },
    { naam: "1.8 B-serie (vijf krukaslagers)", cc: 1798, pk: "95 bhp, later minder", jaren: "1964 tot 1980", opmerking: "Door emissie-eisen in 1974 87 en in 1975 85 bhp; Californische versies ongeveer 70." },
    { naam: "3.0 zescilinder (MGC)", jaren: "1967 tot 1969", opmerking: "Apart model." },
    { naam: "3.5 V8 (GT V8)", jaren: "1973 tot 1976", opmerking: "Rover V8, alleen in de GT." },
  ],
  facelifts: [
    { jaar: "1962 tot 1967", titel: "Mark I", tekst: "Chromen bumpers, versnellingsbak met drie gesynchroniseerde versnellingen. Vanaf 1964 de motor met vijf krukaslagers." },
    { jaar: "1967 tot 1974", titel: "Mark II en later", tekst: "Volledig gesynchroniseerde bak en wisselstroomdynamo. Nog steeds chromen bumpers." },
    { jaar: "1974", titel: "Overgangsjaar", tekst: "In de VS eerst grote rubberen blokken op de chromen bumpers, daarna de volledig rubberen neus." },
    { jaar: "1974 tot 1980", titel: "Rubberen bumpers", tekst: "Grote zwarte bumpers en hogere rijhoogte. Vanaf 1977 zit de schakelaar van de overdrive op de pook." },
  ],
  actiemodellen: [
    { naam: "MGB GT V8", jaar: "1973 tot 1976", aantal: "2.591", tekst: "Met de 3,5 liter V8 van Rover. Nooit als roadster in productie genomen." },
    { naam: "Anniversary GT", jaar: "1975", aantal: "750", tekst: "Ter ere van 50 jaar MG: British Racing Green, gouden strepen en goudkleurige V8-wielen." },
    { naam: "MGB LE Roadster", jaar: "1980", aantal: "420", tekst: "Afscheidsuitvoering; de laatste staat bij de British Motor Heritage Trust." },
    { naam: "MGB GT LE", jaar: "1980", aantal: "580", tekst: "Afscheidsuitvoering van de GT." },
    { naam: "MG RV8", jaar: "1993 tot 1995", aantal: "ongeveer 2.000", tekst: "Vernieuwde MGB met V8 van Rover, op basis van de opnieuw geproduceerde carrosserie." },
  ],
  mijlpalen: [
    { jaar: "1962", titel: "Start", tekst: "Mei: productie; september: Earls Court." },
    { jaar: "1965", titel: "GT", tekst: "Oktober: de MGB GT." },
    { jaar: "1973", titel: "V8", tekst: "Augustus: de MGB GT V8." },
    { jaar: "1974", titel: "Rubberen bumpers", tekst: "Voor de Amerikaanse veiligheidseisen." },
    { jaar: "1980", titel: "Einde", tekst: "22 oktober, sluiting van Abingdon." },
    { jaar: "1988", titel: "Nieuwe carrosserieën", tekst: "British Motor Heritage maakt ze opnieuw." },
  ],
  veilingen: [
    {
      datum: "januari 2024",
      auto: "Frontline MGB GT LE50 (restomod op basis van een GT uit 1973, geen originele MGB)",
      bedrag: "€ 83.700", origineel: "£ 72.086",
      veiling: "The Market by Bonhams (inclusief opgeld)",
      bron: "https://themarket.co.uk/en/listings/frontline-mgb/gt-le50/52c0e00e-0ad7-4680-9855-b284ce5880a3",
    },
  ],
  autokopen: { pad: "/auto/mg/mgb" },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/%2767_MG_MGB_%28Centropolis_Laval_%2710%29.jpg?width=1600",
        onderschrift: "Groene MGB roadster uit 1967",
        fotograaf: "Bull-Doser",
        fotograafUrl: "https://commons.wikimedia.org/wiki/User%3ABull-Doser",
        pagina: "https://commons.wikimedia.org/wiki/File:%2767_MG_MGB_%28Centropolis_Laval_%2710%29.jpg",
        bron: "Wikimedia Commons",
        licentie: "Publiek domein",
        licentieUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
        titel: "1967 MG MGB photographed in Laval, Quebec, Canada",
        gecontroleerd: "2026-12-22",
      },
      onderschrift: "Een gele MGB Roadster met chromen bumpers op een landweg",
      ai: false,
      prompt:
        "1967 MGB roadster, British Racing Green paint, chrome bumpers and grille, wire wheels, soft top folded, parked on a cobbled street in a small Dutch village with a church tower and lime trees, late afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "MGB GT met rubberen bumpers naast een Roadster met chroom",
      prompt:
        "two classic British sports cars side by side: an orange 1978 MGB GT coupe with large black rubber bumpers and a hatchback, and a red 1966 MGB roadster with chrome bumpers, parked in front of a Dutch brick farmhouse, overcast spring day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Een donkerrode MGB Roadster langs de weg",
      ai: false,
      prompt:
        "interior detail of a 1960s MGB roadster, thin-rimmed steering wheel, black dashboard with round Smiths-style gauges, toggle switches, black leather seats with piping, soft daylight, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel MGB's zijn er gebouwd?", "Van de Roadster 399.070 en van de GT 125.282. Inclusief MGC en MGB GT V8 werden er 523.836 verkocht, van 1962 tot 1980 in Abingdon."],
    ["Wat is het verschil tussen chromen en rubberen bumpers?", "Tot 1974 had de MGB chromen bumpers. Daarna kreeg hij voor de Amerikaanse veiligheidseisen grote zwarte bumpers en een hogere rijhoogte. Veel liefhebbers verkiezen de chromen versie, en sommige latere auto's zijn omgebouwd naar chroom."],
    ["Wat is een MGB GT V8?", "Een MGB GT met de 3,5 liter V8 van Rover, gebouwd van 1973 tot 1976 in 2.591 exemplaren. Een V8 Roadster ging nooit in productie."],
    ["Waar let een taxateur op bij een MGB?", "Op roest in dorpels, wielkasten, bodem en de constructie onder de carrosserie, ombouw van rubber naar chroom of van GT naar Roadster, een nieuwe carrosserie van British Motor Heritage, en of chassisnummer, motor en papieren bij elkaar passen."],
  ],
  bronnen: [
    { titel: "MG Owners' Club: MGB Roadster", url: "https://www.mgownersclub.co.uk/node/808" },
    { titel: "MG Owners' Club: MGB GT", url: "https://mgownersclub.co.uk/node/810" },
    { titel: "MG Owners' Club: MGB LE", url: "https://mgownersclub.co.uk/node/809" },
    { titel: "Classic & Sports Car: 60 jaar MGB", url: "https://www.classicandsportscar.com/node/51175" },
    { titel: "Classic & Sports Car: MGB Mk II (black bumper)", url: "https://www.classicandsportscar.com/node/39796" },
    { titel: "Classics World: bijzondere MGB's", url: "https://www.pressreader.com/australia/classics-world/20200801/281582357910953" },
    { titel: "Hagerty: 1974 MGB", url: "https://www.hagerty.com/apps/ValuationTools/1974-MG-MGB-Mk_III" },
    { titel: "Rimmer Bros: MGB-voertuiginformatie", url: "https://rimmerbros.com/c/MGB-Vehicle-Information" },
    { titel: "Wikipedia: MG MGB", url: "https://en.wikipedia.org/wiki/MG_MGB" },
  ],
};
