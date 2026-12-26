import type { ModelInfo } from "./types";

export const PORSCHE_911_993: ModelInfo = {
  sleutel: "porsche/911/993",
  weergave: "911 (993)",
  bijgewerkt: "2026-11-29",
  kop: "Geschiedenis van de Porsche 911 type 993",
  intro: [
    "De 993 is de vierde generatie van de 911 en de laatste met een luchtgekoelde boxermotor. Porsche presenteerde hem op de IAA in Frankfurt en bouwde van 1993 tot 1998 in totaal 68.881 exemplaren. Op 31 maart 1998 rolde de laatste van de band, vier dagen na het overlijden van Ferry Porsche.",
    "Porsche investeerde ongeveer 400 miljoen Duitse mark en vier jaar ontwikkelwerk in de auto. Nieuw waren onder meer de multilink-achteras en geïntegreerde bumpers. Voor de waarde tellen vooral de uitvoering (Carrera, Carrera 4, Targa, Cabriolet, Carrera S of 4S, Turbo, RS of GT2), de onderhoudshistorie, de originaliteit en de kilometerstand.",
  ],
  kerncijfers: [
    ["Gebouwd", "68.881"],
    ["Bouwperiode", "1993 tot 1998"],
    ["Motor", "3,6 en 3,8 liter luchtgekoelde zescilinder boxer"],
    ["Vermogen", "272 pk (Carrera, eerste versie) tot 450 pk (Turbo S en GT2)"],
    ["Carrosserie", "Coupé, Cabriolet en Targa"],
    ["Prijs bij introductie", "911 Carrera Coupé modeljaar 1994: 125.760 Duitse mark"],
  ],
  historie: [
    {
      kop: "De laatste luchtgekoelde 911",
      tekst: [
        "Toen de 993 in 1993 in productie ging, wisten maar weinig liefhebbers dat dit de laatste 911 met luchtkoeling zou zijn. De vormgeving kreeg een samenspel van holle en bolle vlakken en bumpers die in de carrosserie opgaan.",
        "Porsche bood de 993 eerst aan als Coupé en Cabriolet. De Carrera 4 met vierwielaandrijving kwam vanaf modeljaar 1995. Later volgde de Targa met een groot glazen dak.",
      ],
    },
    {
      kop: "Nieuwe achteras en meer vermogen",
      tekst: [
        "De nieuwe LSA multilink-achteras was licht en stabiel en verbeterde zowel het weggedrag als het comfort. De 3,6 liter boxer kreeg hydraulische klepstoters en leverde eerst 272 pk, tegen 250 pk bij de voorganger.",
        "Vanaf modeljaar 1996 kreeg de 3,6 liter het VarioRam-inlaatsysteem, dat de lengte van het inlaatspruitstuk aanpast voor meer koppel. Het vermogen steeg naar 285 pk. Porsche Exclusive bood een 3,8 liter met 285 pk aan en vanaf modeljaar 1996 met 300 pk.",
      ],
    },
    {
      kop: "Turbo met twee turbo's",
      tekst: [
        "Vanaf het voorjaar van 1995 kreeg de 911 Turbo twee turbo's en standaard vierwielaandrijving. Hij leverde 408 pk, sprintte in 4,5 seconden naar 100 km/u en haalde 290 km/u. Volgens Porsche had de 3,6 liter biturbo dat jaar de laagste uitstoot van alle seriemotoren, mede door het nieuwe OBD II-systeem.",
        "In modeljaar 1998 bood Porsche Exclusive de Turbo S met 450 pk aan. Binnen de 993-generatie waren er vier Turbo-varianten tussen 408 en 450 pk.",
      ],
    },
    {
      kop: "RS, GT2 en de brede Carrera's",
      tekst: [
        "Voor weg en circuit ontwikkelde Porsche de 911 Carrera RS en de 911 GT2. De RS had een 3,8 liter van 300 pk en was ongeveer 100 kilo lichter dan een Carrera. De GT2 kreeg de carrosserie van de Turbo met grote spoilers, maar achterwielaandrijving en tot 450 pk, en was beperkt tot 100 exemplaren.",
        "In modeljaar 1996 volgde de Carrera 4S en in 1997 de Carrera S. Beide combineerden de brede carrosserie en het onderstel van de Turbo met de atmosferische motor, zonder turbo en zonder achtervleugel. Met de 996 begon daarna het tijdperk van de watergekoelde 911.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1988 tot 1994", titel: "Voorganger: 964", tekst: "3,6 liter, Carrera 2 en Carrera 4." },
    { jaar: "1993", titel: "911 Carrera (993)", tekst: "Coupé en Cabriolet, 272 pk." },
    { jaar: "1995", titel: "Carrera 4 en Turbo", tekst: "Vierwielaandrijving en biturbo met 408 pk." },
    { jaar: "1996", titel: "VarioRam, Targa en Carrera 4S", tekst: "285 pk voor de Carrera." },
    { jaar: "1997 tot 1998", titel: "Carrera S en Turbo S", tekst: "Brede Carrera met achterwielaandrijving en Turbo met 450 pk." },
    { jaar: "na 1998", titel: "Opvolger: 996", tekst: "De eerste watergekoelde 911." },
  ],
  carrosserie: [
    ["Coupé", "Basis voor Carrera, Carrera 4, Carrera S en 4S, Turbo, RS en GT2."],
    ["Cabriolet", "Vanaf de introductie leverbaar."],
    ["Targa", "Later toegevoegd, met een groot glazen dak."],
    ["Brede carrosserie", "Bij Turbo, GT2, Carrera 4S en Carrera S."],
  ],
  motoren: [
    { naam: "Carrera (3,6 liter)", pk: "272", jaren: "1993 tot 1995" },
    { naam: "Carrera met VarioRam (3,6 liter)", pk: "285", jaren: "1995 tot 1998" },
    { naam: "Porsche Exclusive (3,8 liter)", pk: "285, vanaf modeljaar 1996 300", jaren: "vanaf modeljaar 1994" },
    { naam: "Carrera RS (3,8 liter)", pk: "300", jaren: "993-generatie" },
    { naam: "Turbo (3,6 liter biturbo)", pk: "408", jaren: "1995 tot 1998" },
    { naam: "Turbo S (3,6 liter biturbo)", pk: "450", jaren: "modeljaar 1998" },
    { naam: "GT2 (3,6 liter biturbo)", pk: "tot 450", jaren: "993-generatie" },
  ],
  facelifts: [
    { jaar: "1993 tot 1995", titel: "Eerste versie", tekst: "Carrera met 272 pk, Coupé en Cabriolet. Vanaf modeljaar 1995 ook Carrera 4." },
    { jaar: "vanaf modeljaar 1996", titel: "VarioRam", tekst: "285 pk. Nieuwe Targa met glazen dak en de Carrera 4S met brede carrosserie." },
    { jaar: "1997 tot 1998", titel: "Carrera S en Turbo S", tekst: "Carrera S met achterwielaandrijving en brede carrosserie; Turbo S met 450 pk in modeljaar 1998." },
  ],
  actiemodellen: [
    { naam: "911 GT2", jaar: "993-generatie", aantal: "100", tekst: "Turbo-carrosserie met grote spoilers, achterwielaandrijving en tot 450 pk." },
    { naam: "911 Carrera RS", jaar: "993-generatie", aantal: "onbekend", tekst: "3,8 liter met 300 pk, ongeveer 100 kilo lichter dan een Carrera." },
    { naam: "911 Turbo S", jaar: "modeljaar 1998", aantal: "onbekend", tekst: "Door Porsche Exclusive gebouwd, 450 pk." },
  ],
  mijlpalen: [
    { jaar: "1993", titel: "Productiestart", tekst: "Na de presentatie op de IAA in Frankfurt." },
    { jaar: "1995", titel: "Turbo", tekst: "Eerste 911 Turbo met twee turbo's." },
    { jaar: "1996", titel: "VarioRam", tekst: "285 pk voor de Carrera." },
    { jaar: "1998", titel: "Einde luchtkoeling", tekst: "Laatste 993 op 31 maart, na 68.881 auto's." },
  ],
  veilingen: [
    {
      datum: "2016",
      auto: "911 GT2 uit 1995",
      bedrag: "€ 2.224.000", origineel: "$ 2.476.320 (£ 1.848.000)",
      veiling: "RM Sotheby's, Londen",
      bron: "https://www.hagerty.com/media/?p=8236",
    },
    {
      datum: "mei 2024",
      auto: "911 GT2 Clubsport uit 1996",
      bedrag: "€ 1.858.000", origineel: "$ 2.012.500",
      veiling: "RM Sotheby's, Monaco",
      bron: "https://rmsothebys.com/auctions/mo24/lots/r0001-1996-porsche-911-gt2-clubsport/",
    },
  ],
  autokopen: { pad: "/auto/porsche/911?year_min=1994&year_max=1998", momentopname: { aantal: 61, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1774740768897-6a0b09dd05bb?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zilveren Porsche 911 van de generatie 993 op de weg",
        fotograaf: "Chandler Cruttenden",
        fotograafUrl: "https://unsplash.com/@chanphoto?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-silver-porsche-911-drives-on-a-road-efal-tX0klo?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A silver porsche 911 drives on a road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een zilvergrijze 993 Carrera bij een Nederlandse duinovergang",
      prompt:
        "1996 Porsche 911 Carrera coupe type 993, polar silver paint, five-spoke alloy wheels, parked at a quiet Dutch dune parking area with marram grass and a wooden beach path, soft late afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een 993 Coupé, Cabriolet en Targa naast elkaar",
      prompt:
        "three Porsche 911 type 993 cars side by side: a black coupe, a dark green cabriolet with the top down and a red Targa with a large glass roof, parked in front of a Dutch canal house row, early morning light after rain, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Koplamp en voorspatbord van een 993",
      prompt:
        "close-up detail of the sloping ellipsoid headlamp and curved front fender of a Porsche 911 type 993, midnight blue paint with reflections of trees, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Porsche 993's zijn er gebouwd?", "Volgens Porsche 68.881, gebouwd van 1993 tot 1998."],
    ["Is de 993 de laatste luchtgekoelde 911?", "Ja. Na de 993 kwam de 996 met watergekoelde motor. De laatste 993 rolde op 31 maart 1998 van de band."],
    ["Wat is het verschil tussen de Carrera 4S en de Turbo?", "De Carrera 4S (vanaf modeljaar 1996) heeft de brede carrosserie en het onderstel van de Turbo, maar een atmosferische motor en geen vaste achtervleugel. De Turbo heeft twee turbo's en 408 pk."],
    ["Waar let een taxateur op bij een 993?", "Op de onderhoudshistorie, olielekkage, de staat van de motor, roest en schade aan de carrosserie, de originaliteit van motor en uitvoering en bij een Turbo, RS of GT2 of de papieren de uitvoering bevestigen."],
  ],
  bronnen: [
    { titel: "Porsche Newsroom: 30 jaar 911 Carrera van de generatie 993", url: "https://newsroom.porsche.com/en/press-kits/60-Years-Porsche-911/30-Jahre-911-Carrera-der-Generation-993-–-Der-letzte-seiner-Art.html" },
    { titel: "Porsche Newsroom: 4e generatie Porsche 911 (993), 1993 tot 1998", url: "https://newsroom.porsche.com/en/press-kits/60-Years-Porsche-911/4.-Generation-Porsche-911,-(993),-1993-1998.html" },
    { titel: "Porsche Newsroom: de 993, hoogtepunt van de luchtgekoelde tijd", url: "https://download.newsroom.porsche.com/dam/jcr:5893b8b3-e053-409d-bac8-cbb15a5cc107/PI20181124e%20The%20generations%20of%20the%20911_type%20993.pdf" },
    { titel: "Motor1: de laatste luchtgekoelde 911 wordt 30", url: "https://de.motor1.com/news/679225/porsche-911-993-30jahre-historie/" },
    { titel: "Hagerty: verkopen bij de Porsche 70th Anniversary Auction", url: "https://www.hagerty.com/media/?p=8236" },
    { titel: "RM Sotheby's: 911 GT2 Clubsport (2024)", url: "https://rmsothebys.com/auctions/mo24/lots/r0001-1996-porsche-911-gt2-clubsport/" },
    { titel: "Wikipedia: Porsche 993", url: "https://en.wikipedia.org/wiki/Porsche_993" },
  ],
};
