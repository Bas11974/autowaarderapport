import type { ModelInfo } from "./types";

export const PORSCHE_911_G: ModelInfo = {
  sleutel: "porsche/911/g-model",
  weergave: "911",
  bijgewerkt: "2026-11-26",
  kop: "Geschiedenis van de Porsche 911 G-model",
  intro: [
    "Het G-model is de tweede generatie van de Porsche 911 en de langst gebouwde: van 1973 tot 1989. Porsche maakte er in die zestien jaar 198.496. Herkenbaar zijn de dikke bumpers met harmonicarubbers, die aan Amerikaanse botsregels moesten voldoen.",
    "Binnen het G-model zijn de verschillen groot: de smalle 2.7 uit de jaren zeventig, de 911 SC, de Carrera 3.2, de Turbo (930) en de Speedster. Uitvoering, motor, originaliteit en historie bepalen voor een groot deel de waarde.",
  ],
  kerncijfers: [
    ["Gebouwd", "198.496 stuks (1973 tot 1989)"],
    ["Start", "augustus 1973 (modeljaar 1974)"],
    ["Motoren", "luchtgekoelde zescilinder boxer, 2,7 tot 3,3 liter"],
    ["911 Turbo", "vanaf 1974, eerst 3,0 liter en 260 pk"],
    ["Cabriolet", "vanaf 1982"],
    ["Speedster 1989", "2.103 met brede en 171 met smalle carrosserie"],
  ],
  historie: [
    {
      kop: "Nieuwe bumpers voor Amerika",
      tekst: [
        "In augustus 1973, tien jaar na de eerste 911, voerde Porsche de grootste wijzigingen tot dan toe door. Nieuwe Amerikaanse regels eisten bumpers die een aanrijding met 8 km/u zonder blijvende schade doorstaan. Porsche loste dat op met de kenmerkende bumpers met rubberen balgen aan de zijkanten.",
        "Strikt genomen geldt de naam G-serie alleen voor modeljaar 1974; daarna volgden de letters H, I, J enzovoort. In de praktijk heet de hele generatie tot 1989 het G-model. Vanaf 1975 was de carrosserie volledig verzinkt, wat de auto's goed tegen roest beschermt.",
      ],
    },
    {
      kop: "Turbo en 911 SC",
      tekst: [
        "In oktober 1974 toonde Porsche op de Autosalon van Parijs de 911 Turbo (intern 930), met een driliter boxer met turbo en 260 pk. Hij kostte 65.800 Mark. Later groeide de motor naar 3,3 liter en 300 pk.",
        "Vanaf 1977 verkocht Porsche de 911 SC met een driliter motor en de bredere achterschermen van de oude Carrera. De naam Carrera verdween daarmee tijdelijk; SC staat voor Super Carrera. Vanaf 1982 was er naast de coupé en Targa ook een cabriolet.",
      ],
    },
    {
      kop: "Carrera 3.2 en het afscheid",
      tekst: [
        "In 1983 kwam de naam Carrera terug, nu met een motor van 3,2 liter en 231 pk. Deze Carrera 3.2 is nu een gewilde klassieker. Als afscheid van de generatie bouwde Porsche in 1989 de 911 Carrera Speedster.",
        "Met het einde van het G-model stopte ook de carrosseriebouw in de oude Reutter-fabriek. De opvolger, de 964, verscheen in 1988 eerst als Carrera 4 met vierwielaandrijving.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1974 tot 1977", titel: "911, 911 S en Carrera 2.7", tekst: "De smalle eerste G-modellen met 2,7 liter. De Carrera had 210 pk." },
    { jaar: "1974", titel: "911 Turbo (930)", tekst: "Gepresenteerd in oktober 1974, 3,0 liter en 260 pk." },
    { jaar: "1975 tot 1977", titel: "Carrera 3.0", tekst: "Driliter motor met 200 pk." },
    { jaar: "1977 tot 1983", titel: "911 SC", tekst: "3,0 liter, eerst 180 pk en later 204 pk." },
    { jaar: "1978 tot 1989", titel: "Turbo 3.3", tekst: "3,3 liter en 300 pk." },
    { jaar: "1983 tot 1989", titel: "Carrera 3.2", tekst: "3,2 liter en tot 231 pk, als coupé, Targa en cabriolet." },
    { jaar: "1989", titel: "Carrera Speedster", tekst: "Afscheidsmodel met lage voorruit." },
    { jaar: "1988 tot 1994", titel: "Opvolger: 964", tekst: "Eerst als Carrera 4 met vierwielaandrijving." },
  ],
  carrosserie: [
    ["Coupé", "De klassieke 911 met vast dak, het meest gebouwd."],
    ["Targa", "Met uitneembaar dakdeel en vaste rolbeugel. Porsche bracht hem in 1973 als veilig alternatief voor een cabriolet."],
    ["Cabriolet", "Vanaf 1982 voor het eerst een volledig open 911 met stoffen kap."],
    ["Speedster", "In 1989 met lage voorruit en een eenvoudige kap. Meestal met de brede carrosserie van de Turbo."],
    ["Turbo-look", "Carrera 3.2 met de brede schermen van de Turbo, als coupé, Targa en cabriolet."],
  ],
  motoren: [
    { naam: "2.7 (911 en 911 S)", jaren: "1974 tot 1977" },
    { naam: "Carrera 2.7", pk: "210", jaren: "1974 tot 1975" },
    { naam: "Carrera 3.0", pk: "200", jaren: "1975 tot 1977" },
    { naam: "911 SC 3.0", pk: "180 tot 204", jaren: "1977 tot 1983" },
    { naam: "Carrera 3.2", pk: "207 tot 231", jaren: "1983 tot 1989" },
    { naam: "Turbo 3.0", pk: "260", jaren: "1974 tot 1977" },
    { naam: "Turbo 3.3", pk: "300", jaren: "1978 tot 1989" },
    { naam: "SC RS", pk: "250", jaren: "1983 tot 1984", opmerking: "Rallyhomologatie, in kleine aantallen." },
  ],
  facelifts: [
    { jaar: "1974", titel: "Harmonicabumpers", tekst: "Het herkenningspunt van elk G-model. De Carrera had zwarte raamlijsten en deurgrepen." },
    { jaar: "1975", titel: "Verzinkte carrosserie", tekst: "Vanaf dan volledig verzinkt. Oudere G-modellen zijn gevoeliger voor roest." },
    { jaar: "1977", titel: "911 SC", tekst: "Bredere achterschermen voor alle 911's." },
    { jaar: "1984", titel: "Carrera 3.2", tekst: "Carrera's vanaf modeljaar 1984 hebben zijknipperlichten op de voorschermen." },
    { jaar: "1989", titel: "16 inch", tekst: "In het laatste modeljaar 16 inch velgen standaard." },
  ],
  actiemodellen: [
    { naam: "Carrera Speedster", jaar: "1989", aantal: "2.274", tekst: "2.103 met de brede carrosserie van de Turbo en 171 smalle exportversies. Een smalle Speedster is zeldzaam." },
    { naam: "911 SC RS", jaar: "1984", tekst: "Homologatieversie voor de rallysport met 250 pk." },
    { naam: "Carrera Club Sport", jaar: "1987 tot 1989", tekst: "Lichtere en kalere Carrera 3.2 voor de sportieve rijder. Een van de gewilde G-modellen." },
    { naam: "Turbo Flachbau (Flat Nose)", jaar: "jaren tachtig", tekst: "Turbo met platte neus en klapkoplampen, zoals de 935-racewagen." },
  ],
  mijlpalen: [
    { jaar: "1973", titel: "Nieuwe generatie", tekst: "Augustus, met de harmonicabumpers." },
    { jaar: "1974", titel: "911 Turbo", tekst: "Presentatie in Parijs." },
    { jaar: "1975", titel: "Verzinkt", tekst: "Volledig verzinkte carrosserie." },
    { jaar: "1982", titel: "Cabriolet", tekst: "De eerste open 911 zonder Targabeugel." },
    { jaar: "1989", titel: "Einde", tekst: "Na 198.496 exemplaren in zestien jaar." },
  ],
  veilingen: [
    {
      datum: "RM Sotheby's",
      auto: "911 Carrera Club Sport uit 1988",
      bedrag: "€ 399.000", origineel: "$ 434.000",
      veiling: "RM Sotheby's, Porsche-veiling",
      bron: "https://roarington.com/media-house/stories/porsche-like-gold-perhaps-even-better-and-rm-sothebys-is-savouring-the",
    },
    {
      datum: "december 2015",
      auto: "911 Turbo uit 1975",
      bedrag: "€ 300.000", origineel: "$ 330.000",
      veiling: "RM Sotheby's, New York",
      bron: "https://www.classic.com/a/rm-sothebys-new-york-driven-by-disruption-2015-anO1Ap9/lots/1973-porsche-911-carrera-rs-27-touring-nlZ2Zyp",
    },
  ],
  autokopen: { pad: "/auto/porsche/911?year_min=1974&year_max=1989", momentopname: { aantal: 105, datum: "2026-11-26" } },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1597858520171-563a8e8b9925?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Zwarte Porsche 911 G-model op een bosweg",
        fotograaf: "Adrien Vajas",
        fotograafUrl: "https://unsplash.com/@adrien_vj?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/black-porsche-911-on-forest-road-Apa13LFPClU?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Black Porsche 911 on forest road",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een rode 911 aan het water, met windmolens op de achtergrond",
      prompt:
        "1987 Porsche 911 Carrera 3.2 coupe, guards red paint, Fuchs-style five spoke wheels, driving on an empty Dutch dyke road along the IJsselmeer with wind turbines in the far distance, low autumn sun, shot on Kodak Portra 400, 35mm, realistic, no people visible, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een zilveren 911 Targa bij een strandhuisje in de duinen",
      prompt:
        "1979 Porsche 911 SC Targa, silver metallic paint, brushed stainless targa roll bar, roof panel removed, parked in front of a white Dutch beach pavilion with dunes, bright summer light, documentary car photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "Koplamp en voorspatbord van een witte 911 op natte klinkers",
      prompt:
        "close-up detail of the front impact bumper with black rubber bellows of a 1970s Porsche 911, Grand Prix white paint, round headlight, wet cobblestones of an old Dutch town, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel 911 G-modellen zijn er gebouwd?", "Porsche bouwde van 1973 tot 1989 in totaal 198.496 exemplaren van de tweede 911-generatie."],
    ["Waarom heet het G-model zo?", "G was de interne letter voor modeljaar 1974. Daarna volgden andere letters, maar de naam G-model bleef hangen voor de hele generatie tot 1989."],
    ["Wat is het verschil tussen een 911 SC en een Carrera 3.2?", "De SC (1977 tot 1983) heeft een driliter motor met 180 tot 204 pk. De Carrera 3.2 (1983 tot 1989) heeft 3,2 liter en tot 231 pk en is herkenbaar aan de zijknipperlichten op de voorschermen."],
    ["Waar let een taxateur op bij een G-model?", "Op originaliteit (motor- en chassisnummer, uitvoering, kleur), roest bij vooral de vroege, niet volledig verzinkte auto's, de onderhoudshistorie en of het een echte Speedster, Club Sport of Turbo is."],
  ],
  bronnen: [
    { titel: "Porsche Newsroom: 50 jaar Porsche 911 (G-serie)", url: "https://newsroom.porsche.com/en/press-kits/60-Years-Porsche-911/50-Jahre-Porsche-911-(G-Serie)-%E2%80%93-Der-Dauerbrenner-von-Porsche.html" },
    { titel: "Porsche Newsroom: The G model", url: "https://newsroom.porsche.com/en/history/porsche-911-seven-generations-part-2-g-model-16459.html" },
    { titel: "Porsche Newsroom: Serie G, versies", url: "https://newsroom.porsche.com/es_ES/historia/2021/es-porsche-klassik-911-versiones-serie-g-24940.html" },
    { titel: "Porsche Classic: 911 Carrera (G-model)", url: "https://www.porsche.com/canada/en/accessoriesandservice/classic/models/911-g/911-carrera/" },
    { titel: "Goodwood: koopgids Porsche 911 G-serie", url: "https://insurance.goodwood.com/buyers-guide/porsche-911-g-series/" },
    { titel: "Supercars.net: Porsche 911 (G-Body)", url: "https://www.supercars.net/blog/?p=872937" },
    { titel: "Roarington: Porsche-veiling RM Sotheby's", url: "https://roarington.com/media-house/stories/porsche-like-gold-perhaps-even-better-and-rm-sothebys-is-savouring-the" },
    { titel: "Autokopen.nl: Porsche 911 (1974 tot 1989) te koop", url: "https://autokopen.nl/auto/porsche/911?year_min=1974&year_max=1989" },
  ],
};
