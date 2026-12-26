import type { ModelInfo } from "./types";

export const BMW_Z3: ModelInfo = {
  sleutel: "bmw/z3",
  weergave: "BMW Z3",
  bijgewerkt: "2026-12-04",
  kop: "Geschiedenis van de BMW Z3",
  intro: [
    "De BMW Z3 is een tweezits roadster die BMW van september 1995 tot juni 2002 bouwde in Spartanburg, in de Amerikaanse staat South Carolina. Volgens BMW Group Classic was het de eerste BMW die helemaal buiten Duitsland werd gebouwd. In totaal liepen er volgens BMW 297.087 roadsters van de band.",
    "Het grote publiek zag de Z3 voor het eerst in de James Bond-film GoldenEye, ongeveer drie maanden voor de marktintroductie. Voor de waarde tellen vooral de motor (de zescilinders en de M-modellen zijn het meest gezocht), roadster of coupé, de staat van de kap, de kilometerstand en de onderhoudshistorie.",
  ],
  kerncijfers: [
    ["Gebouwd", "297.087 roadsters (volgens BMW)"],
    ["Bouwperiode", "September 1995 tot juni 2002"],
    ["Fabriek", "Spartanburg, South Carolina (Verenigde Staten)"],
    ["Carrosserie", "Roadster en coupé"],
    ["Vermogen", "115 pk (1.8) tot 325 pk (M Coupé met S54)"],
    ["Opvolger", "Z4"],
  ],
  historie: [
    {
      kop: "Een BMW uit Amerika",
      tekst: [
        "De eerste Z3 liep op 20 september 1995 van de band in Spartanburg. Twee maanden later was hij te zien in GoldenEye, de eerste film waarin James Bond zijn Aston Martin inruilde voor een BMW. De auto uit de film staat nu in het BMW Museum in München.",
        "In december 1995 konden honderd Amerikaanse klanten een kopie van de Bond-auto kopen: een Z3 1.9 in Atlanta Blue met beige leer en een 007-plaatje op het dashboard.",
      ],
    },
    {
      kop: "Van vier naar zes cilinders",
      tekst: [
        "In het begin had de Z3 alleen viercilinders: de 1.8 met 115 pk en de 1.9 met 140 pk. Volgens BMW Group Classic werden er ongeveer 29.500 van de 1.8 gebouwd. Later kwamen de zescilinders, met als topmodel de M Roadster.",
        "In 1998 kwam de coupé erbij. Die was er alleen met zescilinders: de 2.8i met 193 pk, de 3.0i met 231 pk en de M Coupé met 321 of 325 pk.",
      ],
    },
    {
      kop: "Het einde in 2002",
      tekst: [
        "Op 28 juni 2002 liep de laatste Z3 van de band: een roadster met zescilinder in Sepia Metallic met leer in Arizona Sun. Die auto staat in het museum van de fabriek. De Z4 werd de opvolger.",
        "BMW M bouwde ook nog een eenmalige Z3 M met de V12 uit de 7-serie. Die is nooit in productie gegaan.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1989 tot 1991", titel: "Z1", tekst: "De roadster die aan de Z3 voorafging." },
    { jaar: "1995", titel: "Z3 roadster", tekst: "Productie vanaf september, eerst met viercilinders." },
    { jaar: "1997", titel: "M Roadster", tekst: "321 pk." },
    { jaar: "1998", titel: "Coupé", tekst: "Alleen met zescilinders." },
    { jaar: "2002", titel: "Einde", tekst: "Laatste Z3 op 28 juni." },
    { jaar: "2002", titel: "Opvolger: Z4", tekst: "De volgende roadster uit Spartanburg." },
  ],
  carrosserie: [
    ["Roadster", "Tweezitter met stoffen kap, van 1995 tot 2002."],
    ["Coupé", "Vanaf 1998, alleen met zescilinders. Ook als M Coupé."],
  ],
  motoren: [
    { naam: "1.8", cc: 1796, pk: "115", jaren: "1995 tot 2000" },
    { naam: "1.9", pk: "140", jaren: "vanaf 1995" },
    { naam: "2.8i (zescilinder)", pk: "193", jaren: "vanaf 1996" },
    { naam: "3.0i (zescilinder)", pk: "231", jaren: "tot 2002" },
    { naam: "M Roadster en M Coupé", pk: "321", jaren: "vanaf 1997" },
    { naam: "M Coupé (S54)", pk: "325", jaren: "tot 2002" },
  ],
  facelifts: [
    { jaar: "1995 tot 1996", titel: "Alleen viercilinders", tekst: "1.8 en 1.9." },
    { jaar: "vanaf 1996", titel: "Zescilinders", tekst: "2.8 erbij." },
    { jaar: "vanaf 1998", titel: "Coupé", tekst: "Gesloten uitvoering erbij." },
  ],
  actiemodellen: [
    { naam: "James Bond Edition", jaar: "1995", aantal: "100 (Verenigde Staten)", tekst: "Z3 1.9 in Atlanta Blue met 007-plaatje." },
    { naam: "M Coupé met S54", jaar: "tot 2002", aantal: "1.112", tekst: "325 pk, de laatste versie van de M Coupé." },
    { naam: "Z3 M V12", jaar: "onbekend", aantal: "1", tekst: "Eenmalig prototype van BMW M." },
  ],
  mijlpalen: [
    { jaar: "1995", titel: "Eerste BMW buiten Duitsland", tekst: "Volledig gebouwd in Spartanburg." },
    { jaar: "1995", titel: "James Bond", tekst: "De eerste BMW van James Bond, in GoldenEye." },
    { jaar: "2002", titel: "Einde", tekst: "297.087 roadsters gebouwd." },
  ],
  veilingen: [
    {
      datum: "18 oktober 2025",
      auto: "M Coupé uit 2002 met S54-motor en 7.549 km, eerder gekocht in Nederland",
      bedrag: "€ 126.500",
      veiling: "RM Sotheby's, München",
      bron: "https://rmsothebys.com/auctions/mu25/lots/b0009-2002-bmw-z3-m-coupe/",
    },
    {
      datum: "18 oktober 2025",
      auto: "M Roadster uit 2000 in Dakargeel",
      bedrag: "€ 97.750",
      veiling: "RM Sotheby's, München",
      bron: "https://rmsothebys.com/auctions/mu25/lots/b0008-2000-bmw-z3-m-roadster/",
    },
    {
      datum: "30 juli 2025",
      auto: "M Coupé uit 1999 met 650 mijl",
      bedrag: "€ 59.400", origineel: "£ 51.188",
      veiling: "H&H Classics, Buxton",
      bron: "https://www.handh.co.uk/auction/lot/73-1999-bmw-z3m-coupe/?lot=62253",
    },
  ],
  autokopen: { pad: "/auto/bmw/z3", momentopname: { aantal: 123, datum: "2026-12-04" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1669368805266-cc4e0a1af7a8?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Blauwe BMW Z3 roadster op een grindpad",
        fotograaf: "Václav Pechar",
        fotograafUrl: "https://unsplash.com/@venajeborec?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-car-parked-on-a-gravel-road-eBlQIFa7RSw?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A car parked on a gravel road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een blauwe BMW Z3 roadster met open kap in de Nederlandse duinen",
      prompt:
        "1996 BMW Z3 roadster in Atlanta blue metallic with the soft top down, beige leather seats, parked on a quiet road through the Dutch coastal dunes with marram grass, warm summer evening light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een BMW Z3 M Coupé in het Nederlandse polderland",
      prompt:
        "side profile of a yellow BMW Z3 M Coupe with its long bonnet and short shooting-brake rear, parked by a polder ditch in the Netherlands with a farm in the distance, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De zijkieuw op het voorscherm van een Z3",
      prompt:
        "close-up detail of the side gill vent on the front wing of a silver BMW Z3 roadster, droplets of rain on the paint, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel BMW Z3's zijn er gebouwd?", "Volgens BMW liepen er van september 1995 tot juni 2002 in totaal 297.087 roadsters van de band in Spartanburg."],
    ["Waar is de Z3 gebouwd?", "In de BMW-fabriek in Spartanburg, South Carolina. Volgens BMW Group Classic was het de eerste BMW die helemaal buiten Duitsland werd gebouwd."],
    ["Welke Z3 reed James Bond?", "In GoldenEye (1995) reed Bond een blauwe Z3. Die auto staat nu in het BMW Museum in München."],
    ["Welke motoren had de Z3 Coupé?", "Alleen zescilinders: de 2.8i met 193 pk, de 3.0i met 231 pk en de M Coupé met 321 of 325 pk."],
  ],
  bronnen: [
    { titel: "BMW Group Classic: BMW Z3 (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-2740-1.bmw-z3-e36-model-series.html" },
    { titel: "BMW Group Classic: BMW Z3 Roadster 1.8 (E36)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-23-1.bmw-z3-roadster-1-8-e36.html" },
    { titel: "BMW PressClub USA: The Z3 Roadster Phenomenon", url: "https://www.press.bmwgroup.com/usa/article/detail/T0450285EN_US/bmw-na-50th-anniversary-|-50-stories-for-50-years-chapter-20:-%E2%80%9Cthe-z3-roadster-phenomenon:-freedom-and-fun-from-spartanburg%E2%80%9D" },
    { titel: "BMW PressClub USA: Last Z3 roadster rolls off line", url: "https://www.press.bmwgroup.com/usa/article/detail/T0022124EN_US/last-z3-roadster-rolls-off-line-at-bmw-manufacturing" },
    { titel: "BMW PressClub España: El BMW Z3 cumple 30 años", url: "https://www.press.bmwgroup.com/spain/article/detail/T0449636ES/el-bmw-z3-cumple-30-a%C3%B1os" },
    { titel: "BMWBLOG: BMW Z3 30th anniversary retrospective", url: "https://www.bmwblog.com/2025/07/26/bmw-z3-30th-anniversary-retrospective/" },
    { titel: "Wikipedia: BMW Z3", url: "https://en.wikipedia.org/wiki/BMW_Z3" },
    { titel: "Autokopen.nl: BMW Z3 te koop", url: "https://autokopen.nl/auto/bmw/z3" },
  ],
};
