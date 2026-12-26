import type { ModelInfo } from "./types";

export const MAZDA_MX5_NA: ModelInfo = {
  sleutel: "mazda/mx-5/na",
  weergave: "MX-5 NA",
  bijgewerkt: "2026-11-27",
  kop: "Geschiedenis van de Mazda MX-5 NA",
  intro: [
    "De eerste Mazda MX-5, intern NA genoemd, werd op 10 februari 1989 onthuld op de autosalon van Chicago. Het was een kleine, lichte tweezitter met achterwielaandrijving en klapkoplampen, in de traditie van Engelse en Italiaanse roadsters uit de jaren zestig. Tot 1997 bouwde Mazda er in Hiroshima 431.506.",
    "In Japan heette hij Eunos Roadster, in Noord-Amerika Miata. De NA legde de basis voor de best verkochte tweezits sportwagen ooit. Voor de waarde tellen motor (1.6 of 1.8), roest aan dorpels en wielkasten, de staat van de kap, originaliteit en de onderhoudshistorie. Goed bewaarde, originele exemplaren en Britse speciale series zijn duidelijk meer waard.",
  ],
  kerncijfers: [
    ["Gebouwd", "431.506 (april 1989 tot 1997)"],
    ["Fabriek", "Hiroshima, Japan"],
    ["Onthulling", "10 februari 1989, Chicago"],
    ["Motoren", "1,6 en 1,8 liter viercilinder"],
    ["Vermogen", "ongeveer 90 tot 133 pk"],
    ["Andere namen", "Eunos Roadster (Japan), Miata (Noord-Amerika)"],
  ],
  historie: [
    {
      kop: "Een idee uit 1979",
      tekst: [
        "In februari 1979 stelde de Amerikaanse autojournalist Bob Hall aan Mazda-technisch directeur Kenichi Yamamoto voor om een betaalbare tweezits sportwagen te bouwen. In 1983 begon Mazda met de eerste studies, in 1986 met het project voor serieproductie. In september 1987 werd het ontwerp goedgekeurd.",
        "Het ontwerp volgde het principe Jinba ittai: eenheid van paard en ruiter. De Lotus Elan diende als maatstaf. De naam MX-5 staat voor Mazda Experiment, project nummer 5.",
      ],
    },
    {
      kop: "Wereldwijd een succes",
      tekst: [
        "In april 1989 begon de productie in Hiroshima. Na de première in Chicago kwam de MX-5 in mei 1989 in de Verenigde Staten op de markt voor ongeveer 14.000 dollar. In september 1989 volgde Japan als Eunos Roadster, daarna Australië en Europa.",
        "In de Verenigde Staten alleen al werden tussen 1989 en 1997 228.961 exemplaren verkocht.",
      ],
    },
    {
      kop: "De 1.8 en de modelwijziging",
      tekst: [
        "Voor het modeljaar 1994 kreeg de NA een 1,8 liter motor met meer vermogen, een nieuw dashboard met airbags voor bestuurder en passagier en een Mazda-logo op de neus. In sommige landen bleef een minder krachtige 1.6 leverbaar als instapversie. Vanaf 1996 leverde de 1.8 133 pk.",
      ],
    },
    {
      kop: "Het einde van de NA",
      tekst: [
        "Na het modeljaar 1997 stopte de productie. In Groot-Brittannië verscheen in 1998 nog de Berkeley, een afscheidsserie van 400 stuks. In januari 1998 kwam in Japan de tweede generatie (NB) op de markt, zonder klapkoplampen.",
        "In mei 2000, na bijna 532.000 exemplaren van NA en NB, erkende Guinness World Records de MX-5 als best verkochte tweezits sportwagen. In april 2016 liep de miljoenste MX-5 van de band.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1989 tot 1993", titel: "MX-5 1.6", tekst: "De eerste versie met 1,6 liter." },
    { jaar: "1994 tot 1997", titel: "MX-5 1.8", tekst: "Grotere motor, nieuw dashboard met airbags." },
    { jaar: "1998 tot 2005", titel: "Opvolger: MX-5 NB", tekst: "Tweede generatie, zonder klapkoplampen." },
    { jaar: "2005 tot 2015", titel: "MX-5 NC", tekst: "Derde generatie." },
    { jaar: "2015", titel: "MX-5 ND", tekst: "Vierde generatie." },
  ],
  carrosserie: [
    ["Roadster", "Tweezitter met stoffen kap. Een afneembare hardtop was als extra leverbaar."],
  ],
  motoren: [
    { naam: "1.6 (B6)", pk: "ongeveer 115", jaren: "1989 tot 1993" },
    { naam: "1.6 (instapversie)", pk: "ongeveer 90", jaren: "1994 tot 1997", opmerking: "In sommige landen, minder vermogen." },
    { naam: "1.8 (BP)", cc: 1839, pk: "ongeveer 130", jaren: "1994 tot 1995" },
    { naam: "1.8 (BP)", cc: 1839, pk: "133", jaren: "1996 tot 1997" },
    { naam: "1.6 Turbo (BBR)", pk: "ongeveer 150", jaren: "1991", opmerking: "Turbokit van BBR, via Britse dealers met garantie." },
  ],
  facelifts: [
    { jaar: "1989 tot 1993", titel: "1.6", tekst: "Klapkoplampen, geen Mazda-logo op de neus en het eerste dashboard." },
    { jaar: "1994 tot 1997", titel: "1.8", tekst: "Mazda-logo op de neus, nieuw dashboard met airbags voor bestuurder en passagier." },
  ],
  actiemodellen: [
    { naam: "UK Limited Edition", jaar: "1991", aantal: "250", tekst: "British Racing Green met lichtbruin leer, ter ere van het eerste jaar van de MX-5 in Groot-Brittannië." },
    { naam: "BBR Turbo", jaar: "1991", aantal: "850 (Groot-Brittannië)", tekst: "1.6 met Garrett-turbo, ongeveer 150 pk en 0 tot 96 km/u in 6,8 seconden." },
    { naam: "Le Mans", jaar: "1991", aantal: "24", tekst: "BBR Turbo in de oranje-groene kleuren van de Mazda 787B die in 1991 Le Mans won." },
    { naam: "Limited Edition", jaar: "1993", aantal: "1.500", tekst: "Speciale serie; een exemplaar haalde bij Bring a Trailer $ 36.750 (ruim € 30.000), destijds een record voor een standaard MX-5." },
    { naam: "Berkeley", jaar: "1998", aantal: "400", tekst: "Afscheidsserie voor Groot-Brittannië." },
  ],
  mijlpalen: [
    { jaar: "1979", titel: "Het idee", tekst: "Bob Hall stelt een betaalbare roadster voor." },
    { jaar: "1989", titel: "Première", tekst: "10 februari in Chicago; productie vanaf april." },
    { jaar: "1991", titel: "Le Mans", tekst: "Mazda wint Le Mans; speciale serie van 24." },
    { jaar: "1994", titel: "1.8", tekst: "Grotere motor en airbags." },
    { jaar: "1997", titel: "Einde", tekst: "Na 431.506 exemplaren." },
    { jaar: "2000", titel: "Guinness", tekst: "Best verkochte tweezits sportwagen (NA en NB samen)." },
  ],
  veilingen: [
    {
      datum: "juni 2024",
      auto: "MX-5 Miata uit 1990 met 38 mijl, sinds 1990 gestald",
      bedrag: "€ 37.900", origineel: "$ 40.500",
      veiling: "Bring a Trailer (record voor een standaard NA op dat platform)",
      bron: "https://www.carscoops.com/2024/06/this-mazda-mx-5-na-sold-for-40500-but-thats-not-as-impressive-as-you-may-think/",
    },
  ],
  autokopen: { pad: "/auto/mazda/mx-5?year_min=1989&year_max=1998" },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1747197413754-dc600f71f3d6?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Donkerblauwe Mazda MX-5 (NA) langs de weg",
        fotograaf: "Paul Esch-Laurent",
        fotograafUrl: "https://unsplash.com/@pinjasaur?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-dark-blue-mazda-miata-parked-on-a-street-ynjCScQhIbU?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A dark blue mazda miata parked on a street",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode MX-5 NA met open kap op een dijkweg langs het water",
      prompt:
        "1990 Mazda MX-5 NA roadster, classic red paint, pop-up headlights raised, soft top folded, driving on a narrow dike road in Zeeland with the sea on one side and polder fields on the other, golden hour, shot on Kodak Portra 400, 35mm, realistic, no people visible, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een MX-5 NA in British Racing Green voor een boerderij met rieten dak",
      prompt:
        "1991 Mazda MX-5 NA in British Racing Green with a matching detachable hardtop fitted, polished alloy wheels, parked in front of a Dutch thatched farmhouse, overcast autumn day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De klapkoplamp van een witte MX-5 NA",
      prompt:
        "close-up detail of the raised pop-up headlight and front bumper of a white 1990 Mazda MX-5 NA, rain drops on the paint, soft diffused light, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel MX-5 NA's zijn er gebouwd?", "431.506, van april 1989 tot 1997 in Hiroshima. In Japan heette hij Eunos Roadster en in Noord-Amerika Miata."],
    ["Wat is het verschil tussen de 1.6 en de 1.8?", "De 1.6 werd tot 1993 gebouwd. Vanaf modeljaar 1994 kwam de 1.8 met meer vermogen, een nieuw dashboard met airbags en een Mazda-logo op de neus. In sommige landen bleef een zwakkere 1.6 als instapversie."],
    ["Wat is een MX-5 Le Mans?", "Een Britse speciale serie van 24 stuks uit 1991, met turbo van BBR en in de kleuren van de Mazda 787B die dat jaar de 24 uur van Le Mans won."],
    ["Waar let een taxateur op bij een MX-5 NA?", "Op roest aan dorpels en achterwielkasten, de staat van kap en achterruit, de originaliteit (veel NA's zijn aangepast), onderhoud van de distributieriem en of uitvoering en bouwjaar overeenkomen met de papieren."],
  ],
  bronnen: [
    { titel: "Mazda: MX-5 Chronology", url: "https://www2.mazda.com/en/stories/craftmanship/mx-5/chronology/index.html" },
    { titel: "Mazda: The Choice of a Million Mazda Fans (2016)", url: "https://www.mazda.com/en/notification/20160527/" },
    { titel: "Mazda Newsroom: 500.000ste Roadster (1999)", url: "https://newsroom.mazda.com/en/publicity/release/1999/9902/990210ae.html" },
    { titel: "Autocar: 30 jaar MX-5", url: "https://autocar.co.uk/node/89012" },
    { titel: "Motoring Research: het verhaal van de MX-5", url: "https://www.motoringresearch.com/slideshow/mazda-mx-5-story" },
    { titel: "Evo: tien speciale MX-5's in 30 jaar", url: "https://www.evo.co.uk/mazda/mx-5/16038/mazda-mx-5-ten-of-the-best-from-30-years-of-mazda-s-sports-car" },
    { titel: "GTPlanet: de beste speciale MX-5's", url: "https://www.gtplanet.net/miata-at-30-mazdas-best-special-edition-mx-5s" },
    { titel: "T W White & Sons: Mazda MX-5, de complete gids", url: "https://www.twwhiteandsons.co.uk/car-guides/mazda-mx-5/" },
    { titel: "Carscoops: MX-5 NA voor $ 40.500 (2024)", url: "https://www.carscoops.com/2024/06/this-mazda-mx-5-na-sold-for-40500-but-thats-not-as-impressive-as-you-may-think/" },
    { titel: "Wikipedia: Mazda MX-5 (NA)", url: "https://en.wikipedia.org/wiki/Mazda_MX-5_(NA)" },
  ],
};
