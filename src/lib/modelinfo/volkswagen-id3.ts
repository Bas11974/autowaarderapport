import type { ModelInfo } from "./types";

export const VOLKSWAGEN_ID3: ModelInfo = {
  sleutel: "volkswagen/id-3",
  weergave: "Volkswagen ID.3",
  bijgewerkt: "2026-12-18",
  kop: "Geschiedenis van de Volkswagen ID.3",
  intro: [
    "De ID.3 is het eerste model van Volkswagen op het MEB-platform voor elektrische auto's. Op 11 september 2020 kreeg de eerste klant zijn ID.3 1st, de beperkte introductie-editie van 30.000 exemplaren met de 58 kWh accu. Hij wordt gebouwd in Zwickau.",
    "De start verliep moeizaam: de software was bij de eerste leveringen nog niet af. Inmiddels zijn de vroege ID.3's vijf jaar of ouder: greentimers. Voor de waarde tellen vooral de accu (58 of 77 kWh, en de conditie), de softwareversie en de uitvoering.",
  ],
  kerncijfers: [
    ["Eerste levering", "11 september 2020"],
    ["Platform", "MEB"],
    ["Fabriek", "Zwickau (Duitsland)"],
    ["ID.3 1st", "Beperkt tot 30.000 exemplaren"],
    ["Accu's", "58 kWh en 77 kWh"],
    ["Facelift", "2023"],
  ],
  historie: [
    {
      kop: "2020: de ID.3 1st",
      tekst: [
        "Bindende bestellingen voor de 30.000 auto's van de ID.3 1st konden vanaf juni 2020 worden geplaatst; de prijs begon onder de 40.000 euro. De 1st had de 58 kWh accu en een elektromotor achter van 204 pk. Begin september 2020 begonnen de leveringen aan de First Movers.",
        "Bij de start ontbraken nog enkele functies, zoals App Connect en de afstandsweergave in het head-up display. Die kwamen later via een software-update. Volgens ecomento waren er bij de eerste levering al meer dan 25.000 van de 30.000 ID.3 1st verkocht.",
      ],
    },
    {
      kop: "Meer accu's en motoren",
      tekst: [
        "Naast de 58 kWh met 107 kW (145 pk) of 150 kW (204 pk) kwam er een 77 kWh accu met dezelfde motor van 150 kW. In 2021 volgde de ID.3 Pro S met de 77 kWh accu, goed voor zo'n 550 kilometer volgens WLTP. Dat jaar breidde Volkswagen het gamma ook aan de onderkant uit.",
        "Volgens de ANWB is de praktische actieradius van een 58 kWh ID.3 zo'n 325 kilometer, flink minder dan de 424 kilometer van de WLTP-opgave.",
      ],
    },
    {
      kop: "Software",
      tekst: [
        "De ANWB noemt diverse softwareproblemen bij de ID.3, zoals een sleutel die niet wordt herkend, portieren die niet openen of sluiten en opladen dat niet start. Door regelmatige updates in de garage komen die problemen steeds minder vaak voor. Controleer bij een tweedehands exemplaar of de nieuwste software erop staat.",
      ],
    },
    {
      kop: "De ID.3 als greentimer",
      tekst: [
        "Met het Belastingplan 2027 komt er een greentimerregeling: een lagere bijtelling voor volledig elektrische auto's van 5 tot 8 jaar oud met een oorspronkelijke catalogusprijs onder € 65.000. De regeling gaat in 2029 in. De bijtelling wordt berekend over de oorspronkelijke cataloguswaarde, dus daarvoor is geen taxatie nodig. Lees de details op de pagina over de greentimerregeling.",
        "Een taxatie is wel nuttig als u de werkelijke waarde moet onderbouwen, bijvoorbeeld bij verkoop, schade of een verdeling. Bij een elektrische auto hoort daar de conditie van de accu bij.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "2019", titel: "Presentatie", tekst: "Op de IAA." },
    { jaar: "juni 2020", titel: "Bestellingen ID.3 1st", tekst: "30.000 exemplaren, vanaf onder 40.000 euro." },
    { jaar: "11 september 2020", titel: "Eerste levering", tekst: "In de Gläserne Manufaktur in Dresden." },
    { jaar: "2021", titel: "ID.3 Pro S", tekst: "Met de 77 kWh accu." },
    { jaar: "2023", titel: "Facelift", tekst: "Vernieuwde ID.3." },
  ],
  carrosserie: [["Hatchback", "Vijfdeurs compacte hatchback; de enige carrosserievorm."]],
  motoren: [
    { naam: "58 kWh, 107 kW", pk: "145", jaren: "vanaf 2020" },
    { naam: "58 kWh, 150 kW", pk: "204", jaren: "vanaf 2020", opmerking: "Ook in de ID.3 1st." },
    { naam: "77 kWh, 150 kW (Pro S)", pk: "204", jaren: "vanaf 2021" },
  ],
  facelifts: [{ jaar: "2023", titel: "Facelift", tekst: "Vernieuwde ID.3, volgens Electrifying de beste keuze als gebruikte auto." }],
  actiemodellen: [
    { naam: "ID.3 1st", jaar: "2020", aantal: "30.000", tekst: "Introductie-editie met 58 kWh accu en 204 pk." },
  ],
  mijlpalen: [
    { jaar: "2020", titel: "Eerste MEB-model", tekst: "Het begin van de ID.-familie van Volkswagen." },
  ],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1767949374120-098159f02be9?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Turquoise Volkswagen ID.3 op een natte weg",
        fotograaf: "Autotrader UK",
        fotograafUrl: "https://unsplash.com/@autotraderuk?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-teal-electric-car-parked-on-a-wet-road-C-uDQzjsY7o?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A teal electric car parked on a wet road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een witte Volkswagen ID.3 bij een laadpaal in een Nederlandse straat",
      prompt:
        "white 2021 Volkswagen ID.3 compact electric hatchback charging at a public charging post in a Dutch residential street with brick houses and trees, soft morning light, editorial photography, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Volkswagen ID.3 op een polderweg",
      prompt:
        "grey 2020 Volkswagen ID.3 electric hatchback driving on a straight Dutch polder road with a dike and windmills, overcast sky, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het interieur van een vroege ID.3",
      prompt:
        "interior of an early Volkswagen ID.3 with the small driver display and central touchscreen, light grey upholstery, daylight, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Welke accu heeft mijn ID.3?",
      "De meeste ID.3's hebben de 58 kWh accu, ook de ID.3 1st. Vanaf 2021 was er de Pro S met 77 kWh. Het type accu en de gemeten conditie (State of Health) bepalen voor een groot deel de waarde.",
    ],
    [
      "Waar let ik op bij een tweedehands ID.3 uit 2020 of 2021?",
      "Vooral op de software. De eerste ID.3's werden geleverd met software die nog niet af was. Volgens de ANWB komen de bekende problemen door updates steeds minder vaak voor. Controleer of de nieuwste softwareversie is geïnstalleerd, zeker bij aankoop buiten de Volkswagen-dealer.",
    ],
    [
      "Hoe ver komt een ID.3 met 58 kWh in de praktijk?",
      "De ANWB kwam in de praktijk op zo'n 325 kilometer, tegen 424 kilometer volgens de WLTP-opgave.",
    ],
    [
      "Valt een ID.3 onder de greentimerregeling?",
      "De greentimerregeling geldt vanaf 2029 voor volledig elektrische auto's van 5 tot 8 jaar oud met een oorspronkelijke catalogusprijs onder € 65.000. Of uw ID.3 dan in die leeftijd valt, hangt af van de datum van eerste toelating. De bijtelling gaat over de cataloguswaarde, dus daarvoor is geen taxatie nodig.",
    ],
  ],
  bronnen: [
    { titel: "Volkswagen Newsroom: ID.3 1st deliveries begin in early September (10 juni 2020)", url: "https://volkswagen-newsroom.com/en/press-releases/id3-1st-deliveries-begin-in-early-september-6122/download" },
    { titel: "InsideEVs: Volkswagen starts deliveries of ID.3 1ST", url: "https://insideevs.com/news/443595/volkswagen-started-deliveries-id3-1st/" },
    { titel: "ecomento: VW beginnt mit Auslieferung des ID.3 1st", url: "https://ecomento.de/2020/09/11/vw-beginnt-mit-auslieferung-des-id-3-1st-an-fruehbucher/" },
    { titel: "Electrive: VW ID.3 deliveries to begin in September", url: "https://www.electrive.com/2020/06/10/vw-id-3-deliveries-to-begin-in-september" },
    { titel: "SlashGear: 2020 Volkswagen ID.3, European deliveries", url: "https://slashgear.com/2020-volkswagen-id-3-european-deliveries-begin-this-september-11624414" },
    { titel: "ANWB: Volkswagen ID.3 review", url: "https://www.anwb.nl/auto/tests/auto-reviews/detail/95f29fbf6f1594683d7fe32a62acee1d" },
    { titel: "ANWB: Volkswagen ID.3, bekende problemen", url: "https://www.anwb.nl/auto/informatie/volkswagen/id3/i/751a7a48-741b-49d8-9017-092b3c9563b5" },
    { titel: "AutoReview: Tweedehands Volkswagen ID.3, problemen, betrouwbaarheid en prijzen", url: "https://www.autoreview.nl/tweedehands/aankooptips/id/36201/tweedehands-volkswagen-id3-problemen-betrouwbaarheid-en-prijzen" },
    { titel: "Electrifying: Used Volkswagen ID.3 review", url: "https://www.electrifying.com/reviews/volkswagen/id-3/used" },
  ],
};
