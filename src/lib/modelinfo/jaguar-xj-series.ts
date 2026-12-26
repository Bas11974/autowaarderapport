import type { ModelInfo } from "./types";

export const JAGUAR_XJ_SERIES: ModelInfo = {
  sleutel: "jaguar/xj/series",
  weergave: "Jaguar XJ",
  bijgewerkt: "2026-12-02",
  kop: "Geschiedenis van de Jaguar XJ Series 1, 2 en 3",
  intro: [
    "Op 26 september 1968 presenteerde Jaguar de XJ6, de laatste nieuwe Jaguar onder oprichter Sir William Lyons. De eerste generatie XJ bleef 24 jaar in productie, met grote wijzigingen in 1973 (Series 2) en 1979 (Series 3). De zescilinders werden in 1987 opgevolgd door de XJ40; de V12 liep door tot 1992.",
    "Er waren zescilinders van 2,8, 3,4 en 4,2 liter en vanaf 1972 een 5,3 liter V12, ook als Daimler Sovereign en Double Six. Voor de waarde tellen vooral de serie, de motor, roest, de onderhoudshistorie en de originaliteit. Een XJ-C coupé of een goede Series 1 brengt duidelijk meer op dan een gemiddelde Series 2 of 3.",
  ],
  kerncijfers: [
    ["Gebouwd", "98.527 Series 1 (volgens Jaguar), 91.227 Series 2 en 132.952 Series 3"],
    ["Bouwperiode", "1968 tot 1992"],
    ["Ontwikkeling", "Projectnaam XJ4, onder Sir William Lyons"],
    ["Carrosserie", "Sedan (korte en lange wielbasis) en XJ-C coupé"],
    ["Motoren", "2,8 tot 4,2 liter zescilinder (XK) en 5,3 liter V12"],
    ["Merken", "Jaguar en Daimler (Sovereign, Double Six, Vanden Plas)"],
  ],
  historie: [
    {
      kop: "De XJ6 van 1968",
      tekst: [
        "De XJ6 werd ontwikkeld onder de projectnaam XJ4 en kwam in september 1968 op de markt, met een 2,8 of 4,2 liter XK-zescilinder. De 4.2 kostte bij de introductie £ 2.258 en haalde volgens Jaguar 200 km/h. Na de presentatie op de autosalon van Parijs werd hij door de pers uitgeroepen tot Auto van het Jaar.",
        "In 1972 volgde de XJ12 met een 5,3 liter V12 van 265 pk en een topsnelheid van 225 km/h; volgens Jaguar was dat destijds de snelste sedan ter wereld. Datzelfde jaar kwam de Daimler Double Six. Later kreeg de Series 1 ook een versie met lange wielbasis. Van de Series 1 werden volgens Jaguar 98.527 auto's gebouwd.",
      ],
    },
    {
      kop: "Series 2 en de XJ-C",
      tekst: [
        "In september 1973 kwam de Series 2, met nieuwe bumpers en een lagere grille. Vanaf 1974 werden de sedans alleen nog met lange wielbasis gebouwd, en verdween de 2,8 liter op een paar exportauto's na. In 1975 werd brandstofinjectie geleidelijk ingevoerd.",
        "Het tweedeurs coupé XJ-C, zonder B-stijl, werd in 1973 aangekondigd maar pas in 1975 leverbaar, met de 4,2 liter of de V12. Alle coupés hadden een zwart vinyldak. Volgens de gangbare cijfers werden er 9.378 Jaguar-coupés en ongeveer 2.000 Daimler-coupés gebouwd. De productie stopte op 8 november 1977.",
      ],
    },
    {
      kop: "Series 3 door Pininfarina",
      tekst: [
        "In 1979 kreeg de XJ zijn laatste grote update. Pininfarina tekende een vlakkere daklijn met meer glas, en er kwamen schokabsorberende bumpers. Er waren zescilinders van 3,4 en 4,2 liter en de V12. Van de Series 3 werden 132.952 exemplaren gebouwd, waarvan ongeveer 10.500 met V12.",
        "In september 1981 kwam de XJ12 HE met een zuinigere V12. De zescilinders werden in 1987 vervangen door de XJ40. Omdat de XJ40 voorlopig geen V12 kreeg, bleef de Series 3 V12 tot november 1992 in productie.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1968", titel: "XJ6 Series 1", tekst: "Presentatie op 26 september." },
    { jaar: "1972", titel: "XJ12", tekst: "5,3 liter V12, ook als Daimler Double Six." },
    { jaar: "1973", titel: "Series 2", tekst: "Nieuwe bumpers en grille." },
    { jaar: "1975 tot 1977", titel: "XJ-C coupé", tekst: "Tweedeurs zonder B-stijl." },
    { jaar: "1979", titel: "Series 3", tekst: "Pininfarina-update." },
    { jaar: "1987", titel: "XJ40", tekst: "Opvolger van de zescilinders." },
    { jaar: "1992", titel: "Einde V12", tekst: "Laatste Series 3 V12 in november." },
  ],
  carrosserie: [
    ["Sedan, korte wielbasis", "Series 1 en tot 1974 Series 2."],
    ["Sedan, lange wielbasis", "Vanaf de Series 1 leverbaar, vanaf 1974 standaard."],
    ["XJ-C coupé", "Tweedeurs zonder B-stijl, 1975 tot 1977, altijd met vinyldak."],
  ],
  motoren: [
    { naam: "XJ6 2.8 (XK)", jaren: "1968 tot 1974", opmerking: "Daarna alleen nog voor enkele exportmarkten." },
    { naam: "XJ6 4.2 (XK)", jaren: "1968 tot 1987" },
    { naam: "XJ 3.4 (XK)", jaren: "Series 2 en 3" },
    { naam: "XJ12 5.3 V12", cc: 5343, pk: "265", jaren: "1972 tot 1992", opmerking: "Vanaf 1981 als HE." },
  ],
  facelifts: [
    { jaar: "1968 tot 1973", titel: "Series 1", tekst: "Hoge grille, dunne bumpers." },
    { jaar: "1973 tot 1979", titel: "Series 2", tekst: "Hogere voorbumper, lagere grille." },
    { jaar: "1979 tot 1992", titel: "Series 3", tekst: "Vlakkere daklijn, groter glasoppervlak, schokabsorberende bumpers." },
  ],
  actiemodellen: [
    { naam: "XJ-C coupé (Jaguar)", jaar: "1975 tot 1977", aantal: "9.378", tekst: "Tweedeurs zonder B-stijl, 4.2 of V12." },
    { naam: "XJ-C coupé (Daimler)", jaar: "1975 tot 1977", aantal: "ongeveer 2.000", tekst: "Als Sovereign of Double Six." },
    { naam: "Daimler Double Six Vanden Plas (Series 1)", jaar: "1972 tot 1973", aantal: "351", tekst: "Luxeversie met lange wielbasis." },
  ],
  mijlpalen: [
    { jaar: "1968", titel: "Auto van het Jaar", tekst: "Na de presentatie in Parijs." },
    { jaar: "1972", titel: "V12", tekst: "Volgens Jaguar de snelste sedan ter wereld." },
    { jaar: "1979", titel: "Pininfarina", tekst: "Series 3." },
    { jaar: "1992", titel: "Einde", tekst: "Na 24 jaar." },
  ],
  veilingen: [
    {
      datum: "november 2025",
      auto: "XJ-C coupé",
      bedrag: "€ 178.000 (inclusief kosten)", origineel: "£ 157.500 (inclusief kosten)",
      veiling: "Iconic Auctioneers, NEC Birmingham",
      bron: "https://jec.org.uk/2025/iconic-auctioneers-at-the-nec-2025-celebrity-cats-record-prices-and-what-they-tell-us-about-the-market/",
    },
    {
      datum: "30 april 2024",
      auto: "XJ-C 5.3 uit 1978",
      bedrag: "€ 31.700", origineel: "£ 27.100",
      veiling: "The Market (Bonhams), online",
      bron: "https://themarket.co.uk//listings/jaguar/xjc-53/4b1237e6-54a9-4559-ba05-d40df3f3d6ae",
    },
  ],
  autokopen: { pad: "/auto/jaguar/xj?year_min=1968&year_max=1992", momentopname: { aantal: 28, datum: "2026-12-03" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1520665680252-610662b7377a?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Goudkleurige Jaguar XJ sedan langs de weg",
        fotograaf: "Mehrshad Rajabi",
        fotograafUrl: "https://unsplash.com/@mehrshadr?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/beige-sedan-on-side-of-road-during-daytime-UiN3GZrC7GQ?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Vintage yellow sedan on Tehran street",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een donkergroene Jaguar XJ6 Series 1 voor een Nederlands landgoed",
      prompt:
        "1971 Jaguar XJ6 Series 1 4.2 saloon, British racing green paint, tall chrome grille, four round headlights, slim chrome bumpers, wire-style hubcaps, parked on the gravel drive of a Dutch country estate with beech trees, soft autumn light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een XJ-C coupé met vinyldak naast een Series 3 sedan",
      prompt:
        "a dark blue 1976 Jaguar XJ-C two-door pillarless coupe with black vinyl roof next to a silver 1985 Jaguar XJ6 Series 3 saloon with flatter roofline, parked in front of a classic Dutch canal house, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De vier ronde koplampen en grille van een XJ",
      prompt:
        "close-up detail of the chrome grille and four round headlights of a Jaguar XJ Series 2, burgundy paint with light rain droplets, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Jaguar XJ Series 1, 2 en 3 zijn er gebouwd?", "Volgens Jaguar 98.527 Series 1. Van de Series 2 werden 91.227 en van de Series 3 132.952 exemplaren gebouwd."],
    ["Hoe herken ik een Series 1, 2 of 3?", "De Series 1 heeft een hoge grille en dunne bumpers. De Series 2 (vanaf 1973) heeft een hogere voorbumper en lagere grille. De Series 3 (vanaf 1979) heeft een vlakkere daklijn, meer glas en grote schokabsorberende bumpers."],
    ["Hoeveel XJ-C coupés zijn er gebouwd?", "Volgens de gangbare cijfers 9.378 Jaguar-coupés en ongeveer 2.000 Daimler-coupés, van 1975 tot november 1977."],
    ["Waar let een taxateur op bij een klassieke XJ?", "Op roest (vooral dorpels, wielkasten en de bodem), de onderhoudshistorie van de motor, de werking van de elektrische systemen en de originaliteit."],
  ],
  bronnen: [
    { titel: "Autokopen.nl: Jaguar XJ (1968 tot 1992) te koop", url: "https://autokopen.nl/auto/jaguar/xj?year_min=1968&year_max=1992" },
    { titel: "Jaguar: de XJ Series 1 en 2", url: "https://www.jaguar.com/en-au/jdx/news/2024/october/xj-series.html" },
    { titel: "Jaguar Heritage: de jaren zeventig", url: "https://www.jaguarheritage.com/history/1970s" },
    { titel: "Honest John Classics: Jaguar XJ6/XJ12 (1968 tot 1992)", url: "https://classics.honestjohn.co.uk/reviews/jaguar/xj6xj12" },
    { titel: "Jaguar Enthusiasts' Club: Iconic NEC 2025", url: "https://jec.org.uk/2025/iconic-auctioneers-at-the-nec-2025-celebrity-cats-record-prices-and-what-they-tell-us-about-the-market/" },
    { titel: "Wikipedia: Jaguar XJ", url: "https://en.wikipedia.org/wiki/Jaguar_XJ" },
  ],
};
