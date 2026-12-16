/**
 * Minimumleeftijd voor de youngtimerregeling (35% bijtelling over de waarde in het economisch verkeer).
 * 2026: 16 jaar (Belastingplan 2026).
 * 2027 tot en met 2030: stapsgewijze verhoging naar 20 jaar (Belastingplan 2027, aangenomen door de
 * Eerste Kamer op 15 december 2026).
 */
export const YOUNGTIMER_GRENS: Record<number, { jaren: number; definitief: boolean }> = {
  2026: { jaren: 16, definitief: true },
  2027: { jaren: 17, definitief: true },
  2028: { jaren: 18, definitief: true },
  2029: { jaren: 19, definitief: true },
  2030: { jaren: 20, definitief: true },
};

/** Kalenderjaar waarvoor de fiscale teksten gelden. Bijwerken bij de jaarwisseling. */
export const PEILJAAR = 2026;

export function youngtimerGrens(jaar = PEILJAAR) {
  return YOUNGTIMER_GRENS[jaar] ?? (jaar > 2030 ? { jaren: 20, definitief: true } : { jaren: 16, definitief: false });
}
