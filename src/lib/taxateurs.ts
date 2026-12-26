import { EX_BTW, OP_LOCATIE_VANAF_EX } from "@/lib/tarieven";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";
/**
 * Taxateurs. Alleen Motorvoertuigentaxaties Nederland (MTN) is actief: de taxaties en ondertekende rapporten van
 * AutoWaardeRapport worden door hun beëdigde taxateurs verzorgd. /taxateurs/mtn is de pagina "Over ons".
 *
 * De vergelijker is op verzoek van MTN (november 2026) vervallen. De gegevens van andere taxateurs blijven hieronder
 * bewaard, maar zijn inactief: geen pagina, geen vermelding, geen doorverwijzing.
 */
export const GECONTROLEERD = "2026-12-21";

export type Dienst = "verzekering" | "wev" | "oldtimer" | "camper" | "motor" | "bpm" | "online";

export type Provincie =
  | "Groningen"
  | "Friesland"
  | "Drenthe"
  | "Overijssel"
  | "Flevoland"
  | "Gelderland"
  | "Utrecht"
  | "Noord-Holland"
  | "Zuid-Holland"
  | "Zeeland"
  | "Noord-Brabant"
  | "Limburg";

export const PROVINCIES: Provincie[] = [
  "Groningen",
  "Friesland",
  "Drenthe",
  "Overijssel",
  "Flevoland",
  "Gelderland",
  "Utrecht",
  "Noord-Holland",
  "Zuid-Holland",
  "Zeeland",
  "Noord-Brabant",
  "Limburg",
];

export type Erkenning = "VRT" | "TMV" | "FEHAC" | "RETM" | "NIVRE" | "ROTA" | "Hobeon" | "FIVA" | "Notarieel beëdigd" | "ISO 17024" | "VTC";

export type Prijs = {
  omschrijving: string;
  /** Bedrag in euro, als de aanbieder een bedrag noemt. */
  bedrag?: number;
  vanaf?: boolean;
  btw: "incl" | "excl" | "onbekend";
};

export type Review = {
  platform: "Trustpilot" | "Google" | "Klantenvertellen" | "Kiyoh";
  score: number;
  schaal: 5 | 10;
  aantal?: number;
  url?: string;
  /** "platform": zelf op het reviewplatform gezien. "website": zoals de aanbieder het op de eigen site toont. */
  gezien: "platform" | "website";
};

export type Taxateur = {
  id: string;
  naam: string;
  url: string;
  /** Vestigingsplaats, zoals op de website. */
  plaats?: string;
  provincie?: Provincie;
  /** Komt de taxateur in heel Nederland? */
  landelijk: boolean;
  /** Extra provincies waar de taxateur volgens de website werkt. */
  regio?: Provincie[];
  werkgebied: string;
  /** Jaar waarin de aanbieder (met taxeren) begon, als de website dat noemt. */
  sinds?: number;
  /** Toelichting als er geen jaartal is, bijvoorbeeld "Meer dan 50 jaar actief". */
  sindsTekst?: string;
  diensten: Dienst[];
  prijzen: Prijs[];
  /** Laagste prijs voor een taxatie voor nieuwe klanten (geen hertaxatie of advies), voor sorteren. */
  prijsVanaf?: number;
  levertijd?: string;
  erkenningen: Erkenning[];
  /** Wat de aanbieder zelf als onderscheidend noemt, in onze woorden. */
  onderscheidend: string[];
  reviews: Review[];
  /** Korte, neutrale omschrijving. */
  intro: string;
  partner?: boolean;
  /** Alleen actieve taxateurs krijgen een pagina en worden ergens genoemd. */
  actief?: boolean;
};

export const DIENST_LABEL: Record<Dienst, string> = {
  verzekering: "Verzekering",
  wev: "WEV / bijtelling",
  oldtimer: "Oldtimer en youngtimer",
  camper: "Camper",
  motor: "Motor",
  bpm: "BPM bij import",
  online: "Online",
};

export const ERKENNING_UITLEG: Record<Erkenning, string> = {
  VRT: "Verenigd Register van Taxateurs, het register waar de meeste verzekeraars om vragen.",
  TMV: "Federatie TMV, register van taxateurs van motorvoertuigen.",
  FEHAC: "Rapport voldoet aan de eisen van de federatie van historische automobiel- en motorfietsclubs.",
  RETM: "Register Experts en Taxateurs Motorvoertuigen.",
  NIVRE: "Nederlands Instituut van Register Experts.",
  ROTA: "Register voor taxateurs die BPM-taxaties doen.",
  Hobeon: "Certificering van de vakbekwaamheid van taxateurs.",
  FIVA: "Internationale federatie van historische voertuigen.",
  "Notarieel beëdigd": "De taxateur heeft een eed afgelegd bij een notaris.",
  "ISO 17024": "Internationale norm voor de certificering van personen.",
  VTC: "Certificering voor voertuigtaxaties.",
};

const tp = (domein: string) => `https://nl.trustpilot.com/review/${domein}`;

export const TAXATEURS: Taxateur[] = [
  {
    id: "mtn",
    naam: "Motorvoertuigentaxaties Nederland",
    url: "https://www.motorvoertuigentaxatiesnederland.nl/",
    landelijk: true,
    werkgebied: "Heel Nederland, de taxateur komt bij u langs",
    sinds: 2016,
    diensten: ["verzekering", "wev", "oldtimer", "camper", "motor", "bpm", "online"],
    prijzen: [
      { omschrijving: "Online waarderapport via AutoWaardeRapport", bedrag: EX_BTW.basis, btw: "excl" },
      ...(UITGEBREID_TE_KOOP ? [{ omschrijving: "Uitgebreid waarderapport via AutoWaardeRapport, ondertekend door de taxateur", bedrag: EX_BTW.online, btw: "excl" as const }] : []),
      { omschrijving: "Taxatie op locatie", bedrag: OP_LOCATIE_VANAF_EX, vanaf: true, btw: "excl" },
    ],
    prijsVanaf: EX_BTW.basis,
    levertijd: "Afspraak in overleg",
    erkenningen: ["VRT", "RETM", "FEHAC", "Notarieel beëdigd"],
    onderscheidend: [
      "Vijf taxateurs, met merkspecialisten voor onder meer Porsche, Jaguar en Triumph",
      "Taxatie op locatie zonder voorrijkosten",
      "Rapporten voor de verzekering en WEV-rapporten voor de Belastingdienst",
      "Ook campers van elk type, van buscamper tot vrachtwagencamper",
    ],
    reviews: [],
    intro:
      "Landelijk taxatiebureau voor oldtimers, youngtimers, campers en motoren. Taxeert voor de verzekering en voor de WEV en komt daarvoor bij u langs." + (UITGEBREID_TE_KOOP ? " De uitgebreide waarderapporten van AutoWaardeRapport worden door deze taxateurs gecontroleerd en ondertekend." : ""),
    partner: true,
    actief: true,
  },
  {
    id: "waardetaxaties",
    naam: "Waardetaxaties",
    url: "https://www.waardetaxaties.nl/",
    plaats: "Gendringen",
    provincie: "Gelderland",
    landelijk: true,
    regio: ["Friesland"],
    werkgebied: "Heel Nederland, met kantoren in Gendringen en Leeuwarden",
    sindsTekst: "Meer dan 12 jaar ervaring",
    diensten: ["verzekering", "wev", "oldtimer", "camper", "motor", "bpm", "online"],
    prijzen: [{ omschrijving: "Prijs op aanvraag; aan kantoor bespaart u € 50 voorrijkosten", btw: "onbekend" }],
    levertijd: "Binnen 3 werkdagen",
    erkenningen: ["VRT", "TMV", "FEHAC", "Hobeon", "ISO 17024"],
    onderscheidend: [
      "Een van de grotere voertuigtaxateurs, met volgens eigen zeggen meer dan 18.000 taxaties per jaar",
      "Eigen databank met prijsontwikkelingen die dagelijks wordt bijgehouden",
      "Ook foodtrucks, tractoren, caravans en vrachtwagens",
      "Persoonlijke omgeving voor rapporten en facturen",
    ],
    reviews: [{ platform: "Klantenvertellen", score: 9.4, schaal: 10, aantal: 1083, gezien: "website" }],
    intro:
      "Groot landelijk taxatiebureau met kantoren in Gendringen en Leeuwarden. Taxeert vrijwel alle soorten voertuigen, voor de verzekering, de WEV en BPM bij import.",
  },
  {
    id: "wilbers",
    naam: "Wilbers Oldtimer Taxaties",
    url: "https://www.wilbers-taxaties.nl/",
    plaats: "Ulft",
    provincie: "Gelderland",
    landelijk: true,
    werkgebied: "Op locatie of aan kantoor in Ulft",
    sinds: 1978,
    diensten: ["verzekering", "wev", "oldtimer", "camper", "motor"],
    prijzen: [
      { omschrijving: "Oldtimer taxeren, voordeligste variant", bedrag: 99, btw: "onbekend" },
      { omschrijving: "Oldtimer taxeren, vaste prijs zonder reiskosten", bedrag: 150, btw: "onbekend" },
      { omschrijving: "Camper taxeren", bedrag: 250, vanaf: true, btw: "onbekend" },
    ],
    prijsVanaf: 99,
    levertijd: "Meestal 2 tot 3 dagen na de opname",
    erkenningen: ["TMV", "FEHAC"],
    onderscheidend: [
      "Taxeert al oldtimers sinds 1978",
      "Rapport als gecertificeerde pdf of gedrukt en ingebonden",
      "Verbonden aan het tijdschrift Auto Motor Klassiek",
      "Bemiddelt ook bij de verkoop van klassiekers",
    ],
    reviews: [],
    intro:
      "Oldtimertaxateur uit Ulft die sinds 1978 klassiekers, youngtimers, motoren en campers taxeert, voor de verzekering, de WEV, een erfenis of een scheiding.",
  },
  {
    id: "rietveld",
    naam: "Rietveld Taxaties",
    url: "https://rietveldtaxaties.nl/",
    plaats: "Dussen",
    provincie: "Noord-Brabant",
    landelijk: true,
    werkgebied: "Op locatie bij u thuis of in de stalling, of in Dussen",
    sinds: 2008,
    diensten: ["verzekering", "wev", "oldtimer", "motor", "online"],
    prijzen: [
      { omschrijving: "Taxatie in Dussen", bedrag: 139, vanaf: true, btw: "incl" },
      { omschrijving: "Taxatie voor de verzekering, op locatie", bedrag: 219, btw: "incl" },
      { omschrijving: "WEV-taxatie", bedrag: 269, btw: "incl" },
      { omschrijving: "Tweede voertuig op dezelfde locatie", bedrag: 139, btw: "incl" },
      { omschrijving: "Online hertaxatie voor bestaande klanten", bedrag: 129, btw: "incl" },
    ],
    prijsVanaf: 139,
    levertijd: "Online hertaxatie binnen 10 werkdagen",
    erkenningen: ["VRT", "TMV", "FEHAC", "Hobeon"],
    onderscheidend: [
      "Gespecialiseerd in bijzondere voertuigen: sportwagens, youngtimers en oldtimers",
      "Twee fulltime taxateurs, volgens eigen zeggen meer dan 1.000 taxaties per jaar",
      "Online hertaxatie voor bestaande klanten",
      "Leidt zelf taxateurs op",
    ],
    reviews: [{ platform: "Trustpilot", score: 4.3, schaal: 5, aantal: 8, url: tp("rietveldtaxaties.nl"), gezien: "platform" }],
    intro:
      "Registertaxateur uit Dussen voor sportwagens, youngtimers en oldtimers. Taxeert voor de verzekering en de WEV, bij u op locatie of in Dussen.",
  },
  {
    id: "wevtaxatie",
    naam: "WEV Taxatie",
    url: "https://wevtaxatie.nl/",
    plaats: "Driebergen",
    provincie: "Utrecht",
    landelijk: true,
    regio: ["Noord-Brabant", "Groningen", "Gelderland"],
    werkgebied: "Online, en op locatie vanuit Driebergen, Den Bosch, Haren en Eibergen",
    diensten: ["wev", "verzekering", "oldtimer", "online"],
    prijzen: [{ omschrijving: "Waardebepaling", bedrag: 129, vanaf: true, btw: "onbekend" }],
    prijsVanaf: 129,
    levertijd: "Standaard 10 werkdagen, sneller kan tot 1 werkdag",
    erkenningen: ["RETM", "FEHAC", "Notarieel beëdigd"],
    onderscheidend: [
      "Gericht op de WEV: van zakelijk naar privé en andersom, en bijtelling bij youngtimers",
      "U kiest zelf de levertijd, van 10 werkdagen tot spoed binnen 1 werkdag",
      "Korting tot 20% voor accountants en administratiekantoren met een eigen account",
      "Ook bedrijfswagens, vrachtwagens en landbouwvoertuigen",
    ],
    reviews: [{ platform: "Trustpilot", score: 4.7, schaal: 5, aantal: 74, url: tp("wevtaxatie.nl"), gezien: "platform" }],
    intro:
      "Taxateur gericht op de waarde in het economisch verkeer (WEV) voor de Belastingdienst, online of op locatie. Taxeert ook youngtimers voor de verzekering.",
  },
  {
    id: "classiccarratings",
    naam: "Classic Car Ratings",
    url: "https://classiccarratings.com/",
    plaats: "Ede",
    provincie: "Gelderland",
    landelijk: true,
    werkgebied: "Online in heel Nederland, ook taxatie op locatie",
    sinds: 2016,
    diensten: ["verzekering", "oldtimer", "online"],
    prijzen: [
      { omschrijving: "Online taxatie, inclusief een jaar herwaardering", bedrag: 134, btw: "incl" },
      { omschrijving: "Taxatie op locatie, inclusief een jaar herwaardering", bedrag: 208, btw: "incl" },
      { omschrijving: "Herwaardering na het eerste jaar, per jaar", bedrag: 48, btw: "incl" },
      { omschrijving: "Online taxatie met drie jaar herwaardering", bedrag: 230, btw: "incl" },
    ],
    prijsVanaf: 134,
    erkenningen: ["FIVA"],
    onderscheidend: [
      "Waardering op basis van verkoop- en veilingdata, met volgens eigen zeggen 15 jaar historische gegevens",
      "Elk half jaar een herwaardering, zodat de verzekerde waarde meebeweegt met de markt",
      "App om uw collectie en taxaties te beheren",
      "Gericht op klassiekers, youngtimers en exclusieve auto's",
    ],
    reviews: [{ platform: "Trustpilot", score: 4.6, schaal: 5, aantal: 46, url: tp("classiccarratings.com"), gezien: "platform" }],
    intro:
      "Online taxatieplatform voor klassiekers, youngtimers en exclusieve auto's, met herwaardering elk half jaar. Taxatie op locatie is ook mogelijk.",
  },
  {
    id: "jonkerwesdorp",
    naam: "Jonker Wesdorp",
    url: "https://www.jonkerwesdorp.nl/",
    plaats: "Aalsmeer",
    provincie: "Noord-Holland",
    landelijk: false,
    werkgebied: "Vanuit Aalsmeer, werkgebied niet vermeld",
    sindsTekst: "Meer dan 50 jaar actief",
    diensten: ["verzekering", "oldtimer", "camper", "motor", "bpm"],
    prijzen: [
      { omschrijving: "BPM-taxatie", bedrag: 175, vanaf: true, btw: "onbekend" },
      { omschrijving: "Overige taxaties op aanvraag, korting op een tweede taxatie op hetzelfde adres", btw: "onbekend" },
    ],
    prijsVanaf: 175,
    erkenningen: ["NIVRE", "VRT", "FEHAC"],
    onderscheidend: [
      "Ruim vijftig jaar ervaring als taxatie- en expertisebureau",
      "Werkt ook voor verzekeraars, leasemaatschappijen en autobedrijven",
      "Ook schade-expertise, contra-expertise en taxaties bij boedelscheiding",
    ],
    reviews: [],
    intro:
      "Ervaren taxatie- en expertisebureau uit Aalsmeer. Taxeert oldtimers, youngtimers, motoren en campers, en doet BPM-taxaties en schade-expertise.",
  },
  {
    id: "vanhclassics",
    naam: "vanHclassics",
    url: "https://www.vanhclassics.nl/",
    plaats: "Oss",
    provincie: "Noord-Brabant",
    landelijk: false,
    regio: ["Gelderland", "Utrecht"],
    werkgebied: "Oss, Eindhoven, Den Bosch, Nijmegen, Tilburg, Veenendaal, Arnhem, Druten en Tiel; elders op aanvraag",
    sinds: 2015,
    sindsTekst: "Sinds 1984 in de autobranche, sinds 2015 taxateur",
    diensten: ["verzekering", "wev", "oldtimer", "camper", "motor"],
    prijzen: [{ omschrijving: "Prijs op aanvraag", btw: "onbekend" }],
    erkenningen: ["VRT", "FEHAC"],
    onderscheidend: [
      "Technische achtergrond in onderhoud, restauratie en diagnose",
      "Taxeert ook bromfietsen en tractoren",
      "Specialist in voertuigen waarvan de waarde sterk afwijkt van de gemiddelde marktwaarde",
    ],
    reviews: [{ platform: "Trustpilot", score: 4.3, schaal: 5, aantal: 12, url: tp("www.vanhclassics.nl"), gezien: "platform" }],
    intro:
      "Taxateur uit Oss voor oldtimers, youngtimers, motoren en campers, met een lange technische achtergrond in de autobranche. Werkt vooral in Brabant en het rivierengebied.",
  },
  {
    id: "simon",
    naam: "Simon-Expertise",
    url: "https://www.simon-e.nl/",
    plaats: "Munstergeleen",
    provincie: "Limburg",
    landelijk: false,
    regio: ["Noord-Brabant"],
    werkgebied: "Limburg en Brabant; clubtaxaties in heel Nederland",
    diensten: ["verzekering", "oldtimer", "camper", "motor"],
    prijzen: [{ omschrijving: "Prijs op aanvraag", btw: "onbekend" }],
    erkenningen: ["VRT", "FEHAC"],
    onderscheidend: [
      "Gespecialiseerd in klassiekers en oldtimers",
      "Clubtaxaties door heel Nederland",
      "Fotografeert zelf; op verzoek gratis een foto van uw auto in hoge resolutie",
    ],
    reviews: [],
    intro: "Registertaxateur in Zuid-Limburg voor klassieke en moderne voertuigen, van auto en motor tot camper en bromfiets.",
  },
  {
    id: "eurotaxaties",
    naam: "Eurotaxaties",
    url: "https://eurotaxaties.nl/bpm-taxatie/",
    plaats: "Bergschenhoek",
    provincie: "Zuid-Holland",
    landelijk: true,
    werkgebied: "Heel Nederland, op locatie of in Bergschenhoek",
    diensten: ["bpm", "wev", "oldtimer", "camper", "motor", "verzekering"],
    prijzen: [{ omschrijving: "BPM-taxatie", bedrag: 195, vanaf: true, btw: "excl" }],
    prijsVanaf: 195,
    levertijd: "Binnen 5 werkdagen na de taxatie",
    erkenningen: ["VRT", "FEHAC"],
    onderscheidend: ["Afspraak online, telefonisch of via WhatsApp", "Staffelkorting bij meerdere voertuigen", "Reageert volgens eigen zeggen meestal dezelfde dag"],
    reviews: [{ platform: "Google", score: 5, schaal: 5, aantal: 71, gezien: "website" }],
    intro: "Taxateur uit Bergschenhoek voor BPM bij import en voor campers, oldtimers, youngtimers, motoren en de WEV.",
  },
  {
    id: "bestautotaxaties",
    naam: "Best Autotaxaties",
    url: "https://bestautotaxaties.nl/",
    plaats: "Eindhoven",
    provincie: "Noord-Brabant",
    landelijk: false,
    regio: ["Limburg"],
    werkgebied: "Vanuit Eindhoven, op locatie in overleg",
    sindsTekst: "Meer dan 20 jaar ervaring",
    diensten: ["bpm", "verzekering", "wev", "oldtimer", "camper", "motor", "online"],
    prijzen: [
      { omschrijving: "BPM-taxatie", bedrag: 185, vanaf: true, btw: "onbekend" },
      { omschrijving: "Oldtimer, youngtimer, camper, motor of WEV", bedrag: 189, btw: "onbekend" },
      { omschrijving: "Aankoopkeuring", bedrag: 299, btw: "onbekend" },
      { omschrijving: "Online aankoopadvies", bedrag: 129, btw: "onbekend" },
    ],
    prijsVanaf: 185,
    levertijd: "Binnen 2 werkdagen na de opname",
    erkenningen: ["ROTA", "FEHAC", "TMV", "Hobeon"],
    onderscheidend: ["Ook aankoopkeuringen en online aankoopadvies", "Rapport volgens eigen zeggen binnen 2 werkdagen"],
    reviews: [],
    intro: "Taxateur uit Eindhoven voor BPM, oldtimers, youngtimers, campers, motoren en de WEV, met ook aankoopkeuringen.",
  },
  {
    id: "bbpartners",
    naam: "Bolsenbroek & Partners",
    url: "https://www.bbpartners.nl/",
    plaats: "Heumen",
    provincie: "Gelderland",
    landelijk: true,
    werkgebied: "Heel Nederland, registertaxateurs komen op locatie",
    sinds: 2004,
    diensten: ["bpm", "oldtimer", "verzekering"],
    prijzen: [{ omschrijving: "Prijs op aanvraag; gratis vrijblijvende waarde-indicatie", btw: "onbekend" }],
    erkenningen: [],
    onderscheidend: ["Ook gerechtelijk deskundige en contra-expertise", "Volledige ontzorging bij import van auto, motor of camper", "Gratis waarde-indicatie vooraf"],
    reviews: [],
    intro: "Taxatiebureau uit Heumen, actief sinds 2004, voor BPM bij import, oldtimers en youngtimers, en gerechtelijke expertise.",
  },
  {
    id: "s-tax",
    naam: "S-TAX",
    url: "https://s-tax.nl/",
    plaats: "Arnhem",
    provincie: "Gelderland",
    landelijk: true,
    werkgebied: "Heel Nederland, alleen personenauto's",
    sinds: 2009,
    diensten: ["bpm"],
    prijzen: [{ omschrijving: "BPM-taxatierapport, ook bij grotere aantallen", bedrag: 150, btw: "excl" }],
    prijsVanaf: 150,
    levertijd: "Binnen 24 uur na de opname",
    erkenningen: ["ROTA", "VTC"],
    onderscheidend: ["Elk rapport gecontroleerd volgens het vier-ogen-principe", "Toets aan artikel 110 VWEU standaard in elk rapport", "Gratis BPM-calculator en app"],
    reviews: [],
    intro: "BPM-taxateur uit Arnhem, sinds 2009, voor personenauto's die worden geïmporteerd.",
  },
  {
    id: "leitex",
    naam: "Leitex",
    url: "https://leitex.nl/bpm-taxatierapport",
    plaats: "Katwijk",
    provincie: "Zuid-Holland",
    landelijk: true,
    werkgebied: "Heel Nederland, met een expertisecentrum in Katwijk",
    diensten: ["bpm", "wev", "oldtimer"],
    prijzen: [
      { omschrijving: "BPM-taxatierapport", bedrag: 150, vanaf: true, btw: "excl" },
      { omschrijving: "BPM-aangifte", bedrag: 40.5, vanaf: true, btw: "onbekend" },
    ],
    prijsVanaf: 150,
    levertijd: "12 tot 24 uur na de opname",
    erkenningen: ["ROTA"],
    onderscheidend: ["Spoedservice met opname binnen 12 uur", "Eigen huisjurist", "Ook schade-expertise en onderzoek naar tellerstandfraude"],
    reviews: [{ platform: "Google", score: 4.8, schaal: 5, aantal: 210, gezien: "website" }],
    intro: "Taxatie- en expertisebureau met een expertisecentrum in Katwijk, voor BPM, de WEV en youngtimers.",
  },
  {
    id: "ld",
    naam: "LD AutoTaxatie & Expertise",
    url: "https://ld-autotaxatie.nl/bpm-taxatie.html",
    plaats: "Amersfoort",
    provincie: "Utrecht",
    landelijk: true,
    werkgebied: "Heel Nederland",
    diensten: ["bpm", "wev", "oldtimer"],
    prijzen: [{ omschrijving: "BPM-taxatierapport", bedrag: 150, vanaf: true, btw: "excl" }],
    prijsVanaf: 150,
    erkenningen: [],
    onderscheidend: ["Fysieke opname met fotoverslag", "Onderbouwing van het effect van schade op de waarde"],
    reviews: [],
    intro: "Onafhankelijke autotaxateur uit Amersfoort voor BPM, de WEV, youngtimers en schade-expertise.",
  },
  {
    id: "bpmcentrum",
    naam: "BPM Centrum",
    url: "https://bpmcentrum.nl/",
    plaats: "Breda",
    provincie: "Noord-Brabant",
    landelijk: false,
    regio: ["Zuid-Holland"],
    werkgebied: "Noord-Brabant en Zuid-Holland; elders in overleg met reiskosten",
    diensten: ["bpm", "oldtimer", "camper", "motor"],
    prijzen: [
      { omschrijving: "BPM-taxatie voor particulieren", bedrag: 165, vanaf: true, btw: "onbekend" },
      { omschrijving: "Schadetaxatie voor particulieren", bedrag: 145, vanaf: true, btw: "onbekend" },
    ],
    prijsVanaf: 145,
    levertijd: "Meestal binnen 24 uur, spoed binnen 12 uur",
    erkenningen: [],
    onderscheidend: ["Gespecialiseerd in BPM bij geïmporteerde auto's", "Gratis indicatie via WhatsApp", "Klachten binnen 10 werkdagen beantwoord"],
    reviews: [],
    intro: "BPM-specialist uit Breda die ook oldtimers, campers en motoren taxeert.",
  },
  {
    id: "bpm-taxaties",
    naam: "BPM-taxaties.nl",
    url: "https://bpm-taxaties.nl/",
    landelijk: true,
    werkgebied: "Heel Nederland, voorrijkosten afhankelijk van de afstand",
    sindsTekst: "Meer dan 7 jaar ervaring",
    diensten: ["bpm"],
    prijzen: [
      { omschrijving: "Taxatierapport met BPM-aangifte, plus voorrijkosten", bedrag: 170, btw: "excl" },
      { omschrijving: "BPM-aangifte zonder taxatierapport", bedrag: 60, btw: "excl" },
      { omschrijving: "RDW-keuring op locatie, inclusief RDW-kosten", bedrag: 250, btw: "onbekend" },
    ],
    prijsVanaf: 170,
    levertijd: "Binnen 24 uur na RDW-goedkeuring",
    erkenningen: [],
    onderscheidend: ["RDW-keuring op locatie mogelijk", "Verhuur van een oprijwagen", "Belt of appt binnen een werkdag na de aanvraag"],
    reviews: [],
    intro: "BPM-taxateur die in heel Nederland op locatie komt en ook de RDW-keuring en het transport kan regelen.",
  },
  {
    id: "nltaxatie",
    naam: "NL Taxatie",
    url: "https://www.nltaxatie.nl/",
    landelijk: false,
    werkgebied: "Niet vermeld",
    diensten: ["bpm"],
    prijzen: [{ omschrijving: "Volledige voertuigtaxatie voor particulieren", bedrag: 190, btw: "excl" }],
    prijsVanaf: 190,
    erkenningen: [],
    onderscheidend: ["Formulieren en dossier worden voor u klaargemaakt en per post verstuurd", "Ook schadecalculatie en handelswaardebepaling"],
    reviews: [],
    intro: "BPM-taxateur voor particulieren, autobedrijven en importeurs.",
  },
  {
    id: "drechtsteden",
    naam: "Drechtsteden Taxaties",
    url: "https://www.drechtstedentaxaties.nl/",
    plaats: "Zwijndrecht",
    provincie: "Zuid-Holland",
    landelijk: true,
    werkgebied: "Heel Nederland",
    diensten: ["bpm", "oldtimer", "camper", "motor"],
    prijzen: [{ omschrijving: "Taxatie voor particulieren", bedrag: 195, vanaf: true, btw: "onbekend" }],
    prijsVanaf: 195,
    levertijd: "Binnen een dag",
    erkenningen: [],
    onderscheidend: ["Helpt ook met zoeken, importeren en transport", "BPM-berekening met uitgebreid verslag"],
    reviews: [],
    intro: "Taxateur uit Zwijndrecht voor BPM bij import, en voor youngtimers, oldtimers, motoren en campers.",
  },
  {
    id: "bpmwaarde",
    naam: "BPM Waarde",
    url: "https://www.bpmwaarde.nl/",
    plaats: "Leiden",
    provincie: "Zuid-Holland",
    landelijk: true,
    werkgebied: "Heel Nederland",
    diensten: ["bpm", "wev"],
    prijzen: [{ omschrijving: "Prijs op aanvraag", btw: "onbekend" }],
    levertijd: "BPM-taxatie binnen 24 uur",
    erkenningen: [],
    onderscheidend: ["BPM-aangifte binnen 2 uur", "Ook export van auto's en schadeberekening voor de verzekering", "Verzekerd transport"],
    reviews: [{ platform: "Google", score: 5, schaal: 5, aantal: 85, gezien: "website" }],
    intro: "Taxateur uit Leiden voor BPM bij import, de WEV en export van auto's.",
  },
  {
    id: "tradecollecting",
    naam: "Trade Collecting Cars",
    url: "https://www.tradecollectingcars.nl/diensten/bpm-taxatie",
    plaats: "Bleiswijk",
    provincie: "Zuid-Holland",
    landelijk: false,
    werkgebied: "Bleiswijk; op locatie afhankelijk van voertuig en locatie",
    sindsTekst: "Meer dan 10 jaar ervaring",
    diensten: ["bpm"],
    prijzen: [{ omschrijving: "Prijs op aanvraag", btw: "onbekend" }],
    erkenningen: [],
    onderscheidend: ["Gericht op exclusieve auto's en motoren", "Combineert taxatie met transport, RDW-keuring en registratie"],
    reviews: [],
    intro: "Handelaar in exclusieve auto's uit Bleiswijk die ook BPM-taxaties doet.",
  },
  {
    id: "xjexperience",
    naam: "XJ Experience",
    url: "https://www.xjexperience.nl/onze-diensten/bpm-taxatie/",
    plaats: "Mierlo",
    provincie: "Noord-Brabant",
    landelijk: false,
    werkgebied: "Niet vermeld",
    diensten: ["bpm", "verzekering"],
    prijzen: [{ omschrijving: "Prijs op aanvraag", btw: "onbekend" }],
    erkenningen: [],
    onderscheidend: ["Ook voortaxaties volgens artikel 7:960 BW voor de verzekering", "Schade-expertise voor auto's, boten en caravans"],
    reviews: [],
    intro: "Autobedrijf uit Mierlo met schade-expertise en BPM-taxaties.",
  },
  {
    id: "mijnbpm",
    naam: "MijnBPM",
    url: "https://mijnbpm.nl/",
    plaats: "Lijnden",
    provincie: "Noord-Holland",
    landelijk: true,
    werkgebied: "Online, heel Nederland",
    diensten: ["bpm", "online"],
    prijzen: [{ omschrijving: "BPM-service (tijdelijke actieprijs)", bedrag: 57, btw: "onbekend" }],
    prijsVanaf: 57,
    levertijd: "Aangifte op werkdagen binnen 24 uur",
    erkenningen: [],
    onderscheidend: ["Verzorgt de BPM-aangifte en onderbouwing online", "Werkt met belastingadviseurs", "BPM-taxatie van schadevoertuigen alleen voor autobedrijven"],
    reviews: [],
    intro: "Online dienst voor de BPM-aangifte bij import, voor particulieren en autobedrijven.",
  },
];

/** Taxateurs die op de site getoond worden (op dit moment alleen MTN). */
export const ACTIEVE_TAXATEURS = TAXATEURS.filter((t) => t.actief);

/** Alleen actieve taxateurs; een inactieve taxateur bestaat voor de site niet. */
export const taxateurOpId = (id: string) => ACTIEVE_TAXATEURS.find((t) => t.id === id);

/** Gewogen score op een schaal van 5, voor sorteren en tonen. */
export function scoreVan(t: Taxateur): { score: number; aantal: number } | null {
  const r = t.reviews.filter((x) => x.aantal);
  if (!r.length) return null;
  const aantal = r.reduce((s, x) => s + (x.aantal ?? 0), 0);
  const score = r.reduce((s, x) => s + (x.schaal === 10 ? x.score / 2 : x.score) * (x.aantal ?? 0), 0) / aantal;
  return { score: Math.round(score * 10) / 10, aantal };
}

export function jarenActief(t: Taxateur, nu = new Date(`${GECONTROLEERD}T12:00:00Z`)): number | undefined {
  return t.sinds ? nu.getUTCFullYear() - t.sinds : undefined;
}

export function sindsLabel(t: Taxateur) {
  if (t.sindsTekst) return t.sindsTekst;
  if (t.sinds) return `Sinds ${t.sinds}`;
  return undefined;
}

export function werktIn(t: Taxateur, p: Provincie) {
  return t.landelijk || t.provincie === p || !!t.regio?.includes(p);
}

export const euroPrijs = (p: Prijs) =>
  p.bedrag === undefined
    ? "Op aanvraag"
    : `${p.vanaf ? "vanaf " : ""}€ ${p.bedrag.toLocaleString("nl-NL", { minimumFractionDigits: p.bedrag % 1 ? 2 : 0, maximumFractionDigits: 2 })}${p.btw === "incl" ? " incl. btw" : p.btw === "excl" ? " excl. btw" : ""}`;

export const scoreTekst = (r: Review) => `${r.score.toLocaleString("nl-NL")} van ${r.schaal}`;
