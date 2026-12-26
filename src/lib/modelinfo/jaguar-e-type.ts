import type { ModelInfo } from "./types";

export const JAGUAR_E_TYPE: ModelInfo = {
  sleutel: "jaguar/e-type",
  weergave: "E-Type",
  bijgewerkt: "2026-11-28",
  kop: "Geschiedenis van de Jaguar E-Type",
  intro: [
    "Op 15 maart 1961 stelde Jaguar de E-Type voor aan de pers in het Parc des Eaux-Vives in Genève, vlak voor de autosalon. De opvolger van de XK150 was ontworpen door Malcolm Sayer, had een zescilinder van 3,8 liter en volgens Jaguar een topsnelheid van 150 mijl per uur. In de Verenigde Staten heette hij XK-E.",
    "Tot halverwege de jaren zeventig bouwde Jaguar in Coventry ongeveer 72.500 E-Types, in drie series. De waarde verschilt sterk per serie, carrosserie en motor: een vroege Series 1-roadster is doorgaans duidelijk meer waard dan een Series 2 of 3. Originaliteit, matching numbers en de kwaliteit van restauraties wegen zwaar.",
  ],
  kerncijfers: [
    ["Gebouwd", "ongeveer 72.500 (1961 tot 1975)"],
    ["Series 1", "ongeveer 38.400"],
    ["Series 2", "ongeveer 18.800"],
    ["Series 3 (V12)", "ongeveer 15.300"],
    ["Ontwerper", "Malcolm Sayer"],
    ["Fabriek", "Coventry, Engeland"],
  ],
  historie: [
    {
      kop: "Een nachtelijke rit naar Genève",
      tekst: [
        "Jaguar werkte tot het laatste moment aan de presentatie. Twee auto's gingen naar Genève: een grijze coupé met kenteken 9600 HP en een British Racing Green roadster. De roadster werd 's nachts vanuit Coventry naar Genève gereden om op tijd te zijn. De E-Type kreeg een zelfdragende middensectie, een techniek die Jaguar had ontwikkeld met de raceauto's C-Type en D-Type.",
        "In het begin werd de E-Type alleen geëxporteerd. Er was een coupé (fixed head coupé) en een roadster (open two seater), beide met de 3,8 liter zescilinder.",
      ],
    },
    {
      kop: "4.2 en de 2+2",
      tekst: [
        "In 1964 kreeg de E-Type een 4,2 liter motor; dat werd met bijna 23.000 exemplaren de meest gebouwde versie van de Series 1. In 1966 volgde de 2+2, een coupé met langere wielbasis en twee kleine achterzitjes.",
        "Van de Series 1 roadster werden 7.828 exemplaren met de 3,8 liter en 6.749 met de 4,2 liter gebouwd, links- en rechtsgestuurd samen.",
      ],
    },
    {
      kop: "Series 2: aangepast voor Amerika",
      tekst: [
        "Om aan de nieuwe Amerikaanse veiligheidseisen te voldoen, kwam in 1968 de Series 2. Die heeft doorlopende bumpers, grotere stadslichten en richtingaanwijzers onder de bumper, een grotere grille, twee elektrische ventilatoren, sterkere remmen en een schuinere voorruit.",
      ],
    },
    {
      kop: "Series 3 met V12 en het einde",
      tekst: [
        "In 1971 kwam de Series 3 met de nieuwe 5,3 liter V12 van Jaguar, betere remmen en stuurbekrachtiging. De coupé met korte wielbasis verviel; de Series 3 bestond alleen als roadster en als 2+2 coupé, beide op de lange wielbasis. Een automaat, spaakwielen en airconditioning waren leverbaar.",
        "De laatste E-Type, een zwarte V12-roadster met kenteken HDU 555N, werd in 1974 gebouwd. In 1975 nam de XJ-S de plaats van de E-Type in.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1957 tot 1961", titel: "Voorganger: XK150", tekst: "De laatste XK." },
    { jaar: "1961 tot 1964", titel: "Series 1, 3.8", tekst: "Coupé en roadster met 3,8 liter zescilinder." },
    { jaar: "1962 tot 1964", titel: "Low Drag Coupé en Lightweight", tekst: "Raceversies; 12 Lightweights gebouwd." },
    { jaar: "1964 tot 1968", titel: "Series 1, 4.2", tekst: "Grotere motor; vanaf 1966 ook als 2+2." },
    { jaar: "1968 tot 1971", titel: "Series 2", tekst: "Aangepast aan de Amerikaanse veiligheidseisen." },
    { jaar: "1971 tot 1975", titel: "Series 3 V12", tekst: "5,3 liter V12, alleen op de lange wielbasis." },
    { jaar: "1975", titel: "Opvolger: XJ-S", tekst: "Grand tourer met V12." },
  ],
  carrosserie: [
    ["Roadster (open two seater)", "Tweezitter met stoffen kap. Rechtsgestuurde roadsters zijn met 4.750 stuks schaars."],
    ["Coupé (fixed head coupé)", "Tweezitter met vast dak en achterklep. Niet meer in de Series 3."],
    ["2+2 coupé", "Vanaf 1966, langere wielbasis en twee kleine achterzitjes. In de Series 3 de enige coupé."],
  ],
  motoren: [
    { naam: "3.8 zescilinder (XK)", jaren: "1961 tot 1964", opmerking: "Series 1." },
    { naam: "4.2 zescilinder (XK)", jaren: "1964 tot 1971", opmerking: "Series 1 en Series 2." },
    { naam: "5.3 V12", jaren: "1971 tot 1975", opmerking: "Series 3; herkenbaar aan vier uitlaateinden en het V12-embleem achterop." },
  ],
  facelifts: [
    { jaar: "1961 tot 1968", titel: "Series 1", tekst: "Kleine grille, kleine stadslichten en achterlichten boven de bumper." },
    { jaar: "1968 tot 1971", titel: "Series 2", tekst: "Doorlopende achterbumper, grotere richtingaanwijzers, achterlichten onder de bumper, grotere grille en een minder rechtopstaande voorruit." },
    { jaar: "1971 tot 1975", titel: "Series 3", tekst: "Lange wielbasis, grotere grille, V12-embleem en vier uitlaateinden." },
  ],
  actiemodellen: [
    { naam: "Low Drag Coupé", jaar: "1962", aantal: "1", tekst: "Werkauto met aangepast, aerodynamischer dak en achterkant van Malcolm Sayer." },
    { naam: "Lightweight", jaar: "1963 tot 1964", aantal: "12", tekst: "Racewagen met aluminium carrosserie. Er waren er 18 gepland." },
    { naam: "Series 3 met zescilinder", jaar: "1971", aantal: "1", tekst: "Naast de V12 werd een zescilinder aangekondigd; daarvan werd er maar één als zodanig gebouwd." },
  ],
  mijlpalen: [
    { jaar: "1961", titel: "Première", tekst: "15 maart, Genève." },
    { jaar: "1964", titel: "4.2", tekst: "Grotere zescilinder." },
    { jaar: "1966", titel: "2+2", tekst: "Coupé met langere wielbasis." },
    { jaar: "1968", titel: "Series 2", tekst: "Voor de Amerikaanse regels." },
    { jaar: "1971", titel: "V12", tekst: "Series 3." },
    { jaar: "1974", titel: "Laatste auto", tekst: "Zwarte V12-roadster, HDU 555N." },
  ],
  veilingen: [
    {
      datum: "19 januari 2017",
      auto: "E-Type Lightweight uit 1963, winnaar van het Australian GT Championship",
      bedrag: "€ 6.909.000", origineel: "$ 7.370.000",
      veiling: "Bonhams, Scottsdale (duurste E-Type ooit op een veiling)",
      bron: "https://hagerty.com/media/?p=3544",
    },
  ],
  autokopen: { pad: "/auto/jaguar/e-type" },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1655207297101-74aadf311205?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Grijze Jaguar E-type coupé op een oprit",
        fotograaf: "Jason Clifton",
        fotograafUrl: "https://unsplash.com/@jasonclifton?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-car-on-a-road-DkKlMhV7ftA?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A car on a road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een E-Type Series 1 roadster langs een Nederlandse rivier",
      prompt:
        "1963 Jaguar E-Type Series 1 roadster, British Racing Green paint, chrome wire wheels, soft top folded, parked on a quiet dike road along a Dutch river with willow trees, soft morning light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Coupé en roadster naast elkaar",
      prompt:
        "two classic 1960s Jaguar E-Types side by side: an opalescent gunmetal grey fixed head coupe and a cream roadster with the top down, parked on the gravel drive of a Dutch country estate, overcast summer day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De lange motorkap van een vroege E-Type",
      prompt:
        "close-up detail of the long bonnet and covered headlight of a 1962 Jaguar E-Type Series 1, dark red paint, chrome trim, reflections of autumn trees, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel E-Types zijn er gebouwd?", "Ongeveer 72.500, van 1961 tot 1975: zo'n 38.400 Series 1, 18.800 Series 2 en 15.300 Series 3. De bronnen verschillen onderling enkele tientallen auto's."],
    ["Wat is het verschil tussen Series 1, 2 en 3?", "De Series 1 (1961 tot 1968) is de oorspronkelijke vorm, met 3,8 of 4,2 liter. De Series 2 (1968 tot 1971) is aangepast voor de Amerikaanse regels, met doorlopende bumpers en een grotere grille. De Series 3 (1971 tot 1975) heeft een V12 en alleen de lange wielbasis."],
    ["Welke E-Type is het meest waard?", "Van de gewone modellen meestal de vroege Series 1-roadster. De duurste ooit was een Lightweight-racewagen uit 1963, die in 2017 bij Bonhams omgerekend zo'n € 6,9 miljoen opbracht ($ 7,37 miljoen)."],
    ["Waar let een taxateur op bij een E-Type?", "Op roest in de dorpels, bodem en de middensectie, matching numbers van motor en carrosserie, de kwaliteit van eerdere restauraties en of een auto later is omgebouwd, bijvoorbeeld van coupé naar roadster of van links- naar rechtsgestuurd."],
  ],
  bronnen: [
    { titel: "Jaguar Daimler Heritage Trust: E-Type Evolution", url: "https://jaguarheritage.com/e-type-evolution-exhibition" },
    { titel: "Autocar: 60 jaar Jaguar E-Type", url: "https://www.autocar.co.uk/node/107922" },
    { titel: "Autocar: geschiedenis van de E-Type", url: "https://autocar.co.uk/node/79509" },
    { titel: "JDCSA Classic Marque: 60 feiten over de E-Type (oktober 2021)", url: "https://issuu.com/jdcsa/docs/jdcsa_classic_marque_october_2021/s/13590836" },
    { titel: "E-Type UK: geschiedenis van de E-Type", url: "https://etypeuk.com/discover/history" },
    { titel: "Unique Cars and Parts: Jaguar E-Type", url: "https://www.uniquecarsandparts.com/jaguar_e_type.htm" },
    { titel: "Hagerty: Bonhams Scottsdale 2017", url: "https://hagerty.com/media/?p=3544" },
    { titel: "Sports Car Market: E-Type Lightweight", url: "https://www.sportscarmarket.com/?p=465217" },
    { titel: "Wikipedia: Jaguar E-Type", url: "https://en.wikipedia.org/wiki/Jaguar_E-Type" },
  ],
};
