import type { ModelInfo } from "./types";

export const PORSCHE_928: ModelInfo = {
  sleutel: "porsche/928",
  weergave: "Porsche 928",
  bijgewerkt: "2026-12-03",
  kop: "Geschiedenis van de Porsche 928",
  intro: [
    "In maart 1977 presenteerde Porsche op de autosalon van Genève de 928, onder het motto 'de nieuwe grote sportwagen van Porsche'. Het was de eerste Gran Turismo van het merk, met een watergekoelde V8 voorin en de versnellingsbak achterin. Porsche zag hem destijds als opvolger van de 911. In 1978 werd de 928 Auto van het Jaar; volgens Porsche is hij de enige sportwagen die die titel ooit kreeg.",
    "Tot 1995 bouwde Porsche er 61.056, in verschillende uitvoeringen. Het vermogen groeide van 240 pk bij de eerste 928 tot 350 pk bij de GTS. Voor de waarde tellen vooral de uitvoering, de versnellingsbak (handgeschakeld is gewilder), de onderhoudshistorie, roest en de originaliteit. Een GTS of GT brengt duidelijk meer op dan een vroege 928 of een 928 S.",
  ],
  kerncijfers: [
    ["Gebouwd", "61.056 (volgens Porsche)"],
    ["Bouwperiode", "1977 tot 1995"],
    ["Carrosserie", "Coupé met vier zitplaatsen (2+2)"],
    ["Motor", "Watergekoelde V8 met aluminium blok, voorin"],
    ["Vermogen", "240 pk (928) tot 350 pk (GTS)"],
    ["Onderscheiding", "Auto van het Jaar 1978"],
  ],
  historie: [
    {
      kop: "Een nieuwe richting",
      tekst: [
        "De 928 was vanaf het begin anders dan de 911: hoger in de markt, met vier zitplaatsen en veel bagageruimte. De V8 had een aluminium blok, wat volgens Porsche voor het eerst in een Europese seriemotor voorkwam. Ook de achterwielophanging was nieuw: de 'Weissach-as' met passief meesturende achterwielen.",
        "Bij de wereldpremière in Genève werden elf 928's getoond. Deuren, voorschermen en motorkap waren van aluminium; de voor- en achterkant van vervormbaar kunststof.",
      ],
    },
    {
      kop: "Auto van het Jaar",
      tekst: [
        "In 1978 werd de 928 verkozen tot Europese Auto van het Jaar. Volgens Porsche is hij de enige sportwagen die die titel kreeg. In de Verenigde Staten kwam hij op de markt als modeljaar 1978.",
        "De eerste 928 (modeljaar 1978 tot 1982) had een 4,5 liter V8 van 240 pk. Hij had uitklapbare koplampen met zichtbare glazen, een ronde achterkant zonder spoiler en een grote achterruit.",
      ],
    },
    {
      kop: "928 S en S4",
      tekst: [
        "Vanaf modeljaar 1980 was er de 928 S met een 4,7 liter van 300 pk, met zwarte spoilers voor en achter. Vanaf modeljaar 1984 leverde hij 310 pk. In modeljaar 1986 groeide de motor naar 5,0 liter; met katalysator leverde hij dan 288 pk.",
        "Vanaf modeljaar 1987 kwam de 928 S4 met een 5,0 liter van 320 pk. Hij is te herkennen aan de rondere voorkant met luchtinlaten voor de remmen, de zwarte achterspoiler en brede, vlakke achterlichten.",
      ],
    },
    {
      kop: "GT, GTS en het einde",
      tekst: [
        "In 1989 kwam de 928 GT, alleen met handgeschakelde vijfbak en een sperdifferentieel. De laatste versie was de 928 GTS, die Porsche in 1991 introduceerde en die 350 pk leverde.",
        "In 1995 stopte de productie, na 61.056 exemplaren.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1977", titel: "Porsche 928", tekst: "Presentatie in Genève, maart." },
    { jaar: "1978", titel: "Auto van het Jaar", tekst: "Als enige sportwagen." },
    { jaar: "1980", titel: "928 S", tekst: "4,7 liter, 300 pk." },
    { jaar: "1987", titel: "928 S4", tekst: "5,0 liter, 320 pk, nieuwe voorkant." },
    { jaar: "1989", titel: "928 GT", tekst: "Alleen handgeschakeld." },
    { jaar: "1991", titel: "928 GTS", tekst: "350 pk, de sterkste 928." },
    { jaar: "1995", titel: "Einde", tekst: "Na 61.056 exemplaren." },
  ],
  carrosserie: [
    ["Coupé (2+2)", "De enige carrosserievorm, met grote achterklep."],
  ],
  motoren: [
    { naam: "928 (4.5 V8)", pk: "240", jaren: "modeljaar 1978 tot 1982" },
    { naam: "928 S (4.7 V8)", pk: "300, vanaf modeljaar 1984 310", jaren: "modeljaar 1980 tot 1985" },
    { naam: "928 S (5.0 V8, katalysator)", pk: "288", jaren: "modeljaar 1986" },
    { naam: "928 S4 (5.0 V8)", pk: "320", jaren: "modeljaar 1987 tot 1991" },
    { naam: "928 GTS", pk: "350", jaren: "vanaf 1991" },
  ],
  facelifts: [
    { jaar: "modeljaar 1978 tot 1982", titel: "928", tekst: "Geen spoiler, ronde achterkant." },
    { jaar: "modeljaar 1980 tot 1986", titel: "928 S", tekst: "Zwarte spoilers voor en achter, beschermstrips in carrosseriekleur." },
    { jaar: "modeljaar 1987 tot 1991", titel: "928 S4", tekst: "Rondere voorkant met luchtinlaten, brede vlakke achterlichten." },
  ],
  actiemodellen: [
    { naam: "928 GT", jaar: "vanaf 1989", aantal: "onbekend", tekst: "Alleen met handgeschakelde vijfbak en sperdifferentieel." },
    { naam: "928 GTS", jaar: "vanaf 1991", aantal: "onbekend", tekst: "De laatste en sterkste 928, 350 pk." },
  ],
  mijlpalen: [
    { jaar: "1977", titel: "Genève", tekst: "Elf 928's voor de presentatie." },
    { jaar: "1978", titel: "Auto van het Jaar", tekst: "Enige sportwagen met die titel." },
    { jaar: "1979", titel: "Topjaar", tekst: "Volgens Stuttcars 5.437 gebouwd." },
    { jaar: "1995", titel: "Einde", tekst: "61.056 in totaal." },
  ],
  veilingen: [
    {
      datum: "augustus 2022",
      auto: "928 GTS uit 1995",
      bedrag: "€ 399.000", origineel: "$ 406.500",
      veiling: "RM Sotheby's, Monterey",
      bron: "https://rmsothebys.com/auctions/mo22/lots/r0106-1995-porsche-928-gts/",
    },
    {
      datum: "2021",
      auto: "928 uit 1979 uit de film Risky Business (filmauto)",
      bedrag: "€ 1.666.000", origineel: "$ 1,98 miljoen",
      veiling: "Barrett-Jackson",
      bron: "https://www.stuttcars.com/?p=597722",
    },
  ],
  autokopen: { pad: "/auto/porsche/928", momentopname: { aantal: 23, datum: "2026-12-03" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/Porsche_928_Classic-Days_2022_DSC_0022.jpg?width=1600",
        onderschrift: "Zwarte Porsche 928 S4 op Classic Days Düsseldorf",
        fotograaf: "Alexander Migl",
        fotograafUrl: "https://commons.wikimedia.org/wiki/User%3AAlexander-93",
        pagina: "https://commons.wikimedia.org/wiki/File:Porsche_928_Classic-Days_2022_DSC_0022.jpg",
        bron: "Wikimedia Commons",
        licentie: "CC BY-SA 4.0",
        licentieUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        titel: "Porsche_928 at Classic Days 2022",
        gecontroleerd: "2026-12-22",
      },
      onderschrift: "Een zilveren Porsche 928 S4 aan de Nederlandse kust",
      prompt:
        "1988 Porsche 928 S4 coupe, silver metallic paint, rounded front with integrated bumpers, exposed pop-up headlights flat in the bonnet, phone-dial style wheels, parked on a coastal road behind the Dutch dunes with marram grass, soft late afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Het profiel van een 928 met de grote achterklep",
      prompt:
        "side profile of a dark blue 1979 Porsche 928 coupe with rounded rear, large glass tailgate and no spoiler, parked in front of a modernist 1970s Dutch villa, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De uitklapbare koplamp van een 928",
      prompt:
        "close-up detail of the flip-up headlight of a Porsche 928, raised, guards red paint with light rain droplets, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Porsche 928's zijn er gebouwd?", "Volgens Porsche 61.056, van 1977 tot 1995."],
    ["Was de 928 echt Auto van het Jaar?", "Ja. In 1978 werd de 928 Europese Auto van het Jaar. Volgens Porsche is hij de enige sportwagen die die titel kreeg."],
    ["Hoe herken ik een 928 S4?", "Aan de rondere voorkant met luchtinlaten voor de remmen, de zwarte achterspoiler en de brede, vlakke achterlichten. De S4 werd gebouwd van modeljaar 1987 tot 1991, met een 5,0 liter V8 van 320 pk."],
    ["Waar let een taxateur op bij een 928?", "Op de onderhoudshistorie van de V8 en de automaat of handbak, roest, de werking van de elektrische systemen en de originaliteit van de uitvoering."],
  ],
  bronnen: [
    { titel: "Porsche Newsroom: Porsche 928 (persmap Forever Young, Celebrating Transaxle)", url: "https://newsroom.porsche.com/en/press-kits/Forever-Young.-Celebrating-Transaxle/Porsche-928.html" },
    { titel: "Porsche Christophorus: Porsche Takes the Plunge (40 jaar 928)", url: "https://newsroom.porsche.com/christophorus/en/2017/384/928-top-model-1977-engine-transaxle-geneva-motor-show-long-distance-world-record-14487.html" },
    { titel: "Porsche Classic: Porsche 928", url: "https://www.porsche.com/pap/accessoriesandservice/classic/models/928/928/" },
    { titel: "Hagerty: 1978-1995 Porsche 928", url: "https://hagerty.com/media/?p=626" },
    { titel: "Stuttcars: Porsche 928 productieaantallen", url: "https://www.stuttcars.com/porsche-928-production-numbers/" },
    { titel: "RM Sotheby's: 1995 Porsche 928 GTS (Monterey 2022)", url: "https://rmsothebys.com/auctions/mo22/lots/r0106-1995-porsche-928-gts/" },
    { titel: "Autokopen.nl: Porsche 928 te koop", url: "https://autokopen.nl/auto/porsche/928" },
  ],
};
