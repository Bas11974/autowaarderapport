import type { ModelInfo } from "./types";

export const VOLKSWAGEN_CORRADO: ModelInfo = {
  sleutel: "volkswagen/corrado",
  weergave: "Volkswagen Corrado",
  bijgewerkt: "2026-12-03",
  kop: "Geschiedenis van de Volkswagen Corrado",
  intro: [
    "In 1988 bracht Volkswagen de Corrado op de markt: een compacte sportcoupé (2+2) op de techniek van de Golf II, gebouwd door Karmann in Osnabrück. Hij was de eerste Volkswagen met een compressormotor en had een achterspoiler die bij hogere snelheid automatisch uitschoof. Tot 1995 werden er volgens de meeste bronnen 97.521 gebouwd.",
    "De Corrado begon als G60 met 160 pk; vanaf 1991 was er ook de VR6 met 190 pk. Voor de waarde tellen vooral de motor (G60 of VR6 is gewilder dan de viercilinders), de originaliteit (veel Corrado's zijn aangepast), roest, de kilometerstand en de onderhoudshistorie.",
  ],
  kerncijfers: [
    ["Gebouwd", "97.521 (volgens de Autostadt van Volkswagen 97.535)"],
    ["Bouwperiode", "1988 tot 1995"],
    ["Fabriek", "Karmann, Osnabrück"],
    ["Ontwerp", "Herbert Schäfer (Volkswagen)"],
    ["Carrosserie", "Driedeurs coupé (2+2)"],
    ["Vermogen", "115 pk (2.0) tot 190 pk (VR6)"],
  ],
  historie: [
    {
      kop: "G60 en de automatische spoiler",
      tekst: [
        "De Corrado werd gebouwd door Karmann in Osnabrück, op de techniek van de Golf II. De G60 had een 1,8 liter (1.781 cc) met een G-Lader-compressor en 160 pk. Met een topsnelheid van 225 km/h was hij volgens Auto Bild de snelste Volkswagen tot dan toe. De nieuwprijs was 42.500 Mark.",
        "Volgens Volkswagen schoof de achterspoiler boven 120 km/h automatisch uit; onder 20 km/h ging hij volgens Auto Bild weer in. Volgens de Autostadt was de Corrado daarmee de eerste middenklasse-sportwagen met een automatische spoiler.",
      ],
    },
    {
      kop: "16V en VR6",
      tekst: [
        "In 1991 werd het aanbod uitgebreid met een 2,0 liter zestienklepper van 136 pk en de 2,9 liter VR6 met 190 pk en een topsnelheid van 235 km/h. Volgens Volkswagen had de VR6 eerst 174 pk en later 190 pk. Bij de komst van de nieuwe motoren kreeg de Corrado een lichte facelift; in augustus 1992 volgde een vernieuwd interieur.",
        "Daarnaast was er een 2,0 liter achtklepper van 115 pk.",
      ],
    },
    {
      kop: "Het einde",
      tekst: [
        "Op 6 juli 1995 liep de laatste linksgestuurde Corrado van de band: een groene VR6 Storm.",
        "Pas in 2008 kwam er met de nieuwe Scirocco weer een sportcoupé van Volkswagen.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1988", titel: "Corrado G60", tekst: "160 pk met G-Lader." },
    { jaar: "1989", titel: "16V G60-prototype", tekst: "210 pk, bleef een prototype." },
    { jaar: "1991", titel: "16V en VR6", tekst: "Nieuwe motoren en lichte facelift." },
    { jaar: "1992", titel: "Nieuw interieur", tekst: "In augustus." },
    { jaar: "1995", titel: "Einde", tekst: "Laatste linksgestuurde Corrado op 6 juli." },
    { jaar: "2008", titel: "Opvolger: Scirocco III", tekst: "Na dertien jaar weer een sportcoupé." },
  ],
  carrosserie: [
    ["Coupé (2+2)", "Driedeurs met grote achterklep, de enige carrosserievorm."],
  ],
  motoren: [
    { naam: "2.0 achtklepper", pk: "115", jaren: "vanaf 1991" },
    { naam: "1.8 G60 (G-Lader)", cc: 1781, pk: "160", jaren: "vanaf 1988" },
    { naam: "2.0 16V", pk: "136", jaren: "vanaf 1991" },
    { naam: "VR6 2.9", pk: "174, later 190", jaren: "vanaf 1991" },
  ],
  facelifts: [
    { jaar: "1988 tot 1991", titel: "Eerste serie", tekst: "Alleen G60." },
    { jaar: "vanaf 1991", titel: "Facelift", tekst: "Lichte facelift bij de komst van 16V en VR6." },
    { jaar: "vanaf augustus 1992", titel: "Nieuw interieur", tekst: "Vernieuwd interieur." },
  ],
  actiemodellen: [
    { naam: "Corrado VR6 Storm", jaar: "1995", aantal: "onbekend", tekst: "De laatste linksgestuurde Corrado was een VR6 Storm." },
    { naam: "Corrado 16V G60 (prototype)", jaar: "1989", aantal: "1", tekst: "210 pk, in de collectie van Volkswagen Classic." },
  ],
  mijlpalen: [
    { jaar: "1988", titel: "Eerste compressor", tekst: "Eerste Volkswagen met compressormotor." },
    { jaar: "1988", titel: "Snelste Volkswagen", tekst: "De G60 was met 225 km/h de snelste serie-Volkswagen tot dan toe." },
    { jaar: "1995", titel: "Einde", tekst: "97.521 gebouwd." },
  ],
  veilingen: [
    {
      datum: "8 november 2025",
      auto: "Corrado VR6 uit 1995, handgeschakeld",
      bedrag: "€ 30.700", origineel: "£ 27.000",
      veiling: "Iconic Auctioneers",
      bron: "https://www.theclassicvaluer.com/vehicle-details/iconic-auctioneers-2025-11-08-volkswagen-corrado-vr6-e0c409",
    },
  ],
  autokopen: { pad: "/auto/volkswagen/corrado", momentopname: { aantal: 10, datum: "2026-12-03" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1670644204652-a061cbfcc4ad?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Rode Volkswagen Corrado in een garage",
        fotograaf: "Paul Moody",
        fotograafUrl: "https://unsplash.com/@pjonesmoody?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-red-car-parked-in-a-garage-next-to-a-brick-wall-VGo_KIDBVjw?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A red car parked in a garage next to a brick wall",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een donkergroene Corrado VR6 op een Nederlandse dijk",
      prompt:
        "1995 Volkswagen Corrado VR6, dark pearl green paint, wedge-shaped coupe with raised rear spoiler, BBS-style alloy wheels, parked on a quiet dike road in the Dutch polder with a row of poplars, low evening sun, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Het profiel van een Corrado G60",
      prompt:
        "side profile of a red 1990 Volkswagen Corrado G60 coupe with long glass tailgate, parked in front of a 1980s Dutch petrol station canopy, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De automatische achterspoiler van een Corrado",
      prompt:
        "close-up detail of the extended automatic rear spoiler and rear lights of a black Volkswagen Corrado, light rain droplets on the paint, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Volkswagen Corrado's zijn er gebouwd?", "Volgens de meeste bronnen 97.521, van 1988 tot 1995. De Autostadt van Volkswagen noemt 97.535."],
    ["Wat is het verschil tussen de G60 en de VR6?", "De G60 heeft een 1,8 liter viercilinder met G-Lader-compressor en 160 pk. De VR6 (vanaf 1991) heeft een 2,9 liter zescilinder met 190 pk en haalde 235 km/h."],
    ["Wanneer schuift de spoiler uit?", "Volgens Volkswagen schuift de achterspoiler boven 120 km/h automatisch uit."],
    ["Waar let een taxateur op bij een Corrado?", "Op de originaliteit (veel Corrado's zijn aangepast), roest, de staat van de G-Lader bij een G60, de onderhoudshistorie en de kilometerstand."],
  ],
  bronnen: [
    { titel: "Volkswagen Newsroom: Corrado", url: "https://www.volkswagen-newsroom.com/en/corrado-3616" },
    { titel: "Volkswagen Newsroom: Corrado (1988 tot 1995)", url: "https://volkswagen-newsroom.com/en/corrado-19881995-19683" },
    { titel: "Autostadt: Volkswagen Corrado G60, klassieker van de maand", url: "https://autostadt.de/en/erkunden/zeithaus/klassiker-im-spotlight/volkswagen-corrado" },
    { titel: "Autozine: Volkswagen Corrado bestaat 30 jaar", url: "https://www.autozine.nl/volkswagen/corrado/nieuws/volkswagen-corrado-bestaat-30-jaar" },
    { titel: "Auto Bild: VW Corrado G60", url: "https://www.autobild.de/klassik/artikel/vw-corrado-g60-1214527.html" },
    { titel: "Auto Bild: VW Corrado kaufberatung", url: "https://www.autobild.de/artikel/vw-corrado-klassiker-kaufberatung-g60-g-lader-vr6-sechszylinder-16898533.html" },
    { titel: "Wikipedia: Volkswagen Corrado", url: "https://en.wikipedia.org/wiki/Volkswagen_Corrado" },
    { titel: "Autokopen.nl: Volkswagen Corrado te koop", url: "https://autokopen.nl/auto/volkswagen/corrado" },
  ],
};
