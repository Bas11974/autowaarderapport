import type { DoelgroepInfo } from "@/lib/doelgroep";
import type { Vehicle } from "@/lib/vehicle";

/**
 * Tarieven van Motorvoertuigentaxaties Nederland, exclusief btw (opgegeven door Bas op 11-12-2026).
 * Op de site tonen we standaard prijzen exclusief btw (besloten 14-12-2026); onderaan de pagina kiest de bezoeker
 * zelf voor incl. of excl. btw. Betalingen en facturen rekenen met het bedrag inclusief 21% btw.
 */
export const BTW = 0.21;
/** Prijs inclusief btw, afgerond op hele euro's (besluit Bas 21-12-2026: bijvoorbeeld € 218 in plaats van € 217,80). */
export const incl = (exBtw: number) => Math.round(exBtw * (1 + BTW));
export const exVanIncl = (inclBtw: number) => Math.round((inclBtw / (1 + BTW)) * 100) / 100;

/** Welke prijs de bezoeker ziet als hij nog niets heeft gekozen. */
export type BtwWeergave = "excl" | "incl";
export const BTW_STANDAARD: BtwWeergave = "excl";
export const euro = (n: number) =>
  `€ ${n.toLocaleString("nl-NL", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const EX_BTW = {
  basis: exVanIncl(39), // online waarderapport, prijs vastgesteld als € 39 incl. btw
  online: 100, // uitgebreid waarderapport: vragenlijst en foto's, handmatige waardebepaling door een autowaardespecialist (geen taxatie)
  klassieker: 180, // taxatie op locatie, klassieke auto
  youngtimerWev: 200, // WEV-taxatie youngtimer op locatie
  motor: 180, // motor of bromfiets op locatie
  buscamper: 250,
  alkoof: 350, // ook semi-alkoof
  vrachtwagen: 350,
  auto: 200, // gewone auto op locatie
  bestelauto: 200,
} as const;

/** Meerprijs spoed voor het uitgebreid waarderapport, inclusief btw. */
export const SPOED_MEERPRIJS_INCL = 29;
export const SPOED_MEERPRIJS_EX = exVanIncl(SPOED_MEERPRIJS_INCL);

/** Laagste prijs op locatie, voor 'vanaf'-teksten. */
export const OP_LOCATIE_VANAF_EX = Math.min(EX_BTW.klassieker, EX_BTW.youngtimerWev, EX_BTW.motor, EX_BTW.buscamper, EX_BTW.vrachtwagen);
export const OP_LOCATIE_VANAF = incl(OP_LOCATIE_VANAF_EX);
export const UITGEBREID_INCL = incl(EX_BTW.online);
export const UITGEBREID_SPOED_INCL = UITGEBREID_INCL + SPOED_MEERPRIJS_INCL;
export const UITGEBREID_SPOED_EX = exVanIncl(UITGEBREID_SPOED_INCL);

/** Prijs zoals we hem op de site tonen: hele euro's, zonder cijfers achter de komma (besloten 18-12-2026). Betalingen rekenen exact. */
export const euroRond = (n: number) => euro(Math.round(n));

/** Bedrag in vaste tekst (mail, pdf, meta, FAQ): beide bedragen, standaardweergave eerst. */
export function prijsTekst(ex: number, opties: { vanaf?: boolean } = {}): string {
  const v = opties.vanaf ? "vanaf " : "";
  const e = `${euroRond(ex)} excl. btw`;
  const i = `${euroRond(incl(ex))} incl. btw`;
  return BTW_STANDAARD === "excl" ? `${v}${e} (${i})` : `${v}${i} (${e})`;
}

/**
 * Bedrag als HTML voor artikeltekst. Beide bedragen staan in de pagina; css toont er één,
 * afhankelijk van data-btw op <html> (zie BtwSchakelaar).
 */
export function prijsHtml(ex: number, opties: { vanaf?: boolean; label?: boolean } = {}): string {
  const v = opties.vanaf ? "vanaf " : "";
  const label = opties.label ?? true;
  const deel = (soort: BtwWeergave, n: number) =>
    `<span class="p-${soort}">${v}${euroRond(n)}${label ? ` <small>${soort}. btw</small>` : ""}</span>`;
  return `<span class="prijs">${deel("excl", ex)}${deel("incl", incl(ex))}</span>`;
}

/** Kopje 'excl. btw' of 'incl. btw' dat meeschakelt, voor tabelkoppen. */
export const btwLabelHtml = `<span class="p-excl">excl. btw</span><span class="p-incl">incl. btw</span>`;

/** Tarieflijst voor de prijzenpagina's, in de volgorde waarin we hem tonen. null = op aanvraag. */
export const TARIEFLIJST: { soort: string; ex: number | null }[] = [
  { soort: "Klassieke auto (25 jaar en ouder)", ex: EX_BTW.klassieker },
  { soort: "Youngtimer, WEV-taxatie voor de Belastingdienst", ex: EX_BTW.youngtimerWev },
  { soort: "Motor of bromfiets", ex: EX_BTW.motor },
  { soort: "Buscamper", ex: EX_BTW.buscamper },
  { soort: "Semi-alkoof- of alkoofcamper", ex: EX_BTW.alkoof },
  { soort: "Vrachtwagen", ex: EX_BTW.vrachtwagen },
  { soort: "Andere auto", ex: EX_BTW.auto },
  { soort: "Bestelauto", ex: EX_BTW.bestelauto },
  { soort: "Caravan", ex: null },
];

/** Bedragen exclusief btw; leeg = op aanvraag. */
export type LocatiePrijs = { ex: number[]; toelichting: string };

/** Prijs voor een taxatie op locatie van dit voertuig, zoals we hem in de keuzestap tonen. */
/** Camper (kampeerwagen) volgens de RDW-inrichting. */
export const isCamper = (v: Pick<Vehicle, "inrichting">) => /kampeerwagen|camper/.test((v.inrichting ?? "").toLowerCase());

/** Basisprijs voor een taxatie op locatie op een gewone werkdag, inclusief btw in hele euro's. Null als onbekend. Bij een camper de buscamperprijs (laagste). */
export function basisprijsOpLocatie(v: Vehicle, info: DoelgroepInfo): number | null {
  const p = prijsOpLocatie(v, info);
  return p.ex.length ? incl(Math.min(...p.ex)) : null;
}

export function prijsOpLocatie(v: Vehicle, info: DoelgroepInfo): LocatiePrijs {
  const soort = (v.voertuigsoort ?? "").toLowerCase();
  const inrichting = (v.inrichting ?? "").toLowerCase();
  const cat = (v.europeseCategorie ?? "").toUpperCase();
  const vast = (ex: number, toelichting: string): LocatiePrijs => ({ ex: [ex], toelichting });
  if (/motorfiets|bromfiets|snorfiets|driewielig/.test(soort)) return vast(EX_BTW.motor, "Afspraak bij u in de buurt, ook op zaterdag");
  if (/kampeerwagen|camper/.test(inrichting))
    return { ex: [EX_BTW.buscamper, EX_BTW.alkoof], toelichting: "Buscamper of (semi-)alkoof" };
  if (cat === "N2" || cat === "N3") return vast(EX_BTW.vrachtwagen, "Vrachtwagen");
  if (info.doelgroep === "klassieker") return vast(EX_BTW.klassieker, "Afspraak bij u in de buurt, ook op zaterdag");
  if (info.doelgroep === "youngtimer") return vast(EX_BTW.youngtimerWev, "WEV-taxatie");
  if (cat === "N1" || /bedrijfsauto/.test(soort)) return vast(EX_BTW.bestelauto, "Bestelauto");
  if (/personenauto/.test(soort) || cat === "M1") return vast(EX_BTW.auto, "Afspraak bij u in de buurt, ook op zaterdag");
  return { ex: [], toelichting: "U hoort de prijs vooraf" };
}
