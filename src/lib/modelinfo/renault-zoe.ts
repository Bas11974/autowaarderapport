import type { ModelInfo } from "./types";

export const RENAULT_ZOE: ModelInfo = {
  sleutel: "renault/zoe",
  weergave: "Renault Zoe",
  bijgewerkt: "2026-12-21",
  kop: "Geschiedenis van de Renault Zoe",
  intro: [
    "De Renault Zoe is een compacte elektrische hatchback die Renault van december 2012 tot maart 2024 bouwde in Flins, Frankrijk. Hij was een paar jaar de best verkochte elektrische auto en heeft daardoor een groot tweedehands aanbod. In Nederland staan er ruim 15.000 op kenteken.",
    "In de loop der jaren groeide de accu van 22 naar 41 en 52 kWh, terwijl de auto van buiten bijna gelijk bleef. Voor de waarde tellen vooral de accu (capaciteit, conditie en of de accu gekocht of gehuurd is), het type motor en de laadmogelijkheden.",
  ],
  kerncijfers: [
    ["Bouwperiode", "December 2012 tot maart 2024"],
    ["Fabriek", "Flins (Frankrijk)"],
    ["Accu's", "22 kWh, 41 kWh (Z.E. 40) en 52 kWh (Z.E. 50)"],
    ["Snelladen", "CCS tot 50 kW, vanaf de Z.E. 50 (2019)"],
    ["Accu", "Huur of koop; sinds 2020 alleen koop bij nieuwe auto's"],
    ["Opvolger", "Renault 5 E-Tech"],
  ],
  historie: [
    {
      kop: "2012: de eerste Zoe",
      tekst: [
        "Na conceptauto's vanaf 2005 toonde Renault in maart 2012 de productieversie. De eerste auto's werden in december 2012 in Frankrijk geleverd; in 2013 volgden andere Europese landen, waaronder Nederland. De eerste Zoe had een accu van 22 kWh en een officiële actieradius van zo'n 210 kilometer volgens de NEDC-norm.",
        "Om de prijs laag te houden verkocht Renault de Zoe met een huuraccu: u kocht de auto en betaalde maandelijks voor de accu. Renault blijft dan verantwoordelijk voor een werkende accu.",
      ],
    },
    {
      kop: "2016 tot 2019: de Z.E. 40",
      tekst: [
        "Op de autosalon van Parijs in oktober 2016 toonde Renault de Z.E. 40 met een accu van 41 kWh, zonder dat de accu groter werd. Begin 2017 kwam die op de markt. In 2018 volgde de R110-motor met 108 pk.",
      ],
    },
    {
      kop: "2019: de Z.E. 50",
      tekst: [
        "In 2019 kreeg de Zoe een grote vernieuwing. De Z.E. 50 heeft een accu van 52 kWh, een actieradius tot 395 kilometer volgens WLTP en voor het eerst snelladen via CCS tot 50 kW. Er waren motoren met 110 en 135 pk. Met de grote accu verdubbelde de belangstelling voor de Zoe, en dit is volgens AutoReview verreweg de aantrekkelijkste versie.",
        "Sinds 2020 verkocht Renault nieuwe Zoe's alleen nog met een koopaccu. Op 30 maart 2024 stopte de productie; de Renault 5 E-Tech nam zijn plaats in.",
      ],
    },
    {
      kop: "De Zoe als greentimer",
      tekst: [
        "Met het Belastingplan 2027 komt er een greentimerregeling: een lagere bijtelling voor volledig elektrische auto's van 5 tot 8 jaar oud met een oorspronkelijke catalogusprijs onder € 65.000. De regeling gaat in 2029 in. De laatste Zoe's (vanaf 2021) vallen dan in die leeftijd. De bijtelling wordt berekend over de oorspronkelijke cataloguswaarde, dus daarvoor is geen taxatie nodig. Lees de details op de pagina over de greentimerregeling.",
        "Een taxatie is wel nuttig als u de werkelijke waarde moet onderbouwen, bijvoorbeeld bij verkoop, schade of een verdeling. Bij een Zoe hoort daar de accu bij: de gemeten conditie en of hij gehuurd of gekocht is.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "2009", titel: "Zoe Z.E. Concept", tekst: "Getoond op de IAA." },
    { jaar: "december 2012", titel: "Eerste leveringen", tekst: "In Frankrijk, met 22 kWh accu." },
    { jaar: "2013", titel: "Europa", tekst: "Ook in andere Europese landen." },
    { jaar: "begin 2017", titel: "Z.E. 40", tekst: "Accu van 41 kWh." },
    { jaar: "2019", titel: "Z.E. 50", tekst: "52 kWh, CCS-snelladen, 110 of 135 pk." },
    { jaar: "2020", titel: "Alleen koopaccu", tekst: "Nieuwe Zoe's niet meer met huuraccu." },
    { jaar: "30 maart 2024", titel: "Einde productie", tekst: "Opgevolgd door de Renault 5 E-Tech." },
  ],
  carrosserie: [["Hatchback", "Vijfdeurs compacte hatchback; de enige carrosserievorm."]],
  motoren: [
    { naam: "88 pk, 22 kWh", pk: "88", jaren: "2012 tot 2016" },
    { naam: "Q90 / R90, 41 kWh", jaren: "2016 tot 2019" },
    { naam: "R110, 41 kWh", pk: "108", jaren: "2018 tot 2019" },
    { naam: "R110, 52 kWh", pk: "108", jaren: "vanaf 2019" },
    { naam: "R135, 52 kWh", pk: "135", jaren: "vanaf 2019", opmerking: "Met CCS-snelladen tot 50 kW." },
  ],
  facelifts: [{ jaar: "2019", titel: "Z.E. 50", tekst: "Grote vernieuwing met 52 kWh accu, CCS en een nieuw interieur." }],
  actiemodellen: [],
  mijlpalen: [{ jaar: "2024", titel: "Einde productie", tekst: "Na ruim elf jaar stopt de Zoe op 30 maart 2024." }],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1600210732927-045921131cc4?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Lichtblauwe Renault Zoe bij een showroom",
        fotograaf: "Sébastien Chiron",
        fotograafUrl: "https://unsplash.com/@seb_901?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/blue-and-white-car-parked-near-building-EibBn3ex6m4?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Renault Zoe car at French dealership",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een blauwe Renault Zoe bij een laadpaal in een Nederlandse straat",
      prompt:
        "blue 2020 Renault Zoe compact electric hatchback charging at a public charging post in a Dutch residential street with brick houses, soft morning light, editorial photography, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De laadklep van een Zoe",
      prompt:
        "close-up of the open front charging flap of a Renault Zoe electric car with a charging cable plugged in, daylight, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Heeft mijn Zoe een huuraccu of een koopaccu?",
      "Dat staat in de koop- of overdrachtspapieren en in het contract met Renault. Veel Zoe's van vóór 2020 zijn verkocht met een huuraccu; sinds 2020 verkocht Renault nieuwe Zoe's alleen met koopaccu. Een auto met koopaccu is meer waard, omdat de koper geen maandelijkse accuhuur betaalt. Bij een huuraccu blijft Renault wel verantwoordelijk voor een werkende accu.",
    ],
    [
      "Welke Zoe is het meest gezocht?",
      "De Z.E. 50 vanaf 2019, met de 52 kWh accu, een actieradius tot 395 kilometer volgens WLTP en snelladen via CCS. AutoReview noemt dit de aantrekkelijkste versie. De R135 heeft de krachtigste motor.",
    ],
    [
      "Valt een Zoe onder de greentimerregeling?",
      "De greentimerregeling geldt vanaf 2029 voor volledig elektrische auto's van 5 tot 8 jaar oud met een oorspronkelijke catalogusprijs onder € 65.000. Dat zijn dan de laatste Zoe's, vanaf bouwjaar 2021. De bijtelling gaat over de cataloguswaarde, dus daarvoor is geen taxatie nodig.",
    ],
  ],
  bronnen: [
    { titel: "Renault Group: Renault ZOE, the story of the city car which revolutionized electric driving", url: "https://www.renaultgroup.com/en/news-on-air/news/renault-zoe-the-story-of-the-city-car-which-revolutionized-electric-driving/" },
    { titel: "TopGear Nederland: Renault Zoe", url: "https://topgear.nl/renault/zoe" },
    { titel: "Autoblog: Renault Zoe 2019-2024, occasion aankoopadvies", url: "https://www.autoblog.nl/nieuws/renault-zoe-2019-2024-occasion-aankoopadvies-6953123" },
    { titel: "AutoReview: Aankoopadvies tweedehands Renault Zoe", url: "https://www.autoreview.nl/tweedehands/aankooptips/id/34268/aankoopadvies-tweedehands-renault-zoe-problemen-betrouwbaarheid-en-uitvoeringen" },
    { titel: "ANWB: Auto Review Renault Zoe I 2e facelift", url: "https://www.anwb.nl/auto/tests/auto-reviews/detail/663ed5ebe2f28feb783079488d6b669d" },
    { titel: "InsideEVs: Meet the new 2019 Renault ZOE with 52 kWh battery", url: "https://insideevs.com/news/355173/2019-renault-zoe-52-kwh-pack/" },
    { titel: "NewMobility: End of line for Renault Zoé", url: "https://newmobility.news/en/2024/03/29/end-of-line-for-renault-zoe/" },
    { titel: "Wikipedia: Renault Zoe", url: "https://en.wikipedia.org/wiki/Renault_Zoe" },
    { titel: "RDW Open Data: gekentekende voertuigen", url: "https://opendata.rdw.nl/" },
  ],
};
