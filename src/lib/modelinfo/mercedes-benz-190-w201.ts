import type { ModelInfo } from "./types";

export const MERCEDES_190_W201: ModelInfo = {
  sleutel: "mercedes-benz/190/w201",
  weergave: "190 (W201)",
  bijgewerkt: "2026-11-29",
  kop: "Geschiedenis van de Mercedes-Benz 190 (W201)",
  intro: [
    "Met de 190 bracht Mercedes-Benz eind 1982 een nieuwe, compacte klasse op de markt, naast de middenklasse en de S-klasse. De 'Baby-Benz' werd ontworpen onder leiding van Bruno Sacco en gebouwd in Sindelfingen en Bremen. Tot 1993 rolden er 1.879.629 van de band. De opvolger was de W202, de eerste C-klasse.",
    "De 190 kreeg een door Mercedes ontwikkelde en gepatenteerde multilink-achteras en bekende motoren als de 190 D ('fluisterdiesel'), de 190 E 2.6 met zescilinder en de 16-kleppers voor de toerwagensport. Voor de waarde tellen vooral de motor, roest, de onderhoudshistorie en de originaliteit. De 2.3-16, 2.5-16 en vooral de Evolution II brengen veel meer op dan een gewone 190.",
  ],
  kerncijfers: [
    ["Gebouwd", "1.879.629"],
    ["Bouwperiode", "1982 tot 1993"],
    ["Ontwerp", "Bruno Sacco"],
    ["Fabrieken", "Sindelfingen en Bremen"],
    ["Carrosserie", "Vierdeurs sedan"],
    ["Vermogen", "72 pk (190 D) tot 235 pk (2.5-16 Evolution II)"],
  ],
  historie: [
    {
      kop: "Een compacte Mercedes",
      tekst: [
        "Eind november 1982 presenteerde Mercedes-Benz de 190 en 190 E aan de pers. Beide hadden een 2,0 liter viercilinder: 90 pk in de 190 en 122 pk met injectie in de 190 E. In het najaar van 1983 volgde de 190 D met een viercilinder diesel van 72 pk, die als 'fluisterdiesel' werd verkocht.",
        "Mercedes ontwikkelde voor de 190 een eigen multilink-achteras met vijf losse armen per wiel, en liet die patenteren. Het ontwerp kwam van het team van Bruno Sacco.",
      ],
    },
    {
      kop: "De 16-klepper, Nardò en Senna",
      tekst: [
        "In de zomer van 1983 reed een 190 E 2.3-16 in het Italiaanse Nardò wereldrecords over 25.000 kilometer, 25.000 mijl en 50.000 kilometer, met een gemiddelde van bijna 250 km/u. De 2.3-16 had een nieuwe cilinderkop met vier kleppen per cilinder en 185 pk.",
        "Bij de openingsrace van de nieuwe Nürburgring in mei 1984 won de toen nog vrijwel onbekende Ayrton Senna in een 190 E 2.3-16.",
      ],
    },
    {
      kop: "Meer motoren en twee facelifts",
      tekst: [
        "In 1985 kwam de 190 D 2.5 met vijfcilinder diesel van 90 pk, in 1986 de 190 E 2.6 van 166 pk als eerste zescilinder in de compacte klasse. In 1988 volgde de 190 E 2.5-16 met 195 pk.",
        "Mercedes gaf de 190 facelifts in 1988 en 1991. De productie in Sindelfingen stopte in februari 1993. In Bremen werden tot augustus 1993 nog auto's gebouwd, vooral voor de export. In mei 1993 was de opvolger al gepresenteerd: de W202 C-klasse.",
      ],
    },
    {
      kop: "Evolution en Evolution II",
      tekst: [
        "Voor de DTM bouwde Mercedes in 1989 de 190 E 2.5-16 Evolution en in maart 1990 de Evolution II, gepresenteerd op de autosalon van Genève. De Evolution II had 235 pk, haalde 250 km/u en kostte 115.259,70 Duitse mark. Er werden er 502 gebouwd, allemaal in blauwzwart metallic.",
        "Op 16 juni 1990 debuteerde de Evolution II in de DTM. In 1992 won Klaus Ludwig met de door AMG voorbereide auto het kampioenschap, voor Kurt Thiim en Bernd Schneider.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1982", titel: "190 en 190 E", tekst: "2,0 liter benzine, 90 en 122 pk." },
    { jaar: "1983", titel: "190 D en 2.3-16", tekst: "Fluisterdiesel en de eerste 16-klepper." },
    { jaar: "1986", titel: "190 E 2.6", tekst: "Eerste zescilinder in de compacte klasse." },
    { jaar: "1988 en 1991", titel: "Facelifts", tekst: "Twee modelvernieuwingen." },
    { jaar: "1989 en 1990", titel: "Evolution en Evolution II", tekst: "Homologatiemodellen voor de DTM." },
    { jaar: "1993", titel: "Opvolger: W202 C-klasse", tekst: "Gepresenteerd in mei 1993." },
  ],
  carrosserie: [
    ["Vierdeurs sedan", "De enige fabrieksuitvoering van de W201."],
  ],
  motoren: [
    { naam: "190 (2,0 liter)", pk: "90", jaren: "vanaf 1982" },
    { naam: "190 E (2,0 liter injectie)", pk: "122", jaren: "vanaf 1982" },
    { naam: "190 D (2,0 liter diesel)", pk: "72", jaren: "vanaf 1983", opmerking: "Viercilinder, 'fluisterdiesel'." },
    { naam: "190 E 2.3-16", pk: "185", jaren: "vanaf 1983", opmerking: "Vier kleppen per cilinder." },
    { naam: "190 D 2.5", pk: "90", jaren: "vanaf 1985", opmerking: "Vijfcilinder." },
    { naam: "190 E 2.6", pk: "166", jaren: "vanaf 1986", opmerking: "Zescilinder." },
    { naam: "190 E 2.5-16", pk: "195", jaren: "vanaf 1988" },
    { naam: "190 E 2.5-16 Evolution II", pk: "235", jaren: "1990" },
  ],
  facelifts: [
    { jaar: "1982 tot 1988", titel: "Eerste serie", tekst: "De oorspronkelijke uitvoering." },
    { jaar: "1988", titel: "Eerste facelift", tekst: "Modelvernieuwing; in hetzelfde jaar kwam ook de 2.5-16." },
    { jaar: "1991 tot 1993", titel: "Tweede facelift", tekst: "Laatste modelvernieuwing vóór de C-klasse." },
  ],
  actiemodellen: [
    { naam: "190 E 2.5-16 Evolution II", jaar: "1990", aantal: "502", tekst: "Grote achtervleugel, brede wielkasten, 235 pk en alleen in blauwzwart metallic." },
    { naam: "190 E 2.5-16 Evolution", jaar: "1989", aantal: "onbekend", tekst: "Eerste homologatiemodel voor de DTM." },
  ],
  mijlpalen: [
    { jaar: "1982", titel: "Presentatie", tekst: "Eind november aan de pers." },
    { jaar: "1983", titel: "Records in Nardò", tekst: "Bijna 250 km/u gemiddeld over 50.000 km." },
    { jaar: "1984", titel: "Senna wint", tekst: "Openingsrace nieuwe Nürburgring." },
    { jaar: "1992", titel: "DTM-titel", tekst: "Klaus Ludwig in een Evolution II." },
    { jaar: "1993", titel: "Einde", tekst: "Na 1.879.629 auto's." },
  ],
  veilingen: [
    {
      datum: "17 november 2023",
      auto: "190 E 2.5-16 Evolution II uit 1990",
      bedrag: "€ 500.000", origineel: "$ 544.000",
      veiling: "RM Sotheby's, Las Vegas",
      bron: "https://rmsothebys.com/auctions/lv23/lots/r0002-1990-mercedesbenz-190-e-2516-evolution-ii",
    },
    {
      datum: "april 2026",
      auto: "190 E 2.5-16 Evolution II uit 1990",
      bedrag: "€ 308.750",
      veiling: "RM Sotheby's, Monaco",
      bron: "https://rmsothebys.com/auctions/mc26/lots/r0045-1990-mercedesbenz-190-e-2516-evolution-ii/",
    },
  ],
  autokopen: { pad: "/auto/mercedes-benz/190-serie?year_min=1982&year_max=1993", momentopname: { aantal: 61, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1621368257235-0a980d1c4c8d?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Beige Mercedes-Benz 190 (W201) voor bloeiende struiken",
        fotograaf: "Sten Bergman",
        fotograafUrl: "https://unsplash.com/@stennb?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/white-sedan-parked-near-green-trees-during-daytime-QePY5NxvmKA?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Gold Mercedes-Benz sedan on wet pavement",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een zilveren 190 E in een Nederlandse nieuwbouwwijk uit de jaren tachtig",
      prompt:
        "1988 Mercedes-Benz 190 E sedan W201, astral silver paint, side cladding, 15-hole alloy wheels, parked in a Dutch 1980s residential street with brick terraced houses and young trees, soft overcast light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een gewone 190 naast een 2.5-16 Evolution II",
      prompt:
        "two Mercedes-Benz 190 W201 sedans side by side: a beige standard 190 D with steel wheels and a blue-black 190 E 2.5-16 Evolution II with large adjustable rear wing and flared wheel arches, parked at a Dutch gas station from the early 1990s, dusk light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Achtervleugel van een Evolution II",
      prompt:
        "close-up detail of the large adjustable rear wing and rear light of a Mercedes-Benz 190 E 2.5-16 Evolution II, blue-black metallic paint, reflections of an overcast sky, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Mercedes 190's (W201) zijn er gebouwd?", "Volgens Mercedes-Benz 1.879.629, gebouwd van 1982 tot 1993 in Sindelfingen en Bremen."],
    ["Waarom heet de 190 de Baby-Benz?", "Het was de eerste compacte Mercedes, kleiner dan de middenklasse en de S-klasse. De opvolger, de W202, kreeg in 1993 de naam C-klasse."],
    ["Hoeveel Evolution II's zijn er gebouwd?", "502, allemaal in blauwzwart metallic, als homologatiemodel voor de DTM."],
    ["Waar let een taxateur op bij een 190?", "Op roest in wielkasten, dorpels, krikpunten, de onderhoudshistorie, de staat van interieur en elektra en bij een 2.3-16, 2.5-16 of Evolution of de papieren de uitvoering bevestigen."],
  ],
  bronnen: [
    { titel: "Mercedes-Benz: de Baby-Benz", url: "https://mercedes-benz.com/en/innovation/milestones/baby-benz" },
    { titel: "Mercedes-Benz: 30 jaar Evo II", url: "https://mercedes-benz.com/en/innovation/milestones/30-years-of-evo-ii" },
    { titel: "Mercedes-Benz: de 201-serie (persbericht)", url: "https://www.carsinvasion.com/mercedes-benz/1984-190-w201-series/" },
    { titel: "Motor1: Mercedes 190 wordt 40", url: "https://de.motor1.com/news/490689/mercedes-190-1982-c-klasse-historie/" },
    { titel: "Classic Driver: 190 E 2.5-16 Evolution II", url: "https://www.classicdriver.com/en/article/cars/mercedes-benz-190-e-25-16-evolution-ii-compact-dynamism" },
    { titel: "RM Sotheby's: Evolution II (2023)", url: "https://rmsothebys.com/auctions/lv23/lots/r0002-1990-mercedesbenz-190-e-2516-evolution-ii" },
    { titel: "Wikipedia: Mercedes-Benz W201", url: "https://en.wikipedia.org/wiki/Mercedes-Benz_W201" },
  ],
};
