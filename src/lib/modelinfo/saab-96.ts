import type { ModelInfo } from "./types";

export const SAAB_96: ModelInfo = {
  sleutel: "saab/96",
  weergave: "Saab 96",
  bijgewerkt: "2026-12-02",
  kop: "Geschiedenis van de Saab 96",
  intro: [
    "Op 17 februari 1960 presenteerde Saab de 96, de opvolger van de 93. De tweedeurs sedan bleef twintig jaar in productie, tot januari 1980, en werd in totaal 547.221 keer gebouwd. Hij was de eerste Saab die op grote schaal werd geëxporteerd.",
    "De 96 begon met een driecilinder tweetaktmotor en kreeg vanaf 1967 een V4-viertaktmotor van Ford. Bekend werd hij door Erik Carlsson, die er de Rallye Monte-Carlo en de RAC Rally mee won. Voor de waarde tellen vooral de motor (tweetakt of V4), de uitvoering (onder meer Sport of Monte Carlo 850), roest en de originaliteit.",
  ],
  kerncijfers: [
    ["Gebouwd", "547.221"],
    ["Bouwperiode", "1960 tot januari 1980"],
    ["Ontwerp", "Sixten Sason"],
    ["Fabrieken", "Trollhättan (Zweden), Uusikaupunki (Finland) en Antwerpen (België)"],
    ["Carrosserie", "Tweedeurs sedan; de stationwagen heette Saab 95"],
    ["Motoren", "841 cc driecilinder tweetakt en 1.498 cc V4 van Ford"],
  ],
  historie: [
    {
      kop: "De tweetakt-96",
      tekst: [
        "De eerste 96 had een 841 cc driecilinder tweetaktmotor van 38 pk. Tot 1964 had hij een korte neus, wat hem de bijnaam 'bullnose' opleverde. In 1965 werd de voorkant verlengd en kwam de radiateur voor de motor te liggen, ter voorbereiding op een nieuwe motor; het vermogen steeg naar 40 pk.",
        "In 1966 leverde de tweetakt met een drievoudige Solex-carburateur 42 pk. De sportieve versie Sport, vanaf modeljaar 1966 Monte Carlo 850 genoemd, had 52 pk, drie carburateurs en oliesmering via een eigen pomp.",
      ],
    },
    {
      kop: "Erik Carlsson en de rallysport",
      tekst: [
        "Met de 96 won Erik Carlsson de RAC Rally in 1960, 1961 en 1962 en de Rallye Monte-Carlo in 1962 en 1963. In 1961 won hij ook de Acropolis Rally. De zeges in Monte-Carlo gaven de naam aan de latere Monte Carlo 850.",
        "Op basis van de rallyauto van 1960 bouwde Saab eerst de Granturismo 750, en vanaf 1962 de Saab Sport. Een 96 van Carlsson uit de Rallye Monte-Carlo staat op een Zweedse postzegel.",
      ],
    },
    {
      kop: "De V4 van Ford",
      tekst: [
        "Onder de projectnaam 'Operation Kajsa' zocht Saab een viertaktmotor. Dat werd de 1.498 cc V4 van Ford, oorspronkelijk ontwikkeld voor de Ford Taunus 15M uit 1962. Vanaf 1967 was de 96 V4 leverbaar, met 65 pk. De tweetakt bleef in Europa tot 1968 leverbaar.",
        "Tegelijk kreeg de 96 schijfremmen voor. Opvallend: de vrijloop van de tweetakt bleef ook bij de V4 behouden, tot het einde van de productie.",
      ],
    },
    {
      kop: "De laatste jaren",
      tekst: [
        "In augustus 1975 kreeg de 96 nieuwe schokabsorberende bumpers, vergelijkbaar met die van de Saab 99. Vanaf 1977 leverde de V4 met een tweetraps Solex-carburateur 68 pk. In 1973 werd de 96 voor het laatst in de Verenigde Staten verkocht.",
        "De laatste 96 liep op 11 januari 1980 van de band bij Valmet in Uusikaupunki in Finland. De 96 werd opgevolgd door de Saab 99 (vanaf 1967) en later de 900 (vanaf 1978).",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "tot 1960", titel: "Voorganger: Saab 93", tekst: "Tweetakt-Saab." },
    { jaar: "1960", titel: "Saab 96", tekst: "Presentatie op 17 februari." },
    { jaar: "1962 en 1963", titel: "Monte-Carlo", tekst: "Zeges van Erik Carlsson." },
    { jaar: "1965", titel: "Lange neus", tekst: "Verlengde voorkant." },
    { jaar: "1967", titel: "96 V4", tekst: "1.498 cc V4 van Ford, schijfremmen voor." },
    { jaar: "1975", titel: "Nieuwe bumpers", tekst: "Schokabsorberend, zoals bij de 99." },
    { jaar: "1980", titel: "Einde", tekst: "Laatste 96 op 11 januari." },
  ],
  carrosserie: [
    ["Tweedeurs sedan (96)", "De enige carrosserievorm van de 96."],
    ["Stationwagen (95)", "Zustermodel met dezelfde stuurschakeling."],
    ["Sport en Monte Carlo 850", "Sportieve 96 met tweetakt van 52 pk."],
  ],
  motoren: [
    { naam: "Driecilinder tweetakt", cc: 841, pk: "38", jaren: "1960 tot 1964" },
    { naam: "Driecilinder tweetakt", cc: 841, pk: "40 tot 42", jaren: "1965 tot 1968" },
    { naam: "Monte Carlo 850 (tweetakt)", pk: "52", jaren: "vanaf modeljaar 1966" },
    { naam: "V4 (Ford)", cc: 1498, pk: "65", jaren: "1967 tot 1976" },
    { naam: "V4 super (Ford)", cc: 1498, pk: "68", jaren: "1977 tot 1980", opmerking: "Met tweetraps Solex-carburateur." },
  ],
  facelifts: [
    { jaar: "1960 tot 1964", titel: "Korte neus", tekst: "De 'bullnose' met tweetaktmotor." },
    { jaar: "1965 tot 1975", titel: "Lange neus", tekst: "Verlengde voorkant, vanaf 1967 met V4." },
    { jaar: "vanaf augustus 1975", titel: "Grote bumpers", tekst: "Schokabsorberende bumpers zoals bij de 99." },
  ],
  actiemodellen: [
    { naam: "Granturismo 750", jaar: "1960 tot 1961", aantal: "onbekend", tekst: "Sportieve 96 op basis van de rallyauto van 1960." },
    { naam: "Sport / Monte Carlo 850", jaar: "1962 tot 1968", aantal: "onbekend", tekst: "Tweetakt met drie carburateurs, vanaf modeljaar 1966 Monte Carlo 850." },
  ],
  mijlpalen: [
    { jaar: "1960", titel: "RAC Rally", tekst: "Eerste van drie zeges op rij voor Carlsson." },
    { jaar: "1962", titel: "Monte-Carlo", tekst: "Eerste zege van Carlsson." },
    { jaar: "1963", titel: "Monte-Carlo", tekst: "Tweede zege op rij." },
    { jaar: "1980", titel: "Einde", tekst: "Na 547.221 exemplaren." },
  ],
  veilingen: [
    {
      datum: "20 maart 2026",
      auto: "96 uit 1966, opgebouwd volgens Monte Carlo 850-specificatie (geen fabrieks-Monte Carlo)",
      bedrag: "€ 55.000", origineel: "$ 63.500",
      veiling: "Bring a Trailer",
      bron: "https://www.saabplanet.com/1966-saab-96-monte-carlo-style-bat-auction-63500/",
    },
  ],
  autokopen: { pad: "/auto/saab/96", momentopname: { aantal: 9, datum: "2026-12-02" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1641760962827-0a15912c2a68?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Rode Saab 96 op een grindpad",
        fotograaf: "Mats Hagwall",
        fotograafUrl: "https://unsplash.com/@hagwall?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-red-car-parked-on-a-gravel-road-N9nStET0UYo?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A red car parked on a gravel road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode Saab 96 V4 op een Nederlandse bosweg",
      prompt:
        "1972 Saab 96 V4 two-door sedan, cherry red paint, rounded aerodynamic body, chrome bumpers, steel wheels with hubcaps, parked on a sandy forest road in the Veluwe in the Netherlands with pine trees, soft morning mist, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een vroege Saab 96 met korte neus naast een latere 96 V4",
      prompt:
        "an early 1962 Saab 96 bullnose with short front in light green next to a 1977 Saab 96 V4 in dark blue with large black impact bumpers, parked in front of a Dutch village garage from the 1970s, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Grille en koplampen van een Saab 96",
      prompt:
        "close-up detail of the chrome grille and round headlights of a Saab 96, red paint with light rain droplets, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Saab 96's zijn er gebouwd?", "In totaal 547.221, van 1960 tot januari 1980."],
    ["Wanneer kreeg de Saab 96 een V4-motor?", "Vanaf 1967, met de 1.498 cc V4 van Ford. De tweetakt bleef in Europa tot 1968 leverbaar."],
    ["Wat is het verschil tussen een 96 met korte en lange neus?", "Tot 1964 had de 96 een korte voorkant. Vanaf 1965 werd de neus verlengd en kwam de radiateur voor de motor."],
    ["Waar let een taxateur op bij een Saab 96?", "Op roest, het type motor (tweetakt of V4), de originaliteit van een Sport of Monte Carlo 850 en de onderhoudshistorie."],
  ],
  bronnen: [
    { titel: "Saab Planet: 60 jaar Saab 96", url: "https://www.saabplanet.com/celebrating-60-years-of-an-icon-saab-96/" },
    { titel: "Saab Planet: 1966 Saab 96 Monte Carlo-stijl op Bring a Trailer", url: "https://www.saabplanet.com/1966-saab-96-monte-carlo-style-bat-auction-63500/" },
    { titel: "Classic & Sports Car: Saab 96 Sport", url: "https://www.classicandsportscar.com/node/51179" },
    { titel: "Wikipedia: Saab 96", url: "https://en.wikipedia.org/wiki/Saab_96" },
    { titel: "Wikipedia: Erik Carlsson", url: "https://en.wikipedia.org/wiki/Erik_Carlsson" },
    { titel: "Wikipedia: Saab Granturismo (Sport, Monte Carlo)", url: "https://en.wikipedia.org/wiki/Saab_Sport" },
    { titel: "Autokopen.nl: Saab 96 te koop", url: "https://autokopen.nl/auto/saab/96" },
  ],
};
