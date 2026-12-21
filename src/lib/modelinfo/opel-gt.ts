import type { ModelInfo } from "./types";

export const OPEL_GT: ModelInfo = {
  sleutel: "opel/gt",
  weergave: "Opel GT",
  bijgewerkt: "2026-12-02",
  kop: "Geschiedenis van de Opel GT",
  intro: [
    "De Opel GT werd van 1968 tot 1973 gebouwd en is bekend van de reclameslogan 'Nur Fliegen ist schöner' (alleen vliegen is mooier). De tweezitter met klapkoplampen begon als studiemodel op de IAA van 1965 en werd daarna in productie genomen. Volgens Opel werden er in vijf jaar 103.463 verkocht.",
    "Technisch was de GT gebaseerd op de Kadett B, met een motor van 1,1 liter uit de Kadett of 1,9 liter uit de Rekord. Ongeveer 70.000 exemplaren gingen naar de Verenigde Staten. Voor de waarde tellen vooral roest, de originaliteit (veel auto's kregen later andere motoren), de motor en de staat van het mechanisme van de koplampen.",
  ],
  kerncijfers: [
    ["Gebouwd", "103.463 (volgens Opel)"],
    ["Bouwperiode", "1968 tot 1973"],
    ["Ontwerp", "Erhard Schnell en team, Opel Styling Rüsselsheim"],
    ["Carrosserie", "Chausson en Brissonneau & Lotz (Frankrijk), eindmontage in Bochum"],
    ["Techniek", "Kadett B, motor voorin, achterwielaandrijving"],
    ["Vermogen", "60 pk (1.1) of 90 pk (1.9)"],
  ],
  historie: [
    {
      kop: "Van studiemodel naar productie",
      tekst: [
        "Op de IAA van 1965 in Frankfurt toonde Opel de Experimental GT, een tweezitter in 'cola-flesvorm'. Hij was ontworpen door Erhard Schnell en zijn team in de Opel-designstudio in Rüsselsheim. Volgens Opel begon de productie zes jaar na de eerste schets en drie jaar na het akkoord van de directie.",
        "Ten opzichte van het studiemodel kreeg de productie-GT een bredere neus, een kortere voorste overhang en ronde in plaats van rechthoekige klapkoplampen. De koplampen draaien via een kabel vanuit het interieur open.",
      ],
    },
    {
      kop: "Een Frans-Duitse auto",
      tekst: [
        "De carrosserie werd in Frankrijk gebouwd: Chausson perste de plaatdelen, Brissonneau & Lotz in Creil zorgde voor lassen, lakken en het interieur. Daarna gingen de carrosserieën naar Duitsland, waar onderstel en aandrijving werden gemonteerd.",
        "In 1968 rolde de eerste GT van de band. Er waren twee motoren: een 1,1 liter van 60 pk uit de Kadett en een 1,9 liter van 90 pk uit de Rekord. De GT 1900 was het populairst, met volgens Opel een topsnelheid van 185 km/h. Er was een vierversnellingsbak en een drietraps automaat.",
      ],
    },
    {
      kop: "GT 1100, GT 1900 en GT/J",
      tekst: [
        "De GT 1100 verkocht slecht en verdween na ongeveer twee jaar, na 3.573 exemplaren. Hij werd vervangen door de GT/J, een eenvoudiger uitgevoerde versie met mattzwarte details en ook 90 pk.",
        "Het grootste deel van de productie ging naar de Verenigde Staten, waar de GT via Buick-dealers werd verkocht. Volgens L'argus werden er 70.222 in de VS verkocht, 19.300 in Duitsland en 2.845 in Frankrijk.",
      ],
    },
    {
      kop: "Records en het einde",
      tekst: [
        "In 1969 toonde Opel op de IAA de Aero GT met afneembaar dak, maar die bleef een studiemodel. In 1971 reed Georg von Opel met een elektrische GT ongeveer 189 km/h en vestigde daarmee meerdere wereldrecords. In juni 1972 haalde een Diesel-GT op het testcircuit van Dudenhofen twee wereldrecords en achttien internationale records.",
        "In 1973 stopte de productie. Volgens Hagerty speelden strengere Amerikaanse botsregels een rol, terwijl de verkoop al terugliep. Pas van 2007 tot 2009 gebruikte Opel de naam GT opnieuw, voor een roadster.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1965", titel: "Experimental GT", tekst: "Studiemodel op de IAA in Frankfurt." },
    { jaar: "1968", titel: "Opel GT", tekst: "Start productie, GT 1100 en GT 1900." },
    { jaar: "1969", titel: "Aero GT", tekst: "Studiemodel met afneembaar dak." },
    { jaar: "1971", titel: "GT/J", tekst: "Vervangt de GT 1100." },
    { jaar: "1972", titel: "Diesel-GT", tekst: "Records in Dudenhofen." },
    { jaar: "1973", titel: "Einde", tekst: "Na 103.463 exemplaren." },
    { jaar: "2007 tot 2009", titel: "Opel GT roadster", tekst: "Naam opnieuw gebruikt, geen directe opvolger." },
  ],
  carrosserie: [
    ["Coupé", "De enige productievorm: tweezitter met klapkoplampen."],
    ["Aero GT", "Studiemodel uit 1969 met afneembaar dak, niet in productie."],
  ],
  motoren: [
    { naam: "GT 1100", pk: "60", jaren: "1968 tot 1970", opmerking: "Motor uit de Kadett B." },
    { naam: "GT 1900", pk: "90", jaren: "1968 tot 1973", opmerking: "Motor uit de Rekord C." },
    { naam: "GT/J (1.9)", pk: "90", jaren: "1971 tot 1973", opmerking: "Eenvoudiger uitgevoerd, mattzwarte details." },
  ],
  facelifts: [
    { jaar: "1968 tot 1970", titel: "GT 1100 en GT 1900", tekst: "De eerste uitvoeringen." },
    { jaar: "1971 tot 1973", titel: "GT 1900 en GT/J", tekst: "De GT/J herkent u aan mattzwarte details in plaats van chroom." },
  ],
  actiemodellen: [
    { naam: "GT 1100", jaar: "1968 tot 1970", aantal: "3.573", tekst: "De zeldzaamste GT, met 60 pk." },
    { naam: "GT/J", jaar: "1971 tot 1973", aantal: "10.760 (volgens Hagerty)", tekst: "Eenvoudiger uitgevoerde GT 1900." },
  ],
  mijlpalen: [
    { jaar: "1968", titel: "Eerste GT", tekst: "Van de band na tests in Dudenhofen." },
    { jaar: "1971", titel: "Elektrische GT", tekst: "Wereldrecords met Georg von Opel." },
    { jaar: "1972", titel: "Diesel-GT", tekst: "2 wereldrecords en 18 internationale records." },
    { jaar: "1973", titel: "Einde", tekst: "103.463 verkocht." },
  ],
  veilingen: [],
  autokopen: { pad: "/auto/opel/gt?year_min=1968&year_max=1973", momentopname: { aantal: 6, datum: "2026-12-02" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1779672955103-917c76dfa883?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Gele Opel GT op een parkeerplaats",
        fotograaf: "Julian Gojani",
        fotograafUrl: "https://unsplash.com/@juliangojani?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/classic-yellow-sports-car-parked-in-a-sunny-parking-lot-2l_4xknVSLI?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Classic yellow sports car parked in a sunny parking lot",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een gele Opel GT met uitgeklapte koplampen op een Nederlandse dijk",
      prompt:
        "1971 Opel GT 1900 coupe, bright yellow paint, coke-bottle shaped body, round pop-up headlights rotated open, chrome bumpers, steel wheels, parked on a quiet dike road in the Dutch polder with a farmhouse in the distance, low evening sun, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Het profiel van een Opel GT",
      prompt:
        "side profile of a dark green 1970 Opel GT coupe with long bonnet, short tail and no boot lid, parked in front of a 1960s Dutch modernist bungalow, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De draaiende koplamp van een Opel GT",
      prompt:
        "close-up detail of the rotating round pop-up headlight of an orange Opel GT, half turned open, light rain droplets on the paint, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Opel GT's zijn er gebouwd?", "Volgens Opel 103.463, van 1968 tot 1973."],
    ["Waar komt de slogan 'Nur Fliegen ist schöner' vandaan?", "Het was de reclameslogan van Opel voor de GT: alleen vliegen is mooier."],
    ["Wat is het verschil tussen de GT 1900 en de GT/J?", "Beide hebben de 1,9 liter motor van 90 pk. De GT/J was eenvoudiger uitgevoerd, met mattzwarte details, en verving vanaf 1971 de GT 1100."],
    ["Waar let een taxateur op bij een Opel GT?", "Op roest, de originaliteit van motor en carrosserie (veel auto's zijn later aangepast), de werking van het koplampmechanisme en de papieren."],
  ],
  bronnen: [
    { titel: "Opel (Stellantis Media): 50 jaar Opel GT, alleen vliegen is mooier", url: "https://www.media.stellantis.com/nl-nl/opel/press/50-jaar-opel-gt-alleen-vliegen-is-mooier" },
    { titel: "Opel (Stellantis Media): 50 Jahre Opel GT", url: "https://www.media.stellantis.com/at-de/opel/press/50-jahre-opel-gt-nur-fliegen-ist-schoner" },
    { titel: "Autohaus: 50 jaar Opel GT", url: "https://www.autohaus.de/nachrichten/autohersteller/50-jahre-opel-gt-bitte-anschnallen-2719512" },
    { titel: "L'argus: Opel GT, de mini-Corvette wordt 50", url: "https://www.largus.fr/actualite-automobile/opel-gt-la-mini-corvette-fete-ses-50-ans-9358390.html" },
    { titel: "Hagerty: Cars That Time Forgot, Opel GT", url: "https://www.hagerty.co.uk/articles/automotive-history/cars-that-time-forgot-opel-gt/" },
    { titel: "Auto Zeitung: Opel GT 1900", url: "https://www.autozeitung.de/opel-gt-1900-fahrbericht-kaufberatung-bilder-technische-daten-80598.html" },
    { titel: "Wikipedia: Opel GT", url: "https://en.wikipedia.org/wiki/Opel_GT" },
    { titel: "Autokopen.nl: Opel GT (1968 tot 1973) te koop", url: "https://autokopen.nl/auto/opel/gt?year_min=1968&year_max=1973" },
  ],
};
