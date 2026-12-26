import type { ModelInfo } from "./types";

export const MINI_CLASSIC: ModelInfo = {
  sleutel: "mini/classic",
  weergave: "klassieke Mini",
  bijgewerkt: "2026-12-05",
  kop: "Geschiedenis van de klassieke Mini",
  intro: [
    "BMC bracht de Mini in 1959 op de markt, ontworpen door Alec Issigonis. Er waren twee versies: de Austin Seven uit Longbridge en de Morris Mini Minor uit Cowley bij Oxford. De Mini werd tot 1968 in Oxford gebouwd en daarna in Longbridge, tot oktober 2000. Volgens BMW werden er van 1959 tot 2000 meer dan 5,3 miljoen klassieke Mini's gebouwd.",
    "De Mini was met zijn kleine buitenmaten en ruime binnenruimte het voorbeeld voor latere kleine auto's. Voor de waarde tellen vooral de uitvoering (een echte Cooper of Cooper S is veel meer waard), roest in bodem en subframes, de originaliteit en de restauratiekwaliteit.",
  ],
  kerncijfers: [
    ["Gebouwd", "Meer dan 5,3 miljoen (volgens BMW)"],
    ["Bouwperiode", "1959 tot oktober 2000"],
    ["Fabrieken", "Longbridge en Cowley (Oxford)"],
    ["Ontwerp", "Alec Issigonis"],
    ["Merknamen bij de start", "Austin Seven en Morris Mini Minor"],
    ["Opvolger", "MINI van BMW (2001)"],
  ],
  historie: [
    {
      kop: "Het ontwerp van Issigonis",
      tekst: [
        "BMC lanceerde de Mini in 1959 in twee versies: de Austin Seven, gebouwd in Longbridge, en de Morris Mini Minor, gebouwd in Cowley. De eerste Mini liep op 8 mei 1959 van de band in Oxford.",
        "De carrosseriepanelen waren aan de buitenkant aan elkaar gelast en de scharnieren van de portieren zaten buiten, om binnen zoveel mogelijk ruimte te houden.",
      ],
    },
    {
      kop: "Cooper en Cooper S",
      tekst: [
        "In september 1961 kwam de Mini Cooper, een samenwerking tussen raceautobouwer John Cooper en Issigonis. De eerste Cooper had 997 cc en 56 pk. John Cooper bracht de motor daarna naar 1.071 cc en 90 pk voor de Cooper S. In 1964 kreeg de Cooper S de 1.275 cc versie van de A-serie motor.",
        "Op 21 januari 1964 won Paddy Hopkirk met een Mini Cooper S de Rally van Monte Carlo. Timo Mäkinen en Rauno Aaltonen herhaalden dat in 1965 en 1967. In 1971 stopte de productie van de laatste Cooper S, de 1275 S Mark III.",
      ],
    },
    {
      kop: "De latere jaren",
      tekst: [
        "In 1972 waren er drie miljoen Mini's gebouwd. Daarna liep de productie terug: van 320.000 in 1971 tot minder dan 70.000 in 1981. Alec Issigonis overleed op 2 oktober 1988.",
        "In 1989 kwam de Mini 30 als gelimiteerde uitvoering in Cherry Red of zwart. In 1990 keerde de Mini Cooper terug, eerst als gelimiteerde serie, en in 1992 was de Mini voor het eerst als cabriolet leverbaar.",
      ],
    },
    {
      kop: "Het einde in 2000",
      tekst: [
        "In 1994 kocht BMW de Rover Group, met daarin de Mini. Op 4 oktober 2000 liep de laatste klassieke Mini van de band in Longbridge, een rode Cooper Sport. Toen BMW in 2000 Rover verkocht, hield het de naam Mini. In 2001 begon in Oxford de productie van de nieuwe MINI.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1959", titel: "Austin Seven en Morris Mini Minor", tekst: "Lancering door BMC." },
    { jaar: "1961", titel: "Mini Cooper", tekst: "997 cc, 56 pk." },
    { jaar: "1963", titel: "Cooper S", tekst: "1.071 cc." },
    { jaar: "1964", titel: "Monte Carlo en 1275 S", tekst: "Overwinning van Paddy Hopkirk." },
    { jaar: "1971", titel: "Einde Cooper S", tekst: "Laatste 1275 S Mark III." },
    { jaar: "1990", titel: "Terugkeer Cooper", tekst: "Eerst als gelimiteerde serie." },
    { jaar: "1992", titel: "Cabriolet", tekst: "Voor het eerst als cabriolet." },
    { jaar: "2000", titel: "Einde", tekst: "Laatste Mini op 4 oktober in Longbridge." },
    { jaar: "2001", titel: "Opvolger: MINI van BMW", tekst: "Gebouwd in Oxford." },
  ],
  carrosserie: [
    ["Sedan (tweedeurs)", "De standaard Mini, van 1959 tot 2000."],
    ["Cabriolet", "Vanaf 1992."],
  ],
  motoren: [
    { naam: "Mini Cooper", cc: 997, pk: "56", jaren: "vanaf 1961" },
    { naam: "Mini Cooper S", cc: 1071, pk: "90", jaren: "vanaf 1963" },
    { naam: "Mini Cooper S 1275", cc: 1275, jaren: "1964 tot 1971" },
  ],
  facelifts: [
    { jaar: "1959 tot 1967", titel: "Mark I", tekst: "De eerste serie." },
    { jaar: "vanaf 1967", titel: "Mark II", tekst: "Volgens H&H werd de Mini in 1967 vernieuwd tot Mark II." },
    { jaar: "tot 1971", titel: "Mark III Cooper S", tekst: "De laatste Cooper S van de eerste periode." },
  ],
  actiemodellen: [
    { naam: "Mini Cooper 970 S", jaar: "jaren zestig", aantal: "onbekend", tekst: "Volgens H&H een van de zeldzaamste Mini's." },
    { naam: "Mini 30", jaar: "1989", aantal: "onbekend", tekst: "In Cherry Red of zwart, met lichtmetalen velgen." },
    { naam: "Austin Mini Riviera", jaar: "1962", aantal: "onbekend", tekst: "Strandauto zonder dak." },
  ],
  mijlpalen: [
    { jaar: "1964", titel: "Monte Carlo", tekst: "Eerste overwinning, met Paddy Hopkirk." },
    { jaar: "1972", titel: "Drie miljoen", tekst: "Drie miljoen Mini's gebouwd." },
    { jaar: "2000", titel: "Einde", tekst: "Meer dan 5,3 miljoen gebouwd." },
  ],
  veilingen: [
    {
      datum: "24 november 2025",
      auto: "Austin Mini Riviera uit 1962",
      bedrag: "€ 111.000", origineel: "£ 97.650",
      veiling: "Bonhams Cars Online",
      bron: "https://www.motorsportmagazine.com/archive/article/january-2026/126/space-age-wolfrace-sonic-six-wheeler-goes-up-for-auction",
    },
    {
      datum: "19 februari 2025",
      auto: "Morris Mini Cooper S Mark III uit 1970, volledig gerestaureerd",
      bedrag: "€ 41.000", origineel: "£ 33.983",
      veiling: "The Market",
      bron: "https://themarket.co.uk//listings/morris/mini-cooper-s/aeaabbb0-1544-40a5-aca2-a60a0ab03b69",
    },
    {
      datum: "1 juni 2025",
      auto: "Morris Mini Cooper S 1275 uit 1968, in Australië gebouwd",
      bedrag: "€ 21.000", origineel: "£ 17.663",
      veiling: "Iconic Auctioneers, Bicester",
      bron: "https://www.iconicauctioneers.com/1968-morris-mini-cooper-s-australian-built-rec15151-1-bicester-0625",
    },
  ],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1671044508138-91281343f2f2?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Donkergroene klassieke Mini op kinderkopjes",
        fotograaf: "Hannes Köttner",
        fotograafUrl: "https://unsplash.com/@hk_filmografy?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-small-green-car-parked-on-a-cobblestone-street-Eq6swmh89sg?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A small green car parked on a cobblestone street",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode Mini Cooper met wit dak in een Nederlands dorp",
      prompt:
        "1965 Mini Cooper S in tartan red with a white roof, small steel wheels, auxiliary fog lamps, parked on a cobbled street in a small Dutch village with brick houses and a church tower, soft morning light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Het profiel van een klassieke Mini met uitwendige naden",
      prompt:
        "side profile of a pale blue 1960s classic Mini saloon showing its external body seams and exterior door hinges, parked beside a Dutch canal with a bicycle bridge, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het centrale snelheidsmeterhuis in een klassieke Mini",
      prompt:
        "interior detail of a classic 1960s Mini with central speedometer, thin steering wheel and sliding side window, soft daylight, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel klassieke Mini's zijn er gebouwd?", "Volgens BMW meer dan 5,3 miljoen, van 1959 tot 2000."],
    ["Wanneer is de laatste klassieke Mini gebouwd?", "Op 4 oktober 2000 in Longbridge. Het was een rode Cooper Sport."],
    ["Wat is het verschil tussen een Mini Cooper en een Cooper S?", "De Cooper uit 1961 had 997 cc en 56 pk. De Cooper S kwam met 1.071 cc en 90 pk, en vanaf 1964 met 1.275 cc."],
    ["Wie won met een Mini de Rally van Monte Carlo?", "Paddy Hopkirk in 1964, Timo Mäkinen in 1965 en Rauno Aaltonen in 1967, alle drie met een Mini Cooper S."],
  ],
  bronnen: [
    { titel: "BMW Group PressClub UK: Classic Mini Timeline 1959 tot 2000", url: "https://www.press.bmwgroup.com/united-kingdom/article/detail/T0330170EN_GB/classic-mini-timeline" },
    { titel: "BMW Group PressClub UK: 10 millionth MINI built", url: "https://www.press.bmwgroup.com/united-kingdom/article/detail/T0299824EN_GB/10-millionth-mini-built-as-brand-celebrates-60th-year" },
    { titel: "BMW Group PressClub UK: January 1964, Monte Carlo Rally", url: "https://press.bmwgroup.com/united-kingdom/article/detail/T0439204EN_GB/january-1964-historic-victory-for-the-classic-mini-at-the-monte-carlo-rally" },
    { titel: "BMW Group PressClub: Mini 1,5 million (eerste Mini 8 mei 1959)", url: "https://www.press.bmwgroup.com/global/article/detail/T0036617EN/rolling-success-story-mini-has-turned-out-1-5-million-cars-coinciding-with-the-50th-anniversary-of" },
    { titel: "BMW Group PressClub: MINI celebrates 25 years of modern MINI", url: "https://press.bmwgroup.com/global/article/detail/T0457270EN/mini-celebrates-25-years-of-modern-mini" },
    { titel: "Carsales: Top 10 things you didn't know about MINI", url: "https://www.carsales.com.au/editorial/details/top-10-things-you-didnt-know-about-mini-120082" },
    { titel: "H&H Classics: 1969 Austin Mini Cooper S 1275", url: "https://www.handh.co.uk/auction/lot/67-1969-austin-mini-cooper-s-1275/?lot=62600" },
    { titel: "Wikipedia: Mini", url: "https://en.wikipedia.org/wiki/Mini" },
  ],
};
