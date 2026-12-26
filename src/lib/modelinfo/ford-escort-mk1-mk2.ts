import type { ModelInfo } from "./types";

export const FORD_ESCORT_MK1_MK2: ModelInfo = {
  sleutel: "ford/escort/mk1-mk2",
  weergave: "klassieke Ford Escort",
  bijgewerkt: "2026-12-02",
  kop: "Geschiedenis van de Ford Escort Mk1 en Mk2",
  intro: [
    "In januari 1968 bracht Ford in Engeland de Escort op de markt, als opvolger van de Anglia. Van de eerste generatie (Mk1) werden volgens Auto motor und sport ongeveer 2,14 miljoen exemplaren gebouwd. Begin 1975 volgde de Mk2, die tot 1980 in productie bleef. Beide hebben een motor voorin en achterwielaandrijving.",
    "De Escort is vooral bekend door de rallysport en de sportieve versies van Ford Advanced Vehicle Operations (AVO), zoals de Twin Cam, RS1600, Mexico, RS2000 en RS1800. Voor de waarde tellen vooral de uitvoering, de echtheid van een RS of Mexico, roest en de originaliteit. Een echte RS1800 of RS1600 brengt een veelvoud op van een gewone Escort.",
  ],
  kerncijfers: [
    ["Gebouwd (Mk1)", "Ongeveer 2,14 miljoen (volgens Auto motor und sport)"],
    ["Bouwperiode", "Mk1: 1968 tot 1974/1975, Mk2: 1975 tot 1980"],
    ["Fabrieken", "Onder meer Halewood (Engeland), Genk (België) en Saarlouis (Duitsland)"],
    ["Aandrijving", "Motor voorin, achterwielaandrijving"],
    ["Carrosserie", "Twee- en vierdeurs sedan, stationwagen en bestelwagen"],
    ["Vermogen", "40 pk (1.1) tot 115 pk (RS1800)"],
  ],
  historie: [
    {
      kop: "De Mk1 en de 'Hundeknochen'",
      tekst: [
        "De eerste Escort kwam in januari 1968 in Engeland op de markt; in Duitsland begon de verkoop in september 1968. Voor de linksgestuurde landen werd hij eerst in Genk gebouwd en later ook in Saarlouis. In Duitsland kreeg hij de bijnaam 'Hundeknochen' (hondenbot), naar de vorm van de grille.",
        "De basisversie had een 1,1 liter motor van 40 pk; de 1300 GT leverde 64 pk, vanaf september 1970 72 pk. De Engelse fabrieken bouwden 1.297.308 exemplaren, Ford Duitsland 848.388.",
      ],
    },
    {
      kop: "AVO: Twin Cam, RS1600 en Mexico",
      tekst: [
        "De snelle Escorts kwamen van Ford Advanced Vehicle Operations (AVO) in de fabriek in Aveley in Essex. Na de Twin Cam volgde in 1970 de RS1600 met de door Cosworth ontwikkelde BDA-motor. In 1970 reden Hannu Mikkola en Gunnar Palm de rally van Londen naar Mexico; daarnaar werd de Escort Mexico genoemd, met een eenvoudiger 1,6 liter Kent-motor.",
        "In juli 1973 kwam de RS2000 met een 2,0 liter Pinto-motor van 100 pk, voor 10.400 Mark. De eerste 2.000 kwamen vanaf mei 1973 uit Engeland, de rest vanaf september 1973 uit Saarlouis. Volgens Auto motor und sport werden er tot eind 1974 ongeveer 5.200 gebouwd.",
      ],
    },
    {
      kop: "De Mk2",
      tekst: [
        "De Mk2 verscheen in januari 1975 en was vooral een nieuwe carrosserie op de techniek van de Mk1, met strakkere lijnen en grotere ruiten. Ford ontwikkelde hem in Keulen. In april 1975 was de Escort volgens Auto motor und sport de best verkochte auto van Europa.",
        "Er waren motoren van 1,3 liter (Sport, 70 pk) en 1,6 liter (84 pk). De RS2000 werd in maart 1975 in Genève gepresenteerd, met een kunststof neus, 110 pk en een topsnelheid van 180 km/h. Hij werd in Saarlouis gebouwd. Daarnaast was er de RS Mexico met een 1,6 liter van 95 pk.",
      ],
    },
    {
      kop: "RS1800 en de wereldtitel",
      tekst: [
        "De RS1800 werd gebouwd van maart 1975 tot september 1977, met een BDA-motor van 1.834 cc en 115 pk. De eerste auto's waren omgebouwde Escort 1600 Sports, latere exemplaren omgebouwde RS Mexico's uit Saarlouis. Volgens Auto motor und sport bouwde de fabriek er ongeveer 100.",
        "In 1979 won Björn Waldegård met een Escort RS1800 het eerste wereldkampioenschap rally voor rijders, met één punt voorsprong op Hannu Mikkola. Ford won dat jaar ook de merkentitel. In 1980 werd de Mk2 opgevolgd door de Escort Mk3 met voorwielaandrijving.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "tot 1968", titel: "Voorganger: Ford Anglia", tekst: "De Escort verving de Anglia." },
    { jaar: "1968", titel: "Escort Mk1", tekst: "Introductie in januari." },
    { jaar: "1970", titel: "RS1600 en Mexico", tekst: "BDA-motor en de Mexico." },
    { jaar: "1973", titel: "RS2000", tekst: "2,0 liter Pinto-motor." },
    { jaar: "1975", titel: "Escort Mk2", tekst: "Nieuwe carrosserie, RS2000 en RS1800." },
    { jaar: "1979", titel: "Wereldtitel", tekst: "Waldegård wereldkampioen rally." },
    { jaar: "1980", titel: "Opvolger: Escort Mk3", tekst: "Met voorwielaandrijving." },
  ],
  carrosserie: [
    ["Tweedeurs sedan", "De basis voor alle RS-modellen en de Mexico."],
    ["Vierdeurs sedan", "De gezinsversie."],
    ["Stationwagen en bestelwagen", "Ook als Escort Van."],
  ],
  motoren: [
    { naam: "Mk1 1.1", pk: "40", jaren: "vanaf 1968" },
    { naam: "Mk1 1300 GT", pk: "64, vanaf september 1970 72", jaren: "1968 tot 1974" },
    { naam: "Mk1 RS2000 (2.0 Pinto)", pk: "100", jaren: "1973 tot 1974" },
    { naam: "Mk2 1.3 Sport", pk: "70", jaren: "1975 tot 1980" },
    { naam: "Mk2 RS2000 (2.0 Pinto)", pk: "110", jaren: "vanaf 1975" },
    { naam: "Mk2 RS1800 (BDA)", cc: 1834, pk: "115", jaren: "1975 tot 1977" },
  ],
  facelifts: [
    { jaar: "1968 tot 1974/1975", titel: "Mk1", tekst: "Ronde vormen en de 'hondenbot'-grille." },
    { jaar: "1975 tot 1980", titel: "Mk2", tekst: "Strakkere, hoekige carrosserie met grotere ruiten." },
    { jaar: "Mk2 RS2000", titel: "Kunststof neus", tekst: "Schuine neus met vier koplampen." },
  ],
  actiemodellen: [
    { naam: "Escort Mexico (Mk1)", jaar: "1970 tot 1975", aantal: "10.352 (volgens Classics World)", tekst: "Genoemd naar de rally Londen-Mexico van 1970." },
    { naam: "RS2000 (Mk1)", jaar: "1973 tot 1974", aantal: "ongeveer 5.200", tekst: "2,0 liter Pinto-motor, 100 pk." },
    { naam: "RS1800 (Mk2)", jaar: "1975 tot 1977", aantal: "ongeveer 100 af fabriek", tekst: "Homologatiemodel met BDA-motor." },
  ],
  mijlpalen: [
    { jaar: "1970", titel: "Londen-Mexico", tekst: "Mikkola en Palm, basis van de naam Mexico." },
    { jaar: "1975", titel: "Best verkocht", tekst: "In april de best verkochte auto van Europa." },
    { jaar: "1979", titel: "Wereldtitel", tekst: "Rijders- en merkentitel." },
    { jaar: "1980", titel: "Einde", tekst: "Opgevolgd door de Mk3." },
  ],
  veilingen: [
    {
      datum: "19 juli 2025",
      auto: "RS1800 uit 1976, voormalige persauto van Ford",
      bedrag: "€ 320.000", origineel: "£ 276.848",
      veiling: "Historics, Windsorview Lakes",
      bron: "https://www.octane-magazine.com/news/mk2-ford-escort-rs1800-sells-for-world-record-276848-at-auction/",
    },
    {
      datum: "24 augustus 2024",
      auto: "RS2000 automaat uit 1976, de eigen auto van Henry Ford II",
      bedrag: "€ 69.700", origineel: "£ 59.063",
      veiling: "Iconic Auctioneers, Silverstone",
      bron: "https://iconicauctioneers.com/1976-ford-escort-rs2000-rec13232-5-silverston-0824",
    },
  ],
  autokopen: { pad: "/auto/ford/escort?year_min=1968&year_max=1980", momentopname: { aantal: 8, datum: "2026-12-02" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1686078837019-51b9a998ca7f?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Gele Ford Escort van de eerste generatie voor een bakstenen gebouw",
        fotograaf: "Eric Zimmermann",
        fotograafUrl: "https://unsplash.com/@earicsn?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-yellow-car-parked-in-front-of-a-building-1E2c5MdgjtI?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A yellow car parked in front of a building",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een witte Escort Mk2 RS2000 op een Nederlandse bosweg",
      prompt:
        "1977 Ford Escort Mk2 RS2000 two-door, white paint, sloping polyurethane nose with four round headlights, black rear spoiler, four-spoke alloy wheels, parked on a gravel forest road in the Dutch Achterhoek with tall oak trees, late afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Escort Mk1 naast een Escort Mk2",
      prompt:
        "a 1972 Ford Escort Mk1 two-door in light blue with rounded coke-bottle body and dog-bone grille next to a 1978 Ford Escort Mk2 four-door in mustard yellow with square lines, parked in front of a 1970s Dutch petrol station, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De hondenbot-grille van een Escort Mk1",
      prompt:
        "close-up detail of the chrome dog-bone shaped grille and round headlights of a Ford Escort Mk1, orange paint with light rain droplets, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Ford Escorts Mk1 zijn er gebouwd?", "Volgens Auto motor und sport ongeveer 2,14 miljoen: 1.297.308 in Engeland en 848.388 bij Ford Duitsland."],
    ["Waarom heet de Escort Mexico zo?", "Naar de rally van Londen naar Mexico in 1970, die Hannu Mikkola en Gunnar Palm reden met een Escort."],
    ["Wat is het verschil tussen een RS1800 en een RS2000 Mk2?", "De RS1800 (1975 tot 1977) had een BDA-motor van 115 pk en werd in zeer kleine aantallen gebouwd. De RS2000 had een 2,0 liter Pinto-motor van 110 pk, een kunststof neus en werd in Saarlouis in serie gebouwd."],
    ["Waar let een taxateur op bij een klassieke Escort?", "Vooral op de echtheid van een RS of Mexico (chassisnummer en documentatie), roest, ombouwen en de originaliteit van motor en carrosserie."],
  ],
  bronnen: [
    { titel: "Auto motor und sport: Ford Escort Mk1 tot Mk3", url: "https://www.auto-motor-und-sport.de/oldtimer/ford-escort-mk1-mk2-mk3-1968-1998/" },
    { titel: "Hagerty: 40 jaar Escort RS1800", url: "https://www.hagerty.co.uk/articles/40-years-of-the-mark-2-escort-rs1800-1975-2015" },
    { titel: "RS Owners Club: Escort Mk2 RS1800", url: "https://www.rsownersclub.co.uk/?p=59" },
    { titel: "Classic & Sports Car: 50 jaar Escort Mk2", url: "https://www.classicandsportscar.com/node/68700" },
    { titel: "Classics World: Escort Mexico", url: "https://www.pressreader.com/australia/classics-world/20240415/282746296731909" },
    { titel: "Octane: Escort RS1800 verkocht voor £ 276.848", url: "https://www.octane-magazine.com/news/mk2-ford-escort-rs1800-sells-for-world-record-276848-at-auction/" },
    { titel: "Wikipedia: Ford Escort (Europe)", url: "https://en.wikipedia.org/wiki/Ford_Escort_(Europe)" },
    { titel: "Autokopen.nl: Ford Escort (1968 tot 1980) te koop", url: "https://autokopen.nl/auto/ford/escort?year_min=1968&year_max=1980" },
  ],
};
