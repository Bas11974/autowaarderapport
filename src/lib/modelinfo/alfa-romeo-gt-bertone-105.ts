import type { ModelInfo } from "./types";

export const ALFA_GT_BERTONE: ModelInfo = {
  sleutel: "alfa-romeo/gt/bertone-105",
  weergave: "GT Bertone",
  bijgewerkt: "2026-12-01",
  kop: "Geschiedenis van de Alfa Romeo GT Bertone (105)",
  intro: [
    "Op 9 september 1963 presenteerde Alfa Romeo in Arese de Giulia Sprint GT, daarna volgde de publiekspremière op de IAA in Frankfurt. Het coupé was een vroeg werk van Giorgetto Giugiaro bij Bertone en wordt door liefhebbers kortweg 'Bertone' genoemd. Tot 1976 werden er 225.215 gebouwd, als eerste Alfa in de nieuwe fabriek in Arese.",
    "Uit de Sprint GT groeide een hele familie: GT Veloce, GT Junior, 1750 GTV, 2000 GTV en de raceversie GTA. Voor de waarde tellen vooral de versie en motor, roest, de originaliteit en de onderhoudshistorie. Een echte GTA brengt een veelvoud op van een gewone GT Junior.",
  ],
  kerncijfers: [
    ["Gebouwd", "225.215 Bertone-coupés (1963 tot 1976)"],
    ["Bouwperiode", "1963 tot 1977"],
    ["Ontwerp", "Giorgetto Giugiaro bij Bertone"],
    ["Fabriek", "Arese, Milaan"],
    ["Motoren", "Viercilinder met twee nokkenassen, 1,3 tot 2,0 liter"],
    ["Carrosserie", "2+2 coupé, ook als cabriolet (GTC)"],
  ],
  historie: [
    {
      kop: "De Giulia Sprint GT",
      tekst: [
        "De Giulia Sprint GT verving de Giulietta Sprint. Het coupé stond op een ingekorte bodemplaat van de Giulia-sedan en werd niet bij Bertone, maar in de nieuwe Alfa-fabriek in Arese gebouwd. Op de voorspatborden zat een rechthoekig embleem 'Disegno di Bertone'.",
        "In 1964 debuteerde de cabrioversie GTC, die vanaf 1965 bij Carrozzeria Touring werd gebouwd. Na het faillissement van Touring stopte de productie in 1966, na ongeveer 1.000 stuks.",
      ],
    },
    {
      kop: "GTA: de lichte raceversie",
      tekst: [
        "In 1965 kwam de Giulia Sprint GTA, met première in Amsterdam. De A staat voor 'alleggerita', Italiaans voor lichter gemaakt. Voor de homologatie bouwde Alfa Romeo van 1965 tot 1968 500 GTA's met 1,6 liter, en in de zeven jaar daarna nog eens ongeveer 490 GTA 1300 Junior en GTAm.",
        "De GTA 1300 Junior werd vanaf 1968 bij Alfa Romeo in Arese en bij Autodelta gebouwd voor de 1.300 cc-klasse in de toerwagensport. Zijn motor was afgeleid van de 1600 met een kortere slag.",
      ],
    },
    {
      kop: "GT Veloce, GT Junior en 1750 GTV",
      tekst: [
        "In 1966 werd de Sprint GT de GT Veloce met 109 pk. Datzelfde jaar kwam de GT 1300 Junior als instapversie, met als eerste de ATE-schijfremmen die later ook op de GT Veloce kwamen.",
        "In 1967 volgde de 1750 GT Veloce met 1.779 cc en dubbele koplampen. Hij verloor de getrapte motorkap van de eerdere modellen; alleen de GTA hield die tot het einde.",
      ],
    },
    {
      kop: "2000 GTV en het einde",
      tekst: [
        "In 1971 werd de 2000 GT Veloce met 1.962 cc het nieuwe topmodel. In 1972 kwam de GT 1600 Junior tussen de 1300 Junior en de 2000 GTV. Ook bood Alfa toen de GT Junior Zagato aan, met een heel ander, aerodynamisch tweezitscoupé van Zagato.",
        "In 1976 stopte de productie van de 2000 GTV in Italië. In Zuid-Afrika werden er tot 1977 nog 2000 GTV's gebouwd.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1963 tot 1966", titel: "Giulia Sprint GT", tekst: "1.570 cc, het eerste Bertone-coupé." },
    { jaar: "1964 tot 1966", titel: "Giulia Sprint GTC", tekst: "Cabrio van Touring, ongeveer 1.000 stuks." },
    { jaar: "1965 tot 1968", titel: "Sprint GT Veloce", tekst: "14.240 gebouwd." },
    { jaar: "vanaf 1966", titel: "GT 1300 Junior", tekst: "De instapversie." },
    { jaar: "1967 tot 1972", titel: "1750 GT Veloce", tekst: "Dubbele koplampen, vlakke motorkap." },
    { jaar: "1971 tot 1976", titel: "2000 GT Veloce", tekst: "37.459 gebouwd." },
  ],
  carrosserie: [
    ["Coupé (2+2)", "De Bertone-carrosserie voor Sprint GT, GT Veloce, GT Junior, 1750 en 2000 GTV."],
    ["Cabriolet (GTC)", "Door Touring gebouwd, 1964 tot 1966, ongeveer 1.000 stuks."],
    ["GTA", "Lichtere carrosserie voor de racerij, met getrapte motorkap."],
    ["GT Junior Zagato", "Ander tweezitscoupé van Zagato op dezelfde techniek."],
  ],
  motoren: [
    { naam: "1300 (GT Junior)", cc: 1290, jaren: "vanaf 1966" },
    { naam: "1600 (Sprint GT en GT Veloce)", cc: 1570, pk: "109 (GT Veloce)", jaren: "1963 tot 1968" },
    { naam: "1600 (GT 1600 Junior)", cc: 1570, jaren: "1972 tot 1976" },
    { naam: "1750 (1750 GT Veloce)", cc: 1779, pk: "118", jaren: "1967 tot 1972" },
    { naam: "2000 (2000 GT Veloce)", cc: 1962, jaren: "1971 tot 1976" },
  ],
  facelifts: [
    { jaar: "1963 tot 1967", titel: "Getrapte motorkap", tekst: "De vroege Sprint GT, GT Veloce en GT Junior hebben het opvallende 'trapje' aan de voorkant van de motorkap." },
    { jaar: "vanaf 1967", titel: "Vlakke voorkant", tekst: "De 1750 GTV kreeg een vlakke motorkap en dubbele koplampen." },
  ],
  actiemodellen: [
    { naam: "Giulia Sprint GTA", jaar: "1965 tot 1968", aantal: "500", tekst: "Lichtgewicht homologatiemodel voor de toerwagensport." },
    { naam: "GTA 1300 Junior en GTAm", jaar: "1968 tot 1975", aantal: "ongeveer 490 samen", tekst: "Kleinere en grotere afgeleiden van de GTA." },
    { naam: "Giulia Sprint GTC", jaar: "1964 tot 1966", aantal: "ongeveer 1.000", tekst: "Cabriolet, gebouwd door Touring." },
  ],
  mijlpalen: [
    { jaar: "1963", titel: "Presentatie", tekst: "9 september in Arese." },
    { jaar: "1965", titel: "GTA", tekst: "Première in Amsterdam." },
    { jaar: "1967", titel: "1750 GTV", tekst: "Nieuwe voorkant." },
    { jaar: "1976", titel: "Einde in Italië", tekst: "Na 225.215 coupés." },
  ],
  veilingen: [
    {
      datum: "november 2016",
      auto: "Giulia Sprint GTA Stradale uit 1965",
      bedrag: "€ 336.000",
      veiling: "RM Sotheby's, Milaan",
      bron: "https://rmsothebys.com/auctions/tv16/lots/r1048-1965-alfa-romeo-giulia-sprint-gta",
    },
    {
      datum: "augustus 2014",
      auto: "Giulia GTA 1300 Junior Stradale uit 1968 met 7.325 mijl",
      bedrag: "€ 164.000", origineel: "$ 220.000",
      veiling: "RM Sotheby's, Monterey",
      bron: "https://rmsothebys.com/auctions/mo14/lots/r110-1968-alfa-romeo-giulia-gta-1300-junior-stradale-by-bertone",
    },
  ],
  autokopen: { pad: "/auto/alfa-romeo/gt?year_min=1963&year_max=1977", momentopname: { aantal: 7, datum: "2026-12-01" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1785103336117-dbf3d5ddf70d?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Witte Alfa Romeo GT Bertone onder de bomen",
        fotograaf: "Kevin Musumbu",
        fotograafUrl: "https://unsplash.com/@musumbukevin?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/white-vintage-alfa-romeo-car-parked-under-trees-YvHCWoCfQc4?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "White vintage alfa romeo car parked under trees",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode Alfa Romeo GT Junior langs een Nederlandse gracht",
      prompt:
        "1970 Alfa Romeo GT 1300 Junior Bertone coupe, Alfa red paint, chrome bumpers, steel wheels with hubcaps, parked along a quiet Dutch canal with brick houses and a bicycle against a tree, soft spring morning light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een vroege Sprint GT naast een 2000 GTV",
      prompt:
        "two Alfa Romeo Bertone coupes side by side: an early 1960s white Giulia Sprint GT with stepped bonnet and single headlights, and a dark green early 1970s 2000 GT Veloce with twin headlights, parked on a cobblestone square, overcast day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het 'trapje' in de motorkap van een vroege GT",
      prompt:
        "close-up detail of the stepped front bonnet edge and grille of an early Alfa Romeo Giulia Sprint GT, light blue paint, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Alfa Romeo Bertone-coupés zijn er gebouwd?", "225.215 van 1963 tot 1976, in Arese."],
    ["Wat betekent GTA?", "Gran Turismo Alleggerita: een lichter gemaakte versie voor de racerij. Van de 1600 GTA werden er 500 gebouwd."],
    ["Wat is het verschil tussen de GT Junior en de GTV?", "De GT Junior was de instapversie met 1,3 of later 1,6 liter. De GT Veloce (GTV) was de snellere versie met 1,6, 1,75 of 2,0 liter."],
    ["Waar let een taxateur op bij een Bertone?", "Op roest in dorpels, wielkasten, bodem en rond de ruiten, de originaliteit van motor en versie en of het chassisnummer klopt met de opgegeven uitvoering, zeker bij een GTA."],
  ],
  bronnen: [
    { titel: "AutoScout24: 50 jaar Giulia Sprint GT", url: "https://www.autoscout24.at/informieren/news/bericht-50-jahre-alfa-romeo-giulia-sprint-gt/" },
    { titel: "Autohaus: 60 jaar Giulia Sprint GT", url: "https://www.autohaus.de/nachrichten/autohersteller/60-jahre-alfa-romeo-giulia-sprint-gt-velocita-in-verfuehrerischer-italianita-3348752" },
    { titel: "Motor1 Italia: 40 jaar Giulia GT", url: "https://it.motor1.com/news/186842/alfa-romeo-giulia-gt/" },
    { titel: "RM Sotheby's: Giulia Sprint GTA (2021)", url: "https://rmsothebys.com/auctions/pa21/lots/r0061-1965-alfa-romeo-giulia-sprint-gta-by-bertone" },
    { titel: "Conceptcarz: Alfa Romeo GT Veloce", url: "https://www.conceptcarz.com/w18692/alfa-romeo-gt-veloce.aspx" },
    { titel: "Wikipedia: Alfa Romeo 105/115 Series Coupés", url: "https://en.wikipedia.org/wiki/Alfa_Romeo_105/115_Series_Coup%C3%A9s" },
    { titel: "Autokopen.nl: Alfa Romeo GT (1963 tot 1977) te koop", url: "https://autokopen.nl/auto/alfa-romeo/gt?year_min=1963&year_max=1977" },
  ],
};
