import type { ModelInfo } from "./types";

export const FIAT_500_KLASSIEK: ModelInfo = {
  sleutel: "fiat/500/klassiek",
  weergave: "Fiat 500",
  bijgewerkt: "2026-11-25",
  kop: "Geschiedenis van de klassieke Fiat 500",
  intro: [
    "De Nuova 500 van 1957 maakte Italië na de oorlog mobiel. Met een luchtgekoelde tweecilinder achterin en een lengte van nog geen drie meter was hij goedkoop in aanschaf en onderhoud. In achttien jaar bouwde Fiat er bijna 3,9 miljoen van.",
    "De 500 werd in vaste stappen vernieuwd: van de Nuova via de D, F en L naar de R. Wie het verschil kent, ziet snel welk bouwjaar een auto heeft en of de uitvoering klopt met de papieren.",
  ],
  kerncijfers: [
    ["Gebouwd", "3.893.294 stuks (1957 tot 1975)"],
    ["Met licentiebouw", "circa 4,2 miljoen"],
    ["Presentatie", "4 juli 1957"],
    ["Laatste 500", "4 augustus 1975, Termini Imerese (Sicilië)"],
    ["Ontwerper", "Dante Giacosa"],
    ["Motor", "luchtgekoelde tweecilinder, 479 tot 594 cc"],
  ],
  historie: [
    {
      kop: "Opvolger van de Topolino",
      tekst: [
        "Fiat-hoofdingenieur Dante Giacosa ontwikkelde de Nuova 500 als opvolger van de vooroorlogse Topolino en als goedkoper alternatief voor de Fiat 600. De auto werd op 4 juli 1957 gepresenteerd met een motor van 479 cc en 13 pk, de eerste luchtgekoelde motor van Fiat.",
        "De eerste versie was erg kaal: twee zitplaatsen met een bank achterin en een stoffen dak. Nog in 1957 kwamen de Normale en Economica met 15 pk, meer chroom en een echte achterbank. In 1959 kreeg Giacosa voor het ontwerp de Compasso d'Oro, een Italiaanse prijs voor industriële vormgeving.",
      ],
    },
    {
      kop: "Van D tot L: de 500 wordt volwassen",
      tekst: [
        "De 500 D uit 1960 kreeg de motor van 499,5 cc en 17,5 pk en werd toegelaten als vierzitter. Fiat bouwde er ruim 642.000. In hetzelfde jaar kwam de Giardiniera, een stationwagen met een liggende motor en een langere wielbasis.",
        "De 500 F uit 1965 was de eerste 500 met voorscharnierende deuren en een grotere voorruit. In 1968 volgde de luxere 500 L (Lusso) met extra chroom op de bumpers, een nieuw dashboard en radiaalbanden. Van de F en L samen werden ongeveer 2,27 miljoen exemplaren gebouwd.",
      ],
    },
    {
      kop: "De 500 R en het einde",
      tekst: [
        "In november 1972 kwam de 500 R, met de 594 cc-motor van de nieuwe Fiat 126. Hij had hetzelfde vermogen als de L, maar was eenvoudiger aangekleed. Er werden er ruim 340.000 gebouwd.",
        "Op 4 augustus 1975 rolde in Termini Imerese op Sicilië de laatste klassieke 500 van de band. De Giardiniera bleef onder de naam Autobianchi nog tot 1977 in productie. In 2007 bracht Fiat een nieuwe 500 uit die alleen in vorm naar het origineel verwijst.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1957 tot 1960", titel: "Nuova 500", tekst: "Het eerste model met 479 cc. Later met 15 pk als Normale en Economica. Achterscharnierende deuren." },
    { jaar: "1958 tot 1960", titel: "500 Sport", tekst: "Wit met rode bies, vast dak met drie ribbels en 21,5 pk. Vanaf 1959 ook met open dak." },
    { jaar: "1960 tot 1965", titel: "500 D", tekst: "499,5 cc en 17,5 pk, vierzitter, nog met achterscharnierende deuren." },
    { jaar: "1960 tot 1977", titel: "500 Giardiniera", tekst: "Stationwagen met liggende motor. Vanaf 1966 gebouwd door Autobianchi in Desio." },
    { jaar: "1965 tot 1972", titel: "500 F", tekst: "Voorscharnierende deuren en grotere voorruit, 18 pk." },
    { jaar: "1968 tot 1972", titel: "500 L (Lusso)", tekst: "Luxere 500 F met extra chroom, nieuw dashboard en radiaalbanden." },
    { jaar: "1972 tot 1975", titel: "500 R (Rinnovata)", tekst: "Motor van 594 cc uit de Fiat 126. De laatste klassieke 500." },
    { jaar: "2007", titel: "Nieuwe Fiat 500", tekst: "Moderne auto met de motor voorin, in de vorm van de oude 500." },
  ],
  carrosserie: [
    ["Berlina met rolldak", "De gewone 500 met een stoffen dak dat open kan."],
    ["500 Sport met vast dak", "Alleen bij de Sport (1958) een stalen dak met drie ribbels."],
    ["Giardiniera", "Stationwagen met een langere wielbasis, liggende motor en een lang open dak."],
    ["Furgoncino", "Bestelversie van de Giardiniera, met dichte zijkanten."],
    ["Jolly (Ghia)", "Open strandauto zonder deuren, met rieten stoelen. Ghia bouwde volgens RM Sotheby's 600 tot 700 Jolly's tussen 1958 en 1966, de meeste op basis van de 500."],
  ],
  motoren: [
    { naam: "Nuova 500", cc: 479, pk: "13, later 15", jaren: "1957 tot 1960" },
    { naam: "500 Sport", cc: 499, pk: "21,5", jaren: "1958 tot 1960" },
    { naam: "500 D en Giardiniera", cc: 499, pk: "17,5", jaren: "1960 tot 1965" },
    { naam: "500 F en L", cc: 499, pk: "18", jaren: "1965 tot 1972" },
    { naam: "500 R", cc: 594, pk: "18", jaren: "1972 tot 1975", opmerking: "Motor uit de Fiat 126." },
  ],
  facelifts: [
    { jaar: "1957", titel: "Nuova", tekst: "Achterscharnierende deuren, kleine voorruit, kale binnenkant." },
    { jaar: "1960", titel: "500 D", tekst: "Nog achterscharnierende deuren, maar de sterkere 499 cc-motor en vier zitplaatsen." },
    { jaar: "1965", titel: "500 F", tekst: "Voorscharnierende deuren en grotere voorruit. Een F met de badges van de D is dus een F." },
    { jaar: "1968", titel: "500 L", tekst: "Extra chroombeugels op de bumpers, nieuw dashboard en een benzinemeter." },
    { jaar: "1972", titel: "500 R", tekst: "Nieuw Fiat-logo, andere wielen en de vloer van de 126." },
  ],
  actiemodellen: [
    { naam: "500 Sport", jaar: "1958", tekst: "Sportversie in wit met rode bies en 21,5 pk. Haalde ruim 105 km/u." },
    { naam: "Abarth 595 en 695", jaar: "1963 tot 1966", tekst: "Door Abarth opgevoerde 500's, de 595 met ongeveer 30 pk. Gezocht bij verzamelaars; let op namaak." },
    { naam: "Jolly door Ghia", jaar: "1958 tot 1966", aantal: "600 tot 700 (500 en 600 samen)", tekst: "Strandauto zonder deuren met rieten stoelen, populair aan de Rivièra." },
    { naam: "Puch 500", jaar: "licentiebouw", tekst: "In Oostenrijk door Steyr-Puch gebouwde versie van de 500." },
  ],
  mijlpalen: [
    { jaar: "1957", titel: "Presentatie", tekst: "4 juli 1957 debuteert de Nuova 500." },
    { jaar: "1959", titel: "Ontwerpprijs", tekst: "Dante Giacosa krijgt de Compasso d'Oro voor de 500." },
    { jaar: "1960 tot 1965", titel: "642.000 500 D's", tekst: "Het eerste grote succes." },
    { jaar: "1965 tot 1972", titel: "2,27 miljoen F en L", tekst: "De meest gebouwde versies." },
    { jaar: "1975", titel: "Einde", tekst: "4 augustus, Termini Imerese, na 3.893.294 stuks." },
  ],
  veilingen: [
    {
      datum: "2023",
      auto: "Fiat 500 Jolly-strandauto van Ghia uit 1959",
      bedrag: "€ 151.000", origineel: "$ 164.095",
      veiling: "Bonhams, The Zoute Sale (België)",
      bron: "https://www.conceptcarz.com/profile/32822,15424/fiat-500.aspx",
    },
    {
      datum: "2022",
      auto: "Fiat 500 Jolly uit 1959, carrosserie van Ghia",
      bedrag: "€ 140.000", origineel: "$ 145.600",
      veiling: "Gooding & Company, Amelia Island (Verenigde Staten)",
      bron: "https://www.goodingco.com/lot/1959-fiat-500-jolly",
    },
  ],
  autokopen: { pad: "/auto/fiat/500?year_max=1977", momentopname: { aantal: 31, datum: "2026-11-25" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1644602558641-4c76e66cc6b5?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Oranje Fiat 500 op een straat met kinderkopjes",
        fotograaf: "Maria Hossmar",
        fotograafUrl: "https://unsplash.com/@kuriositante?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/an-orange-car-parked-on-a-cobblestone-street-HGbSXTTv3Zk?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "An orange car parked on a cobblestone street",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Twee Fiat 500's in zwart-wit",
      ai: false,
      prompt:
        "1968 Fiat 500 L, pale cream paint, fabric sunroof open, parked on a narrow cobblestone street along an Amsterdam canal with bicycles leaning on a railing, soft morning light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een lichtblauwe Fiat 500 op een klassiekerevenement",
      ai: false,
      prompt:
        "1965 Fiat 500 Giardiniera station wagon, light blue paint, long fabric roof, parked in front of a Dutch tulip field with a farmhouse in the background, overcast spring light, documentary car photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Een lichtblauwe Fiat 500 van achteren",
      ai: false,
      prompt:
        "close-up of the rear of a classic 1960s Fiat 500 with the engine lid propped open showing the small air-cooled two-cylinder engine, red paint, chrome bumper, Dutch brick garage floor, warm workshop light, shallow depth of field, editorial photography --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel klassieke Fiat 500's zijn er gebouwd?", "Fiat bouwde van 1957 tot 1975 in totaal 3.893.294 exemplaren. Met de licentiebouw in onder meer Oostenrijk en Duitsland erbij zijn het er ongeveer 4,2 miljoen."],
    ["Hoe herken ik een 500 D en een 500 F?", "De 500 D (1960 tot 1965) heeft deuren die aan de achterkant scharnieren. De 500 F (vanaf 1965) heeft gewone, voorscharnierende deuren en een grotere voorruit. De eerste F's droegen nog de badges van de D."],
    ["Wat is het verschil tussen een 500 F en een 500 L?", "Technisch zijn ze vrijwel gelijk. De L (Lusso, vanaf 1968) heeft extra chroombeugels op de bumpers, een modern dashboard, betere bekleding en radiaalbanden."],
    ["Is een Fiat 500 Jolly echt?", "Echte Jolly's zijn door Ghia gebouwd en zeldzaam. Er rijden veel nagebouwde exemplaren rond. Laat bij twijfel het chassis en de documentatie door een taxateur of specialist controleren."],
  ],
  bronnen: [
    { titel: "Stellantis: Fifty years since the launch of the Fiat 500", url: "https://media.stellantisnorthamerica.com/pdf.do?id=9707" },
    { titel: "Stellantis Heritage: Fiat 500 N", url: "https://stellantisheritage.com/en-uk/heritage/stories/fiat-500-n" },
    { titel: "Wikipedia: Fiat 500 (1957)", url: "https://en.wikipedia.org/wiki/Fiat_500" },
    { titel: "Domus: Fiat Nuova 500", url: "https://domusweb.it/en/design/2020/06/24/fiat-nuova-500-the-italian-miracle-cube-that-started-off-as-a-flop.html" },
    { titel: "Sicurauto: Fiat 500 compie 60 anni", url: "https://www.sicurauto.it/news/fiat-500-compie-60-anni-curiosita-e-leggenda-di-un-mito-intramontabile/" },
    { titel: "Fiat 500 Enthusiasts: model history", url: "https://www.fiat500enthusiasts.co.uk/model-history/the-evolution-of-a-classic/" },
    { titel: "RM Sotheby's: 1958 Fiat 600 Jolly by Ghia", url: "https://rmsothebys.com/auctions/mo24/lots/r0080-1958-fiat-600-jolly-by-ghia/" },
    { titel: "Gooding & Company: 1959 Fiat 500 Jolly", url: "https://www.goodingco.com/lot/1959-fiat-500-jolly" },
    { titel: "Conceptcarz: veilingresultaten Fiat 500 (1959)", url: "https://www.conceptcarz.com/profile/32822,15424/fiat-500.aspx" },
    { titel: "Autokopen.nl: Fiat 500 tot bouwjaar 1977 te koop", url: "https://autokopen.nl/auto/fiat/500?year_max=1977" },
  ],
};
