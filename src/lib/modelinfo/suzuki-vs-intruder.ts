import type { ModelInfo } from "./types";

export const SUZUKI_VS_INTRUDER: ModelInfo = {
  sleutel: "suzuki/vs-intruder",
  weergave: "Suzuki VS Intruder",
  bijgewerkt: "2026-12-16",
  kop: "Geschiedenis van de Suzuki VS Intruder",
  intro: [
    "De Intruder is een serie cruisers die Suzuki van 1985 tot 2005 bouwde. Alle VS-modellen hebben een V2-motor. Het begon in 1985 met de VS750 Intruder: een chopper met een watergekoelde V2 in een nieuw ontworpen, slank dubbel wiegframe.",
    "In 1987 kwam de VS1400 erbij als grote broer, en vanaf 1992 verving de VS800 de 750. Na 2005 nam de Boulevard-serie het over. Voor de waarde tellen vooral de uitvoering (750, 800 of 1400), hoeveel er aan de motor is verbouwd en of de kilometerstand te onderbouwen is.",
  ],
  kerncijfers: [
    ["Bouwperiode", "1985 tot 2005"],
    ["Opvolger", "Suzuki Boulevard"],
    ["Uitvoeringen", "VS750, VS800 en VS1400"],
    ["Motor", "Viertakt V2"],
    ["In Duitsland (1999)", "Ruim 15.000 VS750 en VS800 volgens Motorrad"],
  ],
  historie: [
    {
      kop: "1985: de VS750 Intruder",
      tekst: [
        "De VS750 Intruder kwam in 1985 en combineerde een watergekoelde 750 cc V2 (één nokkenas per cilinder, vier kleppen per cilinder) met een slank dubbel wiegframe. In de Verenigde Staten heette hij een paar jaar VS700. De Europese uitvoering had 747 cc en 55 pk.",
        "Standaard had de 750 spaakwielen; gietwielen waren tot en met 1987 een optie.",
      ],
    },
    {
      kop: "1987: de VS1400",
      tekst: [
        "In 1987 kwam de VS1400, de grote broer van de VS750. Ondanks de naam heeft hij 1360 cc. De lucht- en oliegekoelde V2 met cardan maakte hem een Japanse tegenhanger van de Harley-Davidson. De VS1400 werd gebouwd tot 2004.",
      ],
    },
    {
      kop: "1992: de VS800",
      tekst: [
        "Voor de VS800 vergrootte Suzuki de boring van de cilinders met 3 millimeter, wat 805 cc opleverde. Het uiterlijk bleef vrijwel gelijk aan dat van de 750. Volgens Motorrad werd hij in 1992 gepresenteerd en daarna tot eind jaren negentig alleen in details aangepast, zoals carburateurs, uitlaat en ontsteking.",
        "Toen de VZ800 Marauder kwam, liep de verkoop van de Intruder volgens Motorrad sterk terug.",
      ],
    },
    {
      kop: "Origineel of verbouwd",
      tekst: [
        "Veel Intruders zijn in de loop der jaren verbouwd, vooral de VS1400. Volgens Motorrad wordt een gebruikte VS1400 zelden in originele staat verkocht. Een originele motor is daardoor zeldzamer geworden. Voor een taxatie is het belangrijk vast te leggen welke onderdelen zijn vervangen.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1985", titel: "VS750 Intruder", tekst: "Eerste Intruder, met watergekoelde V2." },
    { jaar: "1987", titel: "VS1400", tekst: "De grote broer met 1360 cc." },
    { jaar: "1992", titel: "VS800", tekst: "Opvolger van de 750, met 805 cc." },
    { jaar: "2004", titel: "Einde VS1400", tekst: "Laatste productiejaar van de 1400." },
    { jaar: "2005", titel: "Boulevard", tekst: "De Intruder-serie wordt vervangen." },
  ],
  carrosserie: [
    ["Chopper/cruiser", "Alle VS-uitvoeringen zijn choppers met een lage zit."],
  ],
  motoren: [
    { naam: "VS750 (Europa)", cc: 747, pk: "55", jaren: "1985 tot 1991", opmerking: "Watergekoelde 45° V2, acht kleppen." },
    { naam: "VS800", cc: 805, pk: "50", jaren: "vanaf 1992", opmerking: "Boring 3 mm groter dan de 750." },
    { naam: "VS1400", cc: 1360, jaren: "1987 tot 2004", opmerking: "Lucht- en oliegekoeld, cardanaandrijving." },
  ],
  facelifts: [],
  actiemodellen: [],
  mijlpalen: [
    { jaar: "1985", titel: "Begin van de Intruder", tekst: "De VS750 opent de serie." },
    { jaar: "1999", titel: "Ruim 15.000 in Duitsland", tekst: "VS750 en VS800 samen, volgens Motorrad." },
  ],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/2003_VS800GL.jpg?width=1600",
        onderschrift: "Zilveren Suzuki VS 800 Intruder uit 2003",
        fotograaf: "Frevilla",
        fotograafUrl: "https://commons.wikimedia.org/wiki/User%3AFrevilla",
        pagina: "https://commons.wikimedia.org/wiki/File:2003_VS800GL.jpg",
        bron: "Wikimedia Commons",
        licentie: "CC BY-SA 4.0",
        licentieUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        titel: "2003 Suzuki VS 800 Intruder (VS800GL)",
        gecontroleerd: "2026-12-22",
      },
      onderschrift: "Een Suzuki VS800 Intruder op een dijkweg",
      prompt:
        "1995 Suzuki VS800 Intruder chopper motorcycle in dark red metallic with chrome, parked on a Dutch dike road with grazing sheep and a cloudy sky, late afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Suzuki VS1400 Intruder voor een schuur",
      prompt:
        "black Suzuki VS1400 Intruder cruiser motorcycle parked in front of a brick farm barn in the Dutch countryside, soft daylight, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De V2-motor van een Suzuki Intruder",
      prompt:
        "close-up of the chromed V-twin engine and exhaust of a classic Suzuki Intruder chopper, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Wat is het verschil tussen de VS750, VS800 en VS1400?",
      "De VS750 (1985 tot 1991) heeft een watergekoelde V2 van 747 cc. De VS800 volgde in 1992 en heeft dezelfde opzet met 805 cc. De VS1400 (1987 tot 2004) heeft een lucht- en oliegekoelde V2 van 1360 cc.",
    ],
    [
      "Waarom is de kilometerstand van een Intruder soms lastig te controleren?",
      "Veel Intruders zijn verbouwd, en volgens Motorrad gebruiken veel rijders een andere teller dan de originele. Vraag vorige eigenaren naar de kilometerstand en bewaar facturen en APK-rapporten.",
    ],
    [
      "Heeft een originele Intruder meer waarde dan een verbouwde?",
      "Een gebruikte VS1400 wordt volgens Motorrad zelden in originele staat verkocht, dus een originele motor is zeldzaam. Of dat meer waard is, hangt af van de staat en de koper. Leg bij een taxatie vast welke onderdelen zijn vervangen en bewaar originele onderdelen.",
    ],
  ],
  bronnen: [
    { titel: "Suzuki Global: 1985 VS750 Intruder (digitaal archief)", url: "https://www.globalsuzuki.com/motorcycle/smgs/digital-archive/2_bike/cruiser_090.php" },
    { titel: "Suzuki Global: 1987 VS1400 (digitaal archief)", url: "https://www.globalsuzuki.com/motorcycle/smgs/digital-archive/2_bike/cruiser_089.php" },
    { titel: "Suzuki: specificaties VS750 Intruder en Intruder 800 (pdf)", url: "https://www.suzuki.co.jp/suzuki_digital_library/pdf/2_moto/cruiser/090.pdf" },
    { titel: "Wikipedia: Suzuki Intruder", url: "https://en.wikipedia.org/wiki/Suzuki_Intruder" },
    { titel: "Suzukicycles.org: VS750 Intruder", url: "https://www.suzukicycles.org/Intruder/VS750-Intruder.shtml" },
    { titel: "CycleChaos: Suzuki VS1400 Intruder", url: "https://www.cyclechaos.com/wiki/VS1400" },
    { titel: "Motorrad: Gebrauchtberatung Suzuki VS 800 Intruder (1999)", url: "https://www.motorradonline.de/ratgeber/gebrauchtberatung-suzuki-vs-800-intruder-aus-der-mode/" },
    { titel: "Motorrad: Gebrauchtberatung Suzuki Intruder VS 1400 (2004)", url: "https://www.motorradonline.de/ratgeber/gebrauchtberatung-suzuki-intruder-vs-1400-prosit-trude/" },
    { titel: "AM Klassiek: Ook alweer klassiek, Suzuki Intruder VS 1400", url: "https://en.amklassiek.nl/ook-alweer-klassiek-suzuki-intruder-vs-1400/2018/01/23/" },
  ],
};
