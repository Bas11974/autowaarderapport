import type { ModelInfo } from "./types";

export const BMW_5_SERIE_E34: ModelInfo = {
  sleutel: "bmw/5-serie/e34",
  weergave: "BMW 5-serie E34",
  bijgewerkt: "2026-12-04",
  kop: "Geschiedenis van de BMW 5-serie E34",
  intro: [
    "De E34 is de derde generatie van de BMW 5-serie. BMW presenteerde hem in januari 1988 en bouwde hem van november 1987 tot juni 1996. Techniek en uiterlijk lagen dicht bij de 7-serie E32. Volgens BMW Group Classic werden er ruim 1,3 miljoen geleverd, bijna twee keer zoveel als van de voorganger E28.",
    "De E34 was er als sedan en, vanaf september 1991, als Touring. Het aanbod liep van de 518i met vier cilinders tot de 540i met V8 en de M5. Voor de waarde tellen vooral de motor (M5, 540i en 535i zijn het meest gezocht), sedan of Touring, de staat van de carrosserie, de onderhoudshistorie en de originaliteit.",
  ],
  kerncijfers: [
    ["Geleverd", "Ruim 1,3 miljoen (volgens BMW Group Classic)"],
    ["Bouwperiode", "November 1987 tot juni 1996"],
    ["Voorganger", "5-serie E28"],
    ["Opvolger", "5-serie E39"],
    ["Carrosserie", "Sedan en Touring"],
    ["Vermogen", "113 pk (518i) tot 340 pk (M5 3.8)"],
  ],
  historie: [
    {
      kop: "Een zescilinder-serie",
      tekst: [
        "De E34 werd in januari 1988 officieel gepresenteerd en begon als serie met alleen zescilinders. De 520i was tot de komst van de 518i het instapmodel en had eerst 129 pk, vanaf mei 1990 150 pk. Volgens BMW Group Classic werden 383.826 sedans van de 520i gebouwd.",
        "De 525i was volgens BMW Group Classic het meest succesvolle model van de E34. Vanaf augustus 1989 kwam de 518i met vier cilinders erbij, met 113 pk en vanaf april 1994 115 pk.",
      ],
    },
    {
      kop: "Touring en vierwielaandrijving",
      tekst: [
        "Vanaf 1991 kon de 525i sedan ook met vierwielaandrijving worden besteld als 525iX, met 192 pk. In september 1991 kwam de Touring, de eerste stationwagen in de 5-serie. Volgens BMW Group Classic werden van de 525i Touring ruim 27.000 en van de 525tds Touring ongeveer 42.000 gebouwd.",
        "In september 1991 nam de 525tds de plaats in van de 524td.",
      ],
    },
    {
      kop: "V8-motoren",
      tekst: [
        "Op de IAA van 1992 presenteerde BMW de E34 met V8. De 530i kreeg een 3,0 liter V8 en de 540i een 4,0 liter (3.982 cc) met 286 pk. De achtcilinders herkent u aan de bredere nieren in de grille.",
        "Ondanks een nieuwprijs van 82.000 Mark werden volgens BMW Group Classic meer dan 24.000 exemplaren van de 540i sedan verkocht. Van de 540i Touring werden er ongeveer 2.400 gebouwd.",
      ],
    },
    {
      kop: "De M5",
      tekst: [
        "De M5 werd met de hand afgebouwd bij BMW Motorsport in Garching; de carrosserie kwam uit de fabriek in Dingolfing. De zescilinder kwam van de BMW M1. Na de technische vernieuwing van 1992 had de M5 een 3,8 liter met 340 pk.",
        "In maart 1992 kwam de M5 Touring, de eerste Touring van BMW M. Er werden er 891 gebouwd, tot juli 1995. Volgens BMW M was de topsnelheid elektronisch begrensd op 250 km/h.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1972 tot 1981", titel: "5-serie E12", tekst: "De eerste 5-serie." },
    { jaar: "1981 tot 1988", titel: "5-serie E28", tekst: "De voorganger van de E34." },
    { jaar: "1988", titel: "E34 sedan", tekst: "Presentatie in januari." },
    { jaar: "1989", titel: "518i", tekst: "Eerste viercilinder in de E34." },
    { jaar: "1991", titel: "Touring en 525iX", tekst: "Stationwagen en vierwielaandrijving." },
    { jaar: "1992", titel: "V8 en M5 3.8", tekst: "530i en 540i met V8, M5 Touring." },
    { jaar: "1996", titel: "Einde", tekst: "Laatste Touring in juni." },
    { jaar: "1995 tot 2004", titel: "Opvolger: 5-serie E39", tekst: "De volgende generatie." },
  ],
  carrosserie: [
    ["Sedan", "Vierdeurs, van eind 1987 tot begin 1996."],
    ["Touring", "Stationwagen vanaf september 1991, tot juni 1996."],
  ],
  motoren: [
    { naam: "518i", cc: 1796, pk: "113, later 115", jaren: "1989 tot 1995" },
    { naam: "520i", pk: "129, later 150", jaren: "1988 tot 1996" },
    { naam: "525i", pk: "192 (vanaf 1990)", jaren: "1988 tot 1996" },
    { naam: "525iX (vierwielaandrijving)", cc: 2494, pk: "192", jaren: "1991 tot 1996" },
    { naam: "525tds (diesel)", cc: 2498, jaren: "vanaf 1991" },
    { naam: "530i V8", cc: 2997, jaren: "1992 tot 1996" },
    { naam: "540i V8", cc: 3982, pk: "286", jaren: "1992 tot 1996" },
    { naam: "M5 3.8", cc: 3795, pk: "340", jaren: "1992 tot 1995" },
  ],
  facelifts: [
    { jaar: "vanaf mei 1990", titel: "Nieuwe zescilinders", tekst: "520i krijgt 150 pk." },
    { jaar: "vanaf september 1991", titel: "Touring", tekst: "Stationwagen erbij; 525tds vervangt 524td." },
    { jaar: "vanaf 1992", titel: "V8", tekst: "530i en 540i met bredere nieren in de grille." },
    { jaar: "vanaf september 1992", titel: "VANOS", tekst: "525i met VANOS op de inlaatnokkenas." },
  ],
  actiemodellen: [
    { naam: "M5 Touring", jaar: "1992 tot 1995", aantal: "891", tekst: "De eerste Touring van BMW M." },
    { naam: "540i Touring", jaar: "1993 tot 1996", aantal: "ongeveer 2.400", tekst: "De V8 als stationwagen." },
    { naam: "525i Art Car", jaar: "1991", aantal: "1", tekst: "Beschilderd door de Zuid-Afrikaanse kunstenares Esther Mahlangu." },
  ],
  mijlpalen: [
    { jaar: "1991", titel: "Eerste Touring", tekst: "Eerste stationwagen in de 5-serie." },
    { jaar: "1992", titel: "Eerste M-Touring", tekst: "De M5 Touring, 891 gebouwd." },
    { jaar: "1996", titel: "Einde", tekst: "Ruim 1,3 miljoen geleverd." },
  ],
  veilingen: [
    {
      datum: "17 mei 2025",
      auto: "M5 uit 1991 met 19.500 mijl, linksgestuurd",
      bedrag: "€ 52.100", origineel: "£ 43.875",
      veiling: "Iconic Auctioneers",
      bron: "https://www.iconicauctioneers.com/1991-bmw-m5-e34-rec14836-1-sywell-0525",
    },
    {
      datum: "12 maart 2025",
      auto: "M5 Touring uit 1992 in Daytona Violet",
      bedrag: "€ 47.100", origineel: "£ 39.570",
      veiling: "Collecting Cars",
      bron: "https://www.theclassicvaluer.com/vehicle-details/collecting-cars-2025-03-12-bmw-5-series-e34-m5-touring-066255",
    },
    {
      datum: "23 mei 2025",
      auto: "M5 Touring uit 1992, handgeschakeld, in Nederland",
      bedrag: "€ 38.300", origineel: "£ 32.078",
      veiling: "Collecting Cars",
      bron: "https://www.theclassicvaluer.com/vehicle-details/collecting-cars-2025-05-23-bmw-5-series-e34-m5-touring-7f7f6a",
    },
  ],
  autokopen: { pad: "/auto/bmw/5-serie?year_min=1988&year_max=1995", momentopname: { aantal: 10, datum: "2026-12-04" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1730722696489-2b187bdc6c03?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Rode BMW 5-serie (E34) op een weg langs het bos",
        fotograaf: "Foto K.",
        fotograafUrl: "https://unsplash.com/@b829?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-red-car-driving-down-a-road-next-to-a-forest-YlcUI_aGPgE?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A red car driving down a road next to a forest",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een donkerblauwe BMW 540i E34 aan een Nederlandse gracht",
      prompt:
        "1994 BMW 540i E34 sedan, dark blue metallic paint, wide kidney grille, twin round headlights, parked along a quiet Dutch canal with brick houses and bare winter trees, soft overcast light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een BMW 525i Touring E34 op een polderweg",
      prompt:
        "side view of a silver 1993 BMW 525i Touring E34 estate car on a narrow polder road in the Netherlands, windmill in the far distance, late afternoon light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het dashboard van een BMW E34, op de bestuurder gericht",
      prompt:
        "interior detail of a 1990s BMW E34 dashboard angled toward the driver, beige leather seats, wood trim, analogue gauges, soft daylight through the side window, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel BMW E34's zijn er gebouwd?", "Volgens BMW Group Classic zijn er ruim 1,3 miljoen geleverd, van eind 1987 tot juni 1996."],
    ["Wanneer kwam de E34 Touring?", "In september 1991. Het was de eerste stationwagen in de 5-serie."],
    ["Hoeveel M5 Touring E34's zijn er gebouwd?", "Volgens BMW Group Classic 891, van maart 1992 tot juli 1995, allemaal met de 3,8 liter van 340 pk."],
    ["Hoe herkent u een V8 E34?", "Aan de bredere nieren in de grille. De 530i en 540i hadden vanaf 1992 een V8."],
  ],
  bronnen: [
    { titel: "BMW Group Classic: BMW 5 Series (E34)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-10-0.bmw-5-series-e34.html" },
    { titel: "BMW Group Classic: BMW 520i Sedan (E34)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-143-1.bmw-520i-sedan-e34.html" },
    { titel: "BMW Group Classic: BMW 518i (E34)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-137-1.bmw-518i-e34.html" },
    { titel: "BMW Group Classic: BMW 525i (E34)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-152-1.bmw-525i-e34.html" },
    { titel: "BMW Group Classic: BMW 5 Series Touring (E34)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-499-1.bmw-5-series-touring-e34.html" },
    { titel: "BMW Group Classic: BMW 540i (E34)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-168-1.bmw-540i-e34.html" },
    { titel: "BMW Group Classic: BMW M5 Touring (E34)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-990-1.bmw-m5-touring-e34.html" },
    { titel: "BMW M: The BMW M5 Touring E34", url: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-m5-touring-e34.html" },
    { titel: "Wikipedia: BMW 5 Series (E34)", url: "https://en.wikipedia.org/wiki/BMW_5_Series_(E34)" },
    { titel: "Autokopen.nl: BMW 5-serie bouwjaar 1988 tot 1995 te koop", url: "https://autokopen.nl/auto/bmw/5-serie?year_min=1988&year_max=1995" },
  ],
};
