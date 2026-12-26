import type { ModelInfo } from "./types";

export const VOLKSWAGEN_GOLF_MK2: ModelInfo = {
  sleutel: "volkswagen/golf/mk2",
  weergave: "Golf 2",
  bijgewerkt: "2026-12-01",
  kop: "Geschiedenis van de Volkswagen Golf 2",
  intro: [
    "In augustus 1983 presenteerde Volkswagen de tweede generatie Golf (fabriekscode 19E). Hij was geen radicaal nieuw ontwerp, maar een doordachte verbetering van de eerste Golf, met meer ruimte. Tot de opvolger kwam bouwde Volkswagen er volgens eigen opgave 6,3 miljoen, inclusief alle afgeleide modellen.",
    "De Golf 2 bracht de doorbraak van katalysator en ABS in de compacte klasse en kreeg bekende sportversies als de GTI 16V en de Rallye Golf G60. Voor de waarde tellen vooral de uitvoering, roest, de originaliteit en de onderhoudshistorie. Een originele GTI, G60 of Rallye Golf brengt duidelijk meer op dan een gewone Golf.",
  ],
  kerncijfers: [
    ["Gebouwd", "6,3 miljoen (volgens Volkswagen)"],
    ["Bouwperiode", "1983 tot 1991 in West-Europa"],
    ["Ontwerp", "Herbert Schäfer (Volkswagen)"],
    ["Fabrieken", "Wolfsburg, vanaf 1991 ook Mosel bij Zwickau"],
    ["Carrosserie", "Drie- en vijfdeurs hatchback"],
    ["Vermogen", "55 pk (1.3) tot 160 pk (Rallye Golf G60)"],
  ],
  historie: [
    {
      kop: "Een vertrouwde vorm, overal beter",
      tekst: [
        "Al eind jaren zeventig besloot de raad van bestuur dat de tweede Golf voort moest bouwen op de vormgeving van de eerste. Volkswagen sprak van 'continuïteit in het concept, vooruitgang in detail en kwaliteit'. Het ontwerp kwam van VW-designchef Herbert Schäfer en was iets ronder dan de door Giugiaro getekende voorganger.",
        "De Golf 2 kwam in de uitvoeringen C, CL en GL; een half jaar later volgde de GTI. De basismotor was een 1,3 liter van 55 pk met vier versnellingen. Pas vanaf modeljaar 1989 kregen versies vanaf 70 pk standaard een vijfbak.",
      ],
    },
    {
      kop: "Katalysator, ABS en vierwielaandrijving",
      tekst: [
        "In 1984 kwam de eerste Golf met geregelde katalysator en de GTD-turbodiesel. In 1986 volgde de eerste Golf syncro met vierwielaandrijving via een viscokoppeling. Vanaf augustus 1986 was de syncro de eerste Golf met ABS.",
        "In 1987 kwam ABS beschikbaar voor alle GT- en GTI-modellen, en werd de katalysator ook leverbaar voor kleinere motoren. Datzelfde jaar kreeg de Golf een facelift. Vanaf februari 1990 hadden alle Golf-benzinemotoren een geregelde katalysator.",
      ],
    },
    {
      kop: "GTI 16V, G60 en de Rallye Golf",
      tekst: [
        "In 1984 debuteerde de tweede Golf GTI. In 1986 kreeg de GTI als eerste Golf een motor met vier kleppen per cilinder: de GTI 16V met 139 pk. In 1988 volgden de Rallye Golf G60 en de Golf Limited G60.",
        "De Rallye Golf had een G-Lader-compressor, 160 pk, vierwielaandrijving syncro en bredere spatborden, en stond vanaf maart 1989 in de showrooms. Van dit homologatiemodel voor de rallysport bouwde Volkswagen tussen 1989 en 1991 precies 5.000 exemplaren.",
      ],
    },
    {
      kop: "Country en het einde",
      tekst: [
        "In 1990 kwam de Golf Country met syncro en 18 centimeter bodemvrijheid, een voorloper van de moderne SUV. In november 1990 rolde de miljoenste Golf GTI van de band.",
        "Vanaf maart 1991 werd de Golf 2 ook in de nieuwe fabriek Mosel bij Zwickau gebouwd. Datzelfde jaar werd hij in West-Europa opgevolgd door de Golf 3.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1974 tot 1983", titel: "Voorganger: Golf 1", tekst: "6,99 miljoen gebouwd, inclusief afgeleiden." },
    { jaar: "1983", titel: "Golf 2", tekst: "Presentatie in augustus." },
    { jaar: "1984", titel: "GTI en katalysator", tekst: "Tweede GTI en eerste Golf met geregelde katalysator." },
    { jaar: "1986", titel: "GTI 16V en syncro", tekst: "Vierkleppentechniek en vierwielaandrijving." },
    { jaar: "1988 tot 1991", titel: "G60 en Rallye Golf", tekst: "Compressormotoren met 160 pk." },
    { jaar: "1990", titel: "Golf Country", tekst: "Hoge Golf met syncro." },
    { jaar: "1991", titel: "Opvolger: Golf 3", tekst: "Einde in West-Europa." },
  ],
  carrosserie: [
    ["Driedeurs hatchback", "De meest gekozen vorm voor GTI en G60."],
    ["Vijfdeurs hatchback", "Ook als GTI leverbaar."],
    ["Country", "Verhoogde vijfdeurs met syncro, vanaf 1990."],
  ],
  motoren: [
    { naam: "1.3 benzine", pk: "55", jaren: "vanaf 1983", opmerking: "Met vier versnellingen." },
    { naam: "GTD (turbodiesel)", jaren: "vanaf 1984" },
    { naam: "GTI 16V (1.8)", pk: "139", jaren: "vanaf 1986", opmerking: "Eerste Golf met vier kleppen per cilinder." },
    { naam: "G60 (1.8 met G-Lader)", pk: "160", jaren: "vanaf 1988", opmerking: "In de Rallye Golf en de GTI G60." },
  ],
  facelifts: [
    { jaar: "1983 tot 1987", titel: "Eerste serie", tekst: "De oorspronkelijke uitvoering." },
    { jaar: "1987", titel: "Eerste facelift", tekst: "Gelijk met ABS voor GT en GTI en de katalysator voor kleinere motoren." },
    { jaar: "1989", titel: "Tweede facelift", tekst: "Vanaf modeljaar 1989 ook vijfbak vanaf 70 pk." },
  ],
  actiemodellen: [
    { naam: "Rallye Golf G60", jaar: "1989 tot 1991", aantal: "5.000", tekst: "Homologatiemodel met G-Lader, syncro, bredere spatborden en rechthoekige koplampen." },
    { naam: "Golf Limited G60", jaar: "vanaf 1988", aantal: "onbekend", tekst: "Zeldzame topversie met G60-motor." },
    { naam: "Golf Country", jaar: "vanaf 1990", aantal: "onbekend", tekst: "Verhoogde Golf met syncro en 18 centimeter bodemvrijheid." },
  ],
  mijlpalen: [
    { jaar: "1985", titel: "7 miljoen", tekst: "Golfs (alle generaties) in maart." },
    { jaar: "1988", titel: "10 miljoen", tekst: "Golfs (alle generaties) in juni." },
    { jaar: "1990", titel: "1 miljoen GTI", tekst: "In november." },
    { jaar: "1991", titel: "Einde", tekst: "Na 6,3 miljoen Golf 2's." },
  ],
  veilingen: [
    {
      datum: "21 augustus 2023",
      auto: "Rallye Golf G60 uit 1989 met 99.100 mijl",
      bedrag: "€ 36.200", origineel: "$ 39.500",
      veiling: "Cars & Bids",
      bron: "https://classic.com/veh/1989-volkswagen-rallye-golf-g60-wvwzzz1gzkb115542-nQN8QwW",
    },
  ],
  autokopen: { pad: "/auto/volkswagen/golf?year_min=1984&year_max=1992", momentopname: { aantal: 65, datum: "2026-12-01" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1564988190342-4976fa6445c9?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Witte Volkswagen Golf van de tweede generatie bij een oud fabrieksgebouw",
        fotograaf: "Martin Katler",
        fotograafUrl: "https://unsplash.com/@martinkatler?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/white-5-door-hatchback-dZr-Q9ZQ1dk?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "White Volkswagen Golf GTI parked outside",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode Golf 2 GTI 16V in een Nederlandse woonwijk",
      prompt:
        "1989 Volkswagen Golf Mk2 GTI 16V three-door, Tornado red paint, small bumpers with red stripe, period alloy wheels, parked in a Dutch residential street from the 1980s with brick terraced houses and young trees, overcast afternoon, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Golf 2 driedeurs, vijfdeurs en Country naast elkaar",
      prompt:
        "three Volkswagen Golf Mk2 cars side by side: a white three-door, a silver five-door and a raised blue Golf Country with spare wheel on the back, parked on a gravel parking area at the edge of a Dutch forest, soft light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De brede spatborden en rechthoekige koplampen van de Rallye Golf",
      prompt:
        "close-up detail of the wide flared front fender and rectangular headlights of a Volkswagen Rallye Golf G60, dark green pearl paint, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Golf 2's zijn er gebouwd?", "Volgens Volkswagen 6,3 miljoen, inclusief alle afgeleide modellen, van 1983 tot 1991."],
    ["Hoeveel Rallye Golfs zijn er gebouwd?", "Volgens Volkswagen precies 5.000, tussen 1989 en 1991."],
    ["Wat is het verschil tussen de GTI 8V en de GTI 16V?", "De GTI 16V (vanaf 1986) had vier kleppen per cilinder en 139 pk. Het was de eerste Golf met vierkleppentechniek."],
    ["Waar let een taxateur op bij een Golf 2?", "Op roest aan wielkasten, dorpels en achterklep, de originaliteit, de staat van motor en compressor bij een G60 en of de papieren de uitvoering bevestigen."],
  ],
  bronnen: [
    { titel: "Volkswagen Newsroom: Golf II, een geperfectioneerd concept", url: "https://www.volkswagen-newsroom.com/en/press-releases/countdown-to-the-new-golf-golf-mk-ii-a-perfected-concept-5442" },
    { titel: "Volkswagen Newsroom: Golf II (1983 tot 1991)", url: "https://volkswagen-newsroom.com/en/golf-2-19831991-19470" },
    { titel: "Volkswagen Newsroom: 40 jaar Golf, de Golf II", url: "https://www.volkswagen-newsroom.com/en/40-years-of-golf-2666/the-concept-perfected-golf-ii-1983-to-1991-2685" },
    { titel: "Volkswagen Oostenrijk: 50 jaar Golf, de Golf 2", url: "https://www.volkswagen.at/50-jahre-golf/golf-generationen/golf-2" },
    { titel: "Motor1: 40 jaar VW Golf II", url: "https://de.motor1.com/news/377160/vw-golf-ii-1983-1992/" },
    { titel: "Autohaus: 40 jaar VW Golf II", url: "https://www.autohaus.de/nachrichten/autohersteller/40-jahre-vw-golf-ii-gebaut-fuer-die-ewigkeit-3429646" },
    { titel: "Wikipedia: Volkswagen Golf Mk2", url: "https://en.wikipedia.org/wiki/Volkswagen_Golf_Mk2" },
    { titel: "Autokopen.nl: Volkswagen Golf (1984 tot 1992) te koop", url: "https://autokopen.nl/auto/volkswagen/golf?year_min=1984&year_max=1992" },
  ],
};
