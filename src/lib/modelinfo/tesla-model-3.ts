import type { ModelInfo } from "./types";

export const TESLA_MODEL_3: ModelInfo = {
  sleutel: "tesla/model-3",
  weergave: "Tesla Model 3",
  bijgewerkt: "2026-12-16",
  kop: "Geschiedenis van de Tesla Model 3",
  intro: [
    "De Tesla Model 3 kwam in februari 2019 naar Europa, en Nederland en België kregen als eerste hun auto's. In de eerste volledige maand werd hij al de best verkochte elektrische auto van Europa. Hij verkocht toen zelfs beter dan de Mercedes C-Klasse, BMW 3-serie en Audi A4.",
    "In Nederland was de Model 3 in 2019 de best verkochte auto van het jaar. Er kregen dat jaar zo'n 30.000 een Nederlands kenteken, de meeste via een leasecontract. Die eerste auto's zijn nu vijf jaar of ouder: greentimers. Voor de waarde tellen vooral de accu (type en conditie), de uitvoering en de staat van de auto.",
  ],
  kerncijfers: [
    ["In Europa", "Vanaf februari 2019"],
    ["Eerste maand Nederland", "472 registraties (februari 2019)"],
    ["Nederland 2019", "Best verkochte auto van het jaar"],
    ["Kentekens 2019", "Zo'n 30.000, vooral lease"],
    ["Carrosserie", "Vierdeurs sedan"],
    ["Aandrijving", "Volledig elektrisch"],
  ],
  historie: [
    {
      kop: "2019: Europese introductie",
      tekst: [
        "Begin februari 2019 werden de eerste Model 3's vanuit de Verenigde Staten naar Noorwegen, Duitsland, Nederland, Frankrijk en Spanje verscheept. Klanten in Nederland en België kregen hun auto als eersten. In Nederland werden in die eerste maand 472 Model 3's geregistreerd, meer dan van elk ander elektrisch model.",
        "Volgens JATO Dynamics was de Model 3 in februari 2019 de best verkochte elektrische auto van Europa en ook de best verkochte middenklasse sedan in het premium segment.",
      ],
    },
    {
      kop: "Nummer één in Nederland",
      tekst: [
        "In september 2019 passeerde de Model 3 in Nederland de 10.000 verkochte exemplaren en werd hij de best verkochte auto van het jaar, elektrisch of niet. Veel van die auto's werden als leaseauto gereden. Daardoor komen ze nu in grote aantallen op de occasionmarkt, wat de prijzen onder druk zet.",
      ],
    },
    {
      kop: "Verschillende accu's",
      tekst: [
        "Onder de vloer van een Europese Model 3 kan een van drie soorten accu's liggen. Dat scheelt voor levensduur, repareerbaarheid en restwaarde. Een bekende is de Panasonic NCA-accu uit de Verenigde Staten. Sinds 2021 zit in veel Model 3 SR+ een LFP-accu, die bekendstaat om de lage degradatie.",
        "Volgens de ANWB gaan accu's zelden zomaar stuk, maar neemt de capaciteit wel langzaam af. Een degradatie van 1 à 2 procent per jaar is normaal.",
      ],
    },
    {
      kop: "De Model 3 als greentimer",
      tekst: [
        "Met het Belastingplan 2027 komt er een greentimerregeling: een lagere bijtelling voor volledig elektrische auto's van 5 tot 8 jaar oud met een oorspronkelijke catalogusprijs onder € 65.000. De regeling gaat in 2029 in. De bijtelling wordt berekend over de oorspronkelijke cataloguswaarde, dus daarvoor is geen taxatie nodig. Lees de details op de pagina over de greentimerregeling.",
        "Een taxatie is wel nuttig als u de werkelijke waarde moet onderbouwen, bijvoorbeeld bij verkoop, schade of een verdeling. Bij een elektrische auto hoort daar de conditie van de accu bij.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "februari 2019", titel: "Eerste leveringen in Europa", tekst: "Nederland en België als eerste." },
    { jaar: "september 2019", titel: "Best verkochte auto van Nederland", tekst: "Meer dan 10.000 verkocht." },
    { jaar: "2021", titel: "LFP-accu", tekst: "In veel Model 3 SR+." },
    { jaar: "2024", titel: "Eerste greentimers", tekst: "De auto's uit 2019 worden vijf jaar oud." },
  ],
  carrosserie: [["Sedan", "Vierdeurs sedan; de enige carrosserievorm."]],
  motoren: [
    { naam: "Standard Range Plus (SR+)", jaren: "vanaf 2019", opmerking: "Sinds 2021 vaak met een LFP-accu." },
  ],
  facelifts: [],
  actiemodellen: [],
  mijlpalen: [
    { jaar: "2019", titel: "Best verkochte EV van Europa", tekst: "In februari, de eerste volledige maand (JATO Dynamics)." },
    { jaar: "2019", titel: "Best verkochte auto van Nederland", tekst: "Volgens Electrek, september 2019." },
  ],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Witte Tesla Model 3 langs een heuvel",
        fotograaf: "Charlie Deets",
        fotograafUrl: "https://unsplash.com/@charliedeets?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/white-sedan-parked-beside-mountain-during-daytime-AkgALppFIwo?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "White electric sedan on misty road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een witte Tesla Model 3 bij een laadplein",
      prompt:
        "white 2019 Tesla Model 3 sedan parked at a fast-charging station along a Dutch motorway, flat polder landscape and wind turbines in the background, overcast daylight, editorial photography, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Tesla Model 3 in een Nederlandse woonwijk",
      prompt:
        "midnight silver Tesla Model 3 parked in a modern Dutch residential street with brick houses and a public charging post, soft morning light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het minimalistische interieur van een Model 3",
      prompt:
        "interior of a Tesla Model 3 with the central horizontal touchscreen and wood-trimmed dashboard, daylight through the glass roof, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Hoeveel capaciteit verliest de accu van een Tesla Model 3 per jaar?",
      "Volgens de ANWB is een degradatie van 1 à 2 procent per jaar normaal; accu's gaan zelden zomaar stuk. Laat bij aankoop of taxatie de conditie van de accu (State of Health) meten.",
    ],
    [
      "Welke accu zit er in mijn Model 3?",
      "In Europese Model 3's zitten verschillende accutypes. Sinds 2021 hebben veel Model 3 SR+ een LFP-accu, die bekendstaat om lage degradatie. Het type accu beïnvloedt levensduur en restwaarde, dus het hoort in een taxatierapport.",
    ],
    [
      "Waar let ik op bij een gebruikte Model 3 uit 2019?",
      "Let op de afwerking: de bouwkwaliteit was in de eerste jaren minder goed dan nu. Kijk ook naar de remschijven, waar de TÜV volgens de ADAC op wees, en naar de 12-volt accu naast de grote accu.",
    ],
    [
      "Wanneer is een Model 3 een greentimer?",
      "De greentimerregeling uit het Belastingplan 2027 geldt vanaf 2029 voor volledig elektrische auto's van 5 tot 8 jaar oud met een oorspronkelijke catalogusprijs onder € 65.000. Of uw Model 3 dan in die leeftijd valt, hangt af van de datum van eerste toelating. Lees de details op de pagina over de greentimerregeling.",
    ],
  ],
  bronnen: [
    { titel: "JATO Dynamics: Tesla Model 3 becomes Europe's best-selling pure electric vehicle in February", url: "https://www.jato.com/india/tesla-model-3-becomes-europes-best-selling-pure-electric-vehicle-in-europe/" },
    { titel: "IBTimes: Tesla Model 3 Is Best Selling EV In Europe", url: "https://ibtimes.com/tesla-model-3-best-selling-ev-europe-tops-luxury-car-market-2780047" },
    { titel: "CleanTechnica: Tesla Model 3 quickly rises to #1 in the Netherlands", url: "https://cleantechnica.com/2019/03/10/tesla-model-3-quickly-rises-to-1-in-the-netherlands-cleantechnica-ev-sales-report/" },
    { titel: "Electrek: Tesla Model 3 becomes best-selling car in the Netherlands", url: "https://electrek.co/2019/09/18/tesla-model-3-best-selling-car-netherlands/" },
    { titel: "ID.nl: Checklist tweedehands Tesla Model 3", url: "https://id.nl/mobiliteit/auto/elektrisch-rijden/checklist-tweedehands-tesla-model-3-hier-moet-je-op-letten" },
    { titel: "EVupdate: accutypes in de Tesla Model 3 en Model Y", url: "https://www.evupdate.nl/elektrisch-rijden/artikel/tesla-model-3-y-waarschuwing-lg-accus-europa" },
    { titel: "ANWB Kampioen: Tweedehands elektrisch", url: "https://www.anwb.nl/kampioen/themadossier/tweedehands-elektrische-auto" },
    { titel: "TopGear Nederland: Tesla Model 3, hierop letten bij aanschaf", url: "https://topgear.nl/autonieuws/tesla-model-3-spotgoedkoop-hierop-letten-bij-aanschaf/" },
    { titel: "TopGear Nederland: Is Tesla onbetrouwbaar? Dit zegt de ADAC", url: "https://topgear.nl/autonieuws/is-tesla-onbetrouwbaar-dit-zegt-de-duitse-anwb/" },
  ],
};
