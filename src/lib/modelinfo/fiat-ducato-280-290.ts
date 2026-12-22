import type { ModelInfo } from "./types";

export const FIAT_DUCATO_280_290: ModelInfo = {
  sleutel: "fiat/ducato/eerste-generatie",
  weergave: "Fiat Ducato (type 280/290)",
  bijgewerkt: "2026-12-16",
  kop: "Geschiedenis van de eerste Fiat Ducato",
  intro: [
    "De eerste Fiat Ducato kwam in 1981. Hij is het resultaat van een samenwerking tussen Fiat en PSA Peugeot Citroën; de ontwikkeling begon in 1978. In januari 1982 ging de productie van start in de nieuwe Sevel-fabriek in Val di Sangro, met 350 bestelwagens per dag.",
    "Vrijwel dezelfde auto werd ook verkocht als Citroën C25, Peugeot J5, Talbot Express en Alfa Romeo AR6. De eerste Ducato was al snel een geliefde basis voor campers, en dat is hij gebleven: rond twee derde van de Europese campers staat op een Ducato. Veel eerste Ducato's in Nederland zijn dan ook campers. Voor de waarde tellen vooral de opbouw, de motor en roest.",
  ],
  kerncijfers: [
    ["Bouwperiode", "1981 tot 1994 (type 280/290)"],
    ["Fabriek", "Sevel, Val di Sangro (Atessa, Italië)"],
    ["Zustermodellen", "Citroën C25, Peugeot J5, Talbot Express, Alfa Romeo AR6"],
    ["Korte uitvoering", "Fiat Talento"],
    ["Carrosserie", "Bestelwagen, minibus en pick-up"],
    ["Opvolger", "Tweede generatie Ducato (1993/1994)"],
  ],
  historie: [
    {
      kop: "Een Italiaans-Franse samenwerking",
      tekst: [
        "Sevel is een joint venture van Fiat en de Franse PSA-groep (Peugeot en Citroën) voor het ontwikkelen en bouwen van lichte bedrijfswagens. In de fabriek in Val di Sangro liepen de Ducato, de Citroën C25 en de Peugeot J5 van dezelfde band. Ze zijn grotendeels gelijk. Ook de Alfa Romeo AR6 en de Talbot Express waren varianten van dezelfde auto.",
        "In Italië verkocht Alfa Romeo de Ducato van april 1985 tot december 1989 als AR6. De korte uitvoering heette Fiat Talento.",
      ],
    },
    {
      kop: "Genoemd naar het laadvermogen",
      tekst: [
        "De uitvoeringen kregen een naam naar hun laadvermogen: Ducato 10 (1 ton), Ducato 13 (1,3 ton), Ducato 14 (1,4 ton) en Ducato Maxi 18 (1,8 ton). Er waren een bestelwagen, een minibus en een pick-up.",
      ],
    },
    {
      kop: "De basis voor campers",
      tekst: [
        "De eerste Ducato werd al snel een veelgebruikte basis voor campers, ook voor bekende opbouwers als Hymer. Die rol heeft de Ducato gehouden: rond twee derde van de campers in Europa staat op een Ducato.",
        "Voor de taxatie van een camper op een eerste Ducato tellen de opbouw en de staat van het woongedeelte minstens zo zwaar als de techniek van de bestelwagen zelf.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1978", titel: "Ontwikkeling begint", tekst: "Fiat en PSA werken samen." },
    { jaar: "1981", titel: "Introductie", tekst: "De eerste Ducato wordt gepresenteerd." },
    { jaar: "januari 1982", titel: "Productie in Val di Sangro", tekst: "350 bestelwagens per dag." },
    { jaar: "1985 tot 1989", titel: "Alfa Romeo AR6", tekst: "De Ducato onder Alfa-vlag in Italië." },
    { jaar: "1993/1994", titel: "Tweede generatie", tekst: "Opvolger, met de Peugeot Boxer en Citroën Jumper als zustermodellen." },
  ],
  carrosserie: [
    ["Bestelwagen", "Gesloten bestelwagen, ook als korte Fiat Talento."],
    ["Minibus", "Met ramen en zitplaatsen."],
    ["Pick-up", "Met open laadbak."],
    ["Campers", "Veel opbouwers gebruikten de Ducato als basis."],
  ],
  motoren: [
    { naam: "1.8 benzine", pk: "69", jaren: "eerste generatie" },
    { naam: "2.0 benzine", pk: "75 / 84", jaren: "eerste generatie" },
    { naam: "1.9 diesel", pk: "70", jaren: "eerste generatie" },
    { naam: "2.5 diesel", pk: "74", jaren: "eerste generatie" },
    { naam: "2.5 TD", pk: "95", jaren: "eerste generatie", opmerking: "Turbodiesel." },
  ],
  facelifts: [],
  actiemodellen: [
    { naam: "Alfa Romeo AR6", jaar: "1985 tot 1989", aantal: "onbekend", tekst: "De Ducato met Alfa Romeo-logo, alleen in Italië." },
  ],
  mijlpalen: [
    { jaar: "1982", titel: "350 per dag", tekst: "Start van de productie in Val di Sangro." },
  ],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/Fiat_Ducato_Turbo_D_front.JPG?width=1600",
        onderschrift: "Witte Fiat Ducato Turbo D van de eerste generatie",
        fotograaf: "Corvettec6r",
        fotograafUrl: "https://commons.wikimedia.org/wiki/User%3ACorvettec6r",
        pagina: "https://commons.wikimedia.org/wiki/File:Fiat_Ducato_Turbo_D_front.JPG",
        bron: "Wikimedia Commons",
        licentie: "Publiek domein",
        licentieUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
        titel: "Fiat Ducato Turbo D front",
        gecontroleerd: "2026-12-22",
      },
      onderschrift: "Een witte Fiat Ducato van de eerste generatie in een Nederlands dorp",
      prompt:
        "white 1988 Fiat Ducato first generation panel van parked in front of a small Dutch village bakery with brick facade, overcast daylight, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een camper op basis van de eerste Ducato op een camping",
      prompt:
        "1990 coachbuilt motorhome on a first generation Fiat Ducato base, cream and brown stripes, parked at a Dutch campsite near dunes, golden hour, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het dashboard van een eerste Fiat Ducato",
      prompt:
        "interior dashboard and steering wheel of a 1980s Fiat Ducato van, worn fabric seats, daylight, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Wat is het verschil tussen de Fiat Ducato, Citroën C25 en Peugeot J5?",
      "Vooral de naam en details. Ze werden in dezelfde Sevel-fabriek in Val di Sangro gebouwd en zijn grotendeels gelijk. Ook de Talbot Express en de Alfa Romeo AR6 zijn varianten van dezelfde auto.",
    ],
    [
      "Wat betekenen de getallen in Ducato 10, 13, 14 en Maxi 18?",
      "Ze staan voor het laadvermogen: 1 ton, 1,3 ton, 1,4 ton en 1,8 ton.",
    ],
    [
      "Hoe wordt een camper op een eerste Ducato getaxeerd?",
      "Naast de bestelwagen zelf (motor, roest, onderhoud) kijkt de taxateur naar de opbouw: merk en type, de staat van het woongedeelte, vocht en de inrichting. Bij een camper telt de opbouw vaak zwaarder dan de basis.",
    ],
  ],
  bronnen: [
    { titel: "Wikipedia: Fiat Ducato", url: "https://en.wikipedia.org/wiki/Fiat_Ducato" },
    { titel: "promobil: 40 Jahre Fiat Ducato", url: "https://www.promobil.de/fahrzeuge/fiat-ducato-frontantrieb-konzept/" },
    { titel: "Motor1: Alfa Romeo AR6/AR8, Ducato and Daily with Scudetto", url: "https://www.motor1.com/news/725743/alfa-romeo-ar6-ar8-history/" },
    { titel: "Stellantis Media: Happy 35th birthday Ducato", url: "https://www.media.stellantis.com/em-en/fiat-professional/press/happy-35th-birthday-ducato" },
    { titel: "Stellantis Media: samenwerking Fiat en PSA (Sevel Val di Sangro)", url: "https://www.media.stellantis.com/uk-en/fiat/press/co-operation-between-fiat-group-and-psa-peugeot-citro-n-in-the-light-commercial-vehicle-sector" },
    { titel: "Transitcenter: Fiat Ducato 1, data en specificaties", url: "https://www.transitcenter.ie/fiat-ducato-1-data-specification.php" },
    { titel: "Otoparts: Fiat Ducato (Talento) 1981-1994, motoren", url: "https://otoparts.nl/en/fiat/older-models/ducato-talento-1981-1994/g-20000377" },
    { titel: "Auto Bild: Fiat Ducato type 280/290 (1981-1994)", url: "https://www.autobild.de/marken-modelle/fiat/ducato/typ-280-290/" },
    { titel: "auto motor und sport: 45 Jahre Fiat Ducato", url: "https://www.auto-motor-und-sport.de/nutzfahrzeug/geburtstag-fuer-die-transporter-revolution-45-jahre-fiat-ducato/" },
  ],
};
