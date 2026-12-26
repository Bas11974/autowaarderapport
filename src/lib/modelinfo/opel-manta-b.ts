import type { ModelInfo } from "./types";

export const OPEL_MANTA_B: ModelInfo = {
  sleutel: "opel/manta/b",
  weergave: "Manta B",
  bijgewerkt: "2026-11-30",
  kop: "Geschiedenis van de Opel Manta B",
  intro: [
    "In de zomer van 1975 presenteerde Opel op de IAA in Frankfurt de tweede generatie van de Ascona en de Manta. De Manta B deelde het platform, de wielophanging en de aandrijving met de Ascona, maar was een sportieve coupé met een slanke, lange vorm en een geïntegreerde rolbeugel. Tot 1988 bouwde Opel er volgens eigen opgave 557.940. Met dertien productiejaren is het de langst gebouwde modelgeneratie van Opel.",
    "De Manta B werd een cultauto, ook door de rallysport. Voor de waarde tellen vooral de uitvoering (coupé of CC, GT/E, GSi of 400), roest, de originaliteit en de onderhoudshistorie. Vooral de Manta 400 brengt veel meer op dan een gewone Manta.",
  ],
  kerncijfers: [
    ["Gebouwd", "557.940 (volgens Opel)"],
    ["Bouwperiode", "1975 tot 1988"],
    ["Carrosserie", "Coupé met kofferbak en driedeurs CC met grote achterklep"],
    ["Motoren", "14 viercilinders van 1,2 tot 2,4 liter"],
    ["Vermogen", "55 tot 144 pk"],
    ["Luchtweerstand", "Cw 0,352"],
  ],
  historie: [
    {
      kop: "Coupé op basis van de Ascona",
      tekst: [
        "De Manta B kwam in 1975 naast de nieuwe Ascona B. Opel bouwde hem op hetzelfde platform, maar gaf hem een sportievere vorm met veel glas en een standaard geïntegreerde rolbeugel. Met een cw-waarde van 0,352 was hij aerodynamisch beter dan sommige sportwagens uit die tijd. De auto was 4,44 meter lang met een wielbasis van 2,51 meter.",
        "Bij de introductie liep het vermogen van 55 pk (1.2) tot 105 pk in de GT/E. In september 1978 kwam de CC (Combi-Coupé) erbij: een driedeurs met grote achterklep. Opel bouwde bijna 100.000 CC's in Antwerpen.",
      ],
    },
    {
      kop: "Nieuwe motoren en een facelift",
      tekst: [
        "Vanaf 1979 vervingen nieuwere motoren met bovenliggende nokkenas een deel van de oudere motoren. In totaal waren er 14 viercilinders, van 1,2 tot 2,4 liter.",
        "In 1982 kregen coupé en CC een facelift met een kunststof voorspoiler, dorpelverbreders voor de GT/E en GSi, een kleine achterspoiler en een grille met vier luchtinlaten. De sportieve GT/E had 105 of 110 pk uit 2,0 liter en werd later omgedoopt tot GSi.",
      ],
    },
    {
      kop: "Manta 400",
      tekst: [
        "In maart 1981 presenteerde Opel op de autosalon van Genève de Manta 400, de opvolger van de Ascona 400 in de rallysport. De naam verwees naar de 400 auto's die voor homologatie in Groep 4 nodig waren. Hij had een 2,4 liter viercilinder met twee nokkenassen, vier kleppen per cilinder en 144 pk.",
        "Tot 1984 werden er 245 gebouwd. Met de Manta 400 won Opel later Duitse en Franse rallykampioenschappen. In de Parijs-Dakar van 1984 wonnen Guy Colsoul en Alain Lopes de klasse voor tweewielaandrijving en werden ze vierde in het eindklassement.",
      ],
    },
    {
      kop: "GSi Exclusiv en het einde",
      tekst: [
        "De laatste versies waren de GSi en de GSi Exclusiv, die tuner Irmscher in kleine aantallen bouwde. Eind augustus 1988 stopte de productie.",
        "Een jaar later volgde op de IAA in Frankfurt de Opel Calibra als opvolger. Samen hebben de Manta A en B de grens van één miljoen exemplaren overschreden.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1970 tot 1975", titel: "Voorganger: Manta A", tekst: "De eerste Manta, op basis van de Ascona A." },
    { jaar: "1975", titel: "Manta B coupé", tekst: "Presentatie op de IAA, 55 tot 105 pk." },
    { jaar: "1978", titel: "Manta CC", tekst: "Driedeurs met grote achterklep, gebouwd in Antwerpen." },
    { jaar: "1981 tot 1984", titel: "Manta 400", tekst: "Homologatiemodel voor de rallysport, 245 stuks." },
    { jaar: "1982", titel: "Facelift", tekst: "Voorspoiler, achterspoiler en nieuwe grille." },
    { jaar: "1989", titel: "Opvolger: Calibra", tekst: "Gepresenteerd op de IAA." },
  ],
  carrosserie: [
    ["Coupé", "Met aparte kofferbak, vanaf 1975."],
    ["CC (Combi-Coupé)", "Driedeurs met grote achterklep, vanaf september 1978. Bijna 100.000 gebouwd in Antwerpen."],
  ],
  motoren: [
    { naam: "1.2 N", pk: "55", jaren: "vanaf 1975" },
    { naam: "1.9 N", pk: "75", jaren: "vanaf 1975" },
    { naam: "1.9 E (GT/E)", pk: "105", jaren: "vanaf 1975" },
    { naam: "2.0 E (GT/E en GSi)", pk: "105 en 110", jaren: "later" },
    { naam: "1.3, 1.8 en 2.0 S", jaren: "rond de facelift van 1982", opmerking: "Motoren met bovenliggende nokkenas of 2.0 CIH." },
    { naam: "2.4 (Manta 400)", pk: "144", jaren: "1981 tot 1984", opmerking: "Twee nokkenassen, vier kleppen per cilinder." },
  ],
  facelifts: [
    { jaar: "1975 tot 1982", titel: "Eerste serie", tekst: "Grille zonder de vier luchtinlaten van later, geen kunststof voorspoiler." },
    { jaar: "vanaf 1982", titel: "Facelift", tekst: "Kunststof voorspoiler, kleine achterspoiler, grille met vier luchtinlaten en dorpelverbreders bij GT/E en GSi." },
  ],
  actiemodellen: [
    { naam: "Manta 400", jaar: "1981 tot 1984", aantal: "245", tekst: "Rallyhomologatie met 2,4 liter 16-klepper van 144 pk." },
    { naam: "GSi Exclusiv", jaar: "laatste jaren", aantal: "kleine aantallen", tekst: "Gebouwd door Irmscher." },
  ],
  mijlpalen: [
    { jaar: "1975", titel: "Presentatie", tekst: "Op de IAA in Frankfurt." },
    { jaar: "1978", titel: "CC", tekst: "In september." },
    { jaar: "1981", titel: "Manta 400", tekst: "Op de autosalon van Genève." },
    { jaar: "1984", titel: "Parijs-Dakar", tekst: "Klassewinst voor Colsoul en Lopes." },
    { jaar: "1988", titel: "Einde", tekst: "Eind augustus." },
  ],
  veilingen: [
    {
      datum: "februari 2024",
      auto: "Manta 400 uit 1982, origineel en nooit in wedstrijden gebruikt",
      bedrag: "€ 105.000", origineel: "£ 90.000",
      veiling: "Iconic Auctioneers, Stoneleigh",
      bron: "https://iconicauctioneers.com/1982-opel-manta-rec13270-1-stoneleigh-0224",
    },
  ],
  autokopen: { pad: "/auto/opel/manta?year_min=1975&year_max=1988", momentopname: { aantal: 1, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1632239057101-6a34153417d0?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Rode Opel Manta B langs de weg",
        fotograaf: "Łukasz Kościuk",
        fotograafUrl: "https://unsplash.com/@lukaszkosciuk13?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-red-sports-car-parked-on-the-side-of-the-road-gcCi2ayrj40?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A red sports car parked on the side of the road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een witte Manta B GSi in een Nederlandse straat",
      prompt:
        "1985 Opel Manta B GSi coupe, white paint, black front spoiler and rear spoiler, four-slot grille, period alloy wheels, parked in a Dutch working-class street with brick terraced houses from the 1930s, overcast morning light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Manta B coupé naast een Manta CC",
      prompt:
        "two Opel Manta B cars side by side: an orange 1977 notchback coupe with chrome bumpers and a silver 1984 three-door hatchback Manta CC with black spoilers, parked on a quiet Dutch village square with a brick church, late afternoon light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Voorkant van een Manta B na de facelift",
      prompt:
        "close-up detail of the sloping nose, four-slot grille and twin headlamps of a 1980s Opel Manta B, red paint, light rain drops, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Opel Manta B's zijn er gebouwd?", "Volgens Opel 557.940, van 1975 tot 1988. Andere bronnen noemen 534.634."],
    ["Wat is het verschil tussen de Manta B en de Manta CC?", "De gewone Manta B is een coupé met aparte kofferbak. De CC (vanaf 1978) is een driedeurs met grote achterklep."],
    ["Hoeveel Manta 400's zijn er gebouwd?", "245, van 1981 tot 1984. De naam verwijst naar de 400 auto's die voor de oude Groep 4-homologatie nodig waren."],
    ["Waar let een taxateur op bij een Manta B?", "Op roest in wielkasten, dorpels, bodem en rond de ruiten, de originaliteit van motor en uitvoering en bij een GSi of 400 of de papieren de uitvoering bevestigen."],
  ],
  bronnen: [
    { titel: "Opel (Stellantis Media): 50 jaar Opel Manta", url: "https://www.media.stellantis.com/em-en/opel/press/the-opel-legend-turns-50-a-fish-called-manta" },
    { titel: "Opel (Stellantis Media): 50 jaar Ascona B en Manta B", url: "https://www.media.stellantis.com/em-en/opel/press/crowd-pleasers-in-their-second-generation-50-years-of-opel-ascona-b-and-manta-b" },
    { titel: "Motor1: de geschiedenis van de Manta B", url: "https://de.motor1.com/news/659895/opel-manta-b-1975-historie/" },
    { titel: "Classic Driver: Opel Manta 400", url: "https://www.classicdriver.com/en/article/cars/keep-your-quattro-opel-manta-homologation-special-we-want" },
    { titel: "Iconic Auctioneers: Manta 400 (2024)", url: "https://iconicauctioneers.com/1982-opel-manta-rec13270-1-stoneleigh-0224" },
    { titel: "Wikipedia: Opel Manta", url: "https://en.wikipedia.org/wiki/Opel_Manta" },
  ],
};
