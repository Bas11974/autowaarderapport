import type { ModelInfo } from "./types";

export const VOLVO_P1800: ModelInfo = {
  sleutel: "volvo/p1800",
  weergave: "P1800",
  bijgewerkt: "2026-11-27",
  kop: "Geschiedenis van de Volvo P1800",
  intro: [
    "De P1800 werd gepland in Zweden, ontworpen in Italië, onthuld op de autosalon van Brussel en eerst gebouwd in Engeland. Van 1961 tot 1973 bouwde Volvo 39.414 coupés (P1800, 1800S en 1800E) en 8.078 exemplaren van de 1800ES met glazen achterklep.",
    "De auto werd bekend door de tv-serie The Saint, waarin Roger Moore als Simon Templar een P1800 reed, en door Irv Gordon, die met zijn 1800S uit 1966 meer dan drie miljoen mijl reed. Voor de waarde tellen uitvoering, roest, originaliteit en de staat van de chroomdelen zwaar. Vooral voor de vroege, in Engeland gebouwde auto's zijn veel onderdelen niet meer te krijgen.",
  ],
  kerncijfers: [
    ["Gebouwd", "47.492 (39.414 coupés en 8.078 1800ES)"],
    ["Bouwperiode", "1961 tot 1973"],
    ["Ontwerp", "Pelle Petterson bij Frua"],
    ["Motoren", "1,8 liter B18 en 2,0 liter B20, viercilinder"],
    ["Vermogen", "100 tot 130 pk"],
    ["Lengte", "4,35 meter (ES 4,385 meter)"],
  ],
  historie: [
    {
      kop: "Gepland in Zweden, ontworpen in Italië",
      tekst: [
        "Na de Volvo Sport met kunststof carrosserie, waarvan van 1955 tot 1957 maar 67 exemplaren werden gebouwd, wilde Volvo een echte sportwagen. Volvo-adviseur Helmer Petterson regelde voor zijn zoon Pelle een plek bij Pietro Frua in Turijn. Het ontwerp van Pelle Petterson werd gekozen en Frua bouwde in 1957 en 1958 drie prototypes.",
        "Volvo presenteerde de auto lang als een Italiaans ontwerp van Frua. Pas in 2009 erkende Volvo officieel dat Pelle Petterson de ontwerper was. De techniek kwam deels van de Amazon (121/122S), op een kortere bodemplaat, met de nieuwe 1,8 liter B18-motor.",
      ],
    },
    {
      kop: "Gebouwd in Engeland",
      tekst: [
        "Volvo had in Zweden geen ruimte voor een aparte productielijn. Pressed Steel in Schotland maakte de carrosserieën en Jensen Motors lakte en monteerde de auto's. In 1961 begon de productie. Jensen had problemen met de kwaliteit en het contract werd vroegtijdig beëindigd.",
        "In het voorjaar van 1963, na 6.000 Jensen-auto's, startte de productie in de Volvo-fabriek in Lundby bij Göteborg. De P verdween uit de naam en er kwam een S achter, van Sweden: de 1800S. Pas in 1969 verhuisden ook de carrosseriepersen naar Olofström.",
      ],
    },
    {
      kop: "The Saint en Irv Gordon",
      tekst: [
        "In 1962 reed Simon Templar, gespeeld door Roger Moore, in de tv-serie The Saint een P1800. Jaguar had eerder afgezien van die plek voor de E-Type. De verkoop van de P1800 nam daarna toe.",
        "De Amerikaanse leraar Irv Gordon kocht in 1966 een nieuwe 1800S. In 1998 kwam hij met 1,69 miljoen mijl in het Guinness Book of Records. Op 18 september 2013 passeerde hij in Alaska de drie miljoen mijl. Bij zijn overlijden in 2018 stond er meer dan 3,2 miljoen mijl op de teller.",
      ],
    },
    {
      kop: "Injectie, de ES en het einde",
      tekst: [
        "In 1968 kwam de 2,0 liter B20. Voor het modeljaar 1970 werd de 1800S de 1800E, met elektronische injectie van Bosch, 130 pk (SAE) en schijfremmen rondom. In het najaar van 1971 volgde de 1800ES met een verlengde daklijn en een grote glazen achterklep.",
        "In 1972 werden de E en de ES naast elkaar gebouwd, in 1973 alleen nog de ES. Daarna stopte Volvo met de 1800, omdat het te duur zou worden om aan de strengere Amerikaanse veiligheidseisen te voldoen.",
      ],
    },
  ],
  tijdlijn: [
    { jaar: "1955 tot 1957", titel: "Voorganger: Volvo Sport (P1900)", tekst: "Open tweezitter met kunststof carrosserie, 67 stuks." },
    { jaar: "1961 tot 1963", titel: "P1800", tekst: "Gebouwd door Jensen in Engeland, 6.000 stuks." },
    { jaar: "1963 tot 1969", titel: "1800S", tekst: "Montage in Lundby, Zweden." },
    { jaar: "1970 tot 1972", titel: "1800E", tekst: "Injectie en schijfremmen rondom." },
    { jaar: "1972 tot 1973", titel: "1800ES", tekst: "Shooting brake met glazen achterklep, 8.078 stuks." },
  ],
  carrosserie: [
    ["Coupé", "De P1800, 1800S en 1800E. 39.414 gebouwd."],
    ["1800ES", "Sportieve stationwagen met verlengd dak, glazen achterklep en 2+2 zitplaatsen. Geproduceerd voor de modeljaren 1972 en 1973."],
  ],
  motoren: [
    { naam: "B18", cc: 1778, pk: "100", jaren: "1961 tot 1963", opmerking: "Twee SU-carburateurs." },
    { naam: "B18", cc: 1778, pk: "108", jaren: "1964 tot 1968", opmerking: "Volvo noemt later ook 115 pk." },
    { naam: "B20 (carburateur)", cc: 1986, pk: "118", jaren: "1968 tot 1969" },
    { naam: "B20E (injectie)", cc: 1986, pk: "130 (SAE), 124 DIN", jaren: "1970 tot 1973", opmerking: "Bosch-injectie; Amerikaanse versies later 112 pk." },
  ],
  facelifts: [
    { jaar: "1961 tot 1963", titel: "P1800 (Jensen)", tekst: "Gebouwd in Engeland. Naam P1800. Veel onderdelen zijn nu lastig te vinden." },
    { jaar: "1963 tot 1969", titel: "1800S", tekst: "Vanaf 1964 108 pk en betere remmen; vanaf 1968 de 2,0 liter B20 en een remsysteem met twee circuits. Per modeljaar verschillen grille, sierlijsten, wielen en kleuren." },
    { jaar: "1970 tot 1972", titel: "1800E", tekst: "Injectiemotor en schijfremmen op alle wielen." },
    { jaar: "1972 tot 1973", titel: "1800ES", tekst: "Verlengde daklijn en glazen achterklep. Achterlichten en sierlijst van de coupé bleven." },
  ],
  actiemodellen: [
    { naam: "P1800 van Jensen", jaar: "1961 tot 1963", aantal: "6.000", tekst: "De eerste, in Engeland gebouwde serie. Herkenbaar aan de naam P1800 zonder S." },
    { naam: "1800ES", jaar: "1972 tot 1973", aantal: "8.078", tekst: "De shooting brake. Goed bewaarde exemplaren brachten bij veilingen de hoogste bedragen op." },
    { naam: "Irv Gordons 1800S", jaar: "1966", aantal: "1", tekst: "Guinness-record voor de hoogste kilometerstand met één eigenaar: meer dan 3,2 miljoen mijl." },
  ],
  mijlpalen: [
    { jaar: "1960", titel: "Onthulling", tekst: "Op de autosalon van Brussel." },
    { jaar: "1961", titel: "Productiestart", tekst: "Bij Jensen in Engeland." },
    { jaar: "1963", titel: "Naar Zweden", tekst: "Na 6.000 Jensen-auto's naar Lundby." },
    { jaar: "1971", titel: "1800ES", tekst: "Presentatie in het najaar." },
    { jaar: "1973", titel: "Einde", tekst: "Na 47.492 auto's." },
    { jaar: "2013", titel: "Drie miljoen mijl", tekst: "Irv Gordon in Alaska." },
  ],
  veilingen: [
    {
      datum: "juni 2014",
      auto: "1800ES uit 1973 met 13.000 mijl",
      bedrag: "€ 68.300", origineel: "$ 92.400",
      veiling: "Bonhams, Greenwich Concours d'Elegance",
      bron: "https://www.volvocars.com/intl/media/press-releases/E5DF0C12F299B334/",
    },
    {
      datum: "2018",
      auto: "1800ES uit 1972",
      bedrag: "€ 79.300", origineel: "$ 92.400",
      veiling: "Bonhams, The Quail",
      bron: "https://hagerty.com/media/?p=5299",
    },
  ],
  autokopen: { pad: "/auto/volvo/p1800" },
  beelden: [
    {
      slot: "hoofd",
      foto: {
        src: "https://images.unsplash.com/photo-1612958041993-24a9bb8cb042?auto=format&fit=crop&w=1600&q=70",
        onderschrift: "Witte Volvo P1800 aan de kade",
        fotograaf: "Remy Lovesy",
        fotograafUrl: "https://unsplash.com/@lovesyautopics?utm_source=autowaarderapport&utm_medium=referral",
        pagina: "https://unsplash.com/photos/silver-mercedes-benz-coupe-on-gray-asphalt-road-during-daytime-7uFg2CByQwQ?utm_source=autowaarderapport&utm_medium=referral",
        bron: "Unsplash",
        licentie: "Unsplash-licentie",
        licentieUrl: "https://unsplash.com/license",
        titel: "Vintage Volvo P1800 on harbor dock",
        gecontroleerd: "2026-12-21",
      },
      onderschrift: "Een witte P1800 langs een rivier met wilgen",
      prompt:
        "1966 Volvo 1800S coupe, white paint, chrome bumpers and grille, wire-look wheel covers, parked on a narrow road along a Dutch river dike with cows and willow trees, soft late afternoon light, shot on Kodak Portra 400, 35mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "carrosserie",
      onderschrift: "Een rode 1800E coupé naast een donkerblauwe 1800ES",
      prompt:
        "two classic Volvo sports cars side by side: a red 1800E coupe and a dark blue 1800ES shooting brake with a large frameless glass tailgate, parked in front of a Dutch seaside villa with a gravel driveway, overcast summer day, editorial photography, 50mm, realistic, no people, no text, no logos --ar 16:9 --style raw --v 7",
    },
    {
      slot: "detail",
      onderschrift: "De achterkant met vin en achterlicht",
      prompt:
        "close-up detail of the rear fender fin and chrome trim of a 1960s Volvo 1800S coupe, cream white paint, reflections of autumn trees, shallow depth of field, editorial photography, no text, no logos --ar 3:2 --style raw --v 7",
    },
  ],
  faq: [
    ["Hoeveel Volvo P1800's zijn er gebouwd?", "In totaal 47.492: 39.414 coupés (P1800, 1800S en 1800E) en 8.078 1800ES. De eerste 6.000 werden in Engeland gebouwd door Jensen."],
    ["Wat is het verschil tussen P1800, 1800S, 1800E en 1800ES?", "De P1800 werd van 1961 tot 1963 in Engeland gebouwd. De 1800S werd in Zweden gebouwd. De 1800E (vanaf 1970) heeft injectie en schijfremmen rondom. De 1800ES (1972 tot 1973) is de shooting brake met glazen achterklep."],
    ["Welke Volvo P1800 reed in The Saint?", "Roger Moore reed als Simon Templar vanaf 1962 een witte P1800. Witte exemplaren in de kleur van de tv-auto brengen op veilingen soms duidelijk meer op."],
    ["Waar let een taxateur op bij een P1800?", "Op roest in dorpels, wielkasten en bodem, de staat van chroom en sierdelen, de originaliteit van motor en interieur, en of de uitvoering overeenkomt met chassisnummer en papieren."],
  ],
  bronnen: [
    { titel: "Volvo Cars: A true cosmopolitan turns 50", url: "https://www.volvocars.com/intl/media/press-releases/FD6AF4C8F270F0A5/" },
    { titel: "Volvo Cars: Volvo P1800 (1961 tot 1973), overzicht", url: "https://www.volvocars.com/uk/media/models/p1800/1961/" },
    { titel: "Volvo Cars: Volvo P1800/1800 (1961 tot 1972), specificaties", url: "https://www.volvocars.com/intl/media/press-releases/85F29FFC3205E671/" },
    { titel: "Volvo Cars: Volvo 1800ES (1971 tot 1973)", url: "https://www.media.volvocars.com/global/en-gb/media/documenttext/244915" },
    { titel: "Volvo Cars: record voor een 1800ES bij Bonhams (2014)", url: "https://www.volvocars.com/intl/media/press-releases/E5DF0C12F299B334/" },
    { titel: "Guinness World Records: hoogste kilometerstand", url: "https://www.guinnessworldrecords.com/world-records/highest-vehicle-mileage" },
    { titel: "Volvo Owners' Club: profiel van de Volvo 1800", url: "https://www.volvoclub.org.uk/pro_1800.shtml" },
    { titel: "Ate Up With Motor: de Volvo 1800E en 1800ES", url: "https://ateupwithmotor.com/model-histories/volvo-p1800-history/4" },
    { titel: "Hagerty: recordprijs voor een 1800E", url: "https://hagerty.com/media/?p=5299" },
    { titel: "Wikipedia: Volvo P1800", url: "https://en.wikipedia.org/wiki/Volvo_P1800" },
  ],
};
