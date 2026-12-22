import type { ModelInfo } from "./types";

export const VOLKSWAGEN_T4: ModelInfo = {
  sleutel: "volkswagen/transporter/t4",
  weergave: "Volkswagen Transporter T4",
  bijgewerkt: "2026-12-18",
  kop: "Geschiedenis van de Volkswagen T4",
  intro: [
    "In augustus 1990 kwam de T4 en daarmee veranderde de Volkswagen-bus ingrijpend. Na 40 jaar en drie generaties met een boxermotor achterin kreeg hij een motor voorin en voorwielaandrijving. De lijnmotoren met geregelde katalysator vervingen de oude boxers.",
    "Tussen 1990 en 2003 bouwde Volkswagen in Hannover rond twee miljoen T4's, langer dan elke andere Transporter uit Hannover. Inmiddels zijn de eerste T4's klassiekers. Voor de waarde tellen vooral de uitvoering (Transporter, Caravelle, Multivan of California), de motor en roest.",
  ],
  kerncijfers: [
    ["Bouwperiode", "1990 tot 2003"],
    ["Fabriek", "Hannover"],
    ["Productie", "Rond twee miljoen"],
    ["Aandrijving", "Voorwiel, vanaf 1993 ook syncro (vierwiel)"],
    ["Facelift", "1996, met langere neus"],
    ["Opvolger", "T5 (2003)"],
  ],
  historie: [
    {
      kop: "1990: van achter- naar voorwielaandrijving",
      tekst: [
        "De overstap naar voorwielaandrijving veranderde alles aan de bus: het ontwerp, het onderstel, de motoren en de ruimte. De stap wordt vaak vergeleken met die van de Kever naar de Golf. Vóór de introductie investeerde het merk meer dan twee miljard mark in de nieuwe bus. De T4 was ook de eerste Volkswagen-bus met een lange wielbasis.",
        "De motor voorin gaf ook meer vrijheid bij het inrichten van de California-camper. De korte Caravelle bood maximaal negen zitplaatsen.",
      ],
    },
    {
      kop: "1993: syncro",
      tekst: [
        "Vanaf 1993 leverde Volkswagen weer vierwielaandrijving: de T4 syncro. Daarvoor was een vijfcilindermotor nodig, maar de syncro was voor alle opbouwen en uitvoeringen leverbaar. Anders dan de voorganger, die in Oostenrijk bij Steyr-Puch werd gebouwd, kwamen alle T4 syncro's uit Hannover.",
      ],
    },
    {
      kop: "1996: de lange neus",
      tekst: [
        "In 1996 kreeg de T4 zijn grootste facelift. De neus van Multivan, Caravelle en California werd acht centimeter langer, onder meer om de VR6-zescilinder in te kunnen bouwen. Liefhebbers noemen de korte en de lange neus wel T4a en T4b. Sindsdien is het verschil tussen de Transporter voor werk en de meer personenauto-achtige Caravelle, Multivan en California groter.",
        "De meest gezochte motor is de 2,5 liter TDI-vijfcilinder met 102 pk (ACV), gebouwd van 1995 tot 2003. Later kwam er ook een versie met 151 pk. In de zomer van 2003 stopte de productie in Hannover en nam de T5 het over.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "augustus 1990", titel: "Introductie", tekst: "Motor voorin en voorwielaandrijving." },
    { jaar: "1993", titel: "T4 syncro", tekst: "Weer vierwielaandrijving, met vijfcilinder." },
    { jaar: "1995", titel: "2.5 TDI", tekst: "De ACV-turbodiesel met 102 pk." },
    { jaar: "1996", titel: "Facelift", tekst: "Langere neus voor Multivan, Caravelle en California." },
    { jaar: "2003", titel: "Einde productie", tekst: "De T5 volgt." },
  ],
  carrosserie: [
    ["Transporter", "De bestelwagen voor werk, met een eenvoudiger uitrusting."],
    ["Caravelle", "Personenbus met tot negen zitplaatsen."],
    ["Multivan", "Gezinsbus met klapbank."],
    ["California", "Campereditie, onder meer met Westfalia."],
    ["Pick-up", "Enkele en dubbele cabine."],
  ],
  motoren: [
    { naam: "2.5 TDI (ACV)", pk: "102", jaren: "1995 tot 2003", opmerking: "Vijfcilinder; distributieriem op tijd vervangen." },
    { naam: "2.5 TDI", pk: "151", jaren: "later" },
    { naam: "2.4 D", jaren: "", opmerking: "Vijfcilinder zuigdiesel zonder turbo." },
    { naam: "2.8 VR6", pk: "204", jaren: "na de facelift", opmerking: "Zescilinder benzine." },
  ],
  facelifts: [
    { jaar: "1996", titel: "Lange neus (T4b)", tekst: "Acht centimeter langere neus voor Multivan, Caravelle en California, met luchtinlaten in het rechter voorspatbord." },
  ],
  actiemodellen: [],
  mijlpalen: [
    { jaar: "1990", titel: "Eerste Volkswagen-bus met voorwielaandrijving", tekst: "Na 6,7 miljoen T1, T2 en T3 met de motor achterin." },
    { jaar: "2003", titel: "Twee miljoen", tekst: "Rond twee miljoen T4's gebouwd in Hannover." },
  ],
  veilingen: [],
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/VW_T4_Multivan_Allstar.jpg?width=1600",
        onderschrift: "Witte Volkswagen T4 Multivan Allstar",
        fotograaf: "Erik Meltzer",
        fotograafUrl: "https://en.wikipedia.org/wiki/User:Ermel",
        pagina: "https://commons.wikimedia.org/wiki/File:VW_T4_Multivan_Allstar.jpg",
        bron: "Wikimedia Commons",
        licentie: "CC BY-SA 3.0",
        licentieUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        titel: "Early 1990s VW Multivan Allstar (ook GFDL)",
        gecontroleerd: "2026-12-22",
      },
      onderschrift: "Een witte Volkswagen T4 Transporter bij een Nederlandse werkplaats",
      prompt:
        "white 1998 Volkswagen T4 Transporter panel van with long nose parked in front of a small Dutch workshop with a roller door, overcast daylight, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een Volkswagen T4 California aan zee",
      prompt:
        "1999 Volkswagen T4 California camper van with pop-up roof raised, parked at a beach parking area near Dutch dunes, golden hour, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De korte neus van een vroege T4",
      prompt:
        "front view close-up of an early short-nose Volkswagen T4 van in dark blue, headlights and grille, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    [
      "Wat is het verschil tussen een T4 met korte en lange neus?",
      "In 1996 kregen Multivan, Caravelle en California een acht centimeter langere neus, onder meer voor de VR6-motor. De versies voor en na deze facelift worden informeel T4a en T4b genoemd.",
    ],
    [
      "Welke motor is het meest gezocht?",
      "De 2,5 liter TDI-vijfcilinder met 102 pk (ACV, 1995 tot 2003). Hij staat bekend als zeer duurzaam, mits de distributieriem op tijd is vervangen. Ook de 151 pk-versie is gewild.",
    ],
    [
      "Waar let ik op bij een gebruikte T4?",
      "Vooral op roest, met name aan het raamframe van de voorruit, de dorpels, de schuifdeur en de randen van de carrosserie. Bij sterkere motoren gaan de aandrijfassen soms kapot: luister in bochten naar kloppende geluiden.",
    ],
  ],
  bronnen: [
    { titel: "Volkswagen Classic Parts: 30 years of the Volkswagen T4", url: "https://www.volkswagen-classic-parts.com/en_global/magazine/30-years-t4.html" },
    { titel: "Fleet.ie: 30 years of the VW T4", url: "https://fleet.ie/?p=8004" },
    { titel: "Motor1: Volkswagen T4 (1990-2003), plötzlich Fronttriebler", url: "https://de.motor1.com/news/439126/volkswagen-t4-1990-2003-historie/" },
    { titel: "Garagewire: 30 years of the Volkswagen T4", url: "https://garagewire.co.uk/?p=200943" },
    { titel: "Autohub: 30 Jahre Bulli T4", url: "https://autohub.de/en/30-jahre-bulli/" },
    { titel: "Wikipedia: Volkswagen Transporter (T4)", url: "https://en.wikipedia.org/wiki/Volkswagen_Transporter_(T4)" },
    { titel: "mobile.de: VW T4 Transporter", url: "https://www.mobile.de/auto/vw/t4-transporter/1990/bus/modell/" },
    { titel: "Auto Zeitung: VW T4 kaufen, Ratgeber", url: "https://www.autozeitung.de/vw-t4-kaufen-classic-cars-207205.html" },
    { titel: "Auto Bild: Gebrauchtwagen-Test VW T4 Multivan", url: "https://www.autobild.de/artikel/gebrauchtwagen-test-vw-t4-multivan-35255.html" },
    { titel: "promobil: VW T4 im Gebraucht-Check", url: "https://www.promobil.de/einzeltest/vw-t4-campervan-gebraucht-check-kaufberatung/" },
    { titel: "promobil: VW T4 California im Gebrauchtcheck", url: "https://www.promobil.de/kaufberatung/vw-t-4-california-im-gebrauchtcheck-bestseller/" },
  ],
};
