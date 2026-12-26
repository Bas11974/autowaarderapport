import type { ModelInfo } from "./types";

export const MERCEDES_W124: ModelInfo = {
  sleutel: "mercedes-benz/e-klasse/w124",
  weergave: "E-klasse W124",
  bijgewerkt: "2026-11-29",
  kop: "Geschiedenis van de Mercedes-Benz W124",
  intro: [
    "In november 1984 presenteerde Mercedes-Benz de nieuwe middenklasse van de serie 124, als opvolger van de W123. Vanaf 1993 heette de serie voor het eerst E-klasse. Mercedes bouwde in ruim elf jaar 2.737.860 exemplaren: sedans, stationwagens, coupés, cabriolets en verlengde uitvoeringen. Daarmee ging de 124 de 123-serie met ruim 40.000 stuks voorbij.",
    "De W124 staat bekend om degelijkheid en een lange levensduur. Voor de waarde tellen vooral de carrosserie, de motor (van de 200 D tot de 500 E), roest, de onderhoudshistorie en de originaliteit. Bijzondere versies als de 500 E van Porsche, de E 60 AMG en goed bewaarde cabriolets brengen duidelijk meer op dan een gewone sedan.",
  ],
  kerncijfers: [
    ["Gebouwd", "2.737.860, waarvan 2.213.167 sedans"],
    ["Bouwperiode", "1984 tot 1997"],
    ["Ontwerp", "Onder leiding van Bruno Sacco"],
    ["Carrosserie", "Sedan, stationwagen, coupé, cabriolet en verlengde sedan"],
    ["Motoren", "Vier-, vijf- en zescilinder benzine en diesel, V8"],
    ["Luchtweerstand", "Cw 0,29 tot 0,30 bij de introductie"],
  ],
  historie: [
    {
      kop: "Een nieuwe middenklasse",
      tekst: [
        "De sedan kwam in november 1984 met de 200 D, 250 D, 300 D, 200, 230 E, 260 E en 300 E, plus een 200 E voor Italië. Het ontwerp ontstond onder leiding van Bruno Sacco. Met een cw-waarde van 0,29 tot 0,30 was de auto aerodynamisch voor die tijd; latere versies haalden 0,26.",
        "Vooraan kreeg de 124 dubbele draagarmen, achteraan een multilink-achteras. De carrosserie was deels van hoogwaardig staal gemaakt. Mercedes noemde de rijeigenschappen een hoog niveau van actieve veiligheid.",
      ],
    },
    {
      kop: "Stationwagen, 4Matic, coupé en cabriolet",
      tekst: [
        "Op de IAA van september 1985 kwam de stationwagen, samen met de 4Matic-vierwielaandrijving voor de zescilinders. In maart 1987 volgde in Genève de coupé, met een 8,5 centimeter kortere wielbasis. In september 1989 kwam de verlengde sedan met een wielbasis van 3,60 meter.",
        "In september 1991 verscheen de cabriolet, de 300 CE-24. Een rolbeugel kwam bij gevaar voor over de kop slaan binnen 0,3 seconde omhoog.",
      ],
    },
    {
      kop: "Facelifts en de naam E-klasse",
      tekst: [
        "De eerste grote facelift werd in september 1989 op de IAA getoond, met een vernieuwde carrosserie en een nieuw interieur. De beschermende sierlijsten op de flanken, die liefhebbers 'Sacco-planken' noemen, waren al rond 1987 op de coupé verschenen.",
        "De tweede facelift kwam in juni 1993 in de verkoop. Vanaf dat moment heette de serie E-klasse. In 1993 kregen de vijf- en zescilinder diesels vierkleppentechniek, volgens Mercedes een wereldprimeur, en verving 'Diesel' of 'Turbodiesel' de oude letter D.",
      ],
    },
    {
      kop: "500 E en het einde",
      tekst: [
        "In oktober 1990 toonde Mercedes in Parijs de 500 E met een 5,0 liter V8 van 326 pk, de eerste V8 in de serie. Porsche kreeg in 1988 de ontwikkelopdracht en bouwde de auto mee in Zuffenhausen, omdat de brede carrosserie niet over de eigen band in Sindelfingen kon. Tot april 1995 werden er 10.479 gebouwd, inclusief de E 60 AMG met 6,0 liter V8 van 381 pk.",
        "De sedan ging in augustus 1995 uit productie, de stationwagen in 1996 en de cabriolet in 1997. Opvolgers waren de W210 voor de sedan en stationwagen en de CLK voor coupé en cabriolet.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1976 tot 1986", titel: "Voorganger: W123", tekst: "De middenklasse van Mercedes vóór de 124." },
    { jaar: "1984 tot 1995", titel: "Sedan (W124)", tekst: "2.213.167 gebouwd." },
    { jaar: "1985 tot 1996", titel: "Stationwagen (S124)", tekst: "340.503 gebouwd." },
    { jaar: "1987", titel: "Coupé (C124)", tekst: "141.498 gebouwd." },
    { jaar: "1991 tot 1997", titel: "Cabriolet (A124)", tekst: "33.952 gebouwd." },
    { jaar: "1995 en 1997", titel: "Opvolgers: W210 en CLK", tekst: "Voor sedan en stationwagen, en voor coupé en cabriolet." },
  ],
  carrosserie: [
    ["Sedan (W124)", "1984 tot augustus 1995, 2.213.167 gebouwd."],
    ["Stationwagen (S124)", "1985 tot 1996, 340.503 gebouwd. Ook met 4Matic."],
    ["Coupé (C124)", "Vanaf 1987, 141.498 gebouwd. Kortere wielbasis dan de sedan."],
    ["Cabriolet (A124)", "1991 tot 1997, 33.952 gebouwd. Met automatische rolbeugel."],
    ["Verlengde sedan (V124)", "Vanaf 1989, wielbasis 3,60 meter. 2.342 gebouwd."],
  ],
  motoren: [
    { naam: "200 D, 250 D en 300 D", jaren: "vanaf 1984", opmerking: "Vier-, vijf- en zescilinder diesel." },
    { naam: "200, 230 E, 260 E en 300 E", jaren: "vanaf 1984", opmerking: "Vier- en zescilinder benzine." },
    { naam: "300 E-24 en 300 CE-24", jaren: "vanaf 1989", opmerking: "Zescilinder met vier kleppen per cilinder." },
    { naam: "500 E / E 500 (5,0 liter V8)", pk: "326", jaren: "1990 tot 1995" },
    { naam: "E 36 AMG (3,6 liter)", pk: "272", jaren: "vanaf 1993", opmerking: "Voor coupé en cabriolet." },
    { naam: "E 60 AMG (6,0 liter V8)", pk: "381", jaren: "vanaf 1993" },
  ],
  facelifts: [
    { jaar: "1984 tot 1989", titel: "Eerste serie", tekst: "Zonder brede sierlijsten op de flanken (behalve de coupé vanaf 1987). Typeaanduiding zoals 230 E of 250 D." },
    { jaar: "1989 tot 1993", titel: "Eerste facelift", tekst: "Vernieuwde carrosserie met sierlijsten op de flanken en een nieuw interieur." },
    { jaar: "vanaf juni 1993", titel: "Tweede facelift: E-klasse", tekst: "Nieuwe typenamen zoals E 220 of E 300 Diesel. Diesels met vierkleppentechniek." },
  ],
  actiemodellen: [
    { naam: "500 E / E 500", jaar: "1990 tot 1995", aantal: "10.479", tekst: "Met Porsche ontwikkeld en mede in Zuffenhausen gebouwd. Inclusief de E 60 AMG." },
    { naam: "E 60 AMG", jaar: "vanaf 1993", aantal: "onbekend", tekst: "6,0 liter V8 met 381 pk." },
    { naam: "Verlengde sedan", jaar: "vanaf 1989", aantal: "2.342", tekst: "Wielbasis 80 centimeter langer dan de sedan." },
  ],
  mijlpalen: [
    { jaar: "1984", titel: "Presentatie", tekst: "In november." },
    { jaar: "1985", titel: "Stationwagen en 4Matic", tekst: "Op de IAA in Frankfurt." },
    { jaar: "1990", titel: "500 E", tekst: "Eerste V8 in de serie." },
    { jaar: "1993", titel: "E-klasse", tekst: "Voor het eerst deze naam." },
    { jaar: "1997", titel: "Einde", tekst: "Laatste cabriolet, na 2.737.860 auto's in de serie." },
  ],
  veilingen: [
    {
      datum: "24 oktober 2019",
      auto: "E 60 AMG uit 1995",
      bedrag: "€ 160.000", origineel: "£ 138.000",
      veiling: "RM Sotheby's, Londen",
      bron: "https://rmsothebys.com/auctions/lf19/lots/r0013-1995-mercedesbenz-e-60-amg/",
    },
    {
      datum: "2026",
      auto: "500 E van Jerry Seinfeld",
      bedrag: "€ 281.000", origineel: "$ 320.000",
      veiling: "Amelia Island",
      bron: "https://www.motor1.com/news/790033/jerry-seinfeld-mercedes-sold/",
    },
  ],
  autokopen: { pad: "/auto/mercedes-benz/e-klasse?year_min=1984&year_max=1995", momentopname: { aantal: 55, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1725339063695-9dd1dc308443?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zilveren Mercedes-Benz W124 sedan op een veldweg",
        fotograaf: "Václav Pechar",
        fotograafUrl: "https://unsplash.com/@venajeborec?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-silver-car-parked-on-a-dirt-road-lz6haOzxYO4?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A silver car parked on a dirt road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een donkerblauwe W124 sedan in een Nederlandse villawijk",
      prompt:
        "1992 Mercedes-Benz 300 E sedan W124, dark blue metallic paint, side protection cladding, 15-hole alloy wheels, parked on a leafy street in a Dutch suburban villa neighbourhood with brick houses and hedges, soft autumn light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een W124 sedan, stationwagen, coupé en cabriolet naast elkaar",
      prompt:
        "four Mercedes-Benz W124 cars side by side: a silver sedan, a white estate, a black coupe and a red cabriolet with the top down, early 1990s versions, parked on a gravel driveway of a Dutch country estate, overcast summer day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Grille en koplamp van een W124",
      prompt:
        "close-up detail of the chrome radiator grille, star emblem area without lettering and wide headlamp of a Mercedes-Benz W124, champagne metallic paint, light rain drops, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel W124's zijn er gebouwd?", "In totaal 2.737.860: 2.213.167 sedans, 340.503 stationwagens, 141.498 coupés, 33.952 cabriolets, 2.342 verlengde sedans en 6.398 chassis voor carrosseriebouwers."],
    ["Sinds wanneer heet de W124 E-klasse?", "Vanaf de tweede facelift in juni 1993. Daarvoor had de serie typenamen als 230 E of 300 D."],
    ["Wat is er bijzonder aan de 500 E?", "Hij werd samen met Porsche ontwikkeld en deels in Zuffenhausen gebouwd, met een 5,0 liter V8 van 326 pk. Tot 1995 werden er 10.479 gebouwd, inclusief de E 60 AMG."],
    ["Waar let een taxateur op bij een W124?", "Op roest in wielkasten, dorpels, krikpunten en rond de voorruit, de onderhoudshistorie van motor en automaat, de staat van interieur en elektra en of de uitvoering overeenkomt met de papieren."],
  ],
  bronnen: [
    { titel: "Mercedes-Benz: 30 jaar serie 124 (persbericht)", url: "https://www.globalbrandsmagazine.com/?p=4793" },
    { titel: "Mercedes-Benz: 40 jaar serie 124 (persbericht)", url: "https://autointernational.com.my/Mercedes-Benz%20124%20model%20series%20turns%2040%20%20-%2025%20Dec%2024.html" },
    { titel: "Mercedes-Benz: de 500 E", url: "https://www.mercedes-benz.com/en/innovation/milestones/mercedes-benz-500-e/" },
    { titel: "Porsche Newsroom: het verhaal van de Mercedes-Benz 500 E", url: "https://newsroom.porsche.com/it_CH/2021/history/porsche-commissioned-project-mercedes-benz-500-e-30th-anniversary-24575.html" },
    { titel: "Mercedes-Benz Classic: E 500 (1993 tot 1995)", url: "https://mercedes-benz-publicarchive.com/marsClassic/en/instance/ko/E-500.xhtml?oid=5159" },
    { titel: "RM Sotheby's: E 60 AMG (2019)", url: "https://rmsothebys.com/auctions/lf19/lots/r0013-1995-mercedesbenz-e-60-amg/" },
    { titel: "Motor1: de 500 E van Jerry Seinfeld", url: "https://www.motor1.com/news/790033/jerry-seinfeld-mercedes-sold/" },
    { titel: "Wikipedia: Mercedes-Benz W124", url: "https://en.wikipedia.org/wiki/Mercedes-Benz_W124" },
  ],
};
