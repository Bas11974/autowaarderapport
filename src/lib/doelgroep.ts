import type { ProductId } from "@/lib/producten";
import type { Vehicle } from "@/lib/vehicle";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

/**
 * Welke funnel past bij deze auto? Alleen op basis van de leeftijd sinds de eerste toelating (RDW).
 * - klassieker: 25 jaar of ouder. Meestal: waarde vastleggen voor de verzekering.
 * - youngtimer: oud genoeg voor de youngtimerregeling, jonger dan 25. Meestal: WEV-rapport voor de Belastingdienst.
 * - overig: alle opties gelijkwaardig.
 */
export type Doelgroep = "klassieker" | "youngtimer" | "overig";

export const KLASSIEKER_JAREN = 25;

/**
 * Minimumleeftijd youngtimerregeling per kalenderjaar.
 * 2026: 16 jaar (wet). 2027 en later: voorstel Belastingplan 2027 zoals door de Tweede Kamer aangenomen
 * (17, 18, 19, vanaf 2030 20 jaar). Definitief sinds de Eerste Kamer op 15 december 2026 het Belastingplan 2027 aannam.
 */
export function youngtimerGrens(jaar: number) {
  if (jaar <= 2026) return 16;
  if (jaar >= 2030) return 20;
  return jaar - 2010; // 2027: 17, 2028: 18, 2029: 19
}

/** Leeftijd in hele jaren op de peildatum, op basis van de datum eerste toelating (of het bouwjaar). */
export function leeftijdInJaren(v: Pick<Vehicle, "datumEersteToelating" | "bouwjaar">, peildatum = new Date()): number | null {
  const start = v.datumEersteToelating ? new Date(v.datumEersteToelating) : v.bouwjaar ? new Date(v.bouwjaar, 6, 1) : null;
  if (!start || isNaN(start.getTime())) return null;
  let jaren = peildatum.getFullYear() - start.getFullYear();
  const nogNiet = peildatum.getMonth() < start.getMonth() || (peildatum.getMonth() === start.getMonth() && peildatum.getDate() < start.getDate());
  if (nogNiet) jaren--;
  return jaren;
}

export type DoelgroepInfo = { doelgroep: Doelgroep; leeftijd: number | null; aanbevolen?: ProductId; grens: number };

export function bepaalDoelgroep(v: Vehicle, peildatum = new Date()): DoelgroepInfo {
  const jaar = peildatum.getFullYear();
  const grens = youngtimerGrens(jaar);
  const leeftijd = leeftijdInJaren(v, peildatum);
  if (leeftijd === null) return { doelgroep: "overig", leeftijd, grens };
  if (leeftijd >= KLASSIEKER_JAREN) return { doelgroep: "klassieker", leeftijd, aanbevolen: "fysiek", grens };
  // De youngtimerregeling geldt voor auto's van de zaak; voor een motor of aanhanger is ze niet relevant.
  const isAuto = !v.voertuigsoort || /personenauto|bedrijfsauto/i.test(v.voertuigsoort);
  // Een auto die dit kalenderjaar de grens bereikt, telt mee: dan is de waarde rond dat moment nodig.
  const leeftijdEindeJaar = leeftijdInJaren(v, new Date(jaar, 11, 31));
  if (isAuto && leeftijdEindeJaar !== null && leeftijdEindeJaar >= grens)
    return { doelgroep: "youngtimer", leeftijd, aanbevolen: UITGEBREID_TE_KOOP ? "uitgebreid" : "fysiek", grens };
  return { doelgroep: "overig", leeftijd, grens };
}
