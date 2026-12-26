import type { ModelInfo } from "./types";

export const VOLKSWAGEN_T3: ModelInfo = {
  sleutel: "volkswagen/transporter/t3",
  weergave: "Transporter T3",
  bijgewerkt: "2026-11-30",
  kop: "Geschiedenis van de Volkswagen Transporter T3",
  intro: [
    "In mei 1979 begon in Hannover de productie van de derde generatie Transporter, de T3. Hij was groter en ruimer dan de T2 en de laatste Volkswagen met een motor achterin. In Hannover werden er ongeveer 1,3 miljoen gebouwd. De Syncro met vierwielaandrijving liep tot 1992 in het Oostenrijkse Graz van de band en in Zuid-Afrika werd de T3 zelfs tot 2002 gebouwd.",
    "De T3 bestond als bestelwagen, pick-up, Kombi, Caravelle, Multivan en camper. Voor de waarde tellen vooral de uitvoering (vooral campers en Syncro's zijn gewild), roest, de motor, de originaliteit en de onderhoudshistorie.",
  ],
  kerncijfers: [
    ["Gebouwd in Hannover", "Ongeveer 1,3 miljoen"],
    ["Bouwperiode", "1979 tot 1992 in Europa, tot 2002 in Zuid-Afrika"],
    ["Fabrieken", "Hannover, Graz (Syncro) en Uitenhage (Zuid-Afrika)"],
    ["Carrosserie", "Bestelwagen, pick-up, Kombi, Caravelle, Multivan en camper"],
    ["Motor", "Achterin: luchtgekoeld, later watergekoelde boxer (Wasserboxer) en diesel"],
    ["Syncro", "Vierwielaandrijving vanaf 1985, gebouwd bij Steyr-Daimler-Puch in Graz"],
  ],
  historie: [
    {
      kop: "De laatste Volkswagen met de motor achterin",
      tekst: [
        "In mei 1979 begon de productie van de T3 in Hannover, als opvolger van de T2. De bus werd breder en langer en bood veel meer ruimte aan bestuurder en passagiers. Net als zijn voorgangers had hij de motor achterin; het was de laatste Volkswagen met die indeling.",
        "In het begin had de T3 nog luchtgekoelde motoren. Vanaf 1982 kwam een speciaal ontwikkelde watergekoelde boxermotor, de Wasserboxer, met een vermogen dat opliep van 60 via 78 naar 90 pk en later tot 112 pk. Daarnaast was er een diesel, ook met turbo. De turbodiesel van 70 pk werd populair.",
      ],
    },
    {
      kop: "Syncro: de eerste Volkswagen-bus met vierwielaandrijving",
      tekst: [
        "In 1985 ging de T3 Syncro in productie. Volkswagen werkte daarvoor samen met Steyr-Daimler-Puch, waar in Graz de eindmontage plaatsvond. De voor- en achteras waren verbonden via een viscokoppeling gevuld met siliconenolie.",
        "Tot 1992 liepen in Graz volgens Volkswagen 45.478 T3 Syncro's van de band. In 1985 kwamen ook katalysatoren en turbo's in het programma, en werden de California en de Caravelle populair.",
      ],
    },
    {
      kop: "Westfalia, Joker en California",
      tekst: [
        "Westfalia uit Gütersloh, al sinds de jaren vijftig partner van Volkswagen, bouwde de camperversies. De Joker had een klaptent of een hoog dak. Vanaf 1983 waren er vier versies: Joker, Sport Joker, Club Van en Club Joker. Vanaf 1985 was er ook een Joker Syncro.",
        "Vanaf 1988 bracht Volkswagen met de California een eigen camper op de markt, een naam die tot op vandaag bestaat.",
      ],
    },
    {
      kop: "Het einde in Europa en Zuid-Afrika",
      tekst: [
        "In 1990 kwam de opvolger, de T4. De T3 bleef daarnaast nog een tijd leverbaar, vooral als Syncro uit Graz, tot 1992.",
        "In Zuid-Afrika werd de T3 als Microbus voor de eigen markt nog tot 2002 gebouwd, tien jaar langer dan in Europa.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1967 tot 1979", titel: "Voorganger: T2", tekst: "In Hannover 2,14 miljoen gebouwd." },
    { jaar: "1979", titel: "T3", tekst: "Productiestart in mei in Hannover." },
    { jaar: "1982", titel: "Wasserboxer", tekst: "Watergekoelde boxermotor." },
    { jaar: "1985", titel: "Syncro", tekst: "Vierwielaandrijving, gebouwd in Graz." },
    { jaar: "1988", titel: "California", tekst: "Eigen camper van Volkswagen." },
    { jaar: "1990", titel: "Opvolger: T4", tekst: "Gebouwd tot 2003." },
    { jaar: "2002", titel: "Einde in Zuid-Afrika", tekst: "Laatste T3 van de band." },
  ],
  carrosserie: [
    ["Bestelwagen en pick-up", "De commerciële basisversies."],
    ["Kombi en Caravelle", "Personenvervoer, de Caravelle met luxere afwerking."],
    ["Multivan", "Multifunctionele uitvoering, onder meer als Blue Star en White Star (1988)."],
    ["Camper", "Westfalia Joker en vanaf 1988 de California."],
  ],
  motoren: [
    { naam: "Luchtgekoelde boxer", jaren: "1979 tot 1982" },
    { naam: "Wasserboxer (watergekoeld)", pk: "60 tot 112", jaren: "vanaf 1982", opmerking: "Vermogen steeg in de loop der jaren." },
    { naam: "Diesel en turbodiesel", pk: "70 (turbodiesel)", jaren: "tijdens de bouwperiode" },
  ],
  facelifts: [
    { jaar: "1979 tot 1985", titel: "Vroege T3", tekst: "Ronde koplampen en eenvoudige stalen bumpers." },
    { jaar: "vanaf 1985", titel: "Latere T3", tekst: "Katalysatoren, turbo's en vierwielaandrijving in het aanbod. De grille met vier rechthoekige koplampen verscheen eerst op de Joker." },
  ],
  actiemodellen: [
    { naam: "T3 Syncro", jaar: "1985 tot 1992", aantal: "45.478", tekst: "Vierwielaandrijving met viscokoppeling, eindmontage in Graz." },
    { naam: "Westfalia Joker", jaar: "vanaf 1979", aantal: "ruim 70.000", tekst: "Camper met klaptent of hoog dak." },
    { naam: "Multivan Blue Star en White Star", jaar: "1988", aantal: "onbekend", tekst: "Speciale series van de Multivan." },
  ],
  mijlpalen: [
    { jaar: "1979", titel: "Productiestart", tekst: "In mei in Hannover." },
    { jaar: "1985", titel: "Syncro", tekst: "Eerste Volkswagen-bus met vierwielaandrijving." },
    { jaar: "1985", titel: "Wereldrecord", tekst: "Een Syncro reed in 51 dagen rond de wereld (Guinness Book of Records)." },
    { jaar: "2002", titel: "Einde", tekst: "Laatste T3 in Zuid-Afrika." },
  ],
  veilingen: [
    {
      datum: "25 september 2022",
      auto: "Club Joker Syncro van Westfalia uit 1986 met 800 mijl",
      bedrag: "€ 57.300", origineel: "$ 55.500",
      veiling: "Bring a Trailer",
      bron: "https://classic.com/veh/1986-volkswagen-club-joker-3-syncro-westfalia-5-sp-nKJjz84",
    },
  ],
  autokopen: { pad: "/auto/volkswagen/transporter?year_min=1979&year_max=1992", momentopname: { aantal: 16, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1711743004487-1923cc61fc7d?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Blauwe Volkswagen T3 voor een flatgebouw",
        fotograaf: "Mathew Antony",
        fotograafUrl: "https://unsplash.com/@martuflex?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-blue-van-parked-in-front-of-a-building-dAHrCq_YyzA?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A blue van parked in front of a building",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een T3 Westfalia Joker op een Nederlandse camping in de duinen",
      prompt:
        "1986 Volkswagen T3 Westfalia Joker camper van, two-tone beige and white paint, pop-up roof raised, parked on a grassy campsite in Dutch dunes with marram grass, late summer evening light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een T3 bestelwagen, pick-up en Caravelle naast elkaar",
      prompt:
        "three Volkswagen T3 vans side by side: a white panel van, a red single-cab pickup and a silver Caravelle passenger van with rectangular headlights, parked in a yard of a Dutch farm with a brick barn, overcast day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Een T3 Syncro met hogere bodemvrijheid op een zandpad",
      prompt:
        "Volkswagen T3 Syncro van with raised ground clearance and 16-inch wheels, olive green paint, driving slowly on a muddy sand track through a Dutch heathland, light mist, editorial photography, 35mm, realistic, no people visible, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Volkswagen T3's zijn er gebouwd?", "In Hannover ongeveer 1,3 miljoen. Daarnaast werden er Syncro's in Graz gebouwd en liep de T3 in Zuid-Afrika tot 2002 van de band."],
    ["Wat is een T3 Syncro?", "De versie met vierwielaandrijving, vanaf 1985, ontwikkeld en gebouwd samen met Steyr-Daimler-Puch in Graz. Volgens Volkswagen werden er 45.478 gebouwd."],
    ["Wat is een Wasserboxer?", "De watergekoelde boxermotor die vanaf 1982 de luchtgekoelde motoren in de T3 verving."],
    ["Waar let een taxateur op bij een T3?", "Op roest aan bodem, dorpels, wielkasten en rond de ruiten, de staat van motor en koelsysteem, de originaliteit van de camperinrichting en bij een Syncro of de papieren de uitvoering bevestigen."],
  ],
  bronnen: [
    { titel: "Volkswagen Commercial Vehicles: 70 jaar Transporter", url: "https://www.volkswagen-vans.co.uk/en/about-us/van-life/uk-enjoys-70-years-of-transporter.html" },
    { titel: "Volkswagen Nutzfahrzeuge: 60 jaar in beweging, de derde generatie (persbericht)", url: "https://cdn.uc.assets.prezly.com/49915194-79a9-4936-934c-87aaa1b770bc/-/inline/no/" },
    { titel: "Motor16: 40 jaar Syncro (persbericht Volkswagen)", url: "https://www.motor16.com/tecnologia/vw-comerciales-40-aniversario-syncro/" },
    { titel: "Auto Bild: 30 jaar VW T3", url: "https://www.autobild.de/klassik/artikel/vw-bus-t3-limited-last-edition-1210362.html" },
    { titel: "Autohaus: 40 jaar VW Transporter T3", url: "https://www.autohaus.de/nachrichten/40-jahre-volkswagen-transporter-t3-brave-boxer-und-abenteuerlustige-wild-boys-2448459.html" },
    { titel: "auto motor und sport: 75 jaar VW Transporter", url: "https://www.auto-motor-und-sport.de/oldtimer/75-jahre-vw-transporter-bulli-geburtstag/" },
    { titel: "Wikipedia: Volkswagen Type 2 (T3)", url: "https://en.wikipedia.org/wiki/Volkswagen_Type_2_(T3)" },
    { titel: "Autokopen.nl: Volkswagen Transporter (1979 tot 1992) te koop", url: "https://autokopen.nl/auto/volkswagen/transporter?year_min=1979&year_max=1992" },
  ],
};
