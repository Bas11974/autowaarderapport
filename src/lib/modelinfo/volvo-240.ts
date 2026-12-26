import type { ModelInfo } from "./types";

export const VOLVO_240: ModelInfo = {
  sleutel: "volvo/240",
  weergave: "240",
  bijgewerkt: "2026-11-28",
  kop: "Geschiedenis van de Volvo 240",
  intro: [
    "Op 21 augustus 1974 liet Volvo de 240 voor het eerst aan de pers zien. Negentien jaar later, in mei 1993, rolde de laatste van de band: een stationwagen. Volvo bouwde 2.685.171 auto's uit de 240-serie en 177.402 uit de verwante 260-serie, samen 2.862.573 stuks. Daarmee is de 200-serie het meest gebouwde model van Volvo.",
    "De 240 staat bekend om veiligheid en een lange levensduur, en de 245 werd bijna een synoniem voor de stationwagen. Voor de waarde tellen vooral de uitvoering (Turbo, GLT, GT of een gewone DL of GL), roest, het onderhoud en de originaliteit.",
  ],
  kerncijfers: [
    ["Gebouwd", "2.685.171 (240) en 177.402 (260)"],
    ["Bouwperiode", "1974 tot 1993"],
    ["Ontwerp", "Jan Wilsgaard, op basis van de 140-serie"],
    ["Carrosserie", "242 (tweedeurs), 244 (vierdeurs) en 245 (stationwagen)"],
    ["Motoren", "Viercilinder benzine (ook turbo), V6 en zescilinder diesel"],
    ["Lengte", "Ongeveer 4,90 meter"],
  ],
  historie: [
    {
      kop: "Een doorontwikkelde 140",
      tekst: [
        "De 240 was een verdere ontwikkeling van de 140-serie, maar met een nieuwe voorkant, grote bumpers en MacPherson-veerpoten vooraan. Het ontwerp leende veel van de Volvo Experimental Safety Car (VESC) die Volvo in 1972 had getoond. De auto was ongeveer 13 centimeter langer dan de 140.",
        "Vanaf de start waren er een tweedeurs, een vierdeurs en een stationwagen. Tegelijk kwam een nieuwe 2,1 liter viercilinder met bovenliggende nokkenas, de B21, met 97 pk (carburateur) of 123 pk (injectie). In oktober 1974 begon de productie van de luxere 264 met een 2,7 liter V6 van 140 pk, ontwikkeld samen met Peugeot en Renault en gebouwd in het Franse Douvrin.",
      ],
    },
    {
      kop: "Veiligheid en schone uitlaatgassen",
      tekst: [
        "In 1976 koos de Amerikaanse verkeersveiligheidsdienst NHTSA de 240 als standaard voor verder veiligheidsonderzoek. In het najaar van 1976 leverde Volvo de eerste 200-serie met driewegkatalysator en lambdasonde aan Californië. In 1978 noemde de California Air Resources Board de auto de schoonste van de Verenigde Staten.",
        "Eind jaren tachtig was de 240 stationwagen volgens het Highway Loss Data Institute vier jaar lang de veiligste auto in zijn klasse in de Verenigde Staten.",
      ],
    },
    {
      kop: "Diesel, turbo en de vliegende baksteen",
      tekst: [
        "Voor het modeljaar 1979 kwam een zescilinder diesel van 2,4 liter, ontwikkeld met Volkswagen. Volgens Volvo was dat de eerste zescilinder diesel in een personenauto. Voor 1981 volgde de 240 Turbo met 155 pk. De 245 Turbo was volgens Volvo de eerste stationwagen uit serieproductie met een benzineturbo.",
        "Voor de toerwagensport bouwde Volvo de 240 Turbo Evolution, waarvan er volgens de reglementen 500 moesten worden gemaakt. In 1985 wonnen Thomas Lindström en Gianfranco Brancatelli met de 240 Turbo het Europees kampioenschap voor toerwagens (ETC), met zes overwinningen in veertien races. Per Stureson won datzelfde jaar het Duitse DTM. De bijnaam werd 'the flying brick'.",
      ],
    },
    {
      kop: "Facelifts en het lange einde",
      tekst: [
        "Volvo gaf de auto grote facelifts voor de modeljaren 1981 en 1986. Vanaf het modeljaar 1983 stond er achterop alleen nog 240, in plaats van 242, 244 of 245. De 242 verdween in 1984, omdat de vraag naar tweedeurs terugliep.",
        "In 1982 kwam de 700-serie, die de 260 verving. De 240 bleef daarnaast in productie, in Torslanda (Göteborg), Kalmar en het Belgische Gent. De laatste jaren werd alleen de stationwagen nog gebouwd. In mei 1993 kwam er een einde aan de productie.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1966 tot 1974", titel: "Voorganger: Volvo 140-serie", tekst: "De basis waarop de 240 werd ontwikkeld." },
    { jaar: "1974", titel: "240 en 260", tekst: "242, 244 en 245, plus de 264 met V6." },
    { jaar: "1977 tot 1981", titel: "262C Bertone", tekst: "Coupé, gebouwd door Bertone in Italië, 6.622 stuks." },
    { jaar: "1981", titel: "Eerste grote facelift en Turbo", tekst: "Nieuw dashboard, kleinere bumpers, 155 pk turbo." },
    { jaar: "1986", titel: "Tweede grote facelift", tekst: "Nieuwe grille en motorkap, derde remlicht." },
    { jaar: "1993", titel: "Einde productie", tekst: "Als laatste werd een stationwagen gebouwd. De 700-serie liep al sinds 1982." },
  ],
  carrosserie: [
    ["242 (tweedeurs sedan)", "1974 tot 1984, 242.621 gebouwd. Ook als 242 GT en als basis voor de Turbo Evolution."],
    ["244 (vierdeurs sedan)", "1974 tot 1993, 1.483.399 gebouwd."],
    ["245 (stationwagen)", "1974 tot 1993, 959.151 gebouwd. In Italië werd de Polar een cultauto."],
    ["260-serie", "262, 264 en 265 met V6, plus de 262C coupé van Bertone (6.622 stuks)."],
  ],
  motoren: [
    { naam: "B21A (2,1 liter)", pk: "97", jaren: "vanaf 1974", opmerking: "Carburateur, later meer vermogen." },
    { naam: "B21E (2,1 liter)", pk: "123", jaren: "vanaf 1974", opmerking: "Injectie." },
    { naam: "B21ET (2,1 liter turbo)", pk: "155", jaren: "vanaf 1981" },
    { naam: "B23A (2,3 liter)", pk: "112", jaren: "vanaf 1980" },
    { naam: "D24 (2,4 liter diesel)", pk: "82", jaren: "vanaf 1979", opmerking: "Zescilinder, ontwikkeld met Volkswagen." },
    { naam: "B27E (2,7 liter V6, 260-serie)", pk: "140", jaren: "vanaf 1974", opmerking: "PRV-motor uit Douvrin." },
  ],
  facelifts: [
    { jaar: "1974 tot 1978", titel: "Eerste uitvoering", tekst: "Grote bumpers en typeaanduiding 242, 244 of 245 op de achterkant." },
    { jaar: "1979", titel: "Nieuwe voorkant", tekst: "GL- en GLE-versies kregen rechthoekige koplampen en een nieuwe grille." },
    { jaar: "1981", titel: "Grote facelift", tekst: "Kleinere bumpers, nieuwe verlichting en voorspoiler en een nieuw dashboard." },
    { jaar: "1983", titel: "Alleen nog 240", tekst: "Achterop staat 240. Grille en motorkap in de stijl van de 260." },
    { jaar: "1986", titel: "Tweede grote facelift", tekst: "Nieuwe grille en motorkap, andere spiegels en kofferklep en een derde remlicht." },
  ],
  actiemodellen: [
    { naam: "262C Bertone", jaar: "1977 tot 1981", aantal: "6.622", tekst: "Tweedeurs coupé met lagere daklijn, gebouwd door Bertone in Italië." },
    { naam: "262", jaar: "1975 tot 1977", aantal: "3.329", tekst: "Tweedeurs sedan met V6 voor Noord-Amerika." },
    { naam: "240 Turbo Evolution", jaar: "1983", aantal: "500", tekst: "Homologatiemodel voor de toerwagensport. Over het werkelijke aantal wordt onder liefhebbers getwijfeld." },
    { naam: "242 GT", jaar: "eind jaren zeventig", aantal: "onbekend", tekst: "Sportieve tweedeurs met lichtmetalen velgen, mistlampen en een stuggere vering." },
  ],
  mijlpalen: [
    { jaar: "1974", titel: "Presentatie", tekst: "Op 21 augustus aan de pers." },
    { jaar: "1976", titel: "Katalysator", tekst: "Eerste levering met driewegkatalysator aan Californië." },
    { jaar: "1979", titel: "Zescilinder diesel", tekst: "Ontwikkeld met Volkswagen." },
    { jaar: "1981", titel: "Turbo", tekst: "240 Turbo met 155 pk." },
    { jaar: "1985", titel: "Europees kampioen", tekst: "ETC-titel voor Lindström en Brancatelli." },
    { jaar: "1993", titel: "Einde", tekst: "Na 2.862.573 auto's in de 200-serie." },
  ],
  veilingen: [
    {
      datum: "14 december 2020",
      auto: "242 Turbo uit 1983 met platte motorkap (homologatie-uitvoering)",
      bedrag: "€ 17.300", origineel: "$ 21.000",
      veiling: "Bring a Trailer",
      bron: "https://hagerty.com/media/?p=351583",
    },
    {
      datum: "4 april 2025",
      auto: "245 DL stationwagen uit 1985",
      bedrag: "€ 23.500", origineel: "$ 26.027",
      veiling: "Bring a Trailer",
      bron: "https://classic.com/veh/1985-volvo-245-dl-wagon-yv1ax8850f1656887-n1Mkkqn",
    },
  ],
  autokopen: { pad: "/auto/volvo/240", momentopname: { aantal: 20, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1701566471747-dcc7b8896d9e?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Witte Volvo 240 sedan op een landweg",
        fotograaf: "Niko Saparilas",
        fotograafUrl: "https://unsplash.com/@nikoflicksphotography?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-white-car-parked-on-the-side-of-a-road-5xm-BCM3SKk?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A white car parked on the side of a road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een donkerblauwe 245 stationwagen voor een Nederlandse rijtjeswoning",
      prompt:
        "1988 Volvo 240 GL estate, dark blue paint, black bumpers, roof rails, parked in front of a Dutch brick terraced house with a small front garden and a bicycle rack, soft overcast morning light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een 242 tweedeurs, een 244 sedan en een 245 stationwagen naast elkaar",
      prompt:
        "three classic Volvo 240 series cars side by side: a red two-door 242 sedan, a silver four-door 244 sedan and a beige 245 estate, early 1980s versions, parked on a quiet Dutch polder road with a windmill in the distance, late afternoon light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Voorkant met rechthoekige koplampen en grille",
      prompt:
        "close-up detail of the front of a late 1980s Volvo 240 sedan, rectangular headlamps, chrome grille and black bumper, light rain drops on the paint, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Volvo 240's zijn er gebouwd?", "Volgens Volvo 2.685.171, en daarnaast 177.402 auto's uit de 260-serie. Samen 2.862.573, gebouwd van 1974 tot 1993."],
    ["Wat is het verschil tussen 242, 244 en 245?", "Het laatste cijfer staat voor het aantal deuren: 242 is de tweedeurs sedan, 244 de vierdeurs sedan en 245 de stationwagen. Vanaf het modeljaar 1983 stond op alle auto's alleen nog 240."],
    ["Wat is het verschil tussen de 240 en de 260?", "De 260 was de luxere uitvoering met een V6 van 2,7 liter. De 240 had een viercilinder of de zescilinder diesel. De 260 verdween in de jaren tachtig, de 240 bleef tot 1993."],
    ["Waar let een taxateur op bij een Volvo 240?", "Op roest in wielkasten, dorpels en achterklep, de staat van interieur en elektrische onderdelen, de onderhoudshistorie en of de uitvoering (zoals Turbo of GLT) overeenkomt met chassisnummer en papieren."],
  ],
  bronnen: [
    { titel: "Volvo Cars: Volvo 240, a Swedish icon turns 40", url: "https://www.volvocars.com/intl/media/press-releases/FF2203283E0A1726/" },
    { titel: "Volvo Cars: Volvo 200 series (1974 tot 1993)", url: "https://media.volvocars.com/global/en-gb/heritagemodels/volvo-200-series/227029" },
    { titel: "Volvo Cars: Volvo 242, specificaties", url: "https://www.volvocars.com/uk/cars/legacy-models/242/" },
    { titel: "Volvo Cars: Volvo 244, specificaties", url: "https://volvocars.com/us/cars/legacy-models/244" },
    { titel: "Volvo Cars: Volvo 245, specificaties", url: "https://www.volvocars.com/uk/cars/legacy-models/245/" },
    { titel: "Volvo Cars: 30 jaar sinds de 240 Turbo de Europese circuits domineerde", url: "https://www.volvocars.com/intl/media/press-releases/0A01C88A529A95D1/" },
    { titel: "Volvo Owners' Club: profiel van de Volvo 240 en 260", url: "https://volvoclub.org.uk/prof_200.shtml" },
    { titel: "Hagerty: verkoop van een 242 Turbo uit 1983", url: "https://hagerty.com/media/?p=351583" },
    { titel: "Wikipedia: Volvo 200 Series", url: "https://en.wikipedia.org/wiki/Volvo_200_Series" },
  ],
};
