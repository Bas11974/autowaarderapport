import type { ModelInfo } from "./types";

export const CITROEN_2CV: ModelInfo = {
  sleutel: "citroen/2cv",
  bijgewerkt: "2026-11-25",
  kop: "Geschiedenis van de Citroën 2CV",
  intro: [
    "De 2CV, in Nederland de Eend, werd bedacht als auto voor het Franse platteland: vier mensen en hun bagage over slechte wegen, voor weinig geld. Het ontwerp bleef 42 jaar vrijwel hetzelfde. Van 1948 tot 1990 bouwde Citroën ruim 3,8 miljoen 2CV's en met de bestelversies erbij ruim 5,1 miljoen.",
    "Onder de eenvoudige carrosserie zit slimme techniek: voorwielaandrijving, een luchtgekoelde boxermotor en een zachte, gekoppelde vering. Daardoor zijn er nog veel in goede staat en zijn onderdelen goed te krijgen.",
  ],
  kerncijfers: [
    ["Gebouwd (sedan)", "3.872.583 stuks"],
    ["Met bestelversies", "5.114.969 stuks (1948 tot 1990)"],
    ["Presentatie", "7 oktober 1948, Autosalon van Parijs"],
    ["Laatste 2CV", "27 juli 1990, Mangualde (Portugal)"],
    ["Motor", "luchtgekoelde tweecilinder boxer, 375 tot 602 cc"],
    ["Vermogen", "9 pk bij de eerste, tot 29 pk bij de 2CV6"],
  ],
  historie: [
    {
      kop: "TPV: een auto voor boeren",
      tekst: [
        "In 1936 gaf Pierre-Jules Boulanger, vicepresident van Citroën, zijn ontwerpers de opdracht voor een Toute Petite Voiture (TPV): vier zitplaatsen, ruimte voor bagage, voorwielaandrijving en eenvoudig onderhoud. Ingenieur André Lefèbvre leidde het project.",
        "In 1939 stond een voorserie van 250 auto's klaar, maar door de oorlog werd de presentatie afgeblazen. Citroën hield het project verborgen voor de Duitse bezetter. De meeste prototypes werden vernietigd; vier exemplaren bleven bewaard op het testterrein in La Ferté-Vidame.",
      ],
    },
    {
      kop: "Presentatie in 1948 en lange wachtlijsten",
      tekst: [
        "Op 7 oktober 1948 stond de 2CV op de Autosalon van Parijs, met een luchtgekoelde boxermotor van 375 cc en 9 pk. De productie begon in juli 1949. De vraag was zo groot dat de levertijd in 1950 tot zes jaar opliep.",
        "Daarna groeide de motor stap voor stap. In 1970 kwamen de 2CV4 (435 cc) en 2CV6 (602 cc, 28 pk). Vanaf 1981 hadden alle nieuwe 2CV's schijfremmen voor.",
      ],
    },
    {
      kop: "Afscheid via Portugal",
      tekst: [
        "Strengere eisen voor uitstoot en veiligheid maakten de 2CV ouderwets. In 1988 sloot de fabriek in Levallois bij Parijs en ging de productie verder in Mangualde in Portugal. Daar rolde op 27 juli 1990 om half vijf 's middags de laatste 2CV van de band, een grijze Charleston.",
        "Op basis van de 2CV bouwde Citroën ook de Ami, Dyane, Méhari en de bestelwagen Acadiane. Samen met de 2CV zelf zijn dat bijna 8,8 miljoen auto's.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1939", titel: "TPV", tekst: "Voorserie van 250 auto's met één koplamp, door de oorlog nooit verkocht." },
    { jaar: "1949 tot 1960", titel: "2CV A en AZ", tekst: "De eerste 2CV's met 375 cc. Vanaf 1955 de AZ met 425 cc." },
    { jaar: "1958 tot 1966", titel: "2CV 4x4 Sahara", tekst: "Met een tweede motor achterin voor vierwielaandrijving. Ongeveer 694 gebouwd." },
    { jaar: "jaren zestig", titel: "AZAM", tekst: "Luxere 2CV met meer chroom en betere stoelen." },
    { jaar: "1970 tot 1990", titel: "2CV4 en 2CV6", tekst: "De laatste generatie met 435 cc of 602 cc. Vanaf 1979 bij de 2CV6 rechthoekige koplampen." },
    { jaar: "1980 tot 1990", titel: "Charleston", tekst: "Eerst een actiemodel, daarna een vaste uitvoering in twee kleuren." },
  ],
  carrosserie: [
    ["Berline", "De gewone vierdeurs 2CV met een rolldak van canvas dat van voorruit tot kofferbak open kan."],
    ["Fourgonnette", "Bestelwagen met een hoog laadgedeelte. In Nederland vaak omgebouwd tot camper of marktwagen."],
    ["2CV 4x4 Sahara", "Twee motoren, voor en achter, met elk een eigen versnellingsbak. Herkenbaar aan het reservewiel op de motorkap."],
    ["Afgeleide modellen", "Ami, Dyane, Méhari en Acadiane gebruiken dezelfde techniek, maar zijn aparte modellen."],
  ],
  motoren: [
    { naam: "375 cc", cc: 375, pk: "9", jaren: "1948 tot 1960" },
    { naam: "425 cc (AZ)", cc: 425, jaren: "vanaf 1955", opmerking: "Het vermogen steeg in de loop der jaren." },
    { naam: "2CV4", cc: 435, pk: "24", jaren: "vanaf 1970" },
    { naam: "2CV6", cc: 602, pk: "28, later 29", jaren: "1970 tot 1990", opmerking: "Vanaf eind jaren zeventig met dubbele carburateur." },
    { naam: "Sahara", cc: 425, pk: "2 x 12", jaren: "1958 tot 1966", opmerking: "Twee motoren, samen 24 pk." },
  ],
  facelifts: [
    { jaar: "jaren vijftig", titel: "Ribbelmotorkap", tekst: "Vroege 2CV's hebben een sterk gegolfde motorkap en een kleine achterruit." },
    { jaar: "jaren zestig", titel: "Nieuwe motorkap en deuren", tekst: "Gladdere motorkap met minder ribbels. Vanaf de AZAM scharnieren de voordeuren aan de voorkant." },
    { jaar: "1965", titel: "Derde zijruitje", tekst: "Een klein raampje achter de achterdeur maakt de 2CV lichter van binnen." },
    { jaar: "1979", titel: "Rechthoekige koplampen", tekst: "Bij de 2CV6 vierkante koplampen. Een 2CV met ronde koplampen is meestal ouder of een Charleston." },
    { jaar: "1981", titel: "Schijfremmen", tekst: "Alle nieuwe 2CV's krijgen schijfremmen voor." },
  ],
  actiemodellen: [
    { naam: "Spot", jaar: "1976", tekst: "Het eerste actiemodel, in oranje en wit met een gestreept dak." },
    { naam: "Charleston", jaar: "1980", tekst: "Tweekleurige lak met ronde koplampen. Zo populair dat het een vaste uitvoering werd." },
    { naam: "007", jaar: "1981", tekst: "Gele 2CV naar de James Bond-film For Your Eyes Only, met nep-kogelgaten op de deuren." },
    { naam: "Dolly", jaar: "jaren tachtig", tekst: "Tweekleurige uitvoering in verschillende kleurcombinaties." },
    { naam: "Cocorico", jaar: "jaren tachtig", tekst: "Actiemodel in Franse sfeer." },
  ],
  mijlpalen: [
    { jaar: "1936", titel: "Opdracht TPV", tekst: "Boulanger zet het project in gang." },
    { jaar: "1948", titel: "Presentatie", tekst: "7 oktober, Autosalon van Parijs." },
    { jaar: "1949", titel: "Start productie", tekst: "In juli rolt de eerste 2CV van de band." },
    { jaar: "1950", titel: "Zes jaar levertijd", tekst: "De vraag is veel groter dan de productie." },
    { jaar: "1988", titel: "Einde in Frankrijk", tekst: "De fabriek in Levallois sluit." },
    { jaar: "1990", titel: "Laatste 2CV", tekst: "27 juli, Mangualde, na 5.114.969 exemplaren inclusief bestelwagens." },
  ],
  veilingen: [
    {
      datum: "mei 2024",
      auto: "2CV 4x4 Sahara uit 1965",
      bedrag: "€ 143.750",
      veiling: "RM Sotheby's, Monaco",
      bron: "https://www.classic.com/a/rm-sothebys-monaco-2024-XnlL1Qn/lots/1965-citroen-2cv-4x4-sahara-4ag7ydW/",
    },
    {
      datum: "mei 2022",
      auto: "2CV 4x4 Sahara uit 1964",
      bedrag: "€ 132.250",
      veiling: "RM Sotheby's, Monaco",
      bron: "https://rmsothebys.com/auctions/mc22/lots/r0060-1964-citroen-2cv-44-sahara/",
    },
  ],
  autokopen: { pad: "/auto/citroen/2cv", momentopname: { aantal: 59, mediaan: 14895, datum: "2026-11-25" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1673707017181-9c20f6e3ef7a?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Blauwe Citroën 2CV voor een woonhuis",
        fotograaf: "Andrei Popescu",
        fotograafUrl: "https://unsplash.com/@myst6395?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-small-blue-car-parked-in-front-of-a-building-87AAW39CZoU?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A small blue car parked in front of a building",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een 2CV met patina op een parkeerplaats",
      ai: false,
      prompt:
        "1985 Citroën 2CV6 Charleston in burgundy and black two-tone paint, canvas roof rolled open, driving on a narrow Dutch polder road along a ditch with reeds, flat green landscape, overcast summer light, shot on Kodak Portra 400, 35mm, realistic, no people visible, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een schaalmodel van de 2CV Fourgonnette",
      ai: false,
      prompt:
        "1970s Citroën 2CV Fourgonnette delivery van, pale grey corrugated body, parked at a Dutch weekly market square with brick houses, early morning light, documentary photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Een Engelse advertentie voor de 2CV",
      ai: false,
      prompt:
        "close-up of the small air-cooled two-cylinder boxer engine of a classic Citroën 2CV under an open ribbed bonnet, clean restored condition, soft workshop light, shallow depth of field, editorial car photography --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Citroën 2CV's zijn er gebouwd?", "Van 1948 tot 1990 bouwde Citroën 3.872.583 2CV-sedans. Met de bestelversies erbij zijn het er 5.114.969."],
    ["Wanneer is de laatste 2CV gebouwd?", "Op 27 juli 1990 in de fabriek van Mangualde in Portugal. Het was een grijze Charleston."],
    ["Wat is het verschil tussen een 2CV4 en een 2CV6?", "De 2CV4 heeft een motor van 435 cc, de 2CV6 een motor van 602 cc met meer vermogen. De 2CV6 werd tot het einde gebouwd en komt het meest voor."],
    ["Waarom is een 2CV Sahara zo duur?", "Er zijn er maar ongeveer 694 gebouwd, met twee motoren en vierwielaandrijving. Op veilingen gaan goede exemplaren voor meer dan € 100.000."],
  ],
  bronnen: [
    { titel: "Stellantis: 30 jaar einde Citroën 2CV", url: "https://www.media.stellantis.com/de-de/citroen/press/30-jahre-ente-ende-citroen-2cv-erreicht-kultstatus" },
    { titel: "Stellantis: de 2CV viert 75 jaar", url: "https://www.media.stellantis.com/pt-pt/citroen/press/historico-iconico-e-popular-o-2-cv-celebra-75-anos" },
    { titel: "Motor1: de Citroën 2CV wordt 75", url: "https://www.motor1.com/news/690498/citroen-2cv-celebrates-75th-anniversary-history/" },
    { titel: "L'argus: la Deuche fête ses 75 ans", url: "https://www.largus.fr/actualite-automobile/citroen-2cv-1948-la-deuche-fete-ses-75-ans-30029642.html" },
    { titel: "L'argus: il y a 30 ans sortait la dernière Deuche", url: "https://www.largus.fr/actualite-automobile/citroen-2cv-il-y-a-30-ans-sortait-la-derniere-deuche-10416396.html" },
    { titel: "Mondial de l'Auto: 75 jaar 2CV", url: "https://mondial.paris/?p=16356" },
    { titel: "Wikipedia: Citroën 2CV", url: "https://en.wikipedia.org/wiki/Citro%C3%ABn_2CV" },
    { titel: "Citroënvie: 25 jaar einde productie en actiemodellen", url: "https://citroenvie.com/?p=7431" },
    { titel: "Sports Car Market: 2CV Sahara", url: "https://www.sportscarmarket.com/?p=1256" },
    { titel: "RM Sotheby's: 1964 Citroën 2CV 4x4 Sahara", url: "https://rmsothebys.com/auctions/mc22/lots/r0060-1964-citroen-2cv-44-sahara/" },
    { titel: "Autokopen.nl: Citroën 2CV te koop", url: "https://autokopen.nl/auto/citroen/2cv" },
  ],
};
