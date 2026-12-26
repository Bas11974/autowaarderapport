import type { ModelInfo } from "./types";

export const SAAB_900_CLASSIC: ModelInfo = {
  sleutel: "saab/900/classic",
  weergave: "900 Classic",
  bijgewerkt: "2026-11-30",
  kop: "Geschiedenis van de Saab 900 Classic",
  intro: [
    "De Saab 900 kwam in 1978 op de autosalon van Frankfurt, als model voor 1979. Hij was gebaseerd op de Saab 99, maar had vóór de A-stijlen een volledig nieuwe carrosserie. Tot 1993 bouwde Saab er 908.810, waaronder bijna 49.000 cabriolets. Liefhebbers noemen deze eerste generatie de 900 Classic, om hem te onderscheiden van de tweede generatie uit 1994.",
    "De 900 staat bekend om zijn turbomotoren, zijn veiligheid en de cabriolet. Voor de waarde tellen vooral de uitvoering (Turbo, Turbo 16, Aero/SPG of cabriolet), roest, de originaliteit en de onderhoudshistorie. Een cabriolet of Aero in goede staat brengt duidelijk meer op dan een gewone sedan of combi coupé.",
  ],
  kerncijfers: [
    ["Gebouwd", "908.810"],
    ["Bouwperiode", "1978 tot 1993"],
    ["Ontwerp", "Björn Envall"],
    ["Carrosserie", "Twee- en vierdeurs sedan, drie- en vijfdeurs combi coupé, cabriolet"],
    ["Fabrieken", "Trollhättan en Arlöv (Zweden), Uusikaupunki (Finland)"],
    ["Vermogen", "100 pk (GL) tot 175 pk (Turbo 16)"],
  ],
  historie: [
    {
      kop: "Een langere 99",
      tekst: [
        "Saab onthulde de 900 in mei 1978 en bracht hem in het najaar op de markt als model voor 1979. De techniek kwam van de 99, maar de voorkant was langer en volledig nieuw. In het eerste jaar verkocht Saab er 63.400.",
        "Bij de introductie waren er vier versies van de 2,0 liter motor: met één carburateur (100 pk), met twee carburateurs (108 pk), met Bosch-injectie (118 pk) en met turbo (145 pk). Omdat Saab een kleine fabrikant was, bleef het onderstel tijdens de hele bouwperiode grotendeels gelijk.",
      ],
    },
    {
      kop: "APC en de Turbo 16",
      tekst: [
        "In 1982 kwam APC (Automatic Performance Control): een elektronische regeling van de turbodruk met klopsensor, zodat de motor op verschillende brandstofkwaliteiten kon draaien. In 1984 volgde de 16-kleps B202-motor met twee nokkenassen, turbo en intercooler, goed voor 175 pk in de Turbo 16.",
        "De Turbo 16 S of Aero, in de Verenigde Staten SPG genoemd, kreeg een bodykit waarmee hij 210 km/u haalde. Daarna kreeg ook de 8-klepsturbo een intercooler, waardoor het vermogen steeg van 145 naar 155 pk.",
      ],
    },
    {
      kop: "De cabriolet uit Finland",
      tekst: [
        "Een prototype van de cabriolet trok in het najaar van 1983 veel aandacht op de IAA in Frankfurt. In april 1984 besloot Saab hem bij Valmet Automotive in het Finse Uusikaupunki te laten bouwen. In het voorjaar van 1986 begon de productie; de eerste 400 gingen naar de Verenigde Staten.",
        "Vanaf 1987 werd de cabriolet in alle markten verkocht, met de nieuwe schuine neus en de 16-kleps turbomotor van 175 pk, of 160 pk met katalysator.",
      ],
    },
    {
      kop: "Schuine neus en het einde",
      tekst: [
        "Voor modeljaar 1987 kreeg de 900 een nieuwe, schuin aflopende neus met andere grille, koplampen en bumpers met geïntegreerde spoiler. De 8-kleps motoren verdwenen in 1989 en 1990. Begin jaren negentig kwam er een 2,1 liter 16-kleps motor bij.",
        "Op 26 maart 1993 rolde de laatste 900 Classic van de band, een Imola-rode 900 Aero die meteen naar het Saab-museum in Trollhättan ging. Daarna volgde de tweede generatie 900.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "tot 1984", titel: "Voorganger: Saab 99", tekst: "De basis van de 900." },
    { jaar: "1978", titel: "Introductie", tekst: "Als model voor 1979." },
    { jaar: "1984", titel: "Turbo 16", tekst: "16 kleppen, intercooler, 175 pk." },
    { jaar: "1986", titel: "Cabriolet", tekst: "Gebouwd bij Valmet in Finland." },
    { jaar: "1987", titel: "Schuine neus", tekst: "Nieuwe voorkant voor alle versies." },
    { jaar: "1994", titel: "Opvolger: 900 (tweede generatie)", tekst: "Productie vanaf eind 1993." },
  ],
  carrosserie: [
    ["Sedan", "Twee- en vierdeurs."],
    ["Combi coupé", "Drie- en vijfdeurs met grote achterklep."],
    ["Cabriolet", "Vanaf 1986, gebouwd in Uusikaupunki. Bijna 49.000 stuks."],
  ],
  motoren: [
    { naam: "2,0 liter, één carburateur (GL)", pk: "100", jaren: "vanaf 1978" },
    { naam: "2,0 liter, twee carburateurs (GLS)", pk: "108", jaren: "vanaf 1978" },
    { naam: "2,0 liter injectie (EMS/GLE)", pk: "118", jaren: "vanaf 1978" },
    { naam: "2,0 liter Turbo (8 kleppen)", pk: "145, later 155", jaren: "vanaf 1978", opmerking: "Vanaf 1982 met APC, later met intercooler." },
    { naam: "B202 Turbo 16 (2,0 liter, 16 kleppen)", pk: "175", jaren: "vanaf 1984", opmerking: "Met katalysator minder vermogen." },
    { naam: "2,1 liter (16 kleppen)", jaren: "begin jaren negentig" },
  ],
  facelifts: [
    { jaar: "1978 tot 1986", titel: "Rechte neus", tekst: "De oorspronkelijke vlakke voorkant. Liefhebbers spreken van de 'flat nose'." },
    { jaar: "vanaf modeljaar 1987", titel: "Schuine neus", tekst: "Nieuwe grille, koplampen en bumpers met geïntegreerde spoiler." },
  ],
  actiemodellen: [
    { naam: "900 Turbo 16 S / Aero / SPG", jaar: "vanaf 1984", aantal: "onbekend", tekst: "Met bodykit, 175 pk en 210 km/u. Op sommige markten alleen in zwart of zilver." },
    { naam: "Eerste cabriolets", jaar: "1986", aantal: "400", tekst: "Met de rechte neus, allemaal naar de Verenigde Staten." },
  ],
  mijlpalen: [
    { jaar: "1978", titel: "Introductie", tekst: "Op de autosalon van Frankfurt." },
    { jaar: "1982", titel: "APC", tekst: "Turbodrukregeling met klopsensor." },
    { jaar: "1984", titel: "Turbo 16", tekst: "175 pk." },
    { jaar: "1986", titel: "Cabriolet", tekst: "Productie in Finland." },
    { jaar: "1993", titel: "Einde", tekst: "Laatste auto op 26 maart, na 908.810 stuks." },
  ],
  veilingen: [
    {
      datum: "augustus 2022",
      auto: "900 Turbo cabriolet uit 1987 met 246 mijl op de teller",
      bedrag: "€ 142.000", origineel: "$ 145.000",
      veiling: "Bring a Trailer",
      bron: "https://www.thedrive.com/news/someone-paid-145000-for-a-1987-saab-900-on-bring-a-trailer",
    },
  ],
  autokopen: { pad: "/auto/saab/900?year_min=1978&year_max=1994", momentopname: { aantal: 46, datum: "2026-11-30" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1677846932715-88a3fa67f86c?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zilveren Saab 900 Cabriolet voor een flatgebouw",
        fotograaf: "Kristaps Grundsteins",
        fotograafUrl: "https://unsplash.com/@grundsteins?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-silver-car-parked-in-front-of-a-tall-building-ClhfFTQD6R4?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A silver car parked in front of a tall building",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een zwarte Saab 900 Turbo combi coupé langs een Nederlands kanaal",
      prompt:
        "1988 Saab 900 Turbo three-door hatchback, black paint, slant nose, three-spoke alloy wheels, parked along a quiet Dutch canal with old brick houses and bicycles in the background, soft overcast light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een 900 sedan, combi coupé en cabriolet naast elkaar",
      prompt:
        "three classic Saab 900 cars side by side: a dark green four-door sedan, a silver three-door hatchback and a red convertible with the top down, late 1980s versions with slant nose, parked on a gravel parking area near Dutch dunes, golden hour light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het gebogen dashboard en de turbodrukmeter",
      prompt:
        "interior detail of a classic Saab 900 Turbo, wraparound dashboard with green-lit gauges and turbo boost gauge, thin steering wheel, soft evening light through the windscreen, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Saab 900 Classics zijn er gebouwd?", "908.810, van 1978 tot 1993, waarvan bijna 49.000 cabriolets."],
    ["Wat is het verschil tussen de 900 Classic en de nieuwe 900?", "De 900 Classic (1978 tot 1993) is gebaseerd op de Saab 99. De tweede generatie 900 (vanaf 1994) is een volledig nieuw ontwerp."],
    ["Waar werd de Saab 900 cabriolet gebouwd?", "Bij Valmet Automotive in Uusikaupunki, Finland, vanaf het voorjaar van 1986."],
    ["Waar let een taxateur op bij een Saab 900?", "Op roest in wielkasten, dorpels en bodem, de staat van turbo en koppeling, de werking van de kap bij een cabriolet, de originaliteit van uitvoering en velgen en de onderhoudshistorie."],
  ],
  bronnen: [
    { titel: "Classic & Sports Car: Saab 900", url: "https://www.classicandsportscar.com/en-nz/node/87404" },
    { titel: "Saab Museum-archief (onafhankelijk): de Saab 900 per modeljaar", url: "https://www.saabmuseum.com/900/my.html" },
    { titel: "Saab Planet: de eerste 400 cabriolets", url: "https://www.saabplanet.com/the-first-batch-of-400-saab-900-cabrios/" },
    { titel: "Adrian Flux: Saab 900 Turbo", url: "https://www.adrianflux.co.uk/cult-classics/?p=2358" },
    { titel: "Vi Bilägare: Saab 900 Cabriolet", url: "https://www.vibilagare.se/backspegeln/saab-900-cabriolet-fick-motorpressen-att-ga-i-spinn" },
    { titel: "The Drive: 900 Turbo cabriolet voor $ 145.000", url: "https://www.thedrive.com/news/someone-paid-145000-for-a-1987-saab-900-on-bring-a-trailer" },
    { titel: "Wikipedia: Saab 900", url: "https://en.wikipedia.org/wiki/Saab_900" },
    { titel: "Autokopen.nl: Saab 900 (1978 tot 1994) te koop", url: "https://autokopen.nl/auto/saab/900?year_min=1978&year_max=1994" },
  ],
};
