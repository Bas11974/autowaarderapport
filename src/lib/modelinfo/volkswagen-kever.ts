import type { ModelInfo } from "./types";

export const VOLKSWAGEN_KEVER: ModelInfo = {
  sleutel: "volkswagen/kever",
  bijgewerkt: "2026-11-25",
  kop: "Geschiedenis van de Volkswagen Kever",
  intro: [
    "De Kever is met ruim 21,5 miljoen exemplaren de meest gebouwde auto op één platform. Tussen de eerste serieauto's eind 1945 en de laatste Kever uit Mexico in 2003 veranderde er onder de ronde carrosserie bijna alles: motoren, ruiten, verlichting, wielophanging en elektrische installatie.",
    "Voor Nederland is de Kever extra bijzonder. Pon's Automobielhandel werd in 1947 de eerste Volkswagen-importeur ter wereld, en in de decennia daarna werden hier bijna 500.000 Kevers verkocht.",
  ],
  kerncijfers: [
    ["Gebouwd", "21.529.464 stuks (1945 tot 2003)"],
    ["Eerste serieauto's", "december 1945, Wolfsburg"],
    ["Laatste Kever", "30 juli 2003, Puebla (Mexico)"],
    ["Verkocht in Nederland", "bijna 500.000"],
    ["Laatste Duitse Kever", "19 januari 1978, Emden"],
    ["Laatste cabriolet", "1980, Karmann in Osnabrück"],
  ],
  historie: [
    {
      kop: "Van KdF-Wagen tot Volkswagen",
      tekst: [
        "De Kever werd in de jaren dertig ontwikkeld onder leiding van Ferdinand Porsche. In 1938 werd de eerste steen gelegd voor de fabriek bij Fallersleben, het latere Wolfsburg, en kreeg de auto de naam KdF-Wagen. Door de oorlog kwam de productie voor particulieren er niet van.",
        "Na de oorlog nam de Britse militaire regering de fabriek onder beheer. In augustus 1945 bestelde zij 20.000 auto's en in december 1945 begon de serieproductie: dat jaar werden 55 auto's gebouwd.",
      ],
    },
    {
      kop: "Nederland als eerste exportland",
      tekst: [
        "Ben en Mijndert Pon van Pon's Automobielhandel werden op 8 augustus 1947 de eerste buitenlandse importeur van Volkswagen. Op 16 oktober 1947 kwamen de eerste zes Kevers bij Beek de grens over, met de chassisnummers 337 tot en met 342. Nummer 337 bestaat nog steeds.",
        "Tijdens dat bezoek aan Wolfsburg schetste Ben Pon in 1947 ook de bestelbus die later de Volkswagen Transporter werd, op basis van de techniek van de Kever.",
      ],
    },
    {
      kop: "Wereldrecord en afscheid in Europa",
      tekst: [
        "Op 17 februari 1972 rolde Kever nummer 15.007.034 van de band. Daarmee was het productierecord van de Ford Model T gebroken. De Kever bleef de meest gebouwde auto tot de Golf hem in 2002 voorbijging.",
        "Vanaf 1974 nam de Golf de rol van volksauto over. Wolfsburg stopte dat jaar met de Kever; Emden bouwde de laatste Duitse Kever op 19 januari 1978. Karmann maakte het laatste cabriolet in 1980.",
      ],
    },
    {
      kop: "Mexico tot 2003, daarna de New Beetle",
      tekst: [
        "In Puebla in Mexico bleef de Kever nog 25 jaar in productie, de laatste jaren met een 1,6-liter injectiemotor. Op 30 juli 2003 rolde daar de laatste uit de fabriek: een blauwe Última Edición, nummer 21.529.464, die naar het museum in Wolfsburg ging.",
        "De New Beetle uit 1998 en de Beetle uit 2011 lijken op de Kever, maar zijn technisch andere auto's met de motor voorin en voorwielaandrijving. In 2019 stopte Volkswagen definitief met de Beetle.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1938", titel: "KdF-Wagen", tekst: "Eerste steen voor de fabriek. De auto wordt nog niet aan particulieren geleverd." },
    { jaar: "1945 tot 1953", titel: "Brezelkever (1100 en vroege 1200)", tekst: "Gedeelde achterruit, in Nederland ook wel het brilletje genoemd. Vanaf 1949 ook als Export-uitvoering met meer chroom." },
    { jaar: "1953 tot 1957", titel: "Ovaaltje", tekst: "Eén ovale achterruit. Gezocht bij liefhebbers en meestal duurder dan latere Kevers." },
    { jaar: "1957 tot 1964", titel: "Grotere achterruit", tekst: "Vanaf augustus 1957 een rechthoekige, grotere achterruit. Vanaf 1960 levert de 1200 34 pk." },
    { jaar: "1965 tot 1973", titel: "1300 en 1500", tekst: "Meer vermogen en vanaf 1967 een 12-volt-installatie en verticale koplampen." },
    { jaar: "1970 tot 1972", titel: "1302 en 1302 S", tekst: "Nieuwe voorwielophanging met veerpoten en een grotere kofferruimte voorin." },
    { jaar: "1972 tot 1975", titel: "1303 en 1303 S", tekst: "De laatste grote vernieuwing: een gewelfde voorruit en een modern dashboard." },
    { jaar: "1967 tot 1985", titel: "1200 als zuinige basisversie", tekst: "De eenvoudige 1200 bleef naast de grotere Kevers leverbaar." },
    { jaar: "1967 tot 2003", titel: "Mexicaanse Kever", tekst: "Gebouwd in Puebla, herkenbaar aan één uitlaatpijp. Na 1978 de enige Kever voor Europa, later met een 1.6 met injectie." },
    { jaar: "1998 tot 2010", titel: "New Beetle", tekst: "Retro-ontwerp op Golf-techniek, met de motor voorin." },
    { jaar: "2011 tot 2019", titel: "Beetle", tekst: "Lagere, strakkere opvolger van de New Beetle. In 2019 eindigt de productie." },
  ],
  carrosserie: [
    ["Sedan", "De gewone tweedeurs Kever, verreweg het meest gebouwd."],
    ["Sedan met vouwdak", "Sedan met een stoffen schuifdak over bijna het hele dak. Vooral bij vroege Kevers gewild."],
    ["Cabriolet (Karmann)", "Vierzits cabriolet van carrosseriebouwer Karmann uit Osnabrück, gebouwd van 1949 tot 1980. Meestal het meest waard van de gewone Kevers."],
    ["Hebmüller-cabriolet", "Tweezits cabriolet van Hebmüller, vanaf 1949 in kleine aantallen gebouwd. Een verzamelobject."],
  ],
  motoren: [
    { naam: "1100", cc: 1131, pk: "25", jaren: "1945 tot 1953" },
    { naam: "1200", cc: 1192, pk: "30, vanaf 1960 34", jaren: "1954 tot 1985" },
    { naam: "1300", cc: 1285, pk: "40 tot 44", jaren: "1965 tot 1975" },
    { naam: "1500", cc: 1493, pk: "44", jaren: "1966 tot 1970" },
    { naam: "1600 (1302 S en 1303 S)", cc: 1584, pk: "50", jaren: "1970 tot 1975" },
    { naam: "1600i (Mexico)", cc: 1584, pk: "46", jaren: "jaren negentig tot 2003", opmerking: "Met injectie. 34 kW in de laatste Kever." },
  ],
  facelifts: [
    { jaar: "maart 1953", titel: "Ovale achterruit", tekst: "Eén ovale ruit vervangt de gedeelde achterruit." },
    { jaar: "augustus 1957", titel: "Grotere achterruit", tekst: "Grotere, rechthoekige achterruit en grotere voorruit." },
    { jaar: "augustus 1964", titel: "Grotere ramen", tekst: "Grotere zijruiten en voorruit. Daarna bleef de voorruit gelijk tot de 1303." },
    { jaar: "augustus 1967", titel: "12 volt en nieuwe bumpers", tekst: "Rechtopstaande koplampen, stevigere bumpers en 12-volt-installatie bij de 1300 en 1500." },
    { jaar: "augustus 1970", titel: "1302", tekst: "Nieuwe voorwielophanging en een bollere voorkant." },
    { jaar: "augustus 1972", titel: "1303", tekst: "Gewelfde voorruit, nieuw dashboard en vanaf 1973 grote achterlichten." },
  ],
  actiemodellen: [
    { naam: "Weltmeister", jaar: "1972", tekst: "Speciale uitvoering ter ere van het wereldrecord van 15.007.034 exemplaren." },
    { naam: "Gelb-Schwarzer Renner", jaar: "1973", aantal: "3.500", tekst: "Sportieve 1303 S in geel met zwarte motorkap, sportstoelen en een leren stuur. Er zijn er volgens Auto Bild nog maar ongeveer 100 origineel; let op namaak." },
    { naam: "Sparkäfer (Spaarkever)", jaar: "1967", tekst: "Eenvoudig uitgevoerde 1200, opnieuw uitgebracht in januari 1967 als goedkope instapper." },
    { naam: "1303 A", jaar: "1973", tekst: "Spaarversie van de 1303 met de 34 pk-motor van de 1200 en zwarte bumpers." },
    { naam: "Jeans Bug", jaar: "jaren zeventig", tekst: "Kever met spijkerstof bekleding, een van de bekendste actiemodellen." },
    { naam: "Última Edición", jaar: "2003", aantal: "3.000", tekst: "Afscheidsserie uit Mexico, 1.500 in Aquarius Blue en 1.500 in Harvest Moon Beige, met chroomdelen en een embleem op het dashboardkastje." },
  ],
  mijlpalen: [
    { jaar: "1945", titel: "55 auto's", tekst: "In december start de serieproductie." },
    { jaar: "1947", titel: "Eerste export", tekst: "Zes Kevers naar Pon in Nederland." },
    { jaar: "1953", titel: "500.000", tekst: "Op 3 juli de half miljoenste Volkswagen." },
    { jaar: "1955", titel: "1 miljoen", tekst: "De miljoenste Kever rolt van de band." },
    { jaar: "1962", titel: "5 miljoen", tekst: "Vijf miljoen Kevers gebouwd." },
    { jaar: "1972", titel: "Wereldrecord", tekst: "Nummer 15.007.034 verslaat de Ford Model T." },
    { jaar: "1981", titel: "20 miljoen", tekst: "In mei in Puebla, Mexico." },
    { jaar: "2003", titel: "Einde", tekst: "Nummer 21.529.464 is de laatste." },
  ],
  veilingen: [
    {
      datum: "augustus 2025",
      auto: "Kever uit 1969, omgebouwd tot limousine met vier deuren",
      bedrag: "$ 300.000",
      veiling: "veiling in de Verenigde Staten",
      bron: "https://www.theautopian.com/a-volkswagen-beetle-sold-for-300000-at-auction-setting-a-new-record/",
    },
    {
      datum: "eerder record",
      auto: "Herbie uit de films van Disney",
      bedrag: "$ 212.500",
      veiling: "veiling in de Verenigde Staten",
      bron: "https://www.theautopian.com/the-most-expensive-vw-beetle-ever-sold-is-a-ratty-herbie-from-the-ceiling-of-planet-hollywood-check-it-out/",
    },
  ],
  autokopen: { pad: "/auto/volkswagen/kever", momentopname: { aantal: 93, mediaan: 19375, datum: "2026-11-25" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1511125357779-27038c647d9d?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Turquoise Volkswagen Kever langs de stoep",
        fotograaf: "Erik Odiin",
        fotograafUrl: "https://unsplash.com/@odiin?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/teal-volkswagen-beetle-car-parked-beside-sidewalk-DH_IAgZkJP4?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
      },
      onderschrift: "Een grijze Kever voor een voetbalstadion",
      ai: false,
      prompt:
        "1955 Volkswagen Beetle oval rear window, pastel grey-blue paint, parked on a narrow Dutch dyke road with grazing cows and a windmill in the distance, overcast soft light, shot on Kodak Portra 400, 35mm, natural colours, no people, no text --ar 16:9 --style raw --v 7",
    },
    {
      slot: "cabrio",
      onderschrift: "Een zwarte Kever naast een donkerblauwe Kever Cabriolet",
      ai: false,
      prompt:
        "1973 Volkswagen Beetle 1303 Karmann convertible, soft top down, bright yellow paint, parked under trees at a Dutch beach village, late afternoon sun, documentary car photography, 50mm lens, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Een verlaagde crèmekleurige Kever op een evenement",
      ai: false,
      prompt:
        "close-up rear three-quarter view of a 1950s Volkswagen Beetle with oval rear window and ventilated engine lid, original faded paint, chrome bumper, cobblestone street in an old Dutch town, shallow depth of field, editorial photography --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Kevers zijn er gebouwd?", "Van 1945 tot 2003 bouwde Volkswagen 21.529.464 Kevers. De laatste rolde op 30 juli 2003 van de band in Puebla, Mexico."],
    ["Wat is het verschil tussen een Brezel en een ovaaltje?", "Een Brezelkever (tot maart 1953) heeft een gedeelde achterruit. Het ovaaltje (1953 tot 1957) heeft één ovale achterruit. Beide zijn gewild en liggen meestal hoger in prijs dan latere Kevers."],
    ["Wat is het verschil tussen een 1302 en een 1303?", "Beide hebben een voorwielophanging met veerpoten en een grotere bagageruimte. De 1303 (vanaf 1972) heeft daarnaast een gewelfde voorruit en een nieuw dashboard."],
    ["Is een Mexicaanse Kever minder waard?", "Meestal wel. Kevers uit Mexico zijn jonger en vaak goedkoper dan Duitse Kevers uit dezelfde serie. Een taxateur kijkt naar het chassisnummer en de originaliteit."],
  ],
  bronnen: [
    { titel: "Volkswagen Newsroom: Käfer, het ware wonder", url: "https://www.volkswagen-newsroom.com/de/vw-kaefer-das-wahre-wunder-2341/vw-kaefer-das-wahre-wunder-2356" },
    { titel: "Volkswagen Newsroom: Beetle (Käfer)", url: "https://www.volkswagen-newsroom.com/en/beetle-kaefer-3587" },
    { titel: "Volkswagen Newsroom: Käfer 1600/1600i (1970 tot 2003)", url: "https://www.volkswagen-newsroom.com/en/kaefer-16001600i-19702003-19603" },
    { titel: "Volkswagen Newsroom: motorversies Käfer 1200/1200L", url: "https://www.volkswagen-newsroom.com/en/engine-versions-beetle-kaefer-12001200l-profile-19586" },
    { titel: "Volkswagen Newsroom: Käfer 1303 (1972 tot 1975)", url: "https://volkswagen-newsroom.com/en/beetle-kaefer-1303-19721975-19596" },
    { titel: "Autozine: Volkswagen Kever 70 jaar in Nederland", url: "https://www.autozine.nl/volkswagen/kever/nieuws/volkswagen-kever-70-jaar-in-nederland" },
    { titel: "Deutsche Handwerks Zeitung: VW Käfer, de geschiedenis", url: "https://www.deutsche-handwerks-zeitung.de/?p=150610" },
    { titel: "Motor1: VW Käfer, 20 jaar productie-einde", url: "https://de.motor1.com/news/689004/vw-kaefer-produktionsende-20-jahre/" },
    { titel: "Auto Bild: VW Käfer 1303 S Gelb-Schwarzer Renner", url: "https://www.autobild.de/klassik/artikel/vw-kaefer-1303-s-gsr-sondermodell-14843043.html" },
    { titel: "Auto motor und sport: technische gegevens Käfer", url: "https://www.auto-motor-und-sport.de/marken-modelle/vw/kaefer-typ-1/kaefer-typ-1200/technische-daten/" },
    { titel: "History.com: laatste klassieke Kever", url: "https://www.history.com/this-day-in-history/last-classic-vw-beetle-rolls-off-the-line" },
    { titel: "The Autopian: Kever voor $ 300.000 geveild", url: "https://www.theautopian.com/a-volkswagen-beetle-sold-for-300000-at-auction-setting-a-new-record/" },
    { titel: "Autokopen.nl: Volkswagen Kever te koop", url: "https://autokopen.nl/auto/volkswagen/kever" },
  ],
};
