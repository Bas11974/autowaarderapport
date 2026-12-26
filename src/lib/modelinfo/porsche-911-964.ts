import type { ModelInfo } from "./types";

export const PORSCHE_911_964: ModelInfo = {
  sleutel: "porsche/911/964",
  weergave: "911 (964)",
  bijgewerkt: "2026-11-29",
  kop: "Geschiedenis van de Porsche 911 type 964",
  intro: [
    "Na zestien jaar G-model vernieuwde Porsche de 911 grondig. Bij de 964 was bijna 85 procent van de onderdelen nieuw, terwijl het silhouet vertrouwd bleef. De eerste versie was in augustus 1988 de Carrera 4 met vierwielaandrijving, een jaar later gevolgd door de Carrera 2. Tot 1994 bouwde Porsche 63.762 exemplaren.",
    "De 964 kreeg een 3,6 liter luchtgekoelde boxermotor van 250 pk, ABS, stuurbekrachtiging, schroefveren en een spoiler die bij snelheid uitschuift. Voor de waarde tellen vooral de uitvoering (Carrera 2 of 4, Coupé, Targa, Cabriolet, Turbo of RS), de staat van motor en carrosserie, de originaliteit en de onderhoudshistorie. Bijzondere versies als de Carrera RS en de RS 3.8 behoren inmiddels tot de duurste 911's.",
  ],
  kerncijfers: [
    ["Gebouwd", "63.762"],
    ["Bouwperiode", "1988 tot 1994"],
    ["Motor", "3,6 liter luchtgekoelde zescilinder boxer"],
    ["Vermogen", "250 pk (Carrera) tot 381 pk (Turbo S)"],
    ["Aandrijving", "Vierwiel (Carrera 4) of achterwiel (Carrera 2)"],
    ["Prijs bij introductie", "Carrera 4: 114.500 Duitse mark"],
  ],
  historie: [
    {
      kop: "Een nieuwe 911 onder een bekende vorm",
      tekst: [
        "Na zestien jaar vernieuwde Porsche de 911 ingrijpend. Bijna 85 procent van de onderdelen werd nieuw ontwikkeld. Vooraan kwamen MacPherson-veerpoten met schroefveren en achteraan een nieuwe wielophanging, in plaats van torsiestaven. Met een cw-waarde van 0,32 was het de meest aerodynamische 911 tot dan toe.",
        "De achterspoiler schuift boven 80 km/u uit voor meer neerwaartse druk en betere motorkoeling. ABS, stuurbekrachtiging, centrale vergrendeling en elektrisch verstelbare stoelen kwamen er standaard bij.",
      ],
    },
    {
      kop: "Carrera 4 en Carrera 2",
      tekst: [
        "In augustus 1988 kwam de Carrera 4 op de markt voor 114.500 Duitse mark. De elektronisch geregelde vierwielaandrijving was oorspronkelijk ontwikkeld voor de 959. Een jaar later volgde de Carrera 2 met achterwielaandrijving, vanaf 103.500 mark.",
        "De nieuwe 3,6 liter boxer leverde 250 pk en had dubbele ontsteking, klopregeling en een geregelde katalysator. Naast de Coupé waren er een Targa en een Cabriolet. Voor de Amerikaanse markt was de automatische Tiptronic belangrijk.",
      ],
    },
    {
      kop: "Turbo en RS",
      tekst: [
        "De 911 Turbo had eerst de 3,3 liter motor van de voorganger, met 320 pk. Begin 1993 kreeg hij een 3,6 liter turbomotor van 360 pk. De Turbo S had 381 pk.",
        "In maart 1991 presenteerde Porsche op de autosalon van Genève de Carrera RS, een lichtere Carrera 2 met 260 pk voor de Europese markt. Er werden er 2.282 gebouwd. In 1993 volgde de Carrera RS 3.8 met 300 pk, als basis voor de racende RSR 3.8. Van de RS 3.8 werden er 55 gebouwd.",
      ],
    },
    {
      kop: "Jubileum, Speedster en opvolger",
      tekst: [
        "Voor dertig jaar 911 bracht Porsche in 1993 de 911 Jubilee uit, beperkt tot 911 stuks: een Carrera 4 met de brede carrosserie en 17 inch velgen van de Turbo, maar zonder achtervleugel, in Viola Metallic met grijs leer. Datzelfde jaar volgde de Speedster op basis van de Carrera 2 Cabriolet, met een kortere voorruit en een dubbele bult achter de stoelen.",
        "In het najaar van 1993 kwam de opvolger, de 993. De Turbo en de Speedster bleven nog enkele maanden in 1994 in productie.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1973 tot 1989", titel: "Voorganger: G-model", tekst: "De 911 met torsiestaven en de 3,2 liter Carrera." },
    { jaar: "1988", titel: "Carrera 4", tekst: "Eerste 964, met vierwielaandrijving." },
    { jaar: "1989", titel: "Carrera 2, Targa en Cabriolet", tekst: "Achterwielaandrijving en nieuwe carrosserievormen." },
    { jaar: "1991", titel: "Carrera RS", tekst: "Lichtgewicht voor Europa, 260 pk." },
    { jaar: "1993", titel: "Turbo 3.6, RS 3.8, Jubilee en Speedster", tekst: "De bijzondere slotjaren." },
    { jaar: "1993 tot 1998", titel: "Opvolger: 993", tekst: "De laatste luchtgekoelde 911." },
  ],
  carrosserie: [
    ["Coupé", "De basis voor Carrera 2, Carrera 4, Turbo en RS."],
    ["Targa", "Leverbaar vanaf 1989."],
    ["Cabriolet", "Leverbaar vanaf 1989. Basis voor de Speedster."],
    ["Speedster", "1993, met kortere voorruit en dubbele bult achter de stoelen. 930 stuks, plus 15 met brede Turbo-carrosserie."],
  ],
  motoren: [
    { naam: "M64 (3,6 liter, Carrera 2 en 4)", pk: "250", jaren: "1988 tot 1994", opmerking: "Dubbele ontsteking en katalysator." },
    { naam: "Carrera RS (3,6 liter)", pk: "260", jaren: "1991 tot 1992" },
    { naam: "Turbo (3,3 liter)", pk: "320", jaren: "tot 1992" },
    { naam: "Turbo 3.6", pk: "360", jaren: "1993 tot 1994" },
    { naam: "Carrera RS 3.8", pk: "300", jaren: "1993" },
  ],
  facelifts: [
    { jaar: "1988 tot 1989", titel: "Alleen Carrera 4", tekst: "De eerste 964's zijn allemaal Carrera 4 Coupé." },
    { jaar: "vanaf 1989", titel: "Carrera 2, Targa en Cabriolet", tekst: "Breder aanbod. Vanaf 1990 met Tiptronic." },
    { jaar: "1993", titel: "Turbo met 3,6 liter", tekst: "De Turbo krijgt de 3,6 liter motor van 360 pk." },
  ],
  actiemodellen: [
    { naam: "Carrera RS", jaar: "1991 tot 1992", aantal: "2.282", tekst: "Lichtgewicht Carrera 2 met 260 pk, niet in de Verenigde Staten verkocht." },
    { naam: "Carrera RS 3.8", jaar: "1993", aantal: "55", tekst: "Brede carrosserie, vaste achtervleugel en 300 pk." },
    { naam: "911 Jubilee", jaar: "1993", aantal: "911", tekst: "Dertig jaar 911, in Viola Metallic." },
    { naam: "Speedster", jaar: "1993 tot 1994", aantal: "930 en 15", tekst: "Op basis van de Carrera 2 Cabriolet; 15 met Turbo-carrosserie." },
  ],
  mijlpalen: [
    { jaar: "1988", titel: "Introductie", tekst: "Carrera 4 in augustus." },
    { jaar: "1989", titel: "Carrera 2", tekst: "Met achterwielaandrijving." },
    { jaar: "1991", titel: "Carrera RS", tekst: "Presentatie in Genève." },
    { jaar: "1993", titel: "30 jaar 911", tekst: "911 Jubilee in 911 exemplaren." },
    { jaar: "1994", titel: "Einde", tekst: "Na 63.762 auto's." },
  ],
  veilingen: [
    {
      datum: "maart 2018",
      auto: "Carrera RS 3.8 uit 1993 met 6.825 km",
      bedrag: "€ 1.341.000", origineel: "$ 1.655.000",
      veiling: "RM Sotheby's, Amelia Island",
      bron: "https://rmsothebys.com/auctions/am18/lots/r0015-1993-porsche-911-carrera-rs-38/",
    },
    {
      datum: "2 december 2023",
      auto: "Turbo S Flachbau (X85) uit 1994 met 39 mijl",
      bedrag: "€ 1.345.000", origineel: "$ 1.462.500",
      veiling: "RM Sotheby's, The White Collection, Houston",
      bron: "https://www.classic.com/a/rm-sothebys-the-white-collection-2023-8pJa0aW/lots/1992-porsche-911-carrera-rs-4a95yg4",
    },
  ],
  autokopen: { pad: "/auto/porsche/911?year_min=1989&year_max=1994", momentopname: { aantal: 74, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1601465621041-643db9cc051d?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zwarte Porsche 911 van de generatie 964 onder een carport",
        fotograaf: "serjan midili",
        fotograafUrl: "https://unsplash.com/@s_midili?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/black-porsche-911-parked-in-garage-1O1v7Fe0Lto?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Black sports car on paved driveway",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode 964 Carrera 2 op een dijkweg",
      prompt:
        "1991 Porsche 911 Carrera 2 coupe type 964, guards red paint, body-coloured bumpers, Cup-style alloy wheels, parked on a narrow Dutch dike road with a river and grazing sheep, golden hour light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Coupé, een Targa en een Cabriolet van de 964 naast elkaar",
      prompt:
        "three Porsche 911 type 964 cars side by side: a silver coupe, a black Targa with roll bar and a dark blue cabriolet with the top down, parked on the cobblestone square of a small Dutch town, overcast spring day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De uitgeschoven spoiler en achterlichten",
      prompt:
        "close-up detail of the raised automatic rear spoiler and full-width rear light bar of a Porsche 911 type 964, white paint, light rain drops, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Porsche 964's zijn er gebouwd?", "Volgens Porsche 63.762, gebouwd van 1988 tot 1994."],
    ["Wat is het verschil tussen de Carrera 2 en de Carrera 4?", "De Carrera 4 heeft vierwielaandrijving, afgeleid van de 959, en was de eerste 964. De Carrera 2 met achterwielaandrijving kwam een jaar later en was goedkoper."],
    ["Wat is het verschil tussen de 964 en het G-model?", "Bij de 964 was bijna 85 procent van de onderdelen nieuw: een 3,6 liter motor, schroefveren in plaats van torsiestaven, ABS, stuurbekrachtiging en een uitschuifbare spoiler. Het silhouet bleef grotendeels gelijk."],
    ["Waar let een taxateur op bij een 964?", "Op de onderhoudshistorie van motor en koppeling, olielekkage, roest bij voorruit, dorpels en wielkasten, de originaliteit (motornummer, uitvoering, kleur) en bij een RS of Turbo of de papieren de uitvoering bevestigen."],
  ],
  bronnen: [
    { titel: "Porsche Newsroom: 3e generatie Porsche 911 (964), 1988 tot 1994", url: "https://newsroom.porsche.com/en/press-kits/60-Years-Porsche-911/3.-Generation-Porsche-911,-(964),-1988---1994.html" },
    { titel: "Porsche Newsroom: het type 964, een nieuwe start", url: "https://newsroom.porsche.com/en/history/porsche-911-seven-generations-part-3-type-964-16466.html" },
    { titel: "Porsche Newsroom: motoren van de 3e generatie", url: "https://pnr-prd2-pub1.newsroom.porsche.com/en/press-kits/60-Years-Porsche-911/3.-Generation---Motoren.html" },
    { titel: "Auto Bild: Porsche 911 Carrera RS (964)", url: "https://www.autobild.de/klassik/artikel/porsche-911-964-rs-klassiker-des-tages-14903791.html" },
    { titel: "RM Sotheby's: Carrera RS 3.8 (2018)", url: "https://rmsothebys.com/auctions/am18/lots/r0015-1993-porsche-911-carrera-rs-38/" },
    { titel: "Classic Motorsports: de 964-collectie bij RM Sotheby's", url: "https://classicmotorsports.com/articles/porsche-964-collection-breaking-million-dollar-mar" },
    { titel: "Wikipedia: Porsche 964", url: "https://en.wikipedia.org/wiki/Porsche_964" },
  ],
};
