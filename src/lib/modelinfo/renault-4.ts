import type { ModelInfo } from "./types";

export const RENAULT_4: ModelInfo = {
  sleutel: "renault/4",
  weergave: "Renault 4",
  bijgewerkt: "2026-11-28",
  kop: "Geschiedenis van de Renault 4",
  intro: [
    "Renault ontwikkelde de 4 als opvolger van de 4CV en als antwoord op de Citroën 2CV. Na een persintroductie in de Camargue in augustus 1961 stond hij in oktober 1961 op de autosalon van Parijs. Het was de eerste personenauto van Renault met voorwielaandrijving, en hij had een grote achterklep.",
    "Volgens Renault werden er tot 1992 8.135.424 gebouwd, in 29 landen, en verkocht in meer dan 100 landen. In Slovenië liep de productie nog tot 1994. De bijnaam 4L komt van de luxeversie met zes zijruiten. Voor de waarde maken uitvoering, staat van het chassis, originaliteit en zeldzame series zoals de Plein Air of de Sixties veel uit.",
  ],
  kerncijfers: [
    ["Gebouwd", "8.135.424 (1961 tot 1992)"],
    ["Productielanden", "29"],
    ["Verkocht in", "meer dan 100 landen"],
    ["Motoren", "viercilinder, watergekoeld, 603 tot 1108 cc"],
    ["Bijnaam", "4L, in Frankrijk ook Quatrelle"],
    ["Opvolger van", "Renault 4CV"],
  ],
  historie: [
    {
      kop: "Project 350",
      tekst: [
        "Renault begon in 1956 aan een betaalbare, praktische auto voor iedereen. Intern heette het project 350, naar de beoogde prijs van 350.000 oude francs. Om kosten te besparen werd de 747 cc motor van de 4CV overgenomen, en de uitrusting bleef bewust eenvoudig.",
        "In maart 1961 liet Renault de auto in het geheim aan dealers zien, onder de codenaam Opération Soraya. Daarna begon de productie; in augustus volgde de persintroductie in de Camargue en in oktober de publieke première op de autosalon van Parijs. Naast de 4 was er kort ook de Renault 3, met een 603 cc motor en zonder derde zijruit.",
      ],
    },
    {
      kop: "Een auto voor alles",
      tekst: [
        "De 4 had een carrosserie op een apart platform, voorwielaandrijving en een grote achterklep. Door de torsievering is de wielbasis links anders dan rechts. Er kwamen al snel bestelversies (de Fourgonnette, later ook de langere F6) en een 4x4 van Sinpar.",
        "In 1967 bouwde Renault er bijna 370.000 per jaar en werd de 4 de best verkochte auto van Frankrijk. Sinds 1962 reden er ruim 14.500 bij de Gendarmerie, en ook de Franse post en andere bedrijven gebruikten hem in grote aantallen.",
      ],
    },
    {
      kop: "GTL en latere jaren",
      tekst: [
        "In 1970 kregen alle 4's veiligheidsgordels voor en een elektrische installatie van 12 volt. In januari 1978 kwam de GTL met de 1108 cc motor en 34 pk, herkenbaar aan grijze grille, grijze bumpers en grijze stroken onder de portieren. Vanaf 1983 had elke 4 schijfremmen voor.",
        "Renault bracht veel speciale series uit. Sommige, zoals de Safari, Sixties en Jogging, hadden eigen kleuren en bekleding; andere waren vooral een standaardmodel met stickers.",
      ],
    },
    {
      kop: "Bye-Bye",
      tekst: [
        "In 1992 verlieten de laatste 1.000 Renault 4's de fabriek in Billancourt. Deze GTL Clan-auto's kregen een plaatje 'Bye-Bye' op het dashboard. Met ruim 8,1 miljoen stuks was de 4 lange tijd de meest gebouwde Franse auto, tot de Peugeot 206 dat in 2010 overnam.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "tot 1961", titel: "Voorganger: Renault 4CV", tekst: "Leverde de 747 cc motor." },
    { jaar: "1961 tot 1962", titel: "Renault 3", tekst: "Kortstondige basisversie met 603 cc." },
    { jaar: "1961 tot 1992", titel: "Renault 4 en 4L", tekst: "Personenauto, als 4, L, TL en GTL." },
    { jaar: "vanaf 1961", titel: "Fourgonnette", tekst: "Bestelversie, later ook als lange F6." },
    { jaar: "1968 tot 1970", titel: "Plein Air", tekst: "Open versie zonder portieren, in kleine aantallen." },
    { jaar: "1978 tot 1992", titel: "Renault 4 GTL", tekst: "Met 1108 cc motor; vanaf 1986 GTL Clan." },
    { jaar: "1992", titel: "Bye-Bye", tekst: "De laatste 1.000 uit Billancourt." },
  ],
  carrosserie: [
    ["Vijfdeurs", "De personenauto met grote achterklep; bij de 4L met zes zijruiten."],
    ["Fourgonnette", "Bestelversie, later ook als langere F6."],
    ["Plein Air", "Open versie zonder portieren en zijruiten, van mei 1968 tot april 1970."],
    ["Rodeo", "Vrijetijdsauto op basis van de 4, vanaf 1970 gebouwd door ACL."],
  ],
  motoren: [
    { naam: "603 cc", jaren: "1961 tot 1962", opmerking: "Alleen in de Renault 3." },
    { naam: "747 cc", jaren: "1961 tot 1972", opmerking: "Overgenomen van de 4CV." },
    { naam: "845 cc", jaren: "1962 tot 1986", opmerking: "Gangbaarste motor in de jaren zestig en zeventig." },
    { naam: "782 cc", jaren: "1972 tot 1983" },
    { naam: "1108 cc", pk: "34", jaren: "1978 tot 1992", opmerking: "In de GTL en later de Clan." },
    { naam: "956 cc", jaren: "1986 tot 1992", opmerking: "Verving de 845 cc, onder meer in de Savane." },
  ],
  facelifts: [
    { jaar: "1961 tot 1968", titel: "Eerste versie", tekst: "Herkenbaar aan de kleine grille en het interieur in de stijl van de jaren zestig." },
    { jaar: "1968 tot 1976", titel: "Tweede versie", tekst: "Vanaf 1970 veiligheidsgordels voor en een elektrische installatie van 12 volt." },
    { jaar: "1976 tot 1992", titel: "Latere versies", tekst: "Kunststof grille in plaats van aluminium, minder chroom. GTL vanaf 1978 met grijze bumpers en stroken, schijfremmen voor vanaf 1983." },
  ],
  actiemodellen: [
    { naam: "Parisienne", jaar: "1963 tot 1968", tekst: "Een van de eerste speciale series, gericht op vrouwelijke kopers." },
    { naam: "Sinpar 4x4", jaar: "vanaf 1963", tekst: "Met vierwielaandrijving, omgebouwd door Sinpar." },
    { naam: "Plein Air", jaar: "1968 tot 1970", tekst: "Open strandauto zonder portieren, in zeer kleine aantallen gebouwd." },
    { naam: "Safari", jaar: "1975", tekst: "Speciale serie met eigen kleuren." },
    { naam: "Jogging", jaar: "1981", tekst: "Speciale serie met eigen kleuren en bekleding." },
    { naam: "Sixties", jaar: "1985", aantal: "ongeveer 2.000", tekst: "Eerbetoon aan de jaren zestig, in rood, geel of blauw, op basis van de GTL." },
    { naam: "GTL Clan 'Bye-Bye'", jaar: "1992", aantal: "1.000", tekst: "De laatste uit Billancourt, met een plaatje op het dashboard." },
  ],
  mijlpalen: [
    { jaar: "1956", titel: "Begin", tekst: "Start van project 350." },
    { jaar: "1961", titel: "Première", tekst: "Oktober, autosalon van Parijs." },
    { jaar: "1967", titel: "Nummer één", tekst: "Best verkochte auto van Frankrijk, bijna 370.000 per jaar." },
    { jaar: "1978", titel: "GTL", tekst: "Met 1108 cc motor." },
    { jaar: "1985", titel: "Zeven miljoen", tekst: "De verkoop passeert de zeven miljoen." },
    { jaar: "1992", titel: "Einde in Frankrijk", tekst: "Na 8.135.424 auto's." },
  ],
  veilingen: [],
  autokopen: { pad: "/auto/renault/4" },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/Renault_4L_%2832351275657%29.jpg?width=1600",
        onderschrift: "Donkerrode Renault 4 in een museum",
        fotograaf: "Michael Gaylard",
        fotograafUrl: "https://flickr.com/photos/16564965@N04/32351275657",
        pagina: "https://commons.wikimedia.org/wiki/File:Renault_4L_%2832351275657%29.jpg",
        bron: "Wikimedia Commons",
        licentie: "CC BY 2.0",
        licentieUrl: "https://creativecommons.org/licenses/by/2.0/",
        titel: "Renault 4L (oorspronkelijk op Flickr, door FlickreviewR bevestigd als CC BY 2.0)",
        gecontroleerd: "2026-12-22",
      },
      onderschrift: "Een Renault 4 GTL op een Franse landweg",
      prompt:
        "1984 Renault 4 GTL, pale blue paint, grey plastic bumpers, parked on a narrow country lane lined with plane trees in rural France, summer afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Personenauto en Fourgonnette naast elkaar",
      prompt:
        "two classic Renault 4 vehicles side by side: a red five-door hatchback and a white Fourgonnette panel van with a tall cargo box, parked in front of a Dutch village bakery, overcast morning, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De pookschakeling in het dashboard",
      prompt:
        "interior detail of a classic Renault 4, dashboard-mounted push-pull gear lever, thin steering wheel, simple speedometer, bench-like seats, soft daylight, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Renault 4's zijn er gebouwd?", "Volgens Renault 8.135.424, van 1961 tot 1992, in 29 landen. In Slovenië liep de productie tot 1994."],
    ["Waarom heet hij 4L?", "Naar de luxeversie (L) met zes zijruiten. In Frankrijk wordt de auto ook Quatrelle genoemd."],
    ["Wat is een Renault 4 GTL?", "De versie vanaf 1978 met de 1108 cc motor van 34 pk, herkenbaar aan de grijze grille, grijze bumpers en grijze stroken onder de portieren."],
    ["Waar let een taxateur op bij een Renault 4?", "Vooral op roest aan het platform en de bodem, de originaliteit van de uitvoering en speciale serie, en of een bestelauto later is omgebouwd tot personenauto of andersom."],
  ],
  bronnen: [
    { titel: "Renault: The Originals, Renault 4", url: "https://theoriginals.renault.com/en/renault-4" },
    { titel: "Renault UK: 60 jaar 4L", url: "https://renault.co.uk/icons-cars/4l-60th-anniversary.html" },
    { titel: "Renault UK: 4L-illustraties en feiten", url: "https://www.renault.co.uk/icons-cars/illustrations-60th-anniversary.html" },
    { titel: "Renault Classic: Renault 4, the blue-jean car", url: "https://cdn.group.renault.com/ren/master/renault-classic/tools-and-services/Renault4T1.pdf.asset.pdf/379ae4ac61.pdf" },
    { titel: "Hagerty: 60 jaar Renault 4", url: "https://hagerty.com/media/?p=134921" },
    { titel: "Lancaster Insurance: 65 feiten over de Renault 4", url: "https://www.lancasterinsurance.co.uk/news/2026/july/31/65-facts-about-the-renault-4/" },
    { titel: "Auto Express: Renault 4 buyer's guide", url: "https://www.autoexpress.co.uk/renault/104989/renault-4-buying-guide-and-review-1961-1992" },
    { titel: "Classic & Sports Car: speciale Renault 4's", url: "https://www.classicandsportscar.com/node/50351" },
    { titel: "Motor1: 60 jaar Renault 4", url: "https://de.motor1.com/news/519234/renault-4-60-jahre-historie/" },
    { titel: "Wikipedia: Renault 4", url: "https://en.wikipedia.org/wiki/Renault_4" },
  ],
};
