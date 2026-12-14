/**
 * Tellerstand in kilometers of mijlen. Standaard kilometers; de klant of taxateur kan mijlen kiezen.
 * Intern (waardemodel, marktwaarde, database) rekenen we altijd met kilometers.
 */
export const MIJL = 1.609344;
export type Eenheid = "km" | "mijl";
export const EENHEDEN: { id: Eenheid; label: string }[] = [
  { id: "km", label: "kilometer" },
  { id: "mijl", label: "mijl" },
];

export const isEenheid = (x: unknown): x is Eenheid => x === "km" || x === "mijl";

export function naarKm(waarde: number, eenheid: Eenheid | string | null | undefined = "km") {
  return eenheid === "mijl" ? Math.round(waarde * MIJL) : Math.round(waarde);
}

const nl = (n: number) => n.toLocaleString("nl-NL");

/** "148.000 km" of "92.000 mijl (ca. 148.060 km)". */
export function tellerTekst(waarde: number, eenheid: Eenheid | string | null | undefined = "km", voluit = false) {
  if (eenheid === "mijl") return `${nl(waarde)} mijl (ca. ${nl(naarKm(waarde, "mijl"))} ${voluit ? "kilometer" : "km"})`;
  return `${nl(waarde)} ${voluit ? "kilometer" : "km"}`;
}

/** Kilometers uit de antwoorden van een dossier (kilometerstand + kilometerstand_eenheid). */
export function kmUitAntwoorden(a: Record<string, string | undefined>): number | undefined {
  const w = Number(String(a.kilometerstand ?? "").replace(/\D/g, ""));
  if (!a.kilometerstand || !Number.isFinite(w)) return undefined;
  return naarKm(w, a.kilometerstand_eenheid);
}
