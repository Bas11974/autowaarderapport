import type { ModelInfo } from "./types";

export const HONDA_CB750_FOUR: ModelInfo = {
  sleutel: "honda/cb750/four",
  weergave: "Honda CB750 Four",
  bijgewerkt: "2026-12-18",
  kop: "Geschiedenis van de Honda CB750 Four",
  intro: [
    "De Honda CB750 Four kwam in 1969 op de markt en wordt vaak de eerste superbike genoemd. Een dwarsgeplaatste viercilinder, vier carburateurs, vier uitlaten, een elektrische starter en als eerste in serie een hydraulische schijfrem voor: dat kende de markt tot dan alleen bij dure, exclusieve motoren.",
    "Deze pagina gaat over de eerste generatie met één bovenliggende nokkenas (SOHC), gebouwd van 1969 tot 1978. Daarna kwam de CB750 met dubbele nokkenas (DOHC). Voor de waarde tellen vooral de serie (de vroege K0 met 'sandcast'-motorblok is het meest gezocht), de originaliteit en of motor- en framenummer bij elkaar horen.",
  ],
  kerncijfers: [
    ["Bouwperiode", "1969 tot 1978 (SOHC)"],
    ["Motor", "736 cc luchtgekoelde viercilinder in lijn, dwars geplaatst"],
    ["Vermogen", "67 pk bij 8.000 tpm (opgave Honda)"],
    ["Versnellingsbak", "Vijf versnellingen, kettingaandrijving"],
    ["Series", "K0 tot en met K8, F1 tot en met F3, Hondamatic (A)"],
    ["Opvolger", "CB750 met dubbele nokkenas (vanaf 1979)"],
  ],
  historie: [
    {
      kop: "1968 tot 1969: Honda wil de grootste",
      tekst: [
        "Honda's grootste motor was tot dan de CB450, die in Amerika slecht verkocht. Na marktonderzoek in de Verenigde Staten begon Honda aan een grotere motor. Het prototype stond in 1968 op de Tokyo Motor Show. In april 1969 begon de export naar de Verenigde Staten en Canada, veertien maanden na de start van het ontwerp. In augustus 1969 volgde Japan.",
        "Over de schijfrem twijfelden de ontwikkelaars, omdat die techniek nog nieuw was. Soichiro Honda besliste dat de motor er toch een kreeg. In augustus 1969 won de CB750 Four de 10-uursrace op Suzuka.",
      ],
    },
    {
      kop: "De K0 en het 'sandcast'-blok",
      tekst: [
        "De eerste K0-motoren hadden een carter, cilinder en kop die in zandvormen waren gegoten. Dat gaf een ruwer oppervlak. Toen de productie omhoog ging, stapte Honda over op spuitgieten in matrijzen. Verzamelaars zoeken juist die vroege 'sandcast'-motoren. Veel bronnen noemen motornummer 7414 als het laatste sandcast-blok, maar dat is geen officiële opgave van Honda.",
        "De K0 was ook in Europa zeldzaam. Volgens Motorrad kwamen er in 1969 maar 80 naar Duitsland.",
      ],
    },
    {
      kop: "1970 tot 1978: K-series, F en Hondamatic",
      tekst: [
        "In september 1970 volgde de K1, met onder meer een nieuw zadel en een zwart luchtfilterhuis. Daarna kwam er bijna elk jaar een nieuwe K-serie. Vanaf 1975 was er ook de sportievere F (Super Sport), en in 1976 de CB750A Hondamatic met een halfautomatische bak.",
        "In 1976 en 1977 verschenen de K6 en K7, de F1 en F2 en de A en A1. In 1978 volgden de F3 en de A2; de K8 werd alleen in de Verenigde Staten verkocht. Daarna nam de CB750 met dubbele nokkenas het over.",
      ],
    },
    {
      kop: "Een klassieker taxeren",
      tekst: [
        "De CB750 Four is een gewilde klassieker. In 2000 kozen de lezers van het Duitse Motorrad hem tot motor van de eeuw. Voor de waarde maakt de serie veel uit: een vroege K0 is veel meer waard dan een latere K-serie of F. Bij een taxatie leggen we de serie, de originaliteit van onder meer uitlaat, zadel en lak, en de motor- en framenummers vast.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1968", titel: "Tokyo Motor Show", tekst: "Het prototype wordt getoond." },
    { jaar: "april 1969", titel: "K0", tekst: "Export naar de Verenigde Staten en Canada." },
    { jaar: "augustus 1969", titel: "Japan en Suzuka", tekst: "Verkoop in Japan en winst in de 10-uursrace." },
    { jaar: "september 1970", titel: "K1", tekst: "Nieuw zadel en luchtfilterhuis." },
    { jaar: "1975", titel: "F (Super Sport)", tekst: "Sportievere uitvoering naast de K." },
    { jaar: "1976", titel: "Hondamatic", tekst: "CB750A met halfautomatische bak." },
    { jaar: "1979", titel: "DOHC", tekst: "Opvolger met dubbele nokkenas." },
  ],
  carrosserie: [
    ["K-series (K0 tot K8)", "De klassieke toermotor met vier uitlaten."],
    ["F (Super Sport, F1 tot F3)", "Sportievere uitvoering, vanaf 1975."],
    ["A (Hondamatic)", "Halfautomatische versnellingsbak."],
  ],
  motoren: [
    { naam: "CB750 Four (K0)", cc: 736, pk: "67", jaren: "1969 tot 1970", opmerking: "Vroege exemplaren met sandcast-blok." },
    { naam: "CB750 Four (K1 tot K8)", cc: 736, jaren: "1970 tot 1978", opmerking: "Jaarlijkse aanpassingen per serie." },
    { naam: "CB750F (F1 tot F3)", jaren: "1975 tot 1978", opmerking: "Super Sport-uitvoering." },
    { naam: "CB750A Hondamatic", jaren: "1976 tot 1978", opmerking: "Halfautomaat." },
  ],
  facelifts: [
    { jaar: "1970", titel: "K1", tekst: "Eerste grote aanpassing na de K0." },
  ],
  actiemodellen: [
    { naam: "K0 'sandcast'", jaar: "1969", aantal: "onbekend", tekst: "De vroegste motoren met zandgegoten carter; het meest gezocht door verzamelaars." },
  ],
  mijlpalen: [
    { jaar: "2000", titel: "Motor van de eeuw", tekst: "Gekozen door de lezers van Motorrad." },
  ],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/1974_Honda_CB_750_Four%2C_Deutsches_Zweirad-_und_NSU-Museum_Neckarsulm_.jpg?width=1600",
        onderschrift: "Honda CB 750 Four uit 1974 in het Deutsches Zweirad- und NSU-Museum",
        fotograaf: "Zweiradmuseum Neckarsulm",
        fotograafUrl: "https://commons.wikimedia.org/wiki/User%3AZweiradmuseum_Neckarsulm",
        pagina: "https://commons.wikimedia.org/wiki/File:1974_Honda_CB_750_Four%2C_Deutsches_Zweirad-_und_NSU-Museum_Neckarsulm_.jpg",
        bron: "Wikimedia Commons",
        licentie: "CC BY-SA 4.0",
        licentieUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        titel: "1974 Honda CB 750 Four, Deutsches Zweirad- und NSU-Museum Neckarsulm",
        gecontroleerd: "2026-12-22",
      },
      onderschrift: "Een Honda CB750 Four K0 in Candy Ruby Red",
      prompt:
        "1969 Honda CB750 Four K0 motorcycle in candy ruby red with four chrome exhaust pipes, parked on a Dutch dike road, soft morning light, shot on Kodak Portra 400, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De dwarsgeplaatste viercilinder met vier carburateurs",
      prompt:
        "close-up of an air-cooled transverse inline four-cylinder 1970 Honda CB750 engine with four carburetors and cooling fins, workshop light, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Wat is een 'sandcast' Honda CB750?",
      "Dat is een vroege K0 uit 1969 waarvan het motorcarter, de cilinder en de kop in zandvormen zijn gegoten. Later ging Honda over op spuitgieten. Sandcast-exemplaren zijn zeldzaam en daardoor het meest gezocht. Laat bij twijfel het motornummer en het gietwerk door een taxateur beoordelen.",
    ],
    [
      "Wat is het verschil tussen de CB750 K en F?",
      "De K-series is de oorspronkelijke uitvoering met vier aparte uitlaten. De F (Super Sport) kwam vanaf 1975 als sportievere uitvoering. Daarnaast was er de CB750A Hondamatic met halfautomatische bak.",
    ],
    [
      "Heb ik een taxatierapport nodig voor mijn CB750 Four?",
      "Voor een verzekering op basis van een vaste, afgesproken waarde vragen verzekeraars meestal een taxatierapport. Staat de getaxeerde waarde op uw polis, dan is die het uitgangspunt bij diefstal of total loss.",
    ],
  ],
  bronnen: [
    { titel: "Honda Global: The Dream CB750 FOUR / 1969", url: "https://global.honda/en/heritage/episodes/1969cb750four.html" },
    { titel: "Honda Global: CB Stories 1969", url: "https://global.honda/en/CB/history/stories/1969/" },
    { titel: "Motorrad: Impression Honda CB 750 Four", url: "https://www.motorradonline.de/naked-bike/impression-honda-cb-750-four-fit-for-four/" },
    { titel: "Motorrad: Honda CB 750 von 1969 bis 1978", url: "https://www.motorradonline.de/klassiker/die-beste-honda-der-1970er-jahre-honda-cb-750/" },
    { titel: "MCNews: Honda CB750 History (Ian Falloon)", url: "https://mcnews.com.au/?p=412695" },
    { titel: "Motorcycle Classics: Honda CB750 K0", url: "https://www.motorcycleclassics.com/classic-japanese-motorcycles/honda-cb750-zmmz06jazraw/" },
    { titel: "Motorcycle Mojo: Still a Legend after 50 Years", url: "https://motorcyclemojo.com/?p=47967" },
    { titel: "National Motorcycle Museum: Happy anniversary Honda CB750", url: "https://nationalmcmuseum.org/2019/06/07/happy-anniversary-honda-cb750/" },
    { titel: "Wikipedia: Honda CB750", url: "https://en.wikipedia.org/wiki/Honda_CB750" },
    { titel: "RDW Open Data: gekentekende voertuigen", url: "https://opendata.rdw.nl/" },
  ],
};
