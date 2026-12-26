import type { ModelInfo } from "./types";

export const PEUGEOT_205_GTI: ModelInfo = {
  sleutel: "peugeot/205/gti",
  weergave: "205 GTI",
  bijgewerkt: "2026-11-30",
  kop: "Geschiedenis van de Peugeot 205 GTI",
  intro: [
    "In maart 1984, een jaar na de gewone 205, bracht Peugeot de 205 GTI op de markt. Hij begon met een 1,6 liter motor van 105 pk en een gewicht van 848 kilo. Later kwamen er een 1.6 van 115 pk en een 1.9 van 130 pk bij. Tot begin jaren negentig werden er ruim 332.000 gebouwd.",
    "De 205 GTI groeide uit tot een van de bekendste hot hatches. Voor de waarde tellen vooral de motor (1.6 of 1.9), de originaliteit, roest, de kilometerstand en de onderhoudshistorie. Een originele 1.9 met een lage kilometerstand brengt duidelijk meer op dan een 1.6 of een aangepaste auto.",
  ],
  kerncijfers: [
    ["Gebouwd", "Ruim 332.000"],
    ["Bouwperiode", "1984 tot begin jaren negentig"],
    ["Ontwerp", "Team van Gérard Welter (Peugeot)"],
    ["Carrosserie", "Driedeurs hatchback"],
    ["Motoren", "1,6 liter (105 en 115 pk) en 1,9 liter (130 pk)"],
    ["Gewicht", "848 kg (1.6) en 910 kg (1.9)"],
  ],
  historie: [
    {
      kop: "Een sportieve 205",
      tekst: [
        "De 205 kwam op 24 februari 1983 op de markt. Waar eerdere Peugeots meestal door Pininfarina waren getekend, won nu het ontwerp van het eigen team onder leiding van Gérard Welter een interne wedstrijd.",
        "In 1984 volgden de driedeurs 205 en de 205 GTI 1.6 van 105 pk. In datzelfde jaar won Peugeot met de 205 Turbo 16 de eerste rally in het wereldkampioenschap, in Finland.",
      ],
    },
    {
      kop: "115 en 130 pk",
      tekst: [
        "In 1986 kreeg de 1,6 liter, verbeterd door Peugeot Talbot Sport, 10 pk extra en kwam hij op 115 pk. Datzelfde jaar volgde de 1.9 met 130 pk en een aangepast onderstel, gepresenteerd op de autosalon van Parijs.",
        "De 1.9 had schijfremmen op alle vier de wielen, de 1.6 alleen voor. De 1.9 had bekleding van leer en stof, de 1.6 alleen stof. De 1.6 sprintte in 8,7 seconden naar 100 km/u, de 1.9 in 7,8 seconden.",
      ],
    },
    {
      kop: "PTS-kit en CTi",
      tekst: [
        "Peugeot Talbot Sport bood een officiële kit aan die in een gespecialiseerde werkplaats werd ingebouwd en apart moest worden goedgekeurd. Daarmee leverde de motor 125 pk en haalde de auto 205 km/u.",
        "Naast de GTI verscheen de CTi, een cabriolet ontworpen door Pininfarina. In 1987 kreeg de 205 een nieuw dashboard, in 1990 een kleine facelift met andere knipperlichten en achterlichten.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1983", titel: "Peugeot 205", tekst: "Introductie van de vijfdeurs." },
    { jaar: "1984", titel: "205 GTI 1.6", tekst: "105 pk, samen met de driedeurs." },
    { jaar: "1986", titel: "GTI 1.6 (115 pk) en 1.9", tekst: "Meer vermogen en een grotere motor." },
    { jaar: "1987", titel: "Nieuw dashboard", tekst: "Voor alle 205's." },
    { jaar: "1990", titel: "Kleine facelift", tekst: "Andere knipperlichten en achterlichten." },
    { jaar: "1998", titel: "Einde 205", tekst: "Na 5.278.050 exemplaren van alle 205's samen." },
  ],
  carrosserie: [
    ["Driedeurs hatchback", "De enige carrosserie van de GTI."],
    ["CTi (cabriolet)", "Sportieve cabriolet ontworpen door Pininfarina, naast de GTI."],
  ],
  motoren: [
    { naam: "GTI 1.6", pk: "105", jaren: "vanaf 1984" },
    { naam: "GTI 1.6", pk: "115", jaren: "vanaf 1986", opmerking: "Verbeterd door Peugeot Talbot Sport." },
    { naam: "GTI 1.9", pk: "130", jaren: "vanaf 1986", opmerking: "Schijfremmen rondom." },
    { naam: "PTS-kit op de 1.6", pk: "125", jaren: "jaren tachtig", opmerking: "Officiële kit, apart goedgekeurd." },
  ],
  facelifts: [
    { jaar: "1984 tot 1986", titel: "Eerste GTI", tekst: "Alleen de 1.6 van 105 pk." },
    { jaar: "vanaf 1987", titel: "Nieuw dashboard", tekst: "Het interieur van alle 205's werd vernieuwd." },
    { jaar: "vanaf 1990", titel: "Kleine facelift", tekst: "Andere knipperlichten en achterlichten." },
  ],
  actiemodellen: [
    { naam: "GTI met PTS-kit", jaar: "jaren tachtig", aantal: "onbekend", tekst: "Officiële kit van Peugeot Talbot Sport, 125 pk en 205 km/u." },
  ],
  mijlpalen: [
    { jaar: "1984", titel: "Introductie GTI", tekst: "In maart, met 105 pk." },
    { jaar: "1984", titel: "Eerste WK-rallyzege", tekst: "205 Turbo 16 in Finland." },
    { jaar: "1986", titel: "GTI 1.9", tekst: "130 pk." },
    { jaar: "1986", titel: "Wereldkampioen rally", tekst: "205 Turbo 16 met Juha Kankkunen." },
  ],
  veilingen: [
    {
      datum: "25 april 2022",
      auto: "205 GTI 1.9 uit 1987",
      bedrag: "€ 82.960",
      veiling: "Aguttes, Tour Auto",
      bron: "https://www.hagerty.co.uk/articles/hot-hatch-even-hotter-price-peugeot-205-gti-sells-for-69k/",
    },
    {
      datum: "juli 2017",
      auto: "205 GTI 1.9 uit 1988 met 5.726 mijl",
      bedrag: "€ 43.800", origineel: "£ 38.480",
      veiling: "Silverstone Auctions, Silverstone Classic",
      bron: "https://www.iconicauctioneers.com/1988-peugeot-205-rec06106-1-silverston-0717",
    },
  ],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1790343072479-4cc43d005161?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Donkergroene Peugeot 205 GTI op een treffen",
        fotograaf: "CMG Lens",
        fotograafUrl: "https://unsplash.com/@cmg_lens?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/peugeot-205-hatchback-on-gravel-lot-XdjBiY08x_o?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Peugeot 205 hatchback on gravel lot",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een witte 205 GTI op een Nederlandse dijkweg",
      prompt:
        "1987 Peugeot 205 GTI three-door hatchback, white paint, red pinstripe, black wheel arch trims, period alloy wheels, parked on a narrow Dutch dike road with green polders and a windmill in the distance, crisp spring light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een rode 205 GTI 1.9 en een zwarte 205 GTI 1.6 naast elkaar",
      prompt:
        "two Peugeot 205 GTI hot hatches side by side: a cherry red and a black example, late 1980s, parked in a Dutch residential street with brick houses, overcast afternoon, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Interieur met sportstoelen en rode accenten",
      prompt:
        "interior detail of a 1980s Peugeot 205 GTI, sports seats with red stitching accents, three-spoke steering wheel, simple dashboard, soft daylight through the windows, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Peugeot 205 GTI's zijn er gebouwd?", "Ruim 332.000. De bronnen noemen 332.900 of 332.942."],
    ["Wat is het verschil tussen de 205 GTI 1.6 en 1.9?", "De 1.9 heeft 130 pk, schijfremmen rondom en bekleding van leer en stof. De 1.6 had eerst 105 en later 115 pk, schijfremmen alleen voor en stoffen bekleding."],
    ["Wie ontwierp de Peugeot 205?", "Het eigen ontwerpteam van Peugeot onder leiding van Gérard Welter. De cabriolet werd door Pininfarina ontworpen."],
    ["Waar let een taxateur op bij een 205 GTI?", "Op roest, ongevalsschade, de originaliteit van motor, velgen en interieur, aanpassingen aan onderstel en motor, de kilometerstand en de onderhoudshistorie."],
  ],
  bronnen: [
    { titel: "Peugeot (Stellantis Media): de 205 GTI wordt 40", url: "https://www.media.stellantis.com/ar-es/peugeot/press/el-mitico-peugeot-205-gti-cumple-40-anos" },
    { titel: "Peugeot (Stellantis Media): de 205 wordt 40", url: "https://www.media.stellantis.com/uk-en/peugeot/press/the-peugeot-205-is-turning-40-an-alluring-sacred-number" },
    { titel: "Peugeot (Stellantis Media): GTI-modellen op Rétromobile 2026", url: "https://www.media.stellantis.com/uk-en/peugeot/press/peugeot-celebrates-the-legacy-of-iconic-gti-badge-at-retromobile-show" },
    { titel: "Peugeot (Stellantis Media): 10 GTI-iconen", url: "https://www.media.stellantis.com/uk-en/peugeot/press/peugeot-gti-through-the-years-10-icons-that-set-automotive-hearts-racing" },
    { titel: "Mondial de l'Auto: 40 jaar 205 GTI en Turbo 16", url: "https://mondial.paris/actualites/40-ans-des-peugeot-205-gti-et-turbo-16-entretiens-avec-juha-kankkunen-champion-du-monde-des-rallyes-et-jean-gabriel-proprietaire-passionne-22790.html" },
    { titel: "Hagerty: 205 GTI 1.9 voor € 82.960", url: "https://www.hagerty.co.uk/articles/hot-hatch-even-hotter-price-peugeot-205-gti-sells-for-69k/" },
    { titel: "Wikipedia: Peugeot 205", url: "https://en.wikipedia.org/wiki/Peugeot_205" },
  ],
};
