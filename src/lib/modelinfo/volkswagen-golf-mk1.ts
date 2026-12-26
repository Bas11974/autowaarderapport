import type { ModelInfo } from "./types";

export const VOLKSWAGEN_GOLF_MK1: ModelInfo = {
  sleutel: "volkswagen/golf/mk1",
  weergave: "Golf 1",
  bijgewerkt: "2026-11-26",
  kop: "Geschiedenis van de Volkswagen Golf 1",
  intro: [
    "Met de Golf zette Volkswagen in 1974 de stap van de Kever met luchtgekoelde motor achterin naar een compacte auto met watergekoelde motor voorin, voorwielaandrijving en een grote achterklep. Het ontwerp kwam van Giorgetto Giugiaro en Volkswagen. Inclusief Cabriolet en Jetta werden er tot 1983 6,99 miljoen gebouwd.",
    "De Golf 1 werd de basis voor de GTI, de eerste Golf diesel, het Cabriolet van Karmann en de Caddy. In Zuid-Afrika bleef hij als Citi Golf zelfs tot 2009 in productie. Voor de waarde maken uitvoering, originaliteit en roest veel uit. Een originele GTI of een vroege Golf met chromen bumpers is duidelijk meer waard dan een standaard Golf uit de jaren tachtig.",
  ],
  kerncijfers: [
    ["Gebouwd", "6,99 miljoen, inclusief Cabriolet en Jetta (1974 tot 1983)"],
    ["Productiestart", "29 maart 1974, Wolfsburg"],
    ["Ontwerp", "Giorgetto Giugiaro en Volkswagen"],
    ["Golf GTI", "461.690 stuks (1976 tot 1983)"],
    ["Golf Cabriolet", "388.522 stuks (1979 tot 1993)"],
    ["Lengte", "ongeveer 3,70 meter"],
  ],
  historie: [
    {
      kop: "De opvolger van de Kever",
      tekst: [
        "Begin jaren zeventig verkocht de Kever steeds slechter en Volkswagen zocht een opvolger. Na de Passat en de Scirocco uit 1973 bracht de Golf het nieuwe concept met motor voorin en voorwielaandrijving naar de volumeklasse. Op 29 maart 1974 begon in Wolfsburg de serieproductie; in mei volgde de officiële introductie.",
        "De Golf was 165 kilo lichter dan de Kever en maar 370 centimeter lang. Er waren twee benzinemotoren: een 1,1 liter met 50 pk en een 1,5 liter met 70 pk. Achterklep en neerklapbare achterbank maakten hem praktisch. Al in oktober 1976 rolde de miljoenste Golf van de band.",
      ],
    },
    {
      kop: "GTI en diesel",
      tekst: [
        "Een kleine groep medewerkers werkte in hun vrije tijd aan een sportieve Golf. Op de IAA van september 1975 stond de Golf GTI met 110 pk, een rode rand om de grille en stoelen met geruite stof. In juni 1976 kwam hij in Duitsland op de markt voor 13.850 mark. Volkswagen rekende op 5.000 stuks; het werden er 461.690.",
        "Bijna tegelijk kwam de Golf D met een 1,5 liter diesel van 50 pk, evenveel als de kleinste benzinemotor. Hij werd een van de zuinigste compacte auto's van zijn tijd. In 1982 volgden de GTD met een turbodiesel van 70 pk en een 1,8 liter met 112 pk voor de GTI.",
      ],
    },
    {
      kop: "Cabriolet, Jetta en Caddy",
      tekst: [
        "In 1979 groeide de familie. Het Golf Cabriolet, met de vaste beugel achter de deuren, verscheen op de autosalon van Genève en werd gebouwd door Karmann in Osnabrück, als opvolger van het Kever Cabriolet. Omdat er geen Cabriolet op basis van de Golf 2 kwam, bleef het eerste Cabriolet tot 1993 in productie. Er werden er 388.522 gebouwd.",
        "In hetzelfde jaar kwamen de Jetta, een Golf met kofferbak, en de pick-up Caddy. In Noord-Amerika werd de Golf als Rabbit verkocht.",
      ],
    },
    {
      kop: "Een tweede leven in Zuid-Afrika",
      tekst: [
        "In 1983 nam de Golf 2 het over in West-Europa. In Zuid-Afrika, waar de Golf sinds 1978 in Uitenhage werd gebouwd, bleef de vijfdeurs als Citi Golf in productie. Op 21 augustus 2009 stopte de productie na 377.484 exemplaren, met een afscheidsserie van 1.000 stuks.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1974 tot 1978", titel: "Eerste versie", tekst: "Chromen bumpers, kleine achterlichten en ventilatieraampjes in de voorportieren." },
    { jaar: "1976 tot 1983", titel: "Golf GTI", tekst: "1,6 liter met injectie en 110 pk, vanaf 1982 1,8 liter met 112 pk." },
    { jaar: "1976", titel: "Golf D", tekst: "De eerste Golf met dieselmotor." },
    { jaar: "1978 tot 1980", titel: "Eerste facelift", tekst: "Kunststof bumpers, maar nog kleine achterlichten en het oude dashboard." },
    { jaar: "1979 tot 1993", titel: "Golf Cabriolet", tekst: "Gebouwd door Karmann in Osnabrück." },
    { jaar: "1980 tot 1983", titel: "Tweede facelift", tekst: "Grotere achterlichten en een nieuw dashboard." },
    { jaar: "1982", titel: "Golf GTD", tekst: "De eerste Golf met turbodiesel." },
    { jaar: "1984 tot 2009", titel: "Citi Golf", tekst: "Gemoderniseerde Golf 1, alleen gebouwd in Zuid-Afrika." },
    { jaar: "1983 tot 1991", titel: "Opvolger: Golf 2", tekst: "In totaal 6,3 miljoen gebouwd." },
  ],
  carrosserie: [
    ["Driedeurs", "De meest gebouwde versie en de basis van de GTI."],
    ["Vijfdeurs", "Met vier portieren en achterklep. In Zuid-Afrika de enige vorm van de Citi Golf."],
    ["Cabriolet", "Gebouwd door Karmann, met vaste beugel en stoffen kap. Tot 1993 in productie."],
    ["Jetta", "Sedan met kofferbak op basis van de Golf, gebouwd van 1979 tot 1984."],
    ["Caddy", "Pick-up op basis van de Golf, vanaf 1979."],
  ],
  motoren: [
    { naam: "1.1", cc: 1093, pk: "50 of 52", jaren: "1974 tot 1983" },
    { naam: "1.3", pk: "60", jaren: "1979 tot 1983" },
    { naam: "1.5", pk: "70", jaren: "1974 tot 1975", opmerking: "Topsnelheid ongeveer 160 km/u." },
    { naam: "1.6", pk: "75", jaren: "1975 tot 1978", opmerking: "Onder meer in de GLS." },
    { naam: "1.5 D", pk: "50", jaren: "1976 tot 1980", opmerking: "De eerste Golf diesel." },
    { naam: "1.6 GTI", cc: 1588, pk: "110", jaren: "1976 tot 1982", opmerking: "Injectie, topsnelheid 182 km/u." },
    { naam: "1.8 GTI", pk: "112", jaren: "1982 tot 1983" },
    { naam: "1.6 GTD", pk: "70", jaren: "1982 tot 1983", opmerking: "Turbodiesel." },
  ],
  facelifts: [
    { jaar: "1974 tot 1978", titel: "Eerste versie", tekst: "Chromen bumpers, kleine achterlichten en driehoekige ventilatieraampjes in de voorportieren. Vroege exemplaren hebben nog geen ruitenwisser achter." },
    { jaar: "augustus 1978", titel: "Eerste facelift", tekst: "Zwarte kunststof bumpers. De ventilatieraampjes in de voorportieren verdwijnen. Achterlichten en dashboard blijven nog zoals ze waren." },
    { jaar: "augustus 1980", titel: "Tweede facelift", tekst: "Grotere achterlichten en een nieuw dashboard met modernere instrumenten. Bij de GTI ook nieuwe stoffen in plaats van de geruite bekleding." },
  ],
  actiemodellen: [
    { naam: "Golf GTI", jaar: "1976 tot 1983", aantal: "461.690", tekst: "Gepland als kleine serie van 5.000 stuks. Origineel en niet aangepast is een GTI het meest gezocht." },
    { naam: "Golf GTI Pirelli", jaar: "1983", tekst: "Officieel het Sondermodell Golf GTI, met 112 pk en lichtmetalen velgen met het Pirelli-motief. In Engeland heette de vergelijkbare uitvoering Campaign." },
    { naam: "Elektro-Golf", jaar: "1976", aantal: "20", tekst: "Golf met elektromotor van 20 kW. Werd niet verkocht en diende tot 1986 als testauto." },
    { naam: "Citi Golf Mk1", jaar: "2009", aantal: "1.000", tekst: "Afscheidsserie uit Zuid-Afrika met een 1,6 liter van 100 pk, in zwart of blauw metallic. Niet in Europa geleverd." },
  ],
  mijlpalen: [
    { jaar: "1974", titel: "Start", tekst: "29 maart: de eerste Golf uit de serieproductie in Wolfsburg." },
    { jaar: "1976", titel: "Een miljoen", tekst: "In oktober de miljoenste Golf; in juni de GTI." },
    { jaar: "1979", titel: "Drie miljoen", tekst: "In september; ook Cabriolet, Jetta en Caddy." },
    { jaar: "1982", titel: "Vijf miljoen", tekst: "In februari." },
    { jaar: "1983", titel: "Einde in West-Europa", tekst: "Na 6,99 miljoen, inclusief Cabriolet en Jetta." },
    { jaar: "2009", titel: "Laatste Golf 1", tekst: "21 augustus, Zuid-Afrika." },
  ],
  veilingen: [
    {
      datum: "februari 2025",
      auto: "Golf GTI Campaign uit 1983",
      bedrag: "€ 28.700", origineel: "£ 23.848",
      veiling: "The Market, Verenigd Koninkrijk (inclusief opgeld)",
      bron: "https://themarket.co.uk/en/listings/volkswagen/golf-gti-mk1-campaign/66783966-b5ec-4e3e-855a-ba6d36e4768a",
    },
    {
      datum: "september 2019",
      auto: "Rabbit GTI uit 1983, één eigenaar",
      bedrag: "€ 29.900", origineel: "$ 33.000",
      veiling: "Bring a Trailer, Verenigde Staten",
      bron: "https://www.motoringresearch.com/car-news/record-breaking-volkswagen-rabbit-gti/",
    },
  ],
  autokopen: { pad: "/auto/volkswagen/golf?year_min=1974&year_max=1983", momentopname: { aantal: 20, datum: "2026-11-26" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1693925381290-5a7d0ac82e59?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Witte Volkswagen Golf GTI van de eerste generatie op het gras",
        fotograaf: "Nik",
        fotograafUrl: "https://unsplash.com/@helloimnik?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-white-car-parked-next-to-a-white-car-on-a-lush-green-field-RWCtlpvpPds?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A white car parked next to a white car on a lush green field",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een Golf 1 GTI op een klassiekerevenement",
      ai: false,
      prompt:
        "1978 Volkswagen Golf GTI Mk1 three-door hatchback, Mars red paint, black wheel arch trims, red stripe around the grille, parked on a narrow Dutch polder road with a windmill and flat green fields, late afternoon sun, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een wit Golf Cabriolet met open kap in de duinen",
      prompt:
        "1982 Volkswagen Golf Mk1 Cabriolet, white paint, soft top folded down, fixed roll bar behind the doors, parked on a quiet Dutch seaside boulevard with dunes and beach grass, bright summer day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het GTI-interieur met geruite stoelen",
      prompt:
        "interior detail of a 1977 Volkswagen Golf GTI Mk1, red and black tartan sport seats, golf ball gear knob, simple black dashboard with round gauges, soft window light, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Golf 1's zijn er gebouwd?", "Inclusief Cabriolet en Jetta 6,99 miljoen tot 1983. Daarna bouwde Zuid-Afrika er tot 2009 nog 377.484 als Citi Golf, en het Cabriolet bleef tot 1993 in productie."],
    ["Hoe herkent u een vroege Golf 1?", "Aan de chromen bumpers, de kleine achterlichten en de ventilatieraampjes in de voorportieren. Vanaf augustus 1978 kreeg de Golf kunststof bumpers, vanaf augustus 1980 grotere achterlichten en een nieuw dashboard."],
    ["Wat is het verschil tussen de GTI met 110 en met 112 pk?", "De GTI had tot 1982 een 1,6 liter met 110 pk. Daarna kwam een 1,8 liter met 112 pk, ook gebruikt in de Pirelli-uitvoering uit 1983."],
    ["Waar let een taxateur op bij een Golf 1?", "Op roest in dorpels, wielkasten, bodem en rond de ruiten, op de originaliteit van motor en interieur (vooral bij een GTI), en of uitvoering en bouwjaar overeenkomen met de papieren."],
  ],
  bronnen: [
    { titel: "Volkswagen Newsroom: Golf I, de pionier (2019)", url: "https://www.volkswagen-newsroom.com/de/pressemitteilungen/countdown-fuer-den-neuen-golf-golf-i-der-pionier-5439" },
    { titel: "Volkswagen Newsroom: 50 jaar Golf (2024)", url: "https://www.volkswagen-newsroom.com/en/press-releases/a-world-bestseller-celebrates-its-50th-birthday-volkswagen-started-production-of-the-first-golf-on-29-march-1974-18313" },
    { titel: "Volkswagen Newsroom: Golf 1 (Typ 17)", url: "https://www.volkswagen-newsroom.com/en/golf-1-19741983-19467" },
    { titel: "Volkswagen Newsroom: geschiedenis van de Golf GTI", url: "https://www.volkswagen-newsroom.com/en/the-new-golf-gti-edition-50-international-media-drive-20143/the-history-of-the-golf-gti-in-detail-20156" },
    { titel: "Volkswagen Newsroom: Golf Cabriolet", url: "https://www.volkswagen-newsroom.com/en/history-3603" },
    { titel: "Volkswagen Oostenrijk: 50 jaar Golf, Golf 1", url: "https://www.volkswagen.at/50-jahre-golf/golf-generationen/golf-1" },
    { titel: "Mobile.de: VW Golf 1, terugblik", url: "https://www.mobile.de/magazin/artikel/vw-golf-1-premiere-1974-rueckblick-geschichte-21188" },
    { titel: "ADAC Autokatalog: VW Golf I", url: "https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/vw/golf/i/" },
    { titel: "Auto Bild: VW Golf 1 L uit 1980 getest", url: "https://www.autobild.de/artikel/vw-golf-1-l-von-1980-im-test-26318261.html" },
    { titel: "Classic Register: interieur Golf GTI Mk1", url: "https://classicregister.com/field-collection/field-id-3/130" },
    { titel: "kfz-tech.de: Golf 2 en de facelift van de Golf 1", url: "https://kfz-tech.de/Engl/Buchprojekte/VW2/Golf2.htm" },
    { titel: "Motor1: Citi Golf Mk1 Limited Edition", url: "https://www.motor1.com/news/18688/vw-ends-golf-i-production-in-south-africa-with-citi-golf-mk1-limited-edition/" },
    { titel: "Autokopen.nl: Volkswagen Golf (1974 tot 1983) te koop", url: "https://autokopen.nl/auto/volkswagen/golf?year_min=1974&year_max=1983" },
  ],
};
