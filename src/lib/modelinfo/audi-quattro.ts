import type { ModelInfo } from "./types";

export const AUDI_UR_QUATTRO: ModelInfo = {
  sleutel: "audi/quattro/ur-quattro",
  weergave: "Audi quattro",
  bijgewerkt: "2026-12-03",
  kop: "Geschiedenis van de Audi quattro (Ur-quattro)",
  intro: [
    "Op 3 maart 1980 presenteerde Audi in Genève de quattro: een coupé met een vijfcilinder turbomotor en permanente vierwielaandrijving. Hij was afgeleid van de Audi 80 Coupé. Om hem te onderscheiden van latere modellen met vierwielaandrijving heet hij sinds de jaren negentig de Ur-quattro. Van november 1980 tot mei 1991 bouwde Audi er 11.452; oorspronkelijk waren er maar 400 gepland.",
    "Met de quattro veranderde de rallysport: vierwielaandrijving werd de norm. Voor de waarde tellen vooral de uitvoering (vroege 10V, latere 10V of 20V), roest, de originaliteit, de onderhoudshistorie en de staat van de elektronica. Een 20V of een origineel vroeg exemplaar brengt duidelijk meer op dan een gemiddelde quattro; de Sport quattro is een categorie apart.",
  ],
  kerncijfers: [
    ["Gebouwd", "11.452 (volgens Audi)"],
    ["Bouwperiode", "november 1980 tot mei 1991"],
    ["Fabriek", "Ingolstadt, eigen montagehal N2"],
    ["Carrosserie", "Coupé"],
    ["Motor", "Vijfcilinder turbo met intercooler, 2.144 cc, later 2.226 cc"],
    ["Vermogen", "200 pk, vanaf 1989 220 pk (20V)"],
  ],
  historie: [
    {
      kop: "Presentatie in Genève",
      tekst: [
        "Audi presenteerde de quattro op 3 maart 1980 aan journalisten op een ijsbaan bij de autosalon van Genève. De naam kwam van Walter Treser. De auto was afgeleid van de Audi 80 Coupé en had een wielbasis van 2.524 mm.",
        "De vijfcilinder van 2.144 cc met turbo en intercooler leverde 200 pk. De quattro woog 1.290 kilo, sprintte volgens Audi in 7,1 seconden naar 100 km/h en haalde meer dan 220 km/h. De prijs was 49.900 Mark, ongeveer even veel als een Porsche 911. In november 1980 stonden de eerste auto's bij de dealers.",
      ],
    },
    {
      kop: "Rallysport",
      tekst: [
        "De eerste 400 exemplaren waren nodig voor de homologatie in de rallysport. Volgens Auto motor und sport won Audi met de quattro tussen 1982 en 1984 twee keer het wereldkampioenschap voor merken en twee keer dat voor rijders; Stig Blomqvist werd in 1984 kampioen.",
        "In 1986 trok Audi het fabrieksteam terug uit het wereldkampioenschap, na de rally van Portugal.",
      ],
    },
    {
      kop: "De Sport quattro",
      tekst: [
        "In september 1983 toonde Audi op de IAA de Sport quattro, met een ingekorte wielbasis, kevlar en een nieuwe 2,1 liter vierklepsmotor met aluminium blok van 306 pk. De leveringen begonnen in mei 1984. De prijs was 203.850 Mark.",
        "De Sport quattro was een homologatiemodel voor de Groep B. Over het aantal verschillen de bronnen: Audi noemt op de ene plek 214 en op de andere 224 exemplaren.",
      ],
    },
    {
      kop: "Updates en het einde",
      tekst: [
        "In september 1982 kreeg de quattro koplampen achter glas en digitale instrumenten. In december 1984 volgden nieuwe koplampen, een andere grille en donkere achterlichten. In de loop van de jaren kwamen ook ABS en een stemwaarschuwing.",
        "In het najaar van 1987 kreeg de quattro een Torsen-middendifferentieel en een iets grotere motor; het vermogen bleef 200 pk, maar de motor trok beter bij lage toeren. Vanaf augustus 1989 leverde de 20V met vier kleppen per cilinder 220 pk en haalde hij 230 km/h. In mei 1991 stopte de productie; volgens Auto Bild werd de quattro opgevolgd door het Audi Coupé S2.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1980", titel: "Audi quattro", tekst: "Presentatie in Genève op 3 maart, levering vanaf november." },
    { jaar: "1982", titel: "Glas en digitaal", tekst: "Koplampen achter glas, digitale instrumenten." },
    { jaar: "1983", titel: "Sport quattro", tekst: "Presentatie op de IAA, levering vanaf 1984." },
    { jaar: "1984", titel: "Facelift", tekst: "Nieuwe koplampen, grille en achterlichten." },
    { jaar: "1987", titel: "Torsen", tekst: "Nieuw middendifferentieel en grotere motor." },
    { jaar: "1989", titel: "quattro 20V", tekst: "220 pk." },
    { jaar: "1991", titel: "Einde", tekst: "Opvolger: Audi Coupé S2." },
  ],
  carrosserie: [
    ["Coupé", "De enige carrosserievorm, ook als Sport quattro met korte wielbasis."],
  ],
  motoren: [
    { naam: "quattro 10V", cc: 2144, pk: "200", jaren: "1980 tot 1987" },
    { naam: "quattro 10V, grotere motor", pk: "200", jaren: "1987 tot 1989", opmerking: "Met Torsen-middendifferentieel." },
    { naam: "quattro 20V", cc: 2226, pk: "220", jaren: "1989 tot 1991" },
    { naam: "Sport quattro (vierklepper)", pk: "306", jaren: "vanaf 1984" },
  ],
  facelifts: [
    { jaar: "1980 tot 1982", titel: "Eerste serie", tekst: "De eerste uitvoering, nog zonder digitale instrumenten." },
    { jaar: "1982 tot 1984", titel: "Tweede serie", tekst: "Koplampen achter glas, digitale instrumenten." },
    { jaar: "vanaf december 1984", titel: "Facelift", tekst: "Nieuwe koplampen, andere grille, donkere achterlichten." },
    { jaar: "1989 tot 1991", titel: "20V", tekst: "Vierklepsmotor van 220 pk." },
  ],
  actiemodellen: [
    { naam: "Sport quattro", jaar: "vanaf 1984", aantal: "214 of 224 (bronnen van Audi verschillen)", tekst: "Homologatiemodel voor de Groep B met korte wielbasis en 306 pk." },
  ],
  mijlpalen: [
    { jaar: "1980", titel: "Genève", tekst: "Presentatie op 3 maart." },
    { jaar: "1982 tot 1984", titel: "Wereldtitels", tekst: "Twee merken- en twee rijderstitels." },
    { jaar: "1984", titel: "Blomqvist", tekst: "Wereldkampioen rally met Audi." },
    { jaar: "1991", titel: "Einde", tekst: "Na 11.452 exemplaren." },
  ],
  veilingen: [
    {
      datum: "januari 2025",
      auto: "Sport quattro uit 1984",
      bedrag: "€ 736.000", origineel: "$ 758.500",
      veiling: "RM Sotheby's, Arizona",
      bron: "https://hagerty.com/media/?p=464593",
    },
    {
      datum: "31 juli 2021",
      auto: "quattro 20V uit 1991, de laatste rechtsgestuurde 20V uit de fabriek",
      bedrag: "€ 191.000", origineel: "£ 163.125",
      veiling: "Iconic Auctioneers (Silverstone Auctions)",
      bron: "https://www.iconicauctioneers.com/1991-audi-quattro-20v-rec10661-1-silverston-0721",
    },
  ],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1726739568710-d0db0e9c0bad?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Witte Audi quattro voor een roestige muur",
        fotograaf: "Abhinand Venugopal",
        fotograafUrl: "https://unsplash.com/@i_abhinand?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-white-car-parked-in-front-of-a-rusted-wall-qw3sKvX91MM?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A white car parked in front of a rusted wall",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een witte Audi quattro op een besneeuwde bosweg",
      prompt:
        "1984 Audi quattro coupe, Alpine white paint, boxy flared wheel arches, Ronal alloy wheels, parked on a snow-covered forest road in the Dutch Veluwe with pine trees, cold winter morning light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Het profiel van een quattro met de brede wielkasten",
      prompt:
        "side profile of a dark red 1989 Audi quattro 20V coupe with flared wheel arches and long rear side window, parked in front of a 1980s Dutch office building of brick and glass, overcast light, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het digitale dashboard van een quattro",
      prompt:
        "close-up detail of the 1980s digital instrument cluster of an Audi quattro with orange LCD readouts, leather steering wheel, soft interior light, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Audi quattro's (Ur-quattro) zijn er gebouwd?", "Volgens Audi 11.452, van 1980 tot 1991. Oorspronkelijk waren er maar 400 gepland."],
    ["Waarom heet hij Ur-quattro?", "Om de eerste quattro te onderscheiden van de latere Audi's met vierwielaandrijving. 'Ur' is Duits voor 'oer' of 'oorspronkelijk'."],
    ["Wat is het verschil tussen de 10V en de 20V?", "De 20V (vanaf augustus 1989) heeft vier kleppen per cilinder, een motor van 2.226 cc en 220 pk. De 10V heeft 200 pk."],
    ["Waar let een taxateur op bij een quattro?", "Op roest, de originaliteit van motor en uitvoering, de onderhoudshistorie van motor en aandrijving en de werking van de elektronica. Slecht gerestaureerde auto's kunnen duurder uitvallen dan een goed exemplaar."],
  ],
  bronnen: [
    { titel: "Audi MediaCenter: de eerste quattro", url: "https://www.audi-mediacenter.com/en/25-years-of-audi-quattro-2831/the-first-ever-quattro-2865" },
    { titel: "Audi MediaCenter: 40 jaar quattro in 40 cijfers", url: "https://www.audi-mediacenter.com/en/photos/detail/40-years-40-figures-40-images-fascinating-facts-and-tales-about-audi-s-quattro-technology-95813" },
    { titel: "Audi: Sport quattro (B2), modeljaar 1984", url: "https://www.audi.com/en/images/detail/audi-sport-quattro-b2-model-year-1984-37236" },
    { titel: "Auto motor und sport: Audi quattro (1980 tot 1991)", url: "https://www.auto-motor-und-sport.de/oldtimer/audi-quattro-1980-1991-1/" },
    { titel: "Auto Bild: Audi quattro", url: "https://www.autobild.de/klassik/artikel/audi-quattro-2280183.html" },
    { titel: "Hagerty: RM Sotheby's Arizona 2025", url: "https://hagerty.com/media/?p=464593" },
    { titel: "Wikipedia: Audi Quattro", url: "https://en.wikipedia.org/wiki/Audi_Quattro" },
  ],
};
