import type { ModelInfo } from "./types";

export const VOLKSWAGEN_T1: ModelInfo = {
  sleutel: "volkswagen/transporter/t1",
  weergave: "T1",
  bijgewerkt: "2026-11-25",
  kop: "Geschiedenis van de Volkswagen T1",
  intro: [
    "De T1, in Duitsland de Bulli en in Engeland de Splittie, was de eerste Volkswagen Transporter. Hij combineerde de techniek van de Kever met een grote, rechthoekige laadruimte. Het idee kwam van de Nederlandse importeur Ben Pon.",
    "Van 1950 tot 1967 bouwde Volkswagen in Duitsland ongeveer 1,8 miljoen T1's, als bestelwagen, pick-up, personenbus en de rijk uitgevoerde Samba. Vooral die laatste is nu een gewild en duur verzamelobject.",
  ],
  kerncijfers: [
    ["Gebouwd in Duitsland", "ongeveer 1,8 miljoen (1950 tot 1967)"],
    ["Start productie", "8 maart 1950, Wolfsburg"],
    ["Vanaf 1956", "gebouwd in Hannover"],
    ["Miljoenste T1", "2 oktober 1962"],
    ["Einde in Duitsland", "juli 1967"],
    ["In Brazilië", "gebouwd tot 1975"],
  ],
  historie: [
    {
      kop: "Een schets van Ben Pon",
      tekst: [
        "Tijdens een bezoek aan de fabriek in Wolfsburg in 1947 zag Ben Pon, de Nederlandse importeur van Volkswagen, een zelfgebouwd transportkarretje op het onderstel van een Kever. Op 23 april 1947 schetste hij in zijn agenda een bestelwagen met de motor achterin en de bestuurder voorin. Dat boekje ligt nu in het Rijksmuseum.",
        "Volkswagen-topman Heinrich Nordhoff liet het idee uitwerken. Het onderstel van de Kever bleek te licht, dus kreeg de Transporter een eigen, stevigere bodem. In november 1949 liet Volkswagen de eerste prototypes aan de pers zien.",
      ],
    },
    {
      kop: "Productie in Wolfsburg en Hannover",
      tekst: [
        "Op 8 maart 1950 begon in Wolfsburg de serieproductie, eerst met tien auto's per dag. Een Transporter kostte toen 5.850 Mark. Na de dichte bestelwagen volgden in 1950 de Kombi met ramen en de personenbus, en in juni 1951 de Samba.",
        "De vraag groeide snel. In 1954 rolde de 100.000ste Transporter van de band en in 1956 verhuisde de productie naar een nieuwe fabriek in Hannover. Daar werd op 2 oktober 1962 de miljoenste T1 gebouwd.",
      ],
    },
    {
      kop: "Opvolging door de T2",
      tekst: [
        "In juli 1967 stopte de Duitse productie en nam de T2 met de doorlopende voorruit het over. In Brazilië bleef de T1 nog tot 1975 in productie. Volkswagen bouwt de Transporter nog steeds in Hannover.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1947", titel: "Schets van Ben Pon", tekst: "Het idee voor een bestelwagen op Kever-techniek." },
    { jaar: "1950", titel: "Kastenwagen en Kombi", tekst: "De eerste T1's: een dichte bestelwagen en een Kombi met ramen." },
    { jaar: "1951", titel: "Samba", tekst: "Luxe personenbus met tot 23 ramen, tweekleurige lak en een stoffen schuifdak." },
    { jaar: "1952", titel: "Pick-up", tekst: "Open laadbak met de cabine voorin." },
    { jaar: "1950 tot 1967", titel: "T1 uit Duitsland", tekst: "Gebouwd in Wolfsburg en vanaf 1956 in Hannover." },
    { jaar: "1957 tot 1975", titel: "T1 uit Brazilië", tekst: "Na het einde in Duitsland bleef Brazilië de T1 bouwen." },
    { jaar: "1967 tot 1979", titel: "Opvolger: T2", tekst: "Met een doorlopende voorruit en een schuifdeur." },
  ],
  carrosserie: [
    ["Kastenwagen", "Dichte bestelwagen zonder ramen in de laadruimte. De eerste versie, met 4,5 kuub laadruimte."],
    ["Kombi", "Bestelwagen met ramen en uitneembare banken, voor werk en gezin."],
    ["Kleinbus en Samba", "Personenbus voor acht of negen personen. De Samba heeft ramen rondom, ruitjes in het dak, chroom en een stoffen schuifdak."],
    ["Pick-up en dubbele cabine", "Met een open laadbak achter de cabine. De dubbele cabine (Doka) heeft een tweede zitbank."],
    ["Campers", "Westfalia leverde een kampeerinrichting voor de T1, het begin van de VW-camper."],
  ],
  motoren: [
    { naam: "1.1 (Kever-motor)", pk: "25", jaren: "vanaf 1950", opmerking: "Topsnelheid ongeveer 80 km/u." },
    { naam: "1.5", pk: "44", jaren: "later in de productie", opmerking: "Topsnelheid ongeveer 105 km/u." },
  ],
  facelifts: [
    { jaar: "1950 tot 1955", titel: "Vroege T1", tekst: "Zonder dakoverstek boven de voorruit en met een grote motorklep. Liefhebbers noemen deze versie de barndoor." },
    { jaar: "1955", titel: "Dakoverstek", tekst: "Een korte overstek boven de voorruit met een luchtinlaat." },
    { jaar: "1960", titel: "Nieuwe bumpers", tekst: "Andere bumpers. In de jaren daarna kreeg de T1 ook knipperlichten zoals de wet die eiste." },
  ],
  actiemodellen: [
    { naam: "Samba (Sonderausführung)", jaar: "1951 tot 1967", tekst: "De luxe uitvoering met eerst 23 en later 21 ramen. Een echte Samba kost nu vaak meer dan € 100.000; er rijden ook veel nagebouwde exemplaren." },
    { naam: "Sofie", jaar: "1950", tekst: "De oudste nog rijdende T1, een Kastenwagen uit 1950 in de collectie van Volkswagen Bedrijfswagens." },
  ],
  mijlpalen: [
    { jaar: "1949", titel: "Presentatie", tekst: "In november toont Volkswagen de prototypes aan de pers." },
    { jaar: "1950", titel: "Start productie", tekst: "8 maart, Wolfsburg, tien auto's per dag." },
    { jaar: "1954", titel: "100.000", tekst: "De 100.000ste Transporter." },
    { jaar: "1956", titel: "Hannover", tekst: "De productie verhuist naar een nieuwe fabriek." },
    { jaar: "1962", titel: "1 miljoen", tekst: "Op 2 oktober de miljoenste T1." },
    { jaar: "1967", titel: "Einde in Duitsland", tekst: "Na ongeveer 1,8 miljoen exemplaren." },
  ],
  veilingen: [
    {
      datum: "2022",
      auto: "Samba met 21 ramen uit 1964 (Deluxe Microbus)",
      bedrag: "€ 177.000", origineel: "$ 184.800",
      veiling: "RM Sotheby's, Arizona",
      bron: "https://rmsothebys.com/auctions/az22/lots/r0035-1964-volkswagen-type-2-deluxe-21window-microbus",
    },
    {
      datum: "januari 2025",
      auto: "Samba met 21 ramen en schuifdak uit 1967",
      bedrag: "€ 141.000", origineel: "$ 145.600",
      veiling: "RM Sotheby's",
      bron: "https://classic.com/veh/1967-volkswagen-samba-conversion-257052732-knXVQbp",
    },
  ],
  autokopen: { pad: "/auto/volkswagen/transporter?year_max=1967", momentopname: { aantal: 12, datum: "2026-11-25" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1686521976768-2f767e517f2f?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Rood-witte Volkswagen T1 in het gras",
        fotograaf: "Sedki Alimam",
        fotograafUrl: "https://unsplash.com/@sedkialimam?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/an-old-vw-bus-is-parked-in-a-field-6vzxNr8iBu0?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "An old vw bus is parked in a field",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rood-witte T1 in een dorpsstraat",
      ai: false,
      prompt:
        "1963 Volkswagen T1 Samba bus with split windscreen, two-tone red and cream paint, canvas sunroof open, parked at a Dutch North Sea beach car park with dunes and marram grass, late summer evening light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een beige T1 pick-up met dubbele cabine en huif",
      ai: false,
      prompt:
        "1960 Volkswagen T1 single cab pick-up truck, faded light grey paint, wooden crates on the flatbed, parked in front of an old Dutch farm barn with a thatched roof, overcast light, documentary photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Een grijze T1 van voren",
      ai: false,
      prompt:
        "close-up front view detail of a classic 1950s Volkswagen T1 van split windscreen and rounded nose, pastel blue paint, rain droplets on the glass, Dutch canal houses blurred in the background, shallow depth of field, editorial photography --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel T1's zijn er gebouwd?", "In Duitsland ongeveer 1,8 miljoen, van 1950 tot 1967 in Wolfsburg en Hannover. In Brazilië werd de T1 daarna nog tot 1975 gebouwd."],
    ["Wat is een Samba?", "De Samba is de luxe personenversie van de T1, met eerst 23 en later 21 ramen, tweekleurige lak, chroom en een stoffen schuifdak. Het is de duurste en meest nagemaakte T1."],
    ["Wie bedacht de Volkswagen-bus?", "De Nederlandse importeur Ben Pon schetste het idee op 23 april 1947 in zijn agenda, na een bezoek aan de fabriek in Wolfsburg."],
    ["Hoe herken ik een echte Samba?", "Een taxateur controleert het chassisnummer en de typecodes op het typeplaatje en kijkt of de dakramen en de ramen rondom origineel zijn. Veel Samba's zijn omgebouwd uit een gewone bus."],
  ],
  bronnen: [
    { titel: "Stad Hannover: 70 jaar Bulli (persbericht Volkswagen Bedrijfswagens)", url: "https://www.hannover.de/Kultur-Freizeit/Geschichte-Geschichten/Echt-hann%C3%B6versch/Historisches-aus-Hannover/Made-in-Hannover-Der-Bulli/Der-Transporter-der-neuen-Generation/70-Jahre-Bulli-%E2%80%93-der-am-l%C3%A4ngsten-produzierte-Transporter-der-Welt" },
    { titel: "Motor1: VW Bulli wordt 75", url: "https://de.motor1.com/news/752335/vw-bulli-75-jahre-historie/" },
    { titel: "Auto motor und sport: 75 jaar VW Transporter", url: "https://www.auto-motor-und-sport.de/oldtimer/75-jahre-vw-transporter-bulli-geburtstag/" },
    { titel: "Hagerty: The Volkswagen Bus turns 75", url: "https://hagerty.com/media/news/volkswagen-bus-turns-75" },
    { titel: "Hagerty UK: The Volkswagen Type 2 at 75", url: "https://www.hagerty.co.uk/articles/the-volkswagen-type-2-at-75/" },
    { titel: "Volkswagen Bedrijfswagens UK: 70 jaar Transporter", url: "https://www.volkswagen-vans.co.uk/en/about-us/van-life/uk-enjoys-70-years-of-transporter.html" },
    { titel: "Auto-Medienportal: 65 jaar geleden de eerste Bulli", url: "https://www.auto-medienportal.net/artikel/detail/30025" },
    { titel: "Autozine: Volkswagen Kever 70 jaar in Nederland (schets Ben Pon)", url: "https://www.autozine.nl/volkswagen/kever/nieuws/volkswagen-kever-70-jaar-in-nederland" },
    { titel: "RM Sotheby's: 1964 Volkswagen Type 2 Deluxe 21-Window Microbus", url: "https://rmsothebys.com/auctions/az22/lots/r0035-1964-volkswagen-type-2-deluxe-21window-microbus" },
    { titel: "Autokopen.nl: Volkswagen Transporter tot bouwjaar 1967 te koop", url: "https://autokopen.nl/auto/volkswagen/transporter?year_max=1967" },
  ],
};
