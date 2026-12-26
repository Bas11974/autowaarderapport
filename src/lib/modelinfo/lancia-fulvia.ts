import type { ModelInfo } from "./types";

export const LANCIA_FULVIA: ModelInfo = {
  sleutel: "lancia/fulvia",
  weergave: "Lancia Fulvia",
  bijgewerkt: "2026-12-02",
  kop: "Geschiedenis van de Lancia Fulvia",
  intro: [
    "De Lancia Fulvia (Tipo 818) werd van 1963 tot 1976 gebouwd als vierdeurs Berlina, als tweedeurs Coupé en als Sport met een carrosserie van Zagato. De naam komt, zoals bij Lancia gebruikelijk, van een Romeinse weg: de Via Fulvia van Tortona naar Turijn. Volgens de gangbare productiecijfers liepen er 192.097 Berlina's, 139.797 Coupés en 7.102 Sports van de band.",
    "Bekend werd de Fulvia vooral door de rallysport: in 1972 won Sandro Munari met een Fulvia Coupé 1.6 HF de Rallye Monte-Carlo. Voor de waarde tellen vooral de uitvoering (Coupé, HF of Zagato), roest, de originaliteit en de onderhoudshistorie. Een echte 1.6 HF 'Fanalone' brengt veel meer op dan een gewone Coupé.",
  ],
  kerncijfers: [
    ["Gebouwd", "192.097 Berlina's, 139.797 Coupés en 7.102 Sports"],
    ["Bouwperiode", "1963 tot 1976"],
    ["Ontwerp", "Piero Castagnero (Coupé), Ercole Spada bij Zagato (Sport)"],
    ["Aandrijving", "Smalle V4-motor voorin, voorwielaandrijving"],
    ["Carrosserie", "Berlina, Coupé en Sport (Zagato)"],
    ["Motoren", "1,1 tot 1,6 liter"],
  ],
  historie: [
    {
      kop: "De Berlina van 1963",
      tekst: [
        "Lancia presenteerde de Fulvia in 1963 op de autosalon van Genève, als vierdeurs Berlina. Hij was ontworpen onder leiding van ingenieur Antonio Fessia en verving de Appia. De eerste Berlina had een 1.098 cc V4 met een vermogen van 58 pk.",
        "Kenmerkend was de smalle V4-motor, met een hoek van ongeveer 13 graden tussen de cilinderrijen. De motor lag in de lengte voorin, met de versnellingsbak erachter, en dreef de voorwielen aan.",
      ],
    },
    {
      kop: "Coupé en Sport Zagato",
      tekst: [
        "In 1965 volgde de Fulvia Coupé, getekend door Piero Castagnero van Centro Stile Lancia. De eerste Coupé had een 1.216 cc motor van 80 pk. Vanaf 1967 kwam de Rallye 1.3 met 1.298 cc.",
        "Op basis van de Coupé bouwde Zagato de Sport, een snelle fastback ontworpen door Ercole Spada. De eerste 202 exemplaren hadden een volledig aluminium carrosserie. In 1969 kwam Lancia onder de vleugels van Fiat.",
      ],
    },
    {
      kop: "HF en de Rallye Monte-Carlo",
      tekst: [
        "Vanaf 1966 bouwde Lancia sportieve HF-versies. Van 1969 tot 1970 kwam de Rallye 1.6 HF met 1.584 cc en 115 pk, vanwege de grote binnenste koplampen 'Fanalone' genoemd. De Coupé debuteerde in 1965 in de rallysport in de Tour de Corse.",
        "Op 28 januari 1972 won de Fulvia 1.6 HF met startnummer 14 van Sandro Munari en Mario Mannucci de Rallye Monte-Carlo, met de beslissende proef over de Col de Turini. Datzelfde jaar won Lancia het internationale kampioenschap voor merken. De auto staat tegenwoordig in het Heritage HUB in Turijn.",
      ],
    },
    {
      kop: "Tweede en derde serie",
      tekst: [
        "In 1970 kwam de tweede serie, onder meer met de Coupé 1.3 S van 90 pk en een vijfversnellingsbak. Ter ere van de overwinning in Monte-Carlo bouwde Lancia van 1972 tot 1973 de Coupé 1.3 S Monte-Carlo, zonder bumpers en met matzwarte motorkap en kofferklep.",
        "Van 1974 tot 1976 volgde de Coupé 3, met daarnaast de Coupé 3 Monte-Carlo en de Safari. In 1976 stopte de productie; volgens Stellantis Heritage had de rallyzege de levensduur van de Coupé verlengd. Opvolger werd de Lancia Beta.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "tot 1963", titel: "Voorganger: Appia", tekst: "De Fulvia Berlina verving de Appia." },
    { jaar: "1963", titel: "Fulvia Berlina", tekst: "Presentatie in Genève." },
    { jaar: "1965", titel: "Coupé en Sport", tekst: "Coupé van Castagnero, Sport van Zagato." },
    { jaar: "1969", titel: "1.6 HF Fanalone", tekst: "1.584 cc en 115 pk." },
    { jaar: "1970", titel: "Tweede serie", tekst: "Onder meer vijfversnellingsbak." },
    { jaar: "1972", titel: "Monte-Carlo", tekst: "Zege van Munari en Mannucci." },
    { jaar: "1974", titel: "Coupé 3", tekst: "Laatste serie tot 1976." },
    { jaar: "1976", titel: "Einde", tekst: "Opvolger: Lancia Beta." },
  ],
  carrosserie: [
    ["Berlina", "Vierdeurs sedan, 192.097 gebouwd."],
    ["Coupé", "Tweedeurs coupé, 1965 tot 1976, 139.797 gebouwd."],
    ["Sport (Zagato)", "Fastback van Zagato, 7.102 gebouwd; de eerste 202 met aluminium carrosserie."],
  ],
  motoren: [
    { naam: "Berlina 1.1", cc: 1098, pk: "58", jaren: "1963 tot 1964" },
    { naam: "Coupé 1.2", cc: 1216, pk: "80", jaren: "1965 tot 1967" },
    { naam: "Rallye 1.3 HF", cc: 1298, pk: "101", jaren: "1967 tot 1969" },
    { naam: "Rallye 1.6 HF 'Fanalone'", cc: 1584, pk: "115", jaren: "1969 tot 1970" },
    { naam: "Coupé 1.3 S (tweede serie)", cc: 1298, pk: "90", jaren: "1970 tot 1973", opmerking: "Met vijfversnellingsbak." },
    { naam: "Sport 1600 (Zagato)", cc: 1584, pk: "115", jaren: "1971 tot 1972" },
  ],
  facelifts: [
    { jaar: "1965 tot 1970", titel: "Eerste serie", tekst: "Coupé met motoren van 1,2 tot 1,6 liter." },
    { jaar: "1970 tot 1973", titel: "Tweede serie", tekst: "Onder meer de 1.3 S met vijfversnellingsbak en de 1600 HF." },
    { jaar: "1974 tot 1976", titel: "Coupé 3", tekst: "De laatste serie, ook als Monte-Carlo en Safari." },
  ],
  actiemodellen: [
    { naam: "Rallye 1.6 HF 'Fanalone'", jaar: "1969 tot 1970", aantal: "onbekend", tekst: "Homologatiemodel met grote binnenste koplampen, 115 pk." },
    { naam: "Coupé 1.3 S Monte-Carlo", jaar: "1972 tot 1973", aantal: "onbekend", tekst: "Zonder bumpers, met matzwarte motorkap en kofferklep." },
    { naam: "Sport (aluminium)", jaar: "1965 tot 1967", aantal: "202", tekst: "Eerste Zagato-serie met volledig aluminium carrosserie." },
    { naam: "Sport Competizione", jaar: "1968", aantal: "27", tekst: "Lichte raceversie van de Zagato." },
  ],
  mijlpalen: [
    { jaar: "1963", titel: "Genève", tekst: "Presentatie van de Berlina." },
    { jaar: "1965", titel: "Tour de Corse", tekst: "Rallydebuut van de Coupé." },
    { jaar: "1972", titel: "Monte-Carlo en merkentitel", tekst: "Zege van startnummer 14." },
    { jaar: "1976", titel: "Einde", tekst: "Na bijna 340.000 Fulvia's." },
  ],
  veilingen: [
    {
      datum: "10 mei 2024",
      auto: "Coupé 1600 HF 'Fanalone' uit 1969",
      bedrag: "€ 74.750",
      veiling: "RM Sotheby's, Monaco",
      bron: "https://rmsothebys.com/auctions/mc24/lots/r0079-1969-lancia-fulvia-coupe-1600-hf-fanalone",
    },
    {
      datum: "november 2016",
      auto: "1.6 HF 'Fanalone' uit 1970",
      bedrag: "€ 77.900", origineel: "$ 83.888",
      veiling: "RM Sotheby's, Milaan",
      bron: "https://www.hagerty.com/valuation-tools/past-sales/1970-lancia-fulvia/818540001891/3b562144-5843-4609-a2fb-0a14f6a841b0",
    },
  ],
  autokopen: { pad: "/auto/lancia/fulvia", momentopname: { aantal: 8, datum: "2026-12-02" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1787302954081-f10340c0da19?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Grijze Lancia Fulvia Coupé op een bosweg",
        fotograaf: "Lorenzo Zunino",
        fotograafUrl: "https://unsplash.com/@zuninside?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/vintage-lancia-coupe-on-forest-road-4oAv7EMAw_Y?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Vintage Lancia coupe on forest road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode Fulvia Coupé op een Nederlandse dijkweg",
      prompt:
        "1971 Lancia Fulvia Coupe 1.3 S series II, dark red paint, slim chrome bumpers, four round headlights, steel wheels with hubcaps, parked on a quiet Dutch dike road beside a river with willows, golden evening light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Fulvia Coupé naast een Fulvia Sport Zagato",
      prompt:
        "a light blue Lancia Fulvia Coupe next to a silver Lancia Fulvia Sport by Zagato fastback, both late 1960s, parked on the cobblestones of a Dutch canal town square, soft overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De grote binnenste koplampen van een 1.6 HF Fanalone",
      prompt:
        "close-up detail of the front of a Lancia Fulvia Coupe 1.6 HF with large inner headlights and no bumpers, red paint with matte black bonnet, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Lancia Fulvia's zijn er gebouwd?", "Volgens de gangbare cijfers 192.097 Berlina's, 139.797 Coupés en 7.102 Sports van Zagato, van 1963 tot 1976."],
    ["Wat is een Fulvia 'Fanalone'?", "De Rallye 1.6 HF uit 1969 en 1970, met 1.584 cc en 115 pk. De bijnaam verwijst naar de grote binnenste koplampen."],
    ["Wie won in 1972 de Rallye Monte-Carlo met de Fulvia?", "Sandro Munari en Mario Mannucci, met de Fulvia 1.6 HF met startnummer 14, op 28 januari 1972."],
    ["Waar let een taxateur op bij een Fulvia?", "Op roest (vooral bij de Coupé en de Sport), de originaliteit van de uitvoering, bij een HF of Zagato de echtheid van chassis- en typenummers, en de onderhoudshistorie van de V4."],
  ],
  bronnen: [
    { titel: "Stellantis Heritage: Lancia Fulvia Coupé 1.6 HF in de rallysport", url: "https://www.stellantisheritage.com/en-uk/heritage/stories/lancia-fulvia-coupe-rally" },
    { titel: "Stellantis Heritage: Fulvia Coupé Monte-Carlo", url: "https://www.stellantisheritage.com/en-uk/heritage/stories/lancia-fulvia-coupe-montecarlo" },
    { titel: "Stellantis Media: de Fulvia HF nummer 14 terug in Monaco", url: "https://www.media.stellantis.com/em-en/heritage-hub-italy/press/the-iconic-lancia-fulvia-hf-14-makes-its-return-to-the-principality-of-monaco" },
    { titel: "Goodwood: de beste Lancia race- en rallyauto's", url: "https://goodwood.com/grr/race/historic/the-best-lancia-racing-and-rally-cars" },
    { titel: "Wikipedia: Lancia Fulvia", url: "https://en.wikipedia.org/wiki/Lancia_Fulvia" },
    { titel: "RM Sotheby's: 1969 Fulvia Coupé 1600 HF 'Fanalone' (Monaco 2024)", url: "https://rmsothebys.com/auctions/mc24/lots/r0079-1969-lancia-fulvia-coupe-1600-hf-fanalone" },
    { titel: "Autokopen.nl: Lancia Fulvia te koop", url: "https://autokopen.nl/auto/lancia/fulvia" },
  ],
};
