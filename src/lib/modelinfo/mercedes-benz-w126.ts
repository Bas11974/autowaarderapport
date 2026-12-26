import type { ModelInfo } from "./types";

export const MERCEDES_W126: ModelInfo = {
  sleutel: "mercedes-benz/s-klasse/w126",
  weergave: "S-klasse W126",
  bijgewerkt: "2026-12-01",
  kop: "Geschiedenis van de Mercedes-Benz S-klasse W126",
  intro: [
    "In september 1979 presenteerde Mercedes-Benz op de IAA in Frankfurt de nieuwe S-klasse, de serie 126. De luchtweerstand (cw 0,36) lag duidelijk lager dan bij de voorganger. In twaalf jaar liepen in Sindelfingen 818.036 sedans van de band, en van 1981 tot 1991 nog eens 74.060 SEC-coupés. Volgens Mercedes is het daarmee de succesvolste luxeklasse uit de geschiedenis van het merk.",
    "In de W126 beleefde de airbag in 1981 zijn wereldpremière. Voor de waarde tellen vooral de motor (van 280 S tot 560 SEL), de carrosserie (sedan of SEC-coupé), roest, de onderhoudshistorie en de originaliteit.",
  ],
  kerncijfers: [
    ["Gebouwd", "818.036 sedans en 74.060 coupés (volgens Mercedes)"],
    ["Bouwperiode", "1979 tot 1991"],
    ["Fabriek", "Sindelfingen (sedans)"],
    ["Carrosserie", "Sedan (korte en lange wielbasis) en SEC-coupé"],
    ["Vermogen", "156 pk (280 S) tot 300 pk (560 SEL en SEC, ECE-versie)"],
  ],
  historie: [
    {
      kop: "Lichter, zuiniger en aerodynamischer",
      tekst: [
        "Bij de introductie waren er zeven modellen met vier motoren: van een 2,8 liter zescilinder met carburateur van 156 pk tot een 5,0 liter V8 met injectie van 240 pk. Er was een gewone en een lange wielbasis. Lichtere materialen en een betere aerodynamica verlaagden het verbruik met ongeveer 10 procent ten opzichte van de voorganger.",
        "De cw-waarde daalde van 0,41 bij de 116-serie naar 0,36.",
      ],
    },
    {
      kop: "Airbag en SEC-coupé",
      tekst: [
        "In 1981 beleefde de airbag voor de bestuurder zijn wereldpremière in de W126, als optie, samen met een gordelspanner voor de passagier. In 1988 volgde de airbag voor de passagier.",
        "Op de IAA van 1981 kwam het SEC-coupé erbij, alleen leverbaar met V8-motoren.",
      ],
    },
    {
      kop: "De grote facelift van 1985",
      tekst: [
        "In september 1985 toonde Mercedes op de IAA een volledig herzien programma. De bumpers en zijbeschermingen werden vernieuwd en de wielen groeiden van 14 naar 15 inch. Er kwamen nieuwe zescilinders (260 SE en 300 SE/SEL), een nieuwe 4,2 liter V8 en een 5,0 liter V8 met KE-Jetronic van 245 pk.",
        "De nieuwe 5,6 liter V8 leverde 272 pk, en in de ECE-versie met hogere compressie 300 pk. De 560 SEL en 560 SEC waren daarmee de krachtigste Mercedes-seriemodellen tot dan toe. Vanaf 1985 waren als optie ASR voor de V8's, een automatisch sperdifferentieel voor de zescilinders en een elektrisch verstelbare stuurkolom leverbaar. Vanaf september 1986 was de geregelde katalysator standaard.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1972 tot 1980", titel: "Voorganger: W116", tekst: "De eerste officiële S-klasse." },
    { jaar: "1979", titel: "W126 sedan", tekst: "Presentatie op de IAA in september." },
    { jaar: "1981", titel: "SEC-coupé en airbag", tekst: "Wereldpremière van de bestuurdersairbag." },
    { jaar: "1985", titel: "Facelift", tekst: "Nieuwe motoren tot 5,6 liter." },
    { jaar: "1988", titel: "Passagiersairbag", tekst: "Ook voor de bijrijder." },
    { jaar: "1991", titel: "Opvolger: W140", tekst: "Einde productie W126." },
  ],
  carrosserie: [
    ["Sedan, normale wielbasis (S, SE)", "De standaardversie."],
    ["Sedan, lange wielbasis (SEL)", "Meer beenruimte achterin."],
    ["SEC-coupé (C126)", "1981 tot 1991, 74.060 gebouwd, alleen met V8."],
  ],
  motoren: [
    { naam: "280 S (2,8 liter, carburateur)", pk: "156", jaren: "vanaf 1979" },
    { naam: "500 SE/SEL (5,0 liter V8)", pk: "240", jaren: "vanaf 1979" },
    { naam: "300 SD (turbodiesel)", pk: "125", jaren: "export, Noord-Amerika" },
    { naam: "500 SE/SEL/SEC (5,0 liter V8, na facelift)", pk: "245", jaren: "vanaf 1985" },
    { naam: "560 SEL/SEC (5,6 liter V8)", pk: "272, ECE-versie 300", jaren: "vanaf 1985" },
    { naam: "300 SDL (turbodiesel)", pk: "150", jaren: "vanaf 1985" },
  ],
  facelifts: [
    { jaar: "1979 tot 1985", titel: "Eerste serie", tekst: "14 inch wielen; 280 S/SE/SEL, 380 en 500." },
    { jaar: "vanaf september 1985", titel: "Tweede serie", tekst: "Vernieuwde bumpers en zijbeschermingen, 15 inch wielen; onder meer 260 SE, 300 SE, 420, 500 en 560." },
  ],
  actiemodellen: [
    { naam: "560 SEL", jaar: "vanaf 1985", aantal: "75.071", tekst: "Het topmodel met 5,6 liter V8." },
    { naam: "560 SEC AMG 6.0 'Wide-Body'", jaar: "eind jaren tachtig", aantal: "onbekend", tekst: "Ombouw door AMG (toen nog een zelfstandig bedrijf), geen fabrieksmodel." },
  ],
  mijlpalen: [
    { jaar: "1979", titel: "Presentatie", tekst: "IAA Frankfurt." },
    { jaar: "1981", titel: "Airbag", tekst: "Wereldpremière in de serieproductie." },
    { jaar: "1985", titel: "560 SEL en SEC", tekst: "Krachtigste Mercedes-seriemodellen tot dan toe." },
    { jaar: "1991", titel: "Einde", tekst: "Na 818.036 sedans." },
  ],
  veilingen: [
    {
      datum: "2022",
      auto: "560 SEC AMG 6.0 'Wide-Body' uit 1987 (AMG-ombouw)",
      bedrag: "€ 691.000", origineel: "$ 720.000",
      veiling: "RM Sotheby's, Miami",
      bron: "https://rmsothebys.com/auctions/mi22/lots/r0014-1987-mercedesbenz-560-sec-amg-60-widebody",
    },
    {
      datum: "1 maart 2024",
      auto: "560 SEC 6.0 AMG 'Wide-Body' uit 1990 (AMG-ombouw)",
      bedrag: "€ 539.000", origineel: "$ 582.500",
      veiling: "RM Sotheby's, Miami",
      bron: "https://rmsothebys.com/en/auctions/mi24/miami/lots/r0090-1990-mercedes-benz-560-sec-amg-60-wide-body/1445733",
    },
  ],
  autokopen: { pad: "/auto/mercedes-benz/s-klasse?year_min=1979&year_max=1991", momentopname: { aantal: 43, datum: "2026-12-01" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1657364642699-9ca362db7bf9?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zwarte Mercedes-Benz S-klasse (W126) aan de bosrand",
        fotograaf: "Vitali Adutskevich",
        fotograafUrl: "https://unsplash.com/@vadutskevich?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/a-black-car-parked-on-a-road-fWV6YWretMo?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "A black car parked on a road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een donkerblauwe 560 SEL voor een Nederlands landhuis",
      prompt:
        "1988 Mercedes-Benz 560 SEL W126 sedan, midnight blue metallic paint, ribbed side cladding, 15-hole alloy wheels, parked on the gravel drive of a Dutch country estate with tall trees, soft autumn light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een W126 sedan naast een SEC-coupé",
      prompt:
        "a silver Mercedes-Benz W126 S-Class long-wheelbase sedan next to a dark red C126 SEC coupe without B-pillar, late 1980s versions, parked in front of a modern 1980s office building in a Dutch city, overcast day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Grille en koplampen van een W126",
      prompt:
        "close-up detail of the chrome radiator grille with standing star ornament and wide headlights with wipers of a Mercedes-Benz W126, champagne metallic paint, light rain, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel W126's zijn er gebouwd?", "Volgens Mercedes 818.036 sedans (1979 tot 1991) en 74.060 SEC-coupés (1981 tot 1991)."],
    ["Wat is het verschil tussen SE, SEL en SEC?", "SE is de sedan met normale wielbasis, SEL de lange versie en SEC het coupé."],
    ["Had de W126 als eerste een airbag?", "Ja. In 1981 beleefde de bestuurdersairbag zijn wereldpremière in de serieproductie in de W126, als optie."],
    ["Waar let een taxateur op bij een W126?", "Op roest in wielkasten, dorpels, krikpunten en rond de ruiten, de onderhoudshistorie van motor en automaat, de werking van elektrische en comfortsystemen en of de uitvoering overeenkomt met de papieren."],
  ],
  bronnen: [
    { titel: "Mercedes-Benz (Daimler): de serie 126, van statusbewuste luxesedan tot youngtimer", url: "https://www.marketscreener.com/DAIMLER-AG-436541/news/Daimler-From-status-conscious-luxury-saloon-to-popular-young-classic-29228061/" },
    { titel: "MB Passion: Baureihe 126 (persbericht Mercedes-Benz Classic)", url: "https://mbpassion.de/2019/09/baureihe-126-von-der-statusbewussten-oberklasse-limousine-zum-beliebten-youngtimer/" },
    { titel: "Wikipedia: Mercedes-Benz W126", url: "https://en.wikipedia.org/wiki/Mercedes-Benz_W126" },
    { titel: "Autokopen.nl: Mercedes-Benz S-klasse (1979 tot 1991) te koop", url: "https://autokopen.nl/auto/mercedes-benz/s-klasse?year_min=1979&year_max=1991" },
  ],
};
