import type { ModelInfo } from "./types";

export const PORSCHE_944: ModelInfo = {
  sleutel: "porsche/944",
  weergave: "Porsche 944",
  bijgewerkt: "2026-12-01",
  kop: "Geschiedenis van de Porsche 944",
  intro: [
    "In september 1981 presenteerde Porsche op de IAA in Frankfurt de 944, een sportwagen met viercilinder voorin en de versnellingsbak achterin (transaxle). Hij kwam in de prijslijst tussen de 924 en de 911 en kostte bij de introductie DM 38.900. Tot 1991 bouwde Porsche er volgens eigen opgave 163.302, en daarmee was de 944 tot dan toe de best verkochte sportwagen uit de geschiedenis van het merk.",
    "De 944 groeide uit tot een modelfamilie met Turbo, S, S2 en Cabriolet. Voor de waarde tellen vooral de uitvoering, de onderhoudshistorie (onder meer de distributieriem), roest, de originaliteit en de kilometerstand. Een Turbo, Turbo S of S2 brengt duidelijk meer op dan een 944 2.5.",
  ],
  kerncijfers: [
    ["Gebouwd", "163.302 (volgens Porsche)"],
    ["Bouwperiode", "1982 tot 1991"],
    ["Fabriek", "Neckarsulm (voormalige NSU-fabriek), motoren uit Zuffenhausen"],
    ["Carrosserie", "Coupé en cabriolet"],
    ["Motor", "Viercilinder lijnmotor voorin, versnellingsbak achterin"],
    ["Vermogen", "150 pk (2.5 met katalysator) tot 250 pk (Turbo S)"],
  ],
  historie: [
    {
      kop: "Van Le Mans naar de showroom",
      tekst: [
        "De 944 was na de 924 en de 928 het derde Porsche-model met transaxle-opbouw. De carrosserie was gebaseerd op die van de 924, maar met duidelijk bredere vormen; volgens Porsche was een brede 924 Carrera GT-prototype uit 1979 de inspiratie. Een gecamoufleerde 944 GTR eindigde in 1981 als zevende in de 24 uur van Le Mans.",
        "De 2,5 liter viercilinder ontwikkelde Porsche zelf, afgeleid van de V8 van de 928. Bij de introductie leverde hij 163 pk. Gebouwd werd de 944 in de voormalige NSU-fabriek van Audi in Neckarsulm.",
      ],
    },
    {
      kop: "Een direct succes",
      tekst: [
        "Volgens Porsche verkocht geen enkel model eerder zo snel en zo goed als de 944. In 1983, na het eerste verkoopjaar, nam de 944 ongeveer 51 procent van de totale Porsche-productie voor zijn rekening.",
        "Vanaf januari 1985 kreeg de 944 een eigen interieur met stoelen uit de 911, in plaats van het interieur van de 924. Vanaf modeljaar 1986 was er een versie met katalysator van 150 pk; vanaf modeljaar 1988 leverde de 2.5 160 pk. ABS was als optie leverbaar.",
      ],
    },
    {
      kop: "Turbo en Turbo S",
      tekst: [
        "In 1985 kwam de 944 Turbo met 220 pk. Volgens Porsche sprintte hij in 5,9 seconden naar 100 km/h, ongeveer drie seconden sneller dan de gewone 944. De Turbo S van 1988 had 250 pk en een topsnelheid van 261 km/h; volgens Porsche was dat destijds de snelste viercilinder-productieauto ter wereld.",
        "Van 1986 tot 1990 reed Porsche met de 944 Turbo een eigen raceklasse, de Turbo Cup. Daarvoor werden 192 raceauto's gebouwd, 272 kilo lichter dan de straatversie. De Turbo Cup werd daarna opgevolgd door de Carrera Cup.",
      ],
    },
    {
      kop: "944 S, S2 en Cabriolet",
      tekst: [
        "In modeljaar 1987 verscheen de 944 S, voor het eerst met vier kleppen per cilinder en 190 pk. In modeljaar 1989 kwam de 944 S2 met een 3,0 liter vierklepper van 211 pk. De S2 kreeg de carrosserie en de achterste diffusor van de Turbo, en vanaf modeljaar 1991 ook de achterspoiler.",
        "In 1989 kwam het eerste 944 Cabriolet, op basis van de S2. Tot 1991 bouwde Porsche er volgens eigen opgave 6.980. In 1991 volgde nog het Turbo Cabriolet, waarvan in één bouwjaar 528 exemplaren van de band liepen. In september 1991 presenteerde Porsche op de IAA de opvolger, de 968.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1976 tot 1988", titel: "Voorganger: 924", tekst: "De eerste transaxle-Porsche." },
    { jaar: "1981", titel: "Presentatie", tekst: "Wereldpremière op de IAA in september." },
    { jaar: "1982", titel: "944 2.5", tekst: "Verkoop van start, 163 pk." },
    { jaar: "1985", titel: "Nieuw interieur en Turbo", tekst: "Eigen interieur en de 944 Turbo met 220 pk." },
    { jaar: "1987", titel: "944 S", tekst: "Vier kleppen per cilinder, 190 pk." },
    { jaar: "1988", titel: "Turbo S", tekst: "250 pk en 261 km/h." },
    { jaar: "1989", titel: "S2 en Cabriolet", tekst: "3,0 liter met 211 pk." },
    { jaar: "1991", titel: "Opvolger: 968", tekst: "Einde productie 944." },
  ],
  carrosserie: [
    ["Coupé", "Met grote glazen achterklep; de meest gebouwde vorm."],
    ["Cabriolet", "Vanaf 1989 als S2, in 1991 ook als Turbo Cabriolet."],
  ],
  motoren: [
    { naam: "944 2.5", pk: "163", jaren: "modeljaar 1982 tot 1985", opmerking: "Met katalysator vanaf modeljaar 1986 150 pk, vanaf modeljaar 1988 160 pk." },
    { naam: "944 Turbo (2.5 turbo)", pk: "220", jaren: "vanaf 1985" },
    { naam: "944 S (2.5 vierklepper)", pk: "190", jaren: "modeljaar 1987 tot 1988" },
    { naam: "944 Turbo S (2.5 turbo)", pk: "250", jaren: "1988" },
    { naam: "944 2.7", pk: "165", jaren: "modeljaar 1989" },
    { naam: "944 S2 (3.0 vierklepper)", pk: "211", jaren: "modeljaar 1989 tot 1991" },
  ],
  facelifts: [
    { jaar: "1982 tot 1985", titel: "Eerste serie", tekst: "Interieur afgeleid van de 924." },
    { jaar: "vanaf januari 1985", titel: "Tweede serie", tekst: "Eigen interieur met stoelen uit de 911." },
    { jaar: "modeljaar 1989 tot 1991", titel: "S2", tekst: "Carrosserie en diffusor van de Turbo, vanaf modeljaar 1991 met achterspoiler." },
  ],
  actiemodellen: [
    { naam: "944 Turbo S", jaar: "1988", aantal: "1.000 (volgens Porsche)", tekst: "250 pk, topsnelheid 261 km/h." },
    { naam: "944 Turbo Cabriolet", jaar: "1991", aantal: "528", tekst: "Volgens Porsche destijds het snelste viercilindercabriolet ter wereld." },
    { naam: "944 Turbo Cup", jaar: "1986 tot 1990", aantal: "192", tekst: "Raceauto voor de Turbo Cup, 272 kilo lichter." },
  ],
  mijlpalen: [
    { jaar: "1981", titel: "Le Mans", tekst: "944 GTR zevende in de 24 uur." },
    { jaar: "1983", titel: "51 procent", tekst: "Aandeel van de 944 in de Porsche-productie." },
    { jaar: "1989", titel: "Cabriolet", tekst: "6.980 gebouwd tot 1991." },
    { jaar: "1991", titel: "Einde", tekst: "Na 163.302 exemplaren." },
  ],
  veilingen: [
    {
      datum: "10 januari 2022",
      auto: "944 Turbo uit 1989 in vrijwel nieuwstaat",
      bedrag: "€ 125.000", origineel: "$ 140.944",
      veiling: "Bring a Trailer",
      bron: "https://www.sportscarmarket.com/?p=779408",
    },
    {
      datum: "27 oktober 2024",
      auto: "944 Turbo S uit 1988 met 24.000 mijl",
      bedrag: "€ 69.800", origineel: "$ 75.500",
      veiling: "Bring a Trailer",
      bron: "https://www.classic.com/veh/1988-porsche-944-turbo-s-wp0aa2956jn151716-pEj0dN4",
    },
  ],
  autokopen: { pad: "/auto/porsche/944", momentopname: { aantal: 21, datum: "2026-12-01" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/Porsche_944_Frontansicht.jpg?width=1600",
        onderschrift: "Zwarte Porsche 944 S in Rheinbach",
        fotograaf: "Andreas Behn",
        fotograafUrl: "https://commons.wikimedia.org/wiki/User%3AAbehn",
        pagina: "https://commons.wikimedia.org/wiki/File:Porsche_944_Frontansicht.jpg",
        bron: "Wikimedia Commons",
        licentie: "CC BY-SA 3.0",
        licentieUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        titel: "Black Porsche 944 S frontview in Rheinbach, Germany (ook door de maker vrijgegeven als publiek domein)",
        gecontroleerd: "2026-12-22",
      },
      onderschrift: "Een rode Porsche 944 met uitgeklapte koplampen op een Nederlandse dijk",
      prompt:
        "1986 Porsche 944 coupe, guards red paint, pop-up headlights raised, telephone-dial alloy wheels, parked on a narrow dike road in the Dutch polder landscape with a windmill in the far distance, late afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een 944 coupé naast een 944 S2 Cabriolet",
      prompt:
        "a dark blue Porsche 944 coupe with large glass rear hatch next to a white Porsche 944 S2 cabriolet with the top down, parked on the cobblestones of an old Dutch harbour quay, soft overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De brede achterspatborden van een 944",
      prompt:
        "close-up detail of the flared rear wheel arch and taillight of a silver Porsche 944 Turbo, light rain droplets on the paint, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Porsche 944's zijn er gebouwd?", "Volgens Porsche 163.302, van 1982 tot 1991, alle uitvoeringen samen."],
    ["Wat is het verschil tussen de 944 S en de S2?", "De 944 S (modeljaar 1987 tot 1988) had een 2,5 liter vierklepper van 190 pk. De S2 (modeljaar 1989 tot 1991) had een 3,0 liter vierklepper van 211 pk en de carrosserie van de Turbo."],
    ["Waar is de 944 gebouwd?", "In de voormalige NSU-fabriek van Audi in Neckarsulm, met motoren uit Zuffenhausen."],
    ["Waar let een taxateur op bij een 944?", "Op de onderhoudshistorie (vooral distributie- en balansasriem), roest, de originaliteit van de uitvoering, bij een Turbo de staat van de turbo en of de papieren de uitvoering bevestigen."],
  ],
  bronnen: [
    { titel: "Porsche Newsroom: Porsche 944 (persmap Forever Young, Celebrating Transaxle)", url: "https://newsroom.porsche.com/en/press-kits/Forever-Young.-Celebrating-Transaxle/Porsche-944.html" },
    { titel: "Porsche Newsroom: de transaxle-tijd in vogelvlucht", url: "https://newsroom.porsche.com/christophorus/en/2026/418/transaxle-forever-young.html" },
    { titel: "Porsche: Everything you ever wanted to know about the Porsche 944", url: "https://www.porsche.com/stories/innovation/everything-about-the-porsche-944/" },
    { titel: "Porsche Classic: Porsche 944", url: "https://www.porsche.com/pap/accessoriesandservice/classic/models/944/944/" },
    { titel: "Porsche Museum: kroniek van de jaren tachtig", url: "https://presskit.porsche.de/museum/en/2019/topic/background-articles/the-porsche-chronicle-from-1931-2015/the-80s.html" },
    { titel: "Sports Car Market: 1989 Porsche 944 Turbo op Bring a Trailer", url: "https://www.sportscarmarket.com/?p=779408" },
    { titel: "Wikipedia: Porsche 944", url: "https://en.wikipedia.org/wiki/Porsche_944" },
    { titel: "Autokopen.nl: Porsche 944 te koop", url: "https://autokopen.nl/auto/porsche/944" },
  ],
};
