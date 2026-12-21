import type { ModelInfo } from "./types";

export const VOLKSWAGEN_T2: ModelInfo = {
  sleutel: "volkswagen/transporter/t2",
  weergave: "T2",
  bijgewerkt: "2026-11-26",
  kop: "Geschiedenis van de Volkswagen T2",
  intro: [
    "De T2 volgde in 1967 de T1 op. Hij kreeg één grote, gebogen voorruit, een schuifdeur als standaard en meer ruimte. In Hannover werden er tot 1979 ongeveer 2,14 miljoen gebouwd. Als Westfalia-camper met hefdak werd de T2 het beeld van de jaren zeventig.",
    "Kenners onderscheiden de vroege T2a (1967 tot 1971), de overgangsversie T2a/b en de modernere T2b (vanaf 1972). In Brazilië bleef de T2 nog tot eind 2013 in productie. Voor de waarde maken uitvoering, motor, roest en vooral de staat van een camperinterieur veel uit.",
  ],
  kerncijfers: [
    ["Gebouwd in Hannover", "ongeveer 2,14 miljoen (1967 tot 1979)"],
    ["Vroege versie (T2a)", "augustus 1967 tot juli 1971"],
    ["Late versie (T2b)", "1972 tot 1979"],
    ["Motoren", "luchtgekoelde boxer, 1,6 tot 2,0 liter"],
    ["Vermogen", "47 tot 70 pk"],
    ["Laatste T2", "december 2013, Brazilië"],
  ],
  historie: [
    {
      kop: "Panoramaruit en schuifdeur",
      tekst: [
        "In 1967 begon in Hannover de productie van de tweede Transporter. Het opvallendste verschil met de T1 was de grote, gebogen voorruit in plaats van de gedeelde ruit, en het verdwijnen van de V-vorm in de voorkant. De T2 was ruim 20 centimeter langer, had standaard een schuifdeur en een nieuwe achteras.",
        "In het begin was er alleen een 1,6-liter motor met 47 pk. In de eerste jaren werden er in Hannover meer dan 1.000 T2's per dag gebouwd.",
      ],
    },
    {
      kop: "Van T2a naar T2b",
      tekst: [
        "De overgang naar de T2b ging stap voor stap. Van augustus 1971 tot juli 1972 kreeg de T2a al onderdelen van de latere versie, zoals grotere achterlichten en andere luchtinlaten. In 1972 verscheen de T2b, met onder meer schijfremmen voor en sterkere motoren.",
        "Vanaf 1971 kwamen er motoren van 1,7 en 1,8 liter met 66 en 68 pk. In 1975 volgde een tweeliter met 70 pk. Vanaf 1972 bouwde Volkswagen zelfs een elektrische T2 in kleine aantallen.",
      ],
    },
    {
      kop: "Camper en een lang leven in Brazilië",
      tekst: [
        "Westfalia bouwde de T2 om tot camper met een hefdak, keuken en slaapplaatsen. Daarmee werd de bus een symbool van reizen en vrijheid. In 1979 nam de T3 het over in Europa.",
        "In Brazilië bleef de T2 als Kombi in productie. De laatste 1.200 exemplaren werden in 2013 gebouwd als Kombi Last Edition. Op 31 december 2013 stopte de productie, omdat nieuwe veiligheidsregels de bus niet meer toelieten.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1967 tot 1971", titel: "T2a (Early Bay)", tekst: "Kleine ovale achterlichten en lage knipperlichten voor." },
    { jaar: "1971 tot 1972", titel: "T2a/b", tekst: "Overgangsversie met onderdelen van de latere T2b." },
    { jaar: "1972 tot 1979", titel: "T2b (Late Bay)", tekst: "Schijfremmen, grotere achterlichten en sterkere motoren." },
    { jaar: "1972", titel: "Elektro-Transporter", tekst: "Elektrische T2, in kleine aantallen gebouwd." },
    { jaar: "1975 tot 2013", titel: "T2 uit Brazilië", tekst: "Later als T2c, met eigen aanpassingen." },
    { jaar: "1979 tot 1992", titel: "Opvolger: T3", tekst: "Hoekiger, met eerst nog luchtgekoelde motoren." },
  ],
  carrosserie: [
    ["Kombi en Kleinbus", "Personenbus met ramen en banken voor zeven tot negen personen. De L-uitvoering had meer chroom en luxe."],
    ["Kastenwagen", "Dichte bestelwagen, veel gebruikt door bedrijven en overheden."],
    ["Pick-up en Doka", "Met open laadbak, met enkele of dubbele cabine."],
    ["Westfalia-camper", "Ingericht door Westfalia met hefdak, keuken, tafel en slaapplaatsen. Vanaf modeljaar 1971 ook in contrastkleuren."],
    ["Speciale opbouw", "Brandweer, ambulance, politie en andere bedrijfsvoertuigen."],
  ],
  motoren: [
    { naam: "1600", cc: 1584, pk: "47 of 50", jaren: "1967 tot 1979", opmerking: "Topsnelheid ruim 100 tot 110 km/u." },
    { naam: "1700", pk: "66", jaren: "vanaf 1971" },
    { naam: "1800", pk: "68", jaren: "1973 tot 1975" },
    { naam: "2000", pk: "70", jaren: "1975 tot 1979", opmerking: "Topsnelheid ruim 127 km/u." },
  ],
  facelifts: [
    { jaar: "1967 tot 1971", titel: "T2a", tekst: "Kleine ovale achterlichten, lage knipperlichten naast de grill en dunne bumpers met opstapje." },
    { jaar: "1971 tot 1972", titel: "T2a/b", tekst: "Grotere achterlichten en andere luchtinlaten, maar nog de vroege voorkant." },
    { jaar: "1972", titel: "T2b", tekst: "Knipperlichten hoger naast de grill, sterkere bumpers zonder opstapje en schijfremmen voor." },
  ],
  actiemodellen: [
    { naam: "Westfalia-camper", jaar: "1967 tot 1979", tekst: "De gewildste T2. Originele inrichting en hefdak tellen zwaar mee in de waarde; onderdelen van Westfalia zijn duur." },
    { naam: "Elektro-Transporter", jaar: "vanaf 1972", tekst: "Elektrische T2, in kleine aantallen gebouwd voor onder meer bedrijven en overheden." },
    { naam: "Kombi Last Edition", jaar: "2013", aantal: "1.200", tekst: "Afscheidsserie uit Brazilië in blauw en wit, met een 80 pk-benzinemotor. Niet officieel in Europa geleverd." },
  ],
  mijlpalen: [
    { jaar: "1967", titel: "Start", tekst: "De T2 vervangt de T1 in Hannover." },
    { jaar: "1972", titel: "T2b", tekst: "De gemoderniseerde versie." },
    { jaar: "1979", titel: "Einde in Europa", tekst: "Na ongeveer 2,14 miljoen T2's uit Hannover." },
    { jaar: "2013", titel: "Laatste T2", tekst: "31 december, Brazilië." },
  ],
  veilingen: [],
  autokopen: { pad: "/auto/volkswagen/transporter?year_min=1968&year_max=1979", momentopname: { aantal: 12, datum: "2026-11-26" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1596909323776-c830cc9b8de0?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Rood-witte Volkswagen T2 onder de bomen",
        fotograaf: "Aad van der Klaauw",
        fotograafUrl: "https://unsplash.com/@aklasta?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/red-and-white-volkswagen-t-2-van-on-road-during-daytime-xbZQ25m-tjM?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Vintage Volkswagen bus on paved road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een oranje T2 kampeerbus met hefdak aan een meer",
      prompt:
        "1974 Volkswagen T2 Westfalia camper van, orange and white two-tone paint, pop-up roof raised, parked on grass by a Dutch lake with reeds and a wooden jetty, early morning mist, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een blauwe T2 pick-up voor een kas",
      prompt:
        "1976 Volkswagen T2 single cab pick-up truck, light blue paint, wooden planks on the flatbed, parked at a Dutch flower nursery with greenhouses in the background, overcast daylight, documentary photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het front van een T2 met patina aan een gracht",
      prompt:
        "front three-quarter detail of a classic 1970s Volkswagen T2 bay window bus showing the large curved one-piece windscreen and round headlights, faded green paint with patina, Dutch canal houses blurred behind, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Wat is het verschil tussen een T2a en een T2b?", "De T2a (1967 tot 1971) heeft kleine ovale achterlichten, lage knipperlichten voor en trommelremmen. De T2b (vanaf 1972) heeft hoger geplaatste knipperlichten, grotere achterlichten, schijfremmen voor en sterkere motoren."],
    ["Hoeveel T2's zijn er gebouwd?", "In Hannover ongeveer 2,14 miljoen van 1967 tot 1979. Daarna bleef de T2 nog tot eind 2013 in productie in Brazilië."],
    ["Welke T2-motor is het prettigst?", "De tweeliter met 70 pk (vanaf 1975) wordt vaak aangeraden. De 1600 met 47 of 50 pk is eenvoudig maar traag."],
    ["Waar let een taxateur op bij een T2?", "Op roest in dorpels, wielkasten, vloer en rond de ruiten, op de originaliteit van de Westfalia-inrichting en het hefdak, en of motor en uitvoering kloppen met het bouwjaar."],
  ],
  bronnen: [
    { titel: "Stad Hannover: 70 jaar Bulli (persbericht Volkswagen Bedrijfswagens)", url: "https://www.hannover.de/Kultur-Freizeit/Geschichte-Geschichten/Echt-hann%C3%B6versch/Historisches-aus-Hannover/Made-in-Hannover-Der-Bulli/Der-Transporter-der-neuen-Generation/70-Jahre-Bulli-%E2%80%93-der-am-l%C3%A4ngsten-produzierte-Transporter-der-Welt" },
    { titel: "Volkswagen Bedrijfswagens UK: 70 jaar Transporter", url: "https://www.volkswagen-vans.co.uk/en/about-us/van-life/uk-enjoys-70-years-of-transporter.html" },
    { titel: "Auto Zeitung: VW T1, T2 en T3", url: "https://www.autozeitung.de/vw-t1-vw-t2-vw-t3-classic-cars-206760.html" },
    { titel: "Auto Bild: VW Bus T2 kopen", url: "https://www.autobild.de/klassik/artikel/vw-bus-t2-1162211.html" },
    { titel: "Auto motor und sport: VW Bus generatievergelijking", url: "https://www.auto-motor-und-sport.de/oldtimer/vw-bus-generationenvergleich-das-sind-die-wahren-bullis/" },
    { titel: "AutoScout24: VW T2", url: "https://www.autoscout24.de/auto/vw/vw-t2/" },
    { titel: "Mobile.de: T1 tot T3, de beste VW-bussen", url: "https://www.mobile.de/magazin/artikel/t1-bis-t3-die-besten-vw-busse-31636" },
    { titel: "Auto Zeitung: VW T2 Last Edition", url: "https://www.autozeitung.de/vw-t2-last-edition-bulli-produktion-brasilien-endet-mit-sondermodell-nach-56-jahren-ist-es-aus-63947.html" },
    { titel: "Autokopen.nl: Volkswagen Transporter (1968 tot 1979) te koop", url: "https://autokopen.nl/auto/volkswagen/transporter?year_min=1968&year_max=1979" },
  ],
};
