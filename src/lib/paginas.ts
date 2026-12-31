import { BEELDEN, type Beeld } from "./beelden";
import { EX_BTW, prijsTekst } from "./tarieven";
import { WAARDEMODEL_ACTIEF } from "./gratis-rapport";
import { INRUIL_FAQ, INRUIL_HTML } from "./inruilPagina";
import { YOUNGTIMER_FAQ, YOUNGTIMER_HTML } from "./youngtimerPagina";
import { bijUitgebreid, LOCATIE_NODIG, UITGEBREID_TE_KOOP } from "@/lib/aanbod";

export type Pagina = {
  pad: string; // zonder leidende slash
  titel: string;
  metaTitel: string;
  beschrijving: string;
  beeld: Beeld;
  alineas: string[];
  cta: { label: string; href: string };
  /** Korte samenvatting voor gedeelde links; zonder excerpt gebruiken we de beschrijving. */
  excerpt?: string;
  /** Uitgewerkte inhoud onder het kentekenveld (begint met h2). */
  html?: string;
  /** Veelgestelde vragen, ook als FAQPage-schema. */
  faq?: { q: string; a: string }[];
};

const KENTEKEN_CTA = { label: "Vul uw kenteken in", href: "/#kenteken" };

const ALLE_PAGINAS: Pagina[] = [
  {
    pad: "dagwaarde-rapport",
    ...(WAARDEMODEL_ACTIEF
      ? {
          titel: "Gratis autorapport met prijsindicatie op kenteken",
          metaTitel: "Gratis autorapport op kenteken: RDW-gegevens en prijsindicatie",
          beschrijving:
            "Vul uw kenteken in en ontvang gratis de RDW-gegevens, het tellerstandoordeel en een prijsindicatie van uw auto, als er genoeg vergelijkbare auto's zijn.",
          alineas: [
            "Met het gratis autorapport heeft u de belangrijkste gegevens van uw auto op een rij. We halen ze op bij de RDW: merk en uitvoering, bouwjaar, nieuwprijs, het tellerstandoordeel en hoeveel auto's van hetzelfde model er nog op kenteken staan in Nederland.",
            "Daarnaast krijgt u een prijsindicatie: een bandbreedte van wat uw auto ongeveer opbrengt. Die is gebaseerd op de marktwaarde volgens autokopen.nl, berekend uit het actuele aanbod van Nederlandse autobedrijven en de verkopen van de laatste 60 dagen, gecorrigeerd voor bouwjaar en kilometerstand. Vraagprijzen bij een autobedrijf liggen hoger dan wat een auto opbrengt; daar corrigeren we voor. Hoe zekerder de waarde, hoe smaller de bandbreedte.",
            "Er staat niet altijd een prijsindicatie in het rapport. Bij zeldzame auto's, klassiekers en bijzondere uitvoeringen zijn er vaak te weinig vergelijkbare auto's. Dan leest u dat in het rapport en kunt u kiezen voor het online waarderapport.",
            "De indicatie is geen taxatie. Voor uw verzekeraar of de Belastingdienst heeft u een rapport nodig dat een beëdigd taxateur ondertekent.",
          ],
        }
      : {
          titel: "Gratis autorapport op kenteken",
          metaTitel: "Gratis autorapport op kenteken: RDW-gegevens en nieuwprijs",
          beschrijving: "Vul uw kenteken in en ontvang gratis een autorapport met de RDW-gegevens, de nieuwprijs en het tellerstandoordeel van uw auto.",
          alineas: [
            "Met het gratis autorapport heeft u de belangrijkste gegevens van uw auto op een rij. We halen ze op bij de RDW: merk en uitvoering, bouwjaar, nieuwprijs, het tellerstandoordeel en hoeveel auto's van hetzelfde model en ongeveer hetzelfde bouwjaar er nog op kenteken staan in Nederland.",
            "Het gratis autorapport bevat geen waarde. Wilt u weten wat uw auto waard is, kies dan het online waarderapport: daarin vergelijken we uw auto met auto's die nu te koop staan en krijgt u een verkoopadvies-, handels- en inruilprijs.",
            "Voor uw verzekeraar of de Belastingdienst heeft u een rapport nodig dat een beëdigd taxateur ondertekent: " + "een taxatie op locatie.",
          ],
        }),
    beeld: BEELDEN.oldtimerAlt,
    cta: KENTEKEN_CTA,
  },
  {
    pad: "waarderapport",
    titel: "Online waarderapport",
    metaTitel: "Online waarderapport voor uw auto: verkoop-, handels- en inruilprijs",
    beschrijving: "Online waarderapport met verkoopadviesprijs, handelsprijs en inruilprijs, gebaseerd op vergelijkbare auto's die te koop staan.",
    beeld: BEELDEN.rapporten,
    alineas: [
      "Het online waarderapport vergelijkt uw auto met vergelijkbare auto's die nu te koop staan in Nederland, Duitsland en België. Kilometerstand, onderhoud en staat wegen mee.",
      "U krijgt een verkoopadviesprijs, een handelsprijs en een inruilprijs, met de auto's waarop de waarde is gebaseerd. Handig als u gaat verkopen, [inruilen](/inruilwaarde-auto) of onderhandelen.",
    ],
    cta: KENTEKEN_CTA,
  },
  {
    pad: "uitgebreid-waarderapport",
    titel: "Uitgebreid waarderapport op basis van uw foto's",
    metaTitel: "Uitgebreid online waarderapport op basis van foto's",
    beschrijving: "Uitgebreid waarderapport op basis van uw foto's, met advertenties en veilingresultaten, beoordeeld door een ervaren autowaardespecialist.",
    beeld: BEELDEN.fotoTelefoon,
    alineas: [
      "U beantwoordt vragen over de staat van uw auto en maakt foto's volgens een duidelijke instructie. Een ervaren autowaardespecialist beoordeelt uw auto en onderbouwt de waarde.",
      "Het rapport is geen taxatie door een beëdigd taxateur. Heeft u een rapport nodig voor uw verzekeraar of de Belastingdienst, kies dan een [taxatie op locatie](/taxatie/fysiek).",
      `Niet elke auto is op foto's te beoordelen. Bij ${LOCATIE_NODIG} is een fysieke inspectie nodig: kies dan een [taxatie op locatie](/taxatie/fysiek).`,
      "Het rapport bevat een actuele marktvergelijking van het voertuig. U ontvangt het binnen 3 werkdagen, of de volgende werkdag met spoed.",
    ],
    cta: KENTEKEN_CTA,
  },
  {
    pad: "inruilwaarde-auto",
    titel: "Inruilwaarde van uw auto berekenen",
    metaTitel: "Inruilwaarde auto berekenen: wat is uw auto waard bij inruil?",
    beschrijving: "Wat krijgt u voor uw auto bij inruil? Zo berekent u de inruilwaarde, vergelijkt u het bod van de dealer en kiest u tussen inruilen en zelf verkopen.",
    excerpt: "De inruilwaarde is wat een autobedrijf u geeft als u een andere auto koopt. Zo berekent u het bedrag en beoordeelt u of het bod klopt.",
    beeld: BEELDEN.rapporten,
    alineas: [
      "De inruilwaarde is het bedrag dat een autobedrijf u voor uw auto geeft als u daar een andere auto koopt. Dat is meestal minder dan u bij particuliere verkoop krijgt, omdat het bedrijf de auto verkoopklaar maakt, garantie geeft en marge nodig heeft.",
      `Met een onderbouwde waarde weet u vooraf of een bod redelijk is. Het [online waarderapport](/waarderapport) toont de inruilprijs, de handelsprijs en de verkoopadviesprijs van uw auto, voor ${prijsTekst(EX_BTW.basis)}.`,
    ],
    html: INRUIL_HTML,
    faq: INRUIL_FAQ,
    cta: KENTEKEN_CTA,
  },
  {
    pad: "youngtimerregeling",
    titel: "Youngtimerregeling en de WEV van uw auto",
    metaTitel: "Youngtimerregeling 2027: WEV bepalen en onderbouwen",
    beschrijving: "Valt uw youngtimer in 2027 onder de regeling en hoe onderbouwt u de WEV? Met tabel per bouwjaar, rekenvoorbeeld en overgangsrecht tot en met 2030.",
    excerpt: "Bij een youngtimer van de zaak hangt de bijtelling af van de waarde in het economisch verkeer. Zo stelt u die waarde vast en onderbouwt u het bedrag.",
    beeld: BEELDEN.youngtimer,
    alineas: [
      "Voor een youngtimer van de zaak berekent u de bijtelling over de waarde in het economisch verkeer (WEV): de prijs die u normaal zou krijgen als u de auto verkoopt. In 2026 geldt dat voor auto's ouder dan 16 jaar, in 2027 voor auto's ouder dan 17 jaar. De bijtelling is in beide jaren 35% van die waarde.",
      `Hoe hoger de WEV, hoe hoger de bijtelling. Leg daarom vast hoe u aan het bedrag komt. Een beëdigd taxateur doet dat op locatie voor ${prijsTekst(EX_BTW.youngtimerWev)}, in een ondertekend rapport.`,
    ],
    html: YOUNGTIMER_HTML,
    faq: YOUNGTIMER_FAQ,
    cta: { label: "Vraag een WEV-rapport aan", href: "/#kenteken" },
  },
  {
    pad: "bijtelling",
    titel: "Bijtelling auto van de zaak",
    metaTitel: "Bijtelling auto van de zaak: regels, percentages en youngtimers",
    beschrijving: "Hoe werkt de bijtelling voor een auto van de zaak, wanneer telt de waarde in het economisch verkeer en wat betekent dat voor youngtimers?",
    beeld: BEELDEN.bijtelling,
    alineas: [
      "Rijdt u privé in een auto van de zaak, dan telt een deel van de waarde op bij uw inkomen: de bijtelling. Het percentage dat gold bij de eerste toelating blijft 60 maanden aan de auto verbonden.",
      "Voor youngtimers geldt een uitzondering: dan betaalt u 35% over de waarde in het economisch verkeer. Die waarde onderbouwt u met een taxatierapport.",
    ],
    cta: { label: "Vraag een WEV-rapport aan", href: "/#kenteken" },
  },
  {
    pad: "pseudo-eindheffing",
    titel: "Pseudo-eindheffing",
    metaTitel: "Pseudo-eindheffing auto van de zaak: uitleg en nieuws",
    beschrijving: "De pseudo-eindheffing van 12% gaat op 1 januari 2027 in. Uitleg over de regels, de definitieve uitzonderingen uit het Belastingplan 2027 en het overgangsrecht.",
    beeld: BEELDEN.pseudoEindheffing,
    alineas: [
      "Vanaf 1 januari 2027 betaalt een werkgever 12% per jaar over de cataloguswaarde van een personenauto met CO2-uitstoot die een werknemer ook privé gebruikt. Bij een cataloguswaarde van € 40.000 is dat € 4.800 per jaar, bovenop de bijtelling van de werknemer. De werkgever mag die kosten niet doorberekenen.",
      "De heffing geldt niet voor volledig elektrische auto's, bestelauto's en auto's die alleen zakelijk worden gebruikt. Voor auto's die vóór 2027 al beschikbaar waren, geldt overgangsrecht.",
      "De Eerste Kamer heeft op 15 december 2026 ingestemd met het Belastingplan 2027. Daarmee zijn de uitzonderingen definitief: geen heffing voor auto's die in een kalendermaand maximaal 14 dagen beschikbaar zijn (zoals een vervangende auto of huurauto), voor demonstratieauto's van autobedrijven en voor lesauto's. Het overgangsrecht loopt tot en met 31 december 2030. Een voorstel om de heffing uit te stellen, kreeg geen meerderheid.",
      "Is de auto ouder dan 25 jaar, dan betaalt de werkgever 12% over de [waarde in het economisch verkeer](/nieuws/waarde-in-het-economisch-verkeer-onderbouwen) in plaats van over de cataloguswaarde. Die waarde onderbouwt u met " + "een ondertekend rapport van een [taxatie op locatie](/taxatie/fysiek)" + ". Meer over de eisen leest u bij [WEV-taxatie voor de Belastingdienst](/taxatie/belastingdienst).",
    ],
    cta: { label: "Bekijk de waarde van uw auto", href: "/#kenteken" },
  },
  {
    pad: "greentimer",
    titel: "Greentimerregeling",
    metaTitel: "Greentimerregeling: lagere bijtelling voor gebruikte elektrische auto's",
    beschrijving: "Wat houdt de greentimerregeling in voor elektrische auto's van 5 tot 8 jaar oud, en wanneer gaat die in?",
    beeld: BEELDEN.greentimer,
    alineas: [
      "Met het Belastingplan 2027 komt er een greentimerregeling: een lagere bijtelling voor volledig elektrische auto's van 5 tot 8 jaar oud met een oorspronkelijke catalogusprijs onder € 65.000. De regeling gaat in 2029 in.",
      "De bijtelling wordt dan berekend over de oorspronkelijke cataloguswaarde, niet over de dagwaarde. Voor de bijtelling zelf is dus geen taxatie nodig. De Eerste Kamer heeft het Belastingplan 2027 op 15 december 2026 aangenomen.",
    ],
    cta: { label: "Bekijk de waarde van uw auto", href: "/#kenteken" },
  },
  {
    pad: "portaal",
    titel: "Autotaxaties voor uw klanten, zonder regelwerk",
    metaTitel: "Autotaxatie voor klanten van accountants, adviseurs en dealers",
    beschrijving: "Heeft uw klant een onderbouwde autowaarde nodig? Nodig hem uit via het portaal. Uw klant regelt en betaalt het zelf, u volgt de status. Gratis aanmelden.",
    beeld: BEELDEN.portaal,
    alineas: [
      "Accountants, boekhouders, belastingadviseurs en autodealers nodigen via het portaal hun klant uit voor een taxatie op locatie of een online waarderapport.",
      "De klant krijgt een persoonlijke link, vult zijn gegevens aan en betaalt zelf. De professional volgt de status in het portaal. Aanmelden is gratis en zonder abonnement.",
      "Handig als een klant een youngtimer van de zaak rijdt, een auto uit de onderneming haalt of inbrengt, of een waardering nodig heeft voor de Belastingdienst of de verzekeraar.",
    ],
    cta: { label: "Meld u gratis aan", href: "/portaal/aanmelden" },
  },
  {
    pad: "mijn-garage",
    titel: "Mijn Garage",
    metaTitel: "Mijn Garage: uw autodossier en hertaxatie voor € 9 per maand",
    beschrijving: "Bewaar facturen, APK-rapporten en foto's van uw auto, volg de marktwaarde en krijg elke 2 jaar een ondertekend hertaxatierapport.",
    beeld: BEELDEN.garage,
    alineas: [
      "Mijn Garage is uw digitale autodossier. U bewaart facturen, APK-rapporten, restauratiefoto's en eerdere rapporten op één plek, en ziet actuele advertenties en veilingresultaten voor uw model.",
      "Elke 2 jaar krijgt u een bijgewerkt, ondertekend waarderapport. U betaalt € 9 per maand of € 99 per jaar, en € 9 per maand voor elke volgende auto.",
      "U kunt nu al gratis beginnen: zet uw auto's in uw garage, houd kilometerstand en taxatiedatum bij en zie wanneer u opnieuw moet laten taxeren. Het abonnement start zodra de betalingen open zijn.",
    ],
    cta: { label: "Begin met Mijn Garage", href: "/inloggen?doel=garage" },
  },
];

/** Zonder het uitgebreid waarderapport zolang dat niet te koop is; de URL verwijst dan tijdelijk door (next.config.ts). */
export const PAGINAS = ALLE_PAGINAS.filter((p) => p.pad !== "uitgebreid-waarderapport" || UITGEBREID_TE_KOOP);

export const TAXATIE_PAGINAS: Pagina[] = [
  {
    pad: "taxatie/camper",
    titel: "Camper taxatie",
    metaTitel: "Camper laten taxeren voor verzekering",
    beschrijving: "Laat uw camper taxeren voor uw verzekering, online of op locatie.",
    beeld: BEELDEN.camper,
    alineas: [
      "Ook voor een klassieke of zelfgebouwde camper heeft u voor de verzekering een onderbouwde waarde nodig. Inbouw, opbouw en staat wegen mee.",
    ],
    cta: KENTEKEN_CTA,
  },
  {
    pad: "taxatie/motor",
    titel: "Motor taxatie",
    metaTitel: "Klassieke motor taxeren en dagwaarde motor berekenen",
    beschrijving: "Bereken de dagwaarde van uw motor of laat een klassieke motor taxeren voor uw verzekering.",
    beeld: BEELDEN.motor,
    alineas: [
      "Vul het kenteken van uw motor in voor een eerste indicatie van de dagwaarde. Voor de verzekering van een klassieke motor laat u een rapport ondertekenen door een taxateur.",
    ],
    cta: KENTEKEN_CTA,
  },
];
