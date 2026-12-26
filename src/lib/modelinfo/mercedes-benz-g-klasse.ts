import type { ModelInfo } from "./types";

export const MERCEDES_G_KLASSE: ModelInfo = {
  sleutel: "mercedes-benz/g-klasse/w460-w463",
  weergave: "G-klasse W460/W463",
  bijgewerkt: "2026-11-29",
  kop: "Geschiedenis van de Mercedes-Benz G-klasse (W460 en W463)",
  intro: [
    "In februari 1979 presenteerde Mercedes-Benz het G-model, ontwikkeld samen met Steyr-Daimler-Puch en gebouwd in de Puch-fabriek in Graz. Van de eerste serie, de W460, werden voor particuliere klanten bijna 52.000 exemplaren gebouwd. In september 1989 volgde de luxere W463, die tot 2018 in productie bleef. In Oostenrijk, Zwitserland en de toenmalige Oostbloklanden werd de auto als Puch verkocht.",
    "De G werd bekend als pausmobiel, als winnaar van de rally Parijs-Dakar en later als AMG-model met V8 en V12. Voor de waarde tellen vooral de serie (W460 of W463), de motor, de carrosserie (open, kort of lang), roest, de originaliteit en de onderhoudshistorie. Bijzondere series zoals de 500 GE V8 en de G 63 AMG 6x6 brengen bij veilingen veel meer op dan een gewone G.",
  ],
  kerncijfers: [
    ["Gebouwd (W460, civiel)", "Bijna 52.000"],
    ["Bouwperiode", "W460 1979 tot 1992, W463 1989 tot 2018"],
    ["Fabriek", "Graz, Oostenrijk (Steyr-Daimler-Puch, later Magna Steyr)"],
    ["Carrosserie", "Open, stationwagen kort en lang, bestelwagen (alleen W460)"],
    ["Motoren", "Vier-, vijf- en zescilinder, V6, V8 en V12, benzine en diesel"],
    ["Vermogen", "72 pk (240 GD) tot 630 pk (G 650 Landaulet)"],
  ],
  historie: [
    {
      kop: "Een terreinwagen uit Graz",
      tekst: [
        "Daimler-Benz en Steyr-Daimler-Puch ontwikkelden het G-model samen. Puch breidde de fabriek in Graz-Thondorf uit voor de serieproductie. In eerste instantie liep de productie via Geländefahrzeug Gesellschaft (GFG), een gezamenlijke onderneming. In augustus 1981 stapte Daimler-Benz daaruit en sindsdien bouwt de Oostenrijkse partner de auto in opdracht.",
        "Bij de start waren er vier motoren en vijf carrosserievarianten op twee wielbases: een open versie (alleen kort) en een stationwagen en bestelwagen, kort of lang. De 240 GD had een 2,4 liter diesel van 72 pk, de 280 GE een zescilinder met injectie van 156 pk. De voorwielaandrijving werd bijgeschakeld; een middendifferentieel ontbrak.",
      ],
    },
    {
      kop: "Paus en Parijs-Dakar",
      tekst: [
        "Bij zijn bezoek aan Duitsland in november 1980 reed paus Johannes Paulus II voor het eerst in een pausmobiel op basis van de 230 G. In 1983 wonnen Jacky Ickx en acteur Claude Brasseur met een 280 GE de rally Parijs-Dakar, een jaar nadat ze daar vijfde waren geworden.",
        "Intussen werd de W460 verbeterd. In april 1982 verving de 230 GE met injectie de 230 G in Duitsland. Vanaf 1985 kreeg de hele serie twee differentieelsloten standaard. In oktober 1987 verving de 250 GD de 240 GD.",
      ],
    },
    {
      kop: "De W463: luxe en vaste vierwielaandrijving",
      tekst: [
        "In september 1989 kwam de herziene serie 463. Die kreeg permanente vierwielaandrijving met drie differentieelsloten en ABS, dat in het terrein uit te schakelen was. Het interieur kon in leer en hout worden uitgevoerd. De W460 bleef tot 1992 in het professionele programma; daarna nam de W461 die rol over.",
        "Vanaf september 1993 kwam de G vóór het getal en vervielen de E en D in de typenaam. De 500 GE V8 van 241 pk (1993 tot 1994) bleef onder de 450 stuks. In 1998 werd de G 500 met 296 pk het vaste topmodel en vanaf juli 1999 volgde de G 55 AMG met 354 pk.",
      ],
    },
    {
      kop: "Bijzondere series en het einde van de eerste W463",
      tekst: [
        "In 2013 presenteerde Mercedes-Benz de G 63 AMG 6x6 met drie assen en portaalassen, waarvan er tot 2015 ruim 100 werden gebouwd. Daarna volgden de G 500 4x4² en in 2017 de Mercedes-Maybach G 650 Landaulet met V12, beperkt tot 99 stuks.",
        "In mei 2018 begon in Graz de productie van de nieuwe G-klasse. Die kreeg opnieuw de aanduiding 463, maar is technisch grotendeels nieuw. In april 2023 rolde de 500.000ste G-klasse van de band.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1979 tot 1992", titel: "W460", tekst: "Eerste serie, met bijschakelbare vierwielaandrijving." },
    { jaar: "1989 tot 2018", titel: "W463", tekst: "Permanente vierwielaandrijving, ABS en luxer interieur." },
    { jaar: "1992 tot 2022", titel: "W461", tekst: "Eenvoudige werkversie voor leger, overheid en bedrijven." },
    { jaar: "2013 tot 2015", titel: "G 63 AMG 6x6", tekst: "Zeswielige pick-up, ruim 100 stuks." },
    { jaar: "2018", titel: "Nieuwe G-klasse", tekst: "Opvolger, opnieuw met aanduiding 463." },
  ],
  carrosserie: [
    ["Open (cabriolet)", "Op de korte wielbasis, bij de W460 en de W463."],
    ["Stationwagen kort", "Driedeurs, de meest herkenbare vorm."],
    ["Stationwagen lang", "Vijfdeurs. De G 500 lang was het best verkochte model van de W463 tot 2000."],
    ["Bestelwagen", "Kort of lang, alleen bij de W460."],
  ],
  motoren: [
    { naam: "240 GD (2,4 liter diesel)", pk: "72", jaren: "1979 tot 1987" },
    { naam: "300 GD (3,0 liter diesel)", pk: "80, vanaf september 1979 88", jaren: "vanaf 1979", opmerking: "Vijfcilinder. Met ruim 20.000 stuks de best verkochte W460." },
    { naam: "230 G (2,3 liter benzine)", pk: "90 of 102", jaren: "vanaf 1979", opmerking: "Vanaf 1986 109 pk." },
    { naam: "280 GE (2,8 liter benzine)", pk: "156", jaren: "vanaf 1979", opmerking: "Zescilinder met injectie." },
    { naam: "230 GE (2,3 liter benzine)", pk: "125", jaren: "vanaf 1982", opmerking: "Injectie; met katalysator 122 pk." },
    { naam: "250 GD (2,5 liter diesel)", pk: "84", jaren: "vanaf 1987", opmerking: "Vijfcilinder." },
    { naam: "300 GE (3,0 liter benzine, W463)", pk: "170", jaren: "vanaf 1989" },
    { naam: "350 GD Turbo (W463)", pk: "136", jaren: "vanaf 1992", opmerking: "Bijna 4.300 gebouwd." },
    { naam: "500 GE V8 (W463)", pk: "241", jaren: "1993 tot 1994", opmerking: "Minder dan 450 gebouwd." },
    { naam: "G 500 (5,0 liter V8)", pk: "296", jaren: "vanaf 1998" },
    { naam: "G 55 AMG (5,5 liter V8)", pk: "354", jaren: "vanaf 1999" },
  ],
  facelifts: [
    { jaar: "1979 tot 1989", titel: "W460", tekst: "Eenvoudig interieur, bijschakelbare voorwielaandrijving. Typenaam met het getal vooraan, zoals 280 GE of 300 GD." },
    { jaar: "1989 tot 1993", titel: "Eerste W463", tekst: "Permanente vierwielaandrijving, drie differentieelsloten, ABS en een luxer interieur. Typenaam nog als 300 GE of 350 GD." },
    { jaar: "vanaf september 1993", titel: "Nieuwe typenamen", tekst: "De G staat vooraan, zoals G 320 of G 500." },
  ],
  actiemodellen: [
    { naam: "230 GE Classic", jaar: "1989", aantal: "300", tekst: "Korte stationwagen in blauwzwart metallic, voor het tienjarig bestaan." },
    { naam: "500 GE V8", jaar: "1993 tot 1994", aantal: "minder dan 450", tekst: "De eerste G met V8, 241 pk." },
    { naam: "G 500 Classic", jaar: "1999", aantal: "400", tekst: "Voor het twintigjarig bestaan." },
    { naam: "G 63 AMG 6x6", jaar: "2013 tot 2015", aantal: "ruim 100", tekst: "Drie assen, portaalassen en een AMG V8." },
    { naam: "Mercedes-Maybach G 650 Landaulet", jaar: "2017", aantal: "99", tekst: "Open achtercompartiment, V12 van 630 pk en portaalassen." },
  ],
  mijlpalen: [
    { jaar: "1979", titel: "Presentatie", tekst: "In februari, met productiestart in Graz." },
    { jaar: "1980", titel: "Pausmobiel", tekst: "Op basis van de 230 G." },
    { jaar: "1983", titel: "Parijs-Dakar", tekst: "Winst voor Ickx en Brasseur in een 280 GE." },
    { jaar: "1989", titel: "W463", tekst: "Presentatie in september." },
    { jaar: "2018", titel: "Nieuwe generatie", tekst: "Productiestart in mei." },
    { jaar: "2023", titel: "500.000", tekst: "De 500.000ste G-klasse in april." },
  ],
  veilingen: [
    {
      datum: "30 november 2019",
      auto: "G 63 AMG 6x6 uit 2015 met minder dan 225 km",
      bedrag: "€ 681.000", origineel: "$ 748.750",
      veiling: "RM Sotheby's, Abu Dhabi",
      bron: "https://rmsothebys.com/auctions/ad19/lots/r0012-2015-mercedesbenz-g63-amg-66/",
    },
    {
      datum: "2024",
      auto: "500 GE 6.0 AMG uit 1993",
      bedrag: "€ 203.000", origineel: "$ 218.500",
      veiling: "RM Sotheby's, Dubai",
      bron: "https://rmsothebys.com/auctions/ds24/lots/r0012-1993-mercedesbenz-500-ge-60-amg/",
    },
  ],
  autokopen: { pad: "/auto/mercedes-benz/g-klasse?year_min=1979&year_max=2018", momentopname: { aantal: 181, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Grijze Mercedes-Benz G-klasse (W463) voor een gebouw",
        fotograaf: "Jack Ward",
        fotograafUrl: "https://unsplash.com/@jackward?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/gray-mercedes-benz-vehicle-beside-house-riP6dJ2FHXI?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Silver Mercedes-Benz G-Class on cobblestone street",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een korte 280 GE op een zandpad in de Veluwe",
      prompt:
        "1982 Mercedes-Benz 280 GE short wheelbase station wagon, cream white paint, black steel bumpers, spare wheel on the rear door, parked on a sandy forest track in the Dutch Veluwe with pine trees and heather, soft morning mist, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een open G, een korte en een lange stationwagen naast elkaar",
      prompt:
        "three classic Mercedes-Benz G-Class W460 off-roaders side by side: a short-wheelbase open cabriolet with soft top folded, a short three-door station wagon and a long five-door station wagon, in olive green, beige and red, parked on a gravel yard of a Dutch farm, overcast day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Koplamp, richtingaanwijzer en spatbord van een G",
      prompt:
        "close-up detail of the round headlamp, fender-mounted indicator and flat front fender of a classic Mercedes-Benz G-Class W460, dark blue paint with light mud spatter, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Wat is het verschil tussen de W460 en de W463?", "De W460 (1979 tot 1992) heeft bijschakelbare voorwielaandrijving en een eenvoudig interieur. De W463 (vanaf 1989) heeft permanente vierwielaandrijving met drie differentieelsloten, ABS en een luxer interieur met leer en hout als optie."],
    ["Hoeveel W460's zijn er gebouwd?", "Volgens Mercedes-Benz bijna 52.000 voor particuliere klanten. De 300 GD was met ruim 20.000 stuks het best verkochte model."],
    ["Waarom heet de G soms Puch?", "In Oostenrijk, Zwitserland en de toenmalige Oostbloklanden werd dezelfde auto als Puch verkocht. Hij werd gebouwd door Steyr-Daimler-Puch in Graz."],
    ["Waar let een taxateur op bij een G-klasse?", "Op roest aan chassis, dorpels, deuren en voorruitframe, de werking van de differentieelsloten, de originaliteit van motor en uitvoering, en of de papieren en het chassisnummer kloppen met de opgegeven versie."],
  ],
  bronnen: [
    { titel: "Mercedes-Benz Classic: serie 460 (1979 tot 1992)", url: "https://mercedes-benz-publicarchive.com/marsClassic/en/instance/ko/460-series-cross-country-vehicles-1979---1992.xhtml?oid=4740" },
    { titel: "Mercedes-Benz Classic: serie 463 (1989 tot 2000)", url: "https://mercedes-benz-publicarchive.com/marsClassic/en/instance/ko/463-series-cross-country-vehicles-1989---2000.xhtml?oid=4763" },
    { titel: "Mercedes-Benz: mijlpalen in de ontwikkeling", url: "https://ggb.mercedes-benz.com/en/success-stories/milestones-of-development" },
    { titel: "Mercedes-Benz: de 500.000ste G-klasse", url: "https://g-class.mercedes-benz.com/en/stories/spotlight-g/500000th-mercedes-benz-g-class.html" },
    { titel: "Mercedes-Benz: G 63 AMG 6x6", url: "https://g-class.mercedes-benz.com/en/stories/spotlight-g/Way-ahead-of-the-others.html" },
    { titel: "Mercedes-Benz: G 650 Landaulet", url: "https://g-class.mercedes-benz.com/en/stories/spotlight-g/mercedes-maybach-g650-landaulet.html" },
    { titel: "Motor1: 40 jaar Mercedes G", url: "https://de.motor1.com/news/305224/40-jahre-mercedes-g/" },
    { titel: "Zwischengas: 280 GE wint Parijs-Dakar 1983", url: "https://www.zwischengas.com/en/news/Im-Januar-1983-siegte-der-Mercedes-Benz-280-GE-bei-der-Rallye-Paris-Dakar.html" },
    { titel: "eMercedesBenz: geschiedenis van de G-klasse", url: "https://emercedesbenz.com/autos/mercedes-benz/g-class/history-of-the-g-class" },
    { titel: "Wikipedia: Mercedes-Benz G-Class", url: "https://en.wikipedia.org/wiki/Mercedes-Benz_G-Class" },
  ],
};
