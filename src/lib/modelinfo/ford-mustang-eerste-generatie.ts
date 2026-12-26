import type { ModelInfo } from "./types";

export const FORD_MUSTANG_1: ModelInfo = {
  sleutel: "ford/mustang/eerste-generatie",
  weergave: "Mustang",
  bijgewerkt: "2026-11-28",
  kop: "Geschiedenis van de Ford Mustang (eerste generatie)",
  intro: [
    "Op 17 april 1964 presenteerde Ford de Mustang op de wereldtentoonstelling in New York, voor 2.368 dollar. Ford rekende op ongeveer 100.000 verkopen per jaar. Op de eerste dag kwamen er 22.000 bestellingen binnen en in het eerste jaar 417.000. In maart 1966 werd de miljoenste Mustang gebouwd.",
    "De eerste generatie liep tot en met modeljaar 1973 en groeide in die tijd van een compacte auto met zescilinder tot een zware muscle car met big-block V8. Voor de waarde maken motor (zescilinder of V8, en welke V8), carrosserie, originaliteit en bijzondere uitvoeringen zoals Shelby, Boss en Mach 1 veel uit. Een echte Shelby of Boss is een veelvoud waard van een gewone coupé.",
  ],
  kerncijfers: [
    ["Bouwperiode", "april 1964 tot modeljaar 1973"],
    ["Prijs bij introductie", "$ 2.368"],
    ["Eerste dag", "22.000 bestellingen"],
    ["Eerste jaar", "418.812 verkocht (tot 17 april 1965)"],
    ["Eén miljoen", "2 maart 1966"],
    ["Carrosserieën", "hardtop (coupé), cabriolet, fastback (vanaf 1969 SportsRoof)"],
  ],
  historie: [
    {
      kop: "Een auto voor een nieuwe generatie",
      tekst: [
        "In oktober 1962 liet Ford in Watkins Glen een eerste concept met de naam Mustang zien, een tweezitter met middenmotor. Het productiemodel kreeg een heel andere opzet: een betaalbare auto met lange motorkap en korte achterkant, op de techniek van de Falcon. De standaardmotor was een zescilinder van 170 kubieke inch, de auto woog 2.572 pond (ongeveer 1.170 kg).",
        "Op 17 april 1964 werd de Mustang gepresenteerd op de wereldtentoonstelling in New York en stond hij tegelijk bij de dealers. Ford kocht voor het eerst tegelijk zendtijd op alle drie de grote Amerikaanse tv-zenders. Er waren eerst een hardtop en een cabriolet; in juni volgde de fastback.",
      ],
    },
    {
      kop: "Shelby en het circuit",
      tekst: [
        "In 1965 bouwde Carroll Shelby de GT350 met een 289 V8 van 306 pk. De auto won drie keer op rij het nationale SCCA-kampioenschap. In 1966 volgde de GT350H, een kleine serie met automaat voor verhuurbedrijf Hertz. Vanaf 1967 was er ook de Shelby GT500 met een 428 big-block.",
      ],
    },
    {
      kop: "Groter en sterker",
      tekst: [
        "In 1967 werd de Mustang groter. De fastback kreeg een doorlopende daklijn, en de auto drievoudige achterlichten, een langere neus en een grotere grille. In 1968 kwam de 428 Cobra Jet. In de film Bullitt uit 1968 reed Steve McQueen een groene Mustang GT 390 fastback.",
        "In 1969 had Ford elf motor-combinaties en vier nieuwe uitvoeringen: Mach 1, Boss 302, Boss 429 en de luxe Grande. De Boss 429 was een kleine serie om de 429-motor voor NASCAR te homologeren.",
      ],
    },
    {
      kop: "De grootste Mustang en het einde",
      tekst: [
        "In 1971 werd de Mustang de grootste ooit: bijna een voet langer en ongeveer 700 pond (320 kg) zwaarder dan het origineel. Boss 302, Boss 429 en de Shelby's verdwenen; nieuw was de Boss 351. In 1972 kwam het Sprint-pakket in rood, wit en blauw.",
        "Brandstoftekorten, hogere verzekeringspremies en emissie-eisen maakten een einde aan het muscle-car-tijdperk. 1973 was het laatste jaar van de eerste generatie en van de cabriolet. De Mustang II uit 1974 was 19 inch korter, 220 kg lichter en had geen V8 meer.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1964 tot 1966", titel: "Mustang (1964½ tot 1966)", tekst: "Hardtop, cabriolet en vanaf juni 1964 fastback." },
    { jaar: "1965 tot 1970", titel: "Shelby GT350", tekst: "Gebouwd door Shelby op basis van de fastback." },
    { jaar: "1967 tot 1968", titel: "Mustang 1967 en 1968", tekst: "Groter, met ruimte voor big-block V8's." },
    { jaar: "1967 tot 1970", titel: "Shelby GT500", tekst: "Met 428 big-block." },
    { jaar: "1969 tot 1970", titel: "Mustang 1969 en 1970", tekst: "Mach 1, Boss 302, Boss 429 en Grande." },
    { jaar: "1971 tot 1973", titel: "Mustang 1971 tot 1973", tekst: "De grootste eerste generatie; Boss 351 alleen in 1971." },
    { jaar: "1974 tot 1978", titel: "Opvolger: Mustang II", tekst: "Kleiner en lichter, zonder V8." },
  ],
  carrosserie: [
    ["Hardtop (coupé)", "De meest gebouwde vorm. Vanaf 1969 ook als luxe Grande."],
    ["Cabriolet", "Vanaf april 1964, tot en met 1973."],
    ["Fastback", "Vanaf juni 1964. Vanaf 1969 SportsRoof genoemd; de basis van Mach 1, Boss en Shelby."],
  ],
  motoren: [
    { naam: "170 zescilinder", jaren: "1964", opmerking: "De standaardmotor bij de introductie." },
    { naam: "289 V8", jaren: "1964 tot 1968", opmerking: "Ook als Hi-Po en, bij Shelby, met 306 pk." },
    { naam: "302 V8", jaren: "vanaf 1968", opmerking: "Verving midden 1968 de 289. Boss 302: 290 pk." },
    { naam: "351 Windsor V8", pk: "250 of 290", jaren: "1969 tot 1970" },
    { naam: "351 Cleveland V8", jaren: "vanaf 1970", opmerking: "Ook in de Boss 351 (1971)." },
    { naam: "390 V8", jaren: "tot 1969", opmerking: "Ook in de Bullitt-auto." },
    { naam: "427 V8", pk: "390", jaren: "1968", opmerking: "Optie van $ 622." },
    { naam: "428 Cobra Jet en Super Cobra Jet", pk: "335", jaren: "1968 tot 1970", opmerking: "Ook in de Shelby GT500." },
    { naam: "Boss 429", pk: "375", jaren: "1969 tot 1970" },
    { naam: "429 Super Cobra Jet", pk: "370", jaren: "1971", opmerking: "In de Mach 1." },
  ],
  facelifts: [
    { jaar: "1964 tot 1966", titel: "De eerste Mustang", tekst: "De compacte eerste versie, als hardtop, cabriolet en fastback." },
    { jaar: "1967 tot 1968", titel: "Groter", tekst: "Langere neus, grotere grille, drievoudige achterlichten; de fastback krijgt een doorlopende daklijn." },
    { jaar: "1969 tot 1970", titel: "Muscle car", tekst: "Nieuwe carrosserie, fastback heet SportsRoof; Mach 1, Boss en Grande. Vanaf 1970 de Shaker-luchtinlaat op motoren vanaf 351." },
    { jaar: "1971 tot 1973", titel: "De grootste", tekst: "Bijna een voet langer en zo'n 320 kg zwaarder dan het origineel." },
  ],
  actiemodellen: [
    { naam: "Shelby GT350", jaar: "1965 tot 1970", tekst: "Op basis van de fastback, met 289 V8 van 306 pk. Drie SCCA-kampioenschappen op rij." },
    { naam: "Shelby GT350H", jaar: "1966", tekst: "Kleine serie met automaat voor Hertz." },
    { naam: "Shelby GT500 en GT500KR", jaar: "1967 tot 1970", tekst: "Met 428 big-block; de KR ('King of the Road') vanaf 1968 met Cobra Jet." },
    { naam: "Mach 1", jaar: "1969 tot 1973", aantal: "72.458 in 1969", tekst: "Sportieve SportsRoof met keuze uit veel motoren." },
    { naam: "Boss 302", jaar: "1969 tot 1970", tekst: "Ford's antwoord op de Camaro Z/28, 290 pk." },
    { naam: "Boss 429", jaar: "1969 tot 1970", tekst: "Kleine serie om de 429 voor NASCAR te homologeren, 375 pk." },
    { naam: "Boss 351", jaar: "1971", tekst: "Alleen in 1971, met 351 Cleveland." },
    { naam: "Sprint", jaar: "1972", tekst: "Pakket in rood, wit en blauw." },
  ],
  mijlpalen: [
    { jaar: "1964", titel: "Première", tekst: "17 april, wereldtentoonstelling New York; 22.000 bestellingen op dag één." },
    { jaar: "1965", titel: "Eerste jaar", tekst: "418.812 verkocht; Shelby GT350." },
    { jaar: "1966", titel: "Eén miljoen", tekst: "2 maart, Dearborn." },
    { jaar: "1968", titel: "Bullitt", tekst: "Steve McQueen in een GT 390 fastback." },
    { jaar: "1969", titel: "Mach 1 en Boss", tekst: "Elf motorcombinaties." },
    { jaar: "1973", titel: "Einde", tekst: "Laatste Mustang op Falcon-basis en laatste cabriolet." },
  ],
  veilingen: [
    {
      datum: "10 januari 2020",
      auto: "De Mustang GT uit 1968 uit de film Bullitt",
      bedrag: "€ 3.372.000", origineel: "$ 3.740.000",
      veiling: "Mecum, Kissimmee (inclusief opgeld; duurste Mustang ooit)",
      bron: "https://hagerty.com/media/?p=7364",
    },
    {
      datum: "januari 2019",
      auto: "Shelby GT500 'Super Snake' uit 1967",
      bedrag: "€ 1.926.000", origineel: "$ 2.200.000",
      veiling: "Mecum, Kissimmee",
      bron: "https://www.bloomberg.com/news/articles/2020-01-10/steve-mcqueen-bullitt-mustang-sells-for-3-4-million",
    },
  ],
  autokopen: { pad: "/auto/ford/mustang?year_min=1964&year_max=1973" },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1591293835940-934a7c4f2d9b?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Witte Ford Mustang van de eerste generatie voor een loods",
        fotograaf: "Jorgen Hendriksen",
        fotograafUrl: "https://unsplash.com/@jor9en?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/white-ford-mustang-parked-at-warehouse-lX2YG5w4_gs?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "White Ford Mustang parked at warehouse",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een Mustang fastback uit 1967 op een Nederlandse polderweg",
      prompt:
        "1967 Ford Mustang fastback, Highland Green paint, chrome details, parked on a straight Dutch polder road with a windmill and drainage ditch, late afternoon sun, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Hardtop, cabriolet en fastback naast elkaar",
      prompt:
        "three 1965 Ford Mustangs side by side: a red hardtop coupe, a white convertible with the top down and a light blue fastback, parked on a gravel lot in front of a Dutch farm with a large barn, overcast summer day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De drievoudige achterlichten van de Mustang uit 1967",
      prompt:
        "close-up detail of the rear of a 1967 Ford Mustang, three vertical tail light segments on each side, chrome trim, dark red paint, reflections of a Dutch brick street, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Wanneer kwam de eerste Mustang?", "Op 17 april 1964, op de wereldtentoonstelling in New York. Deze vroege auto's worden vaak 1964½ genoemd."],
    ["Wat is het verschil tussen een Mach 1, Boss en Shelby?", "De Mach 1 was een sportieve uitvoering van Ford met keuze uit veel motoren. De Boss 302 en Boss 429 waren kleine series voor de autosport. De Shelby GT350 en GT500 werden door Carroll Shelby aangepast. Shelby en Boss zijn het zeldzaamst en het meest waard."],
    ["Wat is de duurste Mustang ooit?", "De groene Mustang GT uit de film Bullitt, verkocht op 10 januari 2020 bij Mecum voor omgerekend zo'n € 3,4 miljoen inclusief opgeld ($ 3,74 miljoen)."],
    ["Waar let een taxateur op bij een klassieke Mustang?", "Op roest, de originaliteit van motor en uitvoering (een 'clone' van een Shelby, Boss of Mach 1 is veel minder waard), de codes op het typeplaatje en de papieren, en de kwaliteit van eerdere restauraties."],
  ],
  bronnen: [
    { titel: "Ford: Mustang Milestones", url: "https://www.at.ford.com/content/dam/atford/archive/2014_NA/mar/Mustang_Milestones.pdf" },
    { titel: "Ford: geschiedenis van de Mustang", url: "https://corporate.ford.com/articles/history/mustang/" },
    { titel: "Ford Media: zes decennia Mustang (2024)", url: "https://media.ford.com/content/fordmedia/img/me/en/news/2024/05/six-decades--one-icon--looking-back-to-the-birth-of-mustang.html" },
    { titel: "Ford Performance: Mach 1 retrospective", url: "https://performance.ford.com/enthusiasts/newsroom/2020/06/mach-1-retrospective.html" },
    { titel: "Hagerty: Mustang Family Tree", url: "https://www.hagerty.com/media/?p=2913" },
    { titel: "Hagerty: Bullitt-Mustang verkocht voor $ 3,74 miljoen", url: "https://hagerty.com/media/?p=7364" },
    { titel: "CJ Pony Parts: productieaantallen eerste generatie", url: "https://www.cjponyparts.com/resources/first-gen-mustang-production" },
    { titel: "Wikipedia: Ford Mustang (first generation)", url: "https://en.wikipedia.org/wiki/Ford_Mustang_(first_generation)" },
  ],
};
