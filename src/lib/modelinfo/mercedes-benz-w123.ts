import type { ModelInfo } from "./types";

export const MERCEDES_W123: ModelInfo = {
  sleutel: "mercedes-benz/w123",
  weergave: "W123",
  bijgewerkt: "2026-11-26",
  kop: "Geschiedenis van de Mercedes-Benz W123",
  intro: [
    "De W123 was met bijna 2,7 miljoen exemplaren de succesvolste Mercedes van zijn tijd. Hij werd bekend als taxi, als diesel die eindeloos doorrijdt en als de eerste Mercedes-stationwagen uit eigen fabriek. Het model is de voorloper van de E-klasse.",
    "Voor de waarde maakt het veel uit welke W123 u heeft: een 200 D met handgeschakelde bak, een 280 E, een 280 CE-coupé of een 300 TD-stationwagen zijn heel verschillende auto's. Ook bouwjaar (voor of na de facelift van 1982), roest en de staat van het interieur tellen zwaar.",
  ],
  kerncijfers: [
    ["Gebouwd", "2.696.915 stuks (november 1975 tot januari 1986)"],
    ["Sedan", "2.375.440 stuks"],
    ["Stationwagen (T-Modell)", "199.517 stuks"],
    ["Coupé", "99.884 stuks"],
    ["Meest gebouwd", "240 D (455.000), 230 E (442.000), 200 D (378.000)"],
    ["Opvolger", "W124 (vanaf 1984)"],
  ],
  historie: [
    {
      kop: "Lange wachtlijsten",
      tekst: [
        "Mercedes liet de W123 in januari 1976 aan de pers zien op het circuit Paul Ricard in Zuid-Frankrijk. Op 28 januari 1976 kwam hij officieel op de markt. De vraag was zo groot dat kopers tot twee jaar of langer op hun auto wachtten, en jonge gebruikte exemplaren boven de nieuwprijs werden verkocht.",
        "Het ontwerp kwam van het team van Friedrich Geiger en Bruno Sacco. Onder de motorkap zaten vooral beproefde motoren van de voorganger, de W114/W115 (Strich-Acht): van de 200 D met 55 pk tot de 280 E met zes cilinders en injectie.",
      ],
    },
    {
      kop: "Coupé, T-Modell en lange versie",
      tekst: [
        "Vanaf augustus 1976 was er een verlengde versie met zeven of acht zitplaatsen, veel gebruikt als taxi. In het voorjaar van 1977 kwam de coupé (C123) met een kortere wielbasis. In het najaar van 1977 volgde de eerste stationwagen van Mercedes, het T-Modell (S123), dat vanaf april 1978 in Bremen werd gebouwd.",
        "Daarnaast leverde Mercedes kale onderstellen waarop carrosseriebouwers ambulances, lijkwagens en andere speciale wagens bouwden.",
      ],
    },
    {
      kop: "Turbodiesel, ABS en airbag",
      tekst: [
        "In september 1979 verscheen de 300 TD Turbodiesel, alleen met automaat. In 1980 kregen de 200 en 230 E nieuwe, sterkere motoren. Vanaf augustus 1980 was ABS leverbaar en vanaf januari 1982 een airbag voor de bestuurder.",
        "In september 1982 kreeg de hele reeks een lichte facelift, onder meer met rechthoekige koplampen voor alle versies. De sedan liep tot eind 1985, de stationwagen en coupé tot januari 1986. De W124 nam het stokje over.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1976", titel: "Sedan (W123)", tekst: "200 tot 280 E en 200 D tot 300 D." },
    { jaar: "1976", titel: "Lange versie (V123)", tekst: "Verlengde sedan met zeven of acht zitplaatsen." },
    { jaar: "1977", titel: "Coupé (C123)", tekst: "Tweedeurs coupé, als 230 C, 280 C en 280 CE en later 230 CE." },
    { jaar: "1977", titel: "T-Modell (S123)", tekst: "De eerste stationwagen van Mercedes uit eigen fabriek." },
    { jaar: "1979", titel: "300 TD Turbodiesel", tekst: "De eerste turbodiesel in de W123-reeks." },
    { jaar: "1982", titel: "Facelift", tekst: "Rechthoekige koplampen voor alle versies en andere details." },
    { jaar: "1984 tot 1995", titel: "Opvolger: W124", tekst: "De volgende middenklasse, vanaf 1993 E-klasse genoemd." },
  ],
  carrosserie: [
    ["Sedan (W123)", "De vierdeurs sedan, ruim 2,3 miljoen keer gebouwd."],
    ["T-Modell (S123)", "Stationwagen, als 200 T, 230 TE, 240 TD, 250 T, 280 TE, 300 TD en 300 TD Turbodiesel."],
    ["Coupé (C123)", "Tweedeurs coupé zonder middenstijl, met een kortere wielbasis."],
    ["Lang (V123)", "Verlengde sedan met extra zitrij, veel gebruikt als taxi. Ongeveer 13.700 gebouwd."],
    ["Onderstel (F123)", "Basis voor ambulances, lijkwagens en andere speciale opbouw."],
  ],
  motoren: [
    { naam: "200 D", pk: "55", jaren: "1976 tot 1985", opmerking: "Viercilinder diesel." },
    { naam: "240 D", pk: "65", jaren: "1976 tot 1985", opmerking: "De meest gebouwde W123." },
    { naam: "300 D", pk: "80", jaren: "1976 tot 1985", opmerking: "Vijfcilinder diesel." },
    { naam: "300 TD Turbodiesel", jaren: "1979 tot 1986", opmerking: "Alleen met automaat." },
    { naam: "200", pk: "94, vanaf 1980 109", jaren: "1976 tot 1985" },
    { naam: "230 en 230 E", pk: "109, als 230 E vanaf 1980 136", jaren: "1976 tot 1986" },
    { naam: "250", jaren: "1976 tot 1985", opmerking: "Zescilinder." },
    { naam: "280 E", pk: "177", jaren: "1976 tot 1986", opmerking: "Zescilinder met injectie, ook in de 280 CE en 280 TE." },
  ],
  facelifts: [
    { jaar: "1976 tot 1982", titel: "Ronde of rechthoekige koplampen", tekst: "Lichtere versies hebben ronde koplampen (in Duitsland Ochsenaugen), de 280, 280 E en de coupés rechthoekige." },
    { jaar: "1980", titel: "Nieuwe viercilinders", tekst: "De 200 en 230 E krijgen nieuwe motoren. ABS wordt leverbaar." },
    { jaar: "1982", titel: "Vijfbak en airbag", tekst: "Vijfversnellingsbak en bestuurdersairbag leverbaar." },
    { jaar: "september 1982", titel: "Facelift", tekst: "Rechthoekige koplampen voor alle versies. Een W123 met ronde koplampen is dus van voor eind 1982." },
  ],
  actiemodellen: [
    { naam: "280 CE", jaar: "1977 tot 1985", tekst: "De duurste W123 met de zescilinder met injectie. Gewild bij liefhebbers." },
    { naam: "300 TD Turbodiesel", jaar: "1979 tot 1986", tekst: "De stationwagen met turbodiesel, gewild om zijn betrouwbaarheid en ruimte." },
    { naam: "Lang", jaar: "1976 tot 1985", aantal: "ongeveer 13.700", tekst: "Verlengde taxi met zeven of acht zitplaatsen. Zeldzaam in goede staat." },
  ],
  mijlpalen: [
    { jaar: "1976", titel: "Introductie", tekst: "28 januari officieel op de markt." },
    { jaar: "1977", titel: "Coupé en T-Modell", tekst: "De familie groeit." },
    { jaar: "1980", titel: "ABS", tekst: "Vanaf augustus leverbaar." },
    { jaar: "1982", titel: "Airbag", tekst: "Bestuurdersairbag leverbaar vanaf januari." },
    { jaar: "1986", titel: "Einde", tekst: "Januari 1986, na 2.696.915 exemplaren." },
  ],
  veilingen: [],
  autokopen: { pad: "/auto/mercedes-benz/200-serie?year_min=1976&year_max=1984", momentopname: { aantal: 48, datum: "2026-11-26" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1529534571712-fad9a49b5ee9?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Beige Mercedes-Benz W123 sedan in een droog landschap",
        fotograaf: "Manu B",
        fotograafUrl: "https://unsplash.com/@photomanu?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/beige-mercedes-benz-sedan-parked-near-mountain-TlkJdqH6mUQ?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Vintage yellow taxi on desert road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een crèmekleurige W123 sedan in een straat met oudere herenhuizen",
      prompt:
        "1980 Mercedes-Benz W123 240D sedan, cream beige paint, round headlights, parked on a 1970s Dutch suburban street with brick row houses and young trees, soft overcast light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos, no license plate text --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een donkere W123 sedan aan het water bij zonsondergang",
      prompt:
        "1984 Mercedes-Benz W123 300 TD estate wagon, dark blue paint, rectangular headlights, parked at a Dutch campsite near a lake with birch trees, golden hour light, documentary car photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Het interieur van een W123 met houten dashboard",
      prompt:
        "interior detail of a classic Mercedes-Benz W123 sedan, wooden dashboard trim, large thin steering wheel, cloth seats in brown checked fabric, soft daylight through the windows, shallow depth of field, editorial photography, no text --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel W123's zijn er gebouwd?", "Van november 1975 tot januari 1986 bouwde Mercedes-Benz 2.696.915 exemplaren, waarvan 2.375.440 sedans, 199.517 stationwagens en 99.884 coupés."],
    ["Welke W123 is het meest gebouwd?", "De 240 D, met ongeveer 455.000 exemplaren. Daarna volgen de 230 E en de 200 D."],
    ["Hoe herken ik een W123 van na de facelift?", "Vanaf september 1982 hebben alle versies rechthoekige koplampen. Daarvoor hadden alleen de 280, 280 E en de coupés die; de lichtere versies hadden ronde koplampen."],
    ["Waar let een taxateur op bij een W123?", "Op roest rond de wielkasten, dorpels, krikpunten en onder de ruiten, op de kilometerstand en het onderhoud van de motor, en of de uitvoering en opties overeenkomen met de papieren."],
  ],
  bronnen: [
    { titel: "Mercedes-Benz Classic: W123 in het archief", url: "https://mercedes-benz-publicarchive.com/marsClassic/en/instance/picture.xhtml?oid=110077" },
    { titel: "Auto motor und sport: Bergdoktor-Benz wordt 50", url: "https://www.auto-motor-und-sport.de/oldtimer/mercedes-w123-bergdoktor-benz-wird-50/" },
    { titel: "Classic & Sports Car: Fabulous at 50", url: "https://classicandsportscar.com/node/85876" },
    { titel: "Firmenauto: Mercedes W123, klassieker met cultstatus", url: "https://www.firmenauto.de/fahrzeuge/klassiker/alles-ueber-mercedes-w123-oldtimer-klassiker-dienstwagen-kombi-coupe-turbodiesel/" },
    { titel: "MyAutoWorld: Mercedes-Benz 123-serie (1975 tot 1985)", url: "https://a1.myautoworld.com/?p=5277" },
    { titel: "Mercedesblog: W123 wordt 50", url: "https://mercedesblog.com/?p=67204" },
    { titel: "Zwischengas: Mercedes 250 in de historische test", url: "https://www.zwischengas.com/de/FT/fahrzeugberichte/Mercedes-250-im-historischen-Test.html" },
    { titel: "Wikipedia: Mercedes-Benz W123", url: "https://en.wikipedia.org/wiki/Mercedes-Benz_W123" },
    { titel: "Autokopen.nl: Mercedes-Benz 200-serie (1976 tot 1984) te koop", url: "https://autokopen.nl/auto/mercedes-benz/200-serie?year_min=1976&year_max=1984" },
  ],
};
