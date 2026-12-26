import type { ModelInfo } from "./types";

export const CITROEN_DS: ModelInfo = {
  sleutel: "citroen/ds",
  weergave: "DS",
  bijgewerkt: "2026-11-25",
  kop: "Geschiedenis van de Citroën DS",
  intro: [
    "De DS was in 1955 zijn tijd ver vooruit: een gestroomlijnde carrosserie, hydropneumatische vering die de auto op hoogte houdt en schijfremmen voor. In het Frans klinkt DS als déesse, godin. Citroën bouwde er in twintig jaar bijna 1,5 miljoen van, inclusief de eenvoudigere ID.",
    "Voor taxatie is de DS een model met grote verschillen: een ID of D Spécial is een heel andere auto dan een DS 23 Pallas met injectie of een cabriolet van Chapron. Bouwjaar, motor, uitvoering en de staat van de hydrauliek bepalen de waarde.",
  ],
  kerncijfers: [
    ["Gebouwd", "1.455.746 stuks (1955 tot 1975)"],
    ["Presentatie", "oktober 1955, Autosalon van Parijs"],
    ["Bestellingen", "ongeveer 12.000 op de eerste salondag"],
    ["Laatste DS", "24 april 1975, Quai de Javel (Parijs)"],
    ["Ontwerp", "Flaminio Bertoni, André Lefèbvre, Paul Magès"],
    ["Fabriekscabriolets", "ongeveer 1.365, door Chapron"],
  ],
  historie: [
    {
      kop: "Een godin op de Autosalon",
      tekst: [
        "De DS werd ontwikkeld door een team rond ingenieur André Lefèbvre, die eerder ook aan de 2CV werkte. Paul Magès bedacht de hydropneumatische vering en beeldhouwer en ontwerper Flaminio Bertoni gaf de auto zijn vorm.",
        "In oktober 1955 stond de DS 19 op de Autosalon van Parijs in het Grand Palais. De belangstelling was enorm: aan het eind van de eerste dag had Citroën ongeveer 12.000 vaste bestellingen. De productie aan de Quai de Javel in Parijs begon de dag na de presentatie.",
      ],
    },
    {
      kop: "ID, Break en Pallas",
      tekst: [
        "In 1957 kwam de ID 19, een goedkopere versie zonder bekrachtigde stuur- en remsystemen maar met dezelfde vering. De ID werd uiteindelijk de meest verkochte versie. In 1958 volgde de Break, een ruime stationwagen die ook als Familiale en als ambulance werd gebruikt.",
        "In 1964 verscheen de DS Pallas, een luxe uitvoering met extra verlichting, chroom en betere bekleding. Vanaf 1961 verkocht Citroën ook een cabriolet die door carrossier Henri Chapron werd gebouwd.",
      ],
    },
    {
      kop: "Petit-Clamart en de laatste versies",
      tekst: [
        "In augustus 1962 overleefde president Charles de Gaulle in zijn DS een aanslag bij Petit-Clamart. Ondanks lekgeschoten banden kon de chauffeur doorrijden. De DS werd daarna dé auto van de Franse staat.",
        "In 1967 kreeg de DS een nieuwe neus met vier koplampen achter glas, ontworpen door Robert Opron. Bij de duurdere versies draaiden de binnenste koplampen mee met het stuur. In 1969 kreeg de DS 21 elektronische injectie en in 1972 kwam de DS 23. Op 24 april 1975 rolde de laatste DS van de band, een DS 23 Pallas met injectie. Opvolger was de CX.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1955", titel: "DS 19", tekst: "Het eerste model met 1.911 cc en 75 pk." },
    { jaar: "1957", titel: "ID 19", tekst: "Eenvoudigere en goedkopere versie, later de best verkochte." },
    { jaar: "1958", titel: "Break en Familiale", tekst: "Stationwagen met zeven of negen zitplaatsen." },
    { jaar: "1961", titel: "Cabriolet van Chapron", tekst: "Fabriekscabriolet, verkocht via de Citroën-dealers." },
    { jaar: "1964", titel: "DS Pallas", tekst: "Luxe uitvoering met extra koplampen en sierdelen." },
    { jaar: "1965", titel: "DS 21", tekst: "2.175 cc en 109 pk, topsnelheid 175 km/u." },
    { jaar: "1967", titel: "Nieuwe neus", tekst: "Vier koplampen achter glas, bij de duurdere versies meedraaiend." },
    { jaar: "1969", titel: "D Spécial en D Super", tekst: "Vervangen de ID 19 en ID 20. De DS 21 krijgt elektronische injectie." },
    { jaar: "1972", titel: "DS 23", tekst: "Met carburateur of injectie (DS 23 IE), de krachtigste DS." },
  ],
  carrosserie: [
    ["Berline", "De vierdeurs sedan, verreweg het meest gebouwd."],
    ["Break, Familiale en Commerciale", "Stationwagen met veel ruimte. De Familiale heeft klapstoeltjes voor extra passagiers. Ook als ambulance gebouwd."],
    ["Cabriolet (Décapotable)", "Tweedeurs cabriolet van Henri Chapron. Volgens Sports Car Market werden er van 1960 tot 1971 ongeveer 1.365 fabriekscabriolets gebouwd."],
    ["Prestige", "Luxe uitvoering met een scheidingsruit achter de bestuurder, bedoeld voor zakelijk vervoer met chauffeur."],
  ],
  motoren: [
    { naam: "DS 19 en ID 19", cc: 1911, pk: "75 (DS 19)", jaren: "1955 tot 1969" },
    { naam: "DS 21", cc: 2175, pk: "109", jaren: "1965 tot 1972" },
    { naam: "DS 21 injectie", cc: 2175, jaren: "1969 tot 1972", opmerking: "Elektronische injectie." },
    { naam: "DS 23", cc: 2347, pk: "124 (carburateur)", jaren: "1972 tot 1975" },
    { naam: "DS 23 IE", cc: 2347, pk: "141", jaren: "1972 tot 1975", opmerking: "Elektronische injectie, topsnelheid bijna 190 km/u." },
  ],
  facelifts: [
    { jaar: "1955 tot 1962", titel: "Eerste versie", tekst: "Ronde koplampen en grote ventilatieroosters in de voorschermen." },
    { jaar: "september 1961", titel: "Nieuw dashboard", tekst: "Helemaal zwart dashboard met een lichtgrijze strip." },
    { jaar: "september 1962", titel: "Nieuwe neus", tekst: "Gladdere voorkant zonder de grote roosters in de schermen, met een hogere topsnelheid." },
    { jaar: "1967", titel: "Vier koplampen achter glas", tekst: "De bekendste DS-neus. Bij Pallas, Prestige en cabriolet draaien de binnenste lampen mee met het stuur." },
    { jaar: "1969", titel: "Drie ronde meters", tekst: "Nieuw dashboard met drie ronde instrumenten." },
  ],
  actiemodellen: [
    { naam: "Pallas", jaar: "1964 tot 1975", tekst: "De luxe uitvoering met extra verlichting, chroomstrips en luxere bekleding. Een Pallas is meestal meer waard dan een gewone DS." },
    { naam: "Décapotable door Chapron", jaar: "1961 tot 1971", aantal: "ongeveer 1.365", tekst: "De fabriekscabriolet. Echte exemplaren hebben een plaatje met het carrosserienummer van Chapron; laat de echtheid altijd controleren." },
    { naam: "Présidentielle", jaar: "jaren zestig", aantal: "1", tekst: "Speciale staatsauto voor president De Gaulle, gebouwd door Chapron." },
  ],
  mijlpalen: [
    { jaar: "1955", titel: "Presentatie", tekst: "Ongeveer 12.000 bestellingen op de eerste dag van de Autosalon." },
    { jaar: "1962", titel: "Petit-Clamart", tekst: "De DS van De Gaulle rijdt na een aanslag door op lekke banden." },
    { jaar: "1969", titel: "Injectie", tekst: "De DS 21 krijgt elektronische brandstofinjectie." },
    { jaar: "1975", titel: "Einde", tekst: "24 april, na 1.455.746 exemplaren." },
  ],
  veilingen: [
    {
      datum: "februari 2009",
      auto: "DS 23 cabriolet van Chapron uit 1973",
      bedrag: "€ 337.500",
      veiling: "Rétromobile, Parijs",
      bron: "https://www.autoblog.com/2009/02/11/rare-citroen-ds-convertible-feches-440k-at-retromobile-auction/",
    },
    {
      datum: "2023",
      auto: "DS 19 cabriolet van Chapron uit 1965",
      bedrag: "€ 268.000", origineel: "$ 291.000",
      veiling: "RM Sotheby's, Monterey",
      bron: "https://rmsothebys.com/auctions/mo23/lots/r0174-1965-citroen-ds-19-cabriolet-by-chapron",
    },
  ],
  autokopen: { pad: "/auto/citroen/ds", momentopname: { aantal: 23, mediaan: 34450, datum: "2026-11-25" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1680986427660-77794a67ee20?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Blauwe Citroën DS op een oprit met kinderkopjes",
        fotograaf: "Arno Senoner",
        fotograafUrl: "https://unsplash.com/@arnosenoner?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-blue-car-is-parked-on-a-cobblestone-driveway-aT5yzNoEY40?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A blue car is parked on a cobblestone driveway",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een lichtgroene DS op de snelweg",
      ai: false,
      prompt:
        "1970 Citroën DS 21 Pallas sedan, dark aubergine paint, four covered headlamps glowing, parked on a tree-lined Dutch country lane with tall poplars at dusk, misty atmosphere, shot on Kodak Portra 800, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een bordeauxrode DS met wit dak in het bos",
      ai: false,
      prompt:
        "1968 Citroën DS Break estate car, pale beige paint, rear tailgate open, parked in front of a classic Dutch villa with a gravel drive, soft overcast daylight, documentary car photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Een zilvergrijze DS van voren",
      ai: false,
      prompt:
        "close-up detail of the front of a late 1960s Citroën DS showing the four headlamps behind curved glass covers, dark blue paint, reflections of an old Dutch town street, shallow depth of field, editorial photography --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Citroën DS'en zijn er gebouwd?", "Van 1955 tot 1975 bouwde Citroën 1.455.746 exemplaren van de DS en ID, in zes landen. Het overgrote deel kwam uit de fabriek aan de Quai de Javel in Parijs."],
    ["Wat is het verschil tussen een DS en een ID?", "De ID is de eenvoudigere versie, met dezelfde hydropneumatische vering maar zonder bekrachtigde besturing en remmen zoals de DS die had. De ID was goedkoper en werd veel verkocht."],
    ["Wat maakt een DS Pallas bijzonder?", "De Pallas uit 1964 is de luxe uitvoering met extra verlichting, chroom en betere bekleding. Een goede Pallas brengt meestal meer op dan een gewone DS."],
    ["Waar let een taxateur op bij een DS?", "Op roest in de bodem en dorpels, de staat van de hydraulische vering, het juiste type motor en of uitvoering, kleur en interieur bij elkaar horen. Een cabriolet moet een echte Chapron zijn."],
  ],
  bronnen: [
    { titel: "Stellantis: DS, a 70-year history", url: "https://www.media.stellantis.com/uk-en/ds/press/ds-a-70-year-history" },
    { titel: "Stellantis: 70 Jahre DS", url: "https://www.media.stellantis.com/de-de/ds/press/70-jahre-ds-ein-ikonisches-automobil-feiert-geburtstag" },
    { titel: "Stellantis: 24 aprile 1975, de laatste DS", url: "https://www.media.stellantis.com/it-it/ds/press/24-aprile-1975-la-dea-delle-automobili-esce-di-produzione-per-entrare-nella-storia" },
    { titel: "Automotive World: DS, a 70-year history", url: "https://www.automotiveworld.com/news-releases/ds-a-70-year-history" },
    { titel: "Motor1: Citroën DS wordt 70", url: "https://www.motor1.com/news/750086/citroen-ds-70th-anniversary-1955/" },
    { titel: "Motor1: Citroën DS wordt 50, de feiten", url: "https://de.motor1.com/news/170584/citroen-ds-wird-50-fahren-wie-die-gottin-in-frankreich/" },
    { titel: "Caradisiac: DS 20 Pallas en de geschiedenis", url: "https://www.caradisiac.com/Citroen-DS-20-Pallas-1974-vs-Citroen-C6-3-0-V6-HDi-2012-un-peu-d-Histoire-82221.htm" },
    { titel: "Rétromobile: 70 jaar DS", url: "https://www.retromobile.com/en/news/light-on-exhibition-ds-artworks-70-years" },
    { titel: "Wikipedia: Citroën DS", url: "https://en.wikipedia.org/wiki/Citro%C3%ABn_DS" },
    { titel: "Sports Car Market: 1970 Citroën DS 21 Décapotable", url: "https://www.sportscarmarket.com/?p=650761" },
    { titel: "Auto Express: DS en Charles de Gaulle", url: "https://autoexpress.co.uk/ds/92731/ds-the-history-of-citroen-luxury-in-pictures" },
    { titel: "Autokopen.nl: Citroën DS te koop", url: "https://autokopen.nl/auto/citroen/ds" },
  ],
};
