import type { DoelgroepInfo } from "@/lib/doelgroep";
import type { Vehicle } from "@/lib/vehicle";

/**
 * Tarieven van Motorvoertuigentaxaties Nederland, exclusief btw (opgegeven door Bas op 11-12-2026).
 * Op de site tonen we consumentenprijzen inclusief 21% btw. Betalingen en facturen rekenen met incl. btw.
 */
export const BTW = 0.21;
export const incl = (exBtw: number) => Math.round(exBtw * (1 + BTW) * 100) / 100;
export const euro = (n: number) =>
  `€ ${n.toLocaleString("nl-NL", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const EX_BTW = {
  online: 100, // uitgebreid waarderapport: vragenlijst en foto's, beoordeeld en ondertekend door een taxateur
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

/** Laagste prijs op locatie, voor 'vanaf'-teksten. */
export const OP_LOCATIE_VANAF = incl(Math.min(EX_BTW.klassieker, EX_BTW.youngtimerWev, EX_BTW.motor, EX_BTW.buscamper, EX_BTW.vrachtwagen));
export const UITGEBREID_INCL = incl(EX_BTW.online);
export const UITGEBREID_SPOED_INCL = UITGEBREID_INCL + SPOED_MEERPRIJS_INCL;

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

export type LocatiePrijs = { tekst: string; toelichting: string };

/** Prijs voor een taxatie op locatie van dit voertuig, zoals we hem in de keuzestap tonen. */
export function prijsOpLocatie(v: Vehicle, info: DoelgroepInfo): LocatiePrijs {
  const soort = (v.voertuigsoort ?? "").toLowerCase();
  const inrichting = (v.inrichting ?? "").toLowerCase();
  const cat = (v.europeseCategorie ?? "").toUpperCase();
  const vast = (ex: number, toelichting: string): LocatiePrijs => ({ tekst: euro(incl(ex)), toelichting });
  if (/motorfiets|bromfiets|snorfiets|driewielig/.test(soort)) return vast(EX_BTW.motor, "Incl. btw, afspraak bij u in de buurt");
  if (/kampeerwagen|camper/.test(inrichting))
    return { tekst: `${euro(incl(EX_BTW.buscamper))} of ${euro(incl(EX_BTW.alkoof))}`, toelichting: "Buscamper of (semi-)alkoof, incl. btw" };
  if (cat === "N2" || cat === "N3") return vast(EX_BTW.vrachtwagen, "Vrachtwagen, incl. btw");
  if (info.doelgroep === "klassieker") return vast(EX_BTW.klassieker, "Incl. btw, afspraak bij u in de buurt");
  if (info.doelgroep === "youngtimer") return vast(EX_BTW.youngtimerWev, "WEV-taxatie, incl. btw");
  if (cat === "N1" || /bedrijfsauto/.test(soort)) return vast(EX_BTW.bestelauto, "Bestelauto, incl. btw");
  if (/personenauto/.test(soort) || cat === "M1") return vast(EX_BTW.auto, "Incl. btw, afspraak bij u in de buurt");
  return { tekst: "Op aanvraag", toelichting: "U hoort de prijs vooraf" };
}
