export type Vehicle = {
  kenteken: string; // genormaliseerd, zonder streepjes, hoofdletters
  kentekenWeergave: string; // met streepjes, zoals op de plaat
  bron: "rdw" | "handmatig";
  voertuigsoort?: string;
  merk: string;
  model: string;
  inrichting?: string;
  europeseCategorie?: string; // M1, N1, N2, N3, L3e, O2 ...
  brandstof?: string;
  kleur?: string;
  bouwjaar?: number;
  datumEersteToelating?: string; // ISO yyyy-mm-dd
  datumEersteTenaamstellingNL?: string; // ISO
  catalogusprijs?: number;
  vervaldatumApk?: string; // ISO
  cilinderinhoud?: number;
  vermogenKw?: number;
  aantalZitplaatsen?: number;
  geimporteerd?: boolean;
  /** Tellerstandoordeel van de RDW (Logisch, Onlogisch, Geen oordeel) met toelichting. */
  tellerstand?: Tellerstand;
};

export type Tellerstand = { oordeel: string; code?: string; toelichting?: string; jaar?: number };

export function normaliseerKenteken(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/**
 * Zet streepjes op de plek waar ze op een Nederlandse plaat staan.
 * Groepen wisselen tussen letters en cijfers; de RDW-sidecodes volgen dat patroon.
 */
export function kentekenMetStreepjes(kenteken: string): string {
  const k = normaliseerKenteken(kenteken);
  if (k.length !== 6) return k;
  const isDigit = (c: string) => c >= "0" && c <= "9";
  const groups: string[] = [];
  let current = k[0];
  for (let i = 1; i < k.length; i++) {
    if (isDigit(k[i]) === isDigit(k[i - 1])) current += k[i];
    else {
      groups.push(current);
      current = k[i];
    }
  }
  groups.push(current);
  if (groups.length === 3) return groups.join("-");
  // Volledig letters of cijfers in twee groepen van drie, of 2-2-2 voor oude series.
  if (groups.length === 2 && groups[0].length === 4) {
    return `${groups[0].slice(0, 2)}-${groups[0].slice(2)}-${groups[1]}`;
  }
  if (groups.length === 2 && groups[1].length === 4) {
    return `${groups[0]}-${groups[1].slice(0, 2)}-${groups[1].slice(2)}`;
  }
  if (groups.length === 1) return `${k.slice(0, 2)}-${k.slice(2, 4)}-${k.slice(4)}`;
  return groups.join("-");
}

export function isGeldigKentekenFormaat(input: string): boolean {
  return /^[A-Z0-9]{6}$/.test(normaliseerKenteken(input));
}

export function leeftijdInJaren(vehicle: Vehicle, peildatum = new Date()): number | undefined {
  if (vehicle.datumEersteToelating) {
    const d = new Date(vehicle.datumEersteToelating);
    let jaren = peildatum.getFullYear() - d.getFullYear();
    const nogNietJarig =
      peildatum.getMonth() < d.getMonth() ||
      (peildatum.getMonth() === d.getMonth() && peildatum.getDate() < d.getDate());
    if (nogNietJarig) jaren -= 1;
    return jaren;
  }
  if (vehicle.bouwjaar) return peildatum.getFullYear() - vehicle.bouwjaar;
  return undefined;
}

/**
 * Indeling voor de tekst bij het rapport. De fiscale youngtimergrens verandert per jaar;
 * die staat in fiscaal.ts zodat we hem op één plek bijwerken.
 */
export function leeftijdsklasse(jaren: number | undefined): string | undefined {
  if (jaren === undefined) return undefined;
  if (jaren >= 40) return "oldtimer";
  if (jaren >= 15) return "youngtimer";
  return "regulier";
}
