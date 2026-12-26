import type { ModelInfo } from "./types";

export const ALFA_SPIDER_105: ModelInfo = {
  sleutel: "alfa-romeo/spider/105-115",
  weergave: "Spider",
  bijgewerkt: "2026-11-27",
  kop: "Geschiedenis van de Alfa Romeo Spider (105/115)",
  intro: [
    "Op de autosalon van Genève in maart 1966 presenteerde Alfa Romeo de 1600 Spider, beter bekend als Duetto. Het was het laatste ontwerp dat persoonlijk aan Battista Pininfarina wordt toegeschreven. De Spider bleef in vier series tot 1994 in productie, langer dan elk ander Alfa Romeo-model, en er werden ruim 124.000 verkocht.",
    "De serie is herkenbaar aan de achterkant: rond (Osso di Seppia), afgeknot (Coda Tronca), met rubberen spoiler (Aerodinamica) of strak en glad (Serie 4). Voor de waarde maken serie, motor, roest, originaliteit en de staat van de kap veel uit. De eerste serie met de ronde achterkant is het meest gezocht.",
  ],
  kerncijfers: [
    ["Verkocht", "ruim 124.000 (1966 tot 1994)"],
    ["Ontwerp", "Pininfarina"],
    ["Productie", "Arese (Alfa Romeo) en Turijn (Pininfarina)"],
    ["Series", "4"],
    ["Motoren", "1,3 tot 2,0 liter viercilinder met twee nokkenassen"],
    ["Serie 2", "bijna 50.000 stuks, de best verkochte serie"],
  ],
  historie: [
    {
      kop: "De Duetto",
      tekst: [
        "De vorm was het resultaat van een reeks studies van Pininfarina, waaronder de Superflow en de Giulietta Speciale Aerodinamica uit 1961. In maart 1966 stond de 1600 Spider in Genève. De naam Duetto werd niet officieel gebruikt, omdat die als merknaam al was vastgelegd.",
        "De motor was de 1570 cc viercilinder met twee nokkenassen en twee dubbele Weber-carburateurs uit de Giulia Sprint GT Veloce, goed voor ongeveer 110 pk. Pininfarina bouwde de carrosserieën in Turijn, Alfa Romeo deed de montage. De ronde achterkant kreeg in Italië de bijnaam Osso di Seppia, inktvisbeen.",
      ],
    },
    {
      kop: "The Graduate",
      tekst: [
        "In de film The Graduate (1967) reed Dustin Hoffman als Benjamin Braddock in een rode Duetto. Dat maakte de Spider vooral in de Verenigde Staten bekend. Volgens de Revs Institute was een oom van Hoffman Alfa Romeo-importeur. Later bracht Alfa Romeo in de VS een goedkope Spider uit met de naam Graduate.",
        "De Duetto zelf werd maar kort gebouwd. Eind 1967 kwam de 1750 Spider Veloce en in 1968 de 1300 Spider Junior als instapversie.",
      ],
    },
    {
      kop: "Coda Tronca en Aerodinamica",
      tekst: [
        "In 1969 kreeg de Spider op de autosalon van Turijn een afgeknotte achterkant volgens de Kamm-staart: de Coda Tronca. Deze tweede serie werd de best verkochte, met bijna 50.000 exemplaren. In 1971 kwam de 2000 Spider Veloce, en later ook mechanische injectie van Spica.",
        "In 1983 volgde de derde serie, de Aerodinamica, met grote kunststof bumpers, een voorspoiler in carrosseriekleur en een zwarte rubberen spoiler op de kofferklep. Ook kwam er een Quadrifoglio Verde met skirts en een sportiever onderstel.",
      ],
    },
    {
      kop: "Serie 4",
      tekst: [
        "Rond 1990 gaf Pininfarina de Spider een laatste update. De rubberen spoiler verdween, de grille kwam in de bumper en de achterlichten leken op die van de 164. De 2,0 liter kreeg elektronische injectie en 122 pk (117 pk met katalysator). Tot eind 1993 werden 18.456 Spiders 2.0 van de vierde serie gebouwd, waarvan driekwart voor de Verenigde Staten.",
        "Na 28 jaar stopte de verkoop in 1994. In de VS nam Alfa Romeo afscheid met een Commemorative Edition.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1966 tot 1967", titel: "1600 Spider Duetto", tekst: "Ronde achterkant, 1570 cc." },
    { jaar: "1967 tot 1969", titel: "1750 Spider Veloce", tekst: "Ronde achterkant, 1779 cc." },
    { jaar: "1968 tot 1969", titel: "1300 Spider Junior", tekst: "Ronde achterkant, instapversie." },
    { jaar: "1969 tot 1982", titel: "Serie 2 Coda Tronca", tekst: "Afgeknotte achterkant, bijna 50.000 gebouwd." },
    { jaar: "1983 tot 1989", titel: "Serie 3 Aerodinamica", tekst: "Kunststof bumpers en rubberen achterspoiler." },
    { jaar: "1990 tot 1994", titel: "Serie 4", tekst: "Strakke lijnen, injectie." },
  ],
  carrosserie: [
    ["Spider", "Tweezits roadster met stoffen kap, door Pininfarina ontworpen. In alle vier series dezelfde basis."],
  ],
  motoren: [
    { naam: "1300 Junior", cc: 1290, pk: "89", jaren: "vanaf 1968" },
    { naam: "1600 (Duetto, later Junior)", cc: 1570, pk: "ongeveer 110 (Duetto)", jaren: "1966 tot 1992", opmerking: "Twee dubbele Weber-carburateurs." },
    { naam: "1750 Veloce", cc: 1779, pk: "118", jaren: "1967 tot 1971" },
    { naam: "2000 Veloce", cc: 1962, jaren: "1971 tot 1989", opmerking: "Carburateurs, later ook mechanische injectie (Spica)." },
    { naam: "2.0 injectie (Serie 4)", cc: 1962, pk: "122, met katalysator 117", jaren: "1990 tot 1993", opmerking: "Elektronische injectie." },
  ],
  facelifts: [
    { jaar: "1966 tot 1969", titel: "Serie 1, Osso di Seppia", tekst: "Ronde, lange achterkant. Bij Duetto en 1750 kunststof kappen over de koplampen." },
    { jaar: "1969 tot 1982", titel: "Serie 2, Coda Tronca", tekst: "Afgeknotte achterkant volgens de Kamm-staart." },
    { jaar: "1983 tot 1989", titel: "Serie 3, Aerodinamica", tekst: "Grote kunststof bumpers, voorspoiler in carrosseriekleur en zwarte rubberen achterspoiler." },
    { jaar: "1990 tot 1994", titel: "Serie 4", tekst: "Geen achterspoiler meer, grille in de bumper, elektrisch verstelbare spiegels en achterlichten in de stijl van de 164." },
  ],
  actiemodellen: [
    { naam: "1600 Duetto", jaar: "1966 tot 1967", aantal: "ruim 6.000", tekst: "De eerste Spider. De enige die officieel als Duetto bekendstaat, en de meest gezochte." },
    { naam: "Niki Lauda Special Edition", jaar: "1978", tekst: "Uitvoering voor de Amerikaanse markt." },
    { naam: "Graduate", jaar: "1985", tekst: "Goedkope Spider van de derde serie voor de VS, vernoemd naar de film." },
    { naam: "Quadrifoglio Verde", jaar: "jaren tachtig", tekst: "Sportieve versie van de derde serie met skirts en aangepaste bumpers." },
    { naam: "Beauté", jaar: "1991", tekst: "Gelimiteerde serie voor Frankrijk." },
    { naam: "Commemorative Edition", jaar: "1994", tekst: "Afscheidsuitvoering voor de VS." },
  ],
  mijlpalen: [
    { jaar: "1966", titel: "Première", tekst: "Maart, autosalon van Genève." },
    { jaar: "1967", titel: "The Graduate", tekst: "Een rode Duetto in de film met Dustin Hoffman." },
    { jaar: "1969", titel: "Coda Tronca", tekst: "Afgeknotte achterkant." },
    { jaar: "1983", titel: "Aerodinamica", tekst: "Derde serie." },
    { jaar: "1990", titel: "Serie 4", tekst: "Laatste update door Pininfarina." },
    { jaar: "1994", titel: "Einde", tekst: "Na 28 jaar en ruim 124.000 stuks." },
  ],
  veilingen: [
    {
      datum: "15 september 2023",
      auto: "1600 Duetto uit 1966 (Iseli Collection)",
      bedrag: "€ 96.300", origineel: "CHF 92.000",
      veiling: "RM Sotheby's, St. Moritz",
      bron: "https://rmsothebys.com/en/auctions/sm23/st--moritz/lots/p0011-1966-alfa-romeo-1600-duetto-spider/1339338",
    },
  ],
  autokopen: { pad: "/auto/alfa-romeo/spider?year_min=1966&year_max=1994" },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1783339744211-c0086b37ec99?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Rode Alfa Romeo Spider in een woonstraat",
        fotograaf: "Ruben Mavarez",
        fotograafUrl: "https://unsplash.com/@justalifein?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-classic-red-convertible-car-parked-on-a-city-street-UTiysTqAfaY?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A classic red convertible car parked on a city street",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode Duetto met ronde achterkant bij een haventje",
      prompt:
        "1966 Alfa Romeo 1600 Spider Duetto, alfa red paint, round boat-tail rear, chrome bumpers, soft top folded, parked on a quiet dike road along the IJsselmeer with a small harbour and sailing boats, golden hour, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Vier Spiders naast elkaar op een plein in een oude binnenstad",
      prompt:
        "four classic Italian roadsters from the 1960s to the early 1990s parked in a row seen from behind, showing four different rear designs: a round boat tail, a cut-off Kamm tail, a tail with a black rubber spoiler, and a smooth clean tail, on cobblestones in a Dutch old town square, overcast light, editorial photography, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het dashboard met houten stuur en ronde klokken",
      prompt:
        "interior detail of a 1960s Italian roadster, thin wood-rimmed steering wheel, two large round gauges, painted metal dashboard, black leatherette seats, soft daylight, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Wat is een Alfa Romeo Duetto?", "De 1600 Spider uit 1966 en 1967. De naam Duetto kwam uit een prijsvraag, maar werd nooit officieel gebruikt. In de volksmond heten alle Spiders van deze familie soms Duetto."],
    ["Hoe herkent u de vier series?", "Aan de achterkant. Serie 1 (1966 tot 1969) is rond, serie 2 (1969 tot 1982) afgeknot, serie 3 (1983 tot 1989) heeft een zwarte rubberen spoiler en grote bumpers, serie 4 (1990 tot 1994) heeft een gladde achterkant zonder spoiler."],
    ["Welke Spider reed in The Graduate?", "Een rode 1600 Duetto, in de film uit 1967 met Dustin Hoffman."],
    ["Waar let een taxateur op bij een Spider?", "Op roest in dorpels, bodem, wielkasten en achterpanelen, de staat van kap en chroom, de originaliteit van motor en serie, en of de auto een Amerikaanse versie is die is omgebouwd naar Europese specificaties."],
  ],
  bronnen: [
    { titel: "Heritage Hub Italy: 60 jaar Alfa Romeo Spider Duetto (2026)", url: "https://www.heritagehubitaly.com/en-uk/heritage/news/alfa-romeo-spider-duetto" },
    { titel: "Heritage Hub Italy: Alfa Romeo Spider, vier series", url: "https://www.heritagehubitaly.com/en-uk/heritage/stories/alfa-romeo-spider" },
    { titel: "Stellantis Heritage: Alfa Romeo Spider 1600 Duetto", url: "https://stellantisheritage.com/en-uk/heritage/stories/alfa-romeo-spider-1600-duetto" },
    { titel: "Classic & Sports Car: 60 jaar Alfa Spider", url: "https://www.classicandsportscar.com/node/103261" },
    { titel: "Revs Institute: de Duetto in The Graduate", url: "https://automedia.revsinstitute.org/?p=87104" },
    { titel: "Alfa Romeo Owners Club UK: Osso di Seppia", url: "https://aroc-uk.com/105Register/articles/osso%206.pdf" },
    { titel: "Curbside Classic: Alfa Romeo Spider 1600 Duetto", url: "https://www.curbsideclassic.com/curbside-classics-european/museum-classics-1966-alfa-romeo-spider-1600-duetto-music-by-simon-garfunkuttlefish" },
    { titel: "RM Sotheby's: 1966 Alfa Romeo 1600 Duetto (St. Moritz 2023)", url: "https://rmsothebys.com/en/auctions/sm23/st--moritz/lots/p0011-1966-alfa-romeo-1600-duetto-spider/1339338" },
    { titel: "Wikipedia: Alfa Romeo Spider", url: "https://en.wikipedia.org/wiki/Alfa_Romeo_Spider" },
  ],
};
