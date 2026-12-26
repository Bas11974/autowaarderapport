import { tellerTekst } from "@/lib/tellerstand";
/**
 * Vragenlijst en foto-instructies voor het online en het uitgebreide waarderapport.
 * Eén definitie, gebruikt door het klantformulier en het beoordelingsscherm.
 */

export type Product = "basis" | "uitgebreid";

export type Vraag =
  | { id: string; soort: "keuze"; vraag: string; opties: string[]; toelichtingBij?: string[]; hint?: string; verplicht?: boolean; alleen?: Product }
  | { id: string; soort: "tekst" | "getal"; vraag: string; hint?: string; verplicht?: boolean; alleen?: Product; eenheid?: string }
  | { id: string; soort: "lang"; vraag: string; hint?: string; verplicht?: boolean; alleen?: Product };

export type Onderdeel = { id: string; titel: string; uitleg?: string; vragen: Vraag[] };

const STAAT = ["Uitstekend", "Goed", "Redelijk", "Matig", "Slecht"];

export const ONDERDELEN: Onderdeel[] = [
  {
    id: "klant",
    titel: "Uw gegevens",
    uitleg: "Uw naam en adres komen op het rapport en op de factuur. Met uw telefoonnummer kan de beoordelaar u bellen als er iets onduidelijk is.",
    vragen: [
      { id: "aanhef", soort: "keuze", vraag: "Aanhef", verplicht: true, opties: ["De heer", "Mevrouw", "Geen voorkeur"] },
      { id: "voorletters", soort: "tekst", vraag: "Voorletters", verplicht: true, hint: "Bijvoorbeeld J.P." },
      { id: "tussenvoegsel", soort: "tekst", vraag: "Tussenvoegsel", hint: "Bijvoorbeeld van der." },
      { id: "achternaam", soort: "tekst", vraag: "Achternaam", verplicht: true },
      { id: "straat", soort: "tekst", vraag: "Straat en huisnummer", verplicht: true, hint: "Bijvoorbeeld Testraat 1." },
      { id: "postcode", soort: "tekst", vraag: "Postcode", verplicht: true, hint: "Bijvoorbeeld 9999 ZZ." },
      { id: "plaats", soort: "tekst", vraag: "Woonplaats", verplicht: true },
      { id: "telefoon", soort: "tekst", vraag: "Telefoonnummer", verplicht: true, hint: "Bijvoorbeeld 06 12345678." },
    ],
  },
  {
    id: "doel",
    titel: "Waarvoor heeft u het rapport nodig?",
    uitleg: "Daarmee weet de beoordelaar welke waarde het belangrijkst is en wat er in het rapport moet staan.",
    vragen: [
      {
        id: "doel",
        soort: "keuze",
        vraag: "Doel van het rapport",
        verplicht: true,
        opties: [
          "Verzekering (taxatiewaarde voor uw polis)",
          "Belastingdienst: youngtimer of bijtelling",
          "Belastingdienst: auto van de zaak naar privé, of andersom",
          "Verkoop of aankoop",
          "Erfenis, scheiding of verdeling",
          "Anders",
        ],
      },
      { id: "doel_toelichting", soort: "tekst", vraag: "Toelichting op het doel", hint: "Bijvoorbeeld de naam van uw verzekeraar of de peildatum die u nodig heeft." },
    ],
  },
  {
    id: "auto",
    titel: "Uw auto",
    vragen: [
      { id: "kilometerstand", soort: "getal", vraag: "Tellerstand", eenheid: "km", verplicht: true, hint: "Zoals nu op de teller staat. Bij een vervangen teller: de werkelijke stand, met uitleg hieronder." },
      { id: "uitvoering", soort: "tekst", vraag: "Uitvoering en motor", hint: "Bijvoorbeeld 2.0 GTi, 1.6 automaat of Carrera 3.2." },
      { id: "transmissie", soort: "keuze", vraag: "Transmissie", opties: ["Handgeschakeld", "Automaat"] },
      { id: "chassisnummer", soort: "tekst", vraag: "Chassisnummer (VIN)", hint: "Staat op uw kentekenbewijs. Vooral nodig bij een buitenlands of geen kenteken.", alleen: "uitgebreid" },
      { id: "opties", soort: "lang", vraag: "Opties en extra's", hint: "Bijvoorbeeld schuifdak, leder, sportstoelen, trekhaak, originele velgen." },
    ],
  },
  {
    id: "historie",
    titel: "Onderhoud en historie",
    vragen: [
      { id: "onderhoud", soort: "keuze", vraag: "Wie onderhoudt de auto?", verplicht: true, opties: ["Merkdealer", "Specialist voor dit merk of type", "Algemene garage", "Ik zelf", "Onbekend"] },
      { id: "facturen", soort: "keuze", vraag: "Zijn er facturen of een onderhoudsboekje?", verplicht: true, opties: ["Ja, compleet", "Deels", "Nee"] },
      { id: "aankoopnota", soort: "keuze", vraag: "Heeft u de aankoopnota van de auto?", opties: ["Ja, ik upload hem bij de foto's", "Nee"], hint: "De aankoopprijs en -datum helpen bij de onderbouwing van de waarde.", alleen: "uitgebreid" },
      { id: "eerder_rapport", soort: "keuze", vraag: "Is de auto eerder getaxeerd?", opties: ["Ja, ik upload het rapport bij de foto's", "Ja, maar ik heb het rapport niet", "Nee", "Onbekend"], alleen: "uitgebreid" },
      { id: "eigenaren", soort: "tekst", vraag: "Hoeveel eigenaren had de auto, voor zover bekend?", alleen: "uitgebreid" },
      { id: "schade", soort: "keuze", vraag: "Schadeverleden", verplicht: true, opties: ["Geen schade bekend", "Kleine schade, hersteld", "Grote schade, hersteld", "Schade, niet hersteld", "Onbekend"], toelichtingBij: ["Kleine schade, hersteld", "Grote schade, hersteld", "Schade, niet hersteld"] },
      { id: "schade_toelichting", soort: "lang", vraag: "Wat was de schade en hoe is die hersteld?" },
      { id: "restauratie", soort: "keuze", vraag: "Is de auto gerestaureerd?", opties: ["Nee", "Deels", "Volledig"], toelichtingBij: ["Deels", "Volledig"], alleen: "uitgebreid" },
      { id: "restauratie_toelichting", soort: "lang", vraag: "Wat is er gerestaureerd, wanneer en door wie?", alleen: "uitgebreid" },
    ],
  },
  {
    id: "staat",
    titel: "De staat van de auto",
    uitleg: "Geef een eerlijk beeld. De beoordelaar ziet het ook op de foto's, en een rapport dat klopt, houdt stand bij uw verzekeraar en de Belastingdienst.",
    vragen: [
      { id: "staat_lak", soort: "keuze", vraag: "Carrosserie en lak", verplicht: true, opties: STAAT },
      { id: "roest", soort: "keuze", vraag: "Roest", verplicht: true, opties: ["Geen", "Oppervlakkig, op een paar plekken", "Doorgeroest op een of meer plekken"], alleen: "uitgebreid" },
      { id: "staat_interieur", soort: "keuze", vraag: "Interieur", verplicht: true, opties: STAAT },
      { id: "staat_techniek", soort: "keuze", vraag: "Motor, versnellingsbak en techniek", verplicht: true, opties: STAAT },
      { id: "banden", soort: "keuze", vraag: "Banden", opties: ["Nieuw of bijna nieuw", "Voldoende profiel", "Aan vervanging toe"], alleen: "uitgebreid" },
      { id: "gebreken", soort: "lang", vraag: "Bekende gebreken of reparaties die nog moeten gebeuren" },
    ],
  },
  {
    id: "compleet",
    titel: "Sleutels, papieren en originaliteit",
    vragen: [
      { id: "sleutels", soort: "keuze", vraag: "Aantal sleutels", verplicht: true, opties: ["1", "2", "3 of meer"] },
      { id: "originaliteit", soort: "keuze", vraag: "Is de auto origineel?", verplicht: true, opties: ["Volledig origineel", "Licht aangepast", "Sterk aangepast"], toelichtingBij: ["Licht aangepast", "Sterk aangepast"], alleen: "uitgebreid" },
      { id: "aanpassingen", soort: "lang", vraag: "Welke aanpassingen?", alleen: "uitgebreid" },
      { id: "opmerkingen", soort: "lang", vraag: "Is er nog iets dat de beoordelaar moet weten?" },
    ],
  },
];

export type FotoSoort = { id: string; label: string; uitleg: string; verplicht: Product[]; meerdere?: boolean; alleen?: Product };

export const FOTO_TIPS = [
  "Fotografeer bij daglicht, niet in een donkere garage",
  "Zorg dat de auto schoon is en helemaal in beeld staat",
  "Houd uw telefoon horizontaal",
  "Fotografeer niet tegen de zon in",
];

export const FOTOS: FotoSoort[] = [
  { id: "linksvoor", label: "Linksvoor, schuin", uitleg: "Vanaf de hoek linksvoor, zodat de voorkant en de linkerzijde in beeld zijn.", verplicht: ["basis", "uitgebreid"] },
  { id: "rechtsvoor", label: "Rechtsvoor, schuin", uitleg: "Vanaf de hoek rechtsvoor.", verplicht: ["basis", "uitgebreid"] },
  { id: "linksachter", label: "Linksachter, schuin", uitleg: "Vanaf de hoek linksachter.", verplicht: ["basis", "uitgebreid"] },
  { id: "rechtsachter", label: "Rechtsachter, schuin", uitleg: "Vanaf de hoek rechtsachter.", verplicht: ["basis", "uitgebreid"] },
  { id: "teller", label: "Kilometerteller", uitleg: "Met het contact aan, zodat de stand goed leesbaar is.", verplicht: ["basis", "uitgebreid"] },
  { id: "dashboard", label: "Dashboard en voorstoelen", uitleg: "Door het open portier aan de bestuurderskant.", verplicht: ["uitgebreid"] },
  { id: "achterbank", label: "Achterbank", uitleg: "Of de achterruimte bij een tweezitter.", verplicht: ["uitgebreid"] },
  { id: "motor", label: "Motorruimte", uitleg: "Met de motorkap open.", verplicht: ["uitgebreid"] },
  { id: "kofferbak", label: "Kofferbak", uitleg: "Open, met de vloer zichtbaar.", verplicht: ["uitgebreid"] },
  { id: "chassisnummer", label: "Chassisnummer of typeplaatje", uitleg: "Het ingeslagen nummer of het plaatje, scherp en leesbaar.", verplicht: ["uitgebreid"] },
  { id: "onderkant", label: "Onderkant en dorpels", uitleg: "Als dat lukt: dorpels, wielkasten en de onderkant, voor de beoordeling van roest.", verplicht: [] },
  { id: "schade", label: "Schade of gebreken", uitleg: "Van dichtbij, per plek een foto.", verplicht: [], meerdere: true },
  { id: "aankoopnota", label: "Aankoopnota", uitleg: "Een duidelijke foto of schermafbeelding van de nota of het koopcontract, met datum, prijs en kilometerstand.", verplicht: [], meerdere: true, alleen: "uitgebreid" },
  { id: "taxatierapport", label: "Eerdere taxatierapporten", uitleg: "Foto's of schermafbeeldingen van de pagina's met de waarde, de datum en de toelichting.", verplicht: [], meerdere: true, alleen: "uitgebreid" },
  { id: "documenten", label: "Facturen en documenten", uitleg: "Onderhoudsboekje en belangrijke facturen.", verplicht: [], meerdere: true },
  { id: "extra", label: "Overige foto's", uitleg: "Alles wat de beoordelaar verder moet zien.", verplicht: [], meerdere: true },
];

/** Wel zichtbaar voor de beoordelaar, maar niet als afbeelding in het rapport (persoonsgegevens van de verkoper). */
export const NIET_IN_RAPPORT = ["aankoopnota", "taxatierapport"];

/** Schermafbeelding van een vergelijkbare advertentie, alleen door de taxateur toe te voegen. */
export const ADVERTENTIE = "advertentie";
/** Wat de taxateur in het beheer mag toevoegen: alle soorten foto's van de klant plus advertenties. */
export const BEHEER_FOTO_SOORTEN = [...FOTOS.map((f) => f.id), ADVERTENTIE];

/** Toelichtingsvragen die alleen verschijnen bij bepaalde antwoorden op de vraag ervoor. */
export const TOELICHTING_VAN: Record<string, string> = {
  schade_toelichting: "schade",
  restauratie_toelichting: "restauratie",
  aanpassingen: "originaliteit",
};

export function zichtbaar(vraagId: string, antwoorden: Antwoorden): boolean {
  const ouder = TOELICHTING_VAN[vraagId];
  if (!ouder) return true;
  const def = ONDERDELEN.flatMap((o) => o.vragen).find((v) => v.id === ouder);
  return !!def && def.soort === "keuze" && !!def.toelichtingBij?.includes(antwoorden[ouder] ?? "");
}

export const vragenVoor = (product: Product) =>
  ONDERDELEN.map((o) => ({ ...o, vragen: o.vragen.filter((v) => !v.alleen || v.alleen === product) }));

export const fotosVoor = (product: Product) => FOTOS.filter((f) => !f.alleen || f.alleen === product).filter((f) => product === "uitgebreid" || f.verplicht.includes("basis") || f.meerdere || f.id === "onderkant");

export type Antwoorden = Record<string, string>;

/** Een Nederlands of buitenlands telefoonnummer: minstens 10 cijfers. */
export const geldigTelefoon = (t?: string) => !!t && /^\+?[\d\s().-]+$/.test(t.trim()) && t.replace(/\D/g, "").length >= 10;

/** Nederlandse postcode (1234 AB) of, bij een buitenlands adres, minstens 3 tekens. */
export const geldigePostcode = (t?: string) => !!t && (/^\d{4}\s?[a-zA-Z]{2}$/.test(t.trim()) || (!/^\d{4}/.test(t.trim()) && t.trim().length >= 3));

/** Adres op één regel: "Testraat 1, 9999 ZZ Teststad". */
export function adresVan(a: Antwoorden) {
  const pc = a.postcode?.trim().toUpperCase().replace(/^(\d{4})\s?([A-Z]{2})$/, "$1 $2");
  const plaats = [pc, a.plaats?.trim()].filter(Boolean).join(" ");
  return [a.straat?.trim(), plaats].filter(Boolean).join(", ");
}

/** Naam zoals op het rapport: "de heer J.P. van der Berg". */
export function naamVan(a: Antwoorden, metAanhef = true) {
  const aanhef = a.aanhef === "De heer" ? "de heer" : a.aanhef === "Mevrouw" ? "mevrouw" : "";
  const naam = [a.voorletters?.trim(), a.tussenvoegsel?.trim(), a.achternaam?.trim()].filter(Boolean).join(" ");
  return [metAanhef ? aanhef : "", naam].filter(Boolean).join(" ");
}

/** Formele aanhef voor een mail: "Geachte heer Van der Berg," */
export function aanhefVan(a: Antwoorden): string {
  const tv = a.tussenvoegsel?.trim();
  const achternaam = [tv ? tv.charAt(0).toUpperCase() + tv.slice(1) : "", a.achternaam?.trim()].filter(Boolean).join(" ");
  if (!achternaam) return "Geachte heer, mevrouw,";
  if (a.aanhef === "De heer") return `Geachte heer ${achternaam},`;
  if (a.aanhef === "Mevrouw") return `Geachte mevrouw ${achternaam},`;
  return `Geachte ${naamVan(a, false)},`;
}

/** Foutmelding per vraag van één stap: leeg verplicht veld of ongeldige invoer. */
export function foutenInStap(vragen: Vraag[], antwoorden: Antwoorden): Record<string, string> {
  const fouten: Record<string, string> = {};
  for (const v of vragen) {
    if (!zichtbaar(v.id, antwoorden)) continue;
    const w = antwoorden[v.id]?.trim();
    if (v.verplicht && !w) fouten[v.id] = "Dit veld is verplicht.";
    else if (v.id === "telefoon" && w && !geldigTelefoon(w)) fouten[v.id] = "Vul een geldig telefoonnummer in (minstens 10 cijfers).";
    else if (v.id === "postcode" && w && !geldigePostcode(w)) fouten[v.id] = "Vul een geldige postcode in, bijvoorbeeld 9999 ZZ.";
  }
  return fouten;
}

/** Welke verplichte vragen en foto's ontbreken nog. */
export function ontbreekt(product: Product, antwoorden: Antwoorden, fotoSoorten: string[]) {
  const vragen = vragenVoor(product)
    .flatMap((o) => o.vragen)
    .filter((v) => v.verplicht && !antwoorden[v.id]?.trim())
    .map((v) => v.vraag);
  if (antwoorden.telefoon?.trim() && !geldigTelefoon(antwoorden.telefoon)) vragen.push("Een geldig telefoonnummer (minstens 10 cijfers)");
  if (antwoorden.postcode?.trim() && !geldigePostcode(antwoorden.postcode)) vragen.push("Een geldige postcode, bijvoorbeeld 9999 ZZ");
  const fotos = FOTOS.filter((f) => f.verplicht.includes(product) && !fotoSoorten.includes(f.id)).map((f) => f.label);
  return { vragen, fotos };
}

export const PRODUCT_NAAM: Record<Product, string> = { basis: "Online waarderapport", uitgebreid: "Uitgebreid waarderapport" };

/** Gegevens van de klant die de taxateur voor het rapport mag aanpassen, met de tekst zoals die standaard in het rapport komt. */
export const CORRECTIE_VELDEN = ["model", "chassisnummer", "kilometerstand", "transmissie", "originaliteit", "onderhoud", "documentatie", "sleutels", "restauratie", "schade", "gebreken"] as const;
export type CorrectieVeld = (typeof CORRECTIE_VELDEN)[number];

export const CORRECTIE_LABEL: Record<CorrectieVeld, string> = {
  model: "Model en type",
  chassisnummer: "Chassisnummer (VIN)",
  kilometerstand: "Tellerstand",
  transmissie: "Transmissie",
  originaliteit: "Originaliteit",
  onderhoud: "Onderhoud",
  documentatie: "Documentatie",
  sleutels: "Aantal sleutels",
  restauratie: "Restauratie volgens opgave",
  schade: "Schadeverleden volgens opgave",
  gebreken: "Bekende gebreken",
};

export function rapportTekst(veld: CorrectieVeld, a: Antwoorden, model: string): string {
  switch (veld) {
    case "model": return [model, a.uitvoering].filter(Boolean).join(", ");
    case "chassisnummer": return a.chassisnummer ?? "";
    case "kilometerstand": return a.kilometerstand ? `${tellerTekst(Number(a.kilometerstand), a.kilometerstand_eenheid, true)} (opgave opdrachtgever)` : "";
    case "transmissie": return a.transmissie ?? "";
    case "originaliteit": return [a.originaliteit, a.aanpassingen].filter(Boolean).join(". ");
    case "onderhoud": return a.onderhoud ?? "";
    case "documentatie": return a.facturen ? `Facturen en onderhoudsboekje: ${a.facturen.toLowerCase()}` : "";
    case "sleutels": return a.sleutels ?? "";
    case "restauratie": return [a.restauratie, a.restauratie_toelichting].filter(Boolean).join(". ");
    case "schade": return [a.schade, a.schade_toelichting].filter(Boolean).join(". ");
    case "gebreken": return a.gebreken ?? "";
  }
}
