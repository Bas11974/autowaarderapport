/**
 * Minimumleeftijd voor de youngtimerregeling (35% bijtelling over de waarde in het economisch verkeer).
 * 2026: 16 jaar (Belastingplan 2026).
 * 2027 en later: in behandeling. De Tweede Kamer stemde op 12 november 2026 in met een stapsgewijze
 * verhoging naar 20 jaar in 2030; definitief sinds de Eerste Kamer op 15 december 2026 instemde.
 * Pas deze tabel aan zodra de wet definitief is.
 */
export const YOUNGTIMER_GRENS: Record<number, { jaren: number; definitief: boolean }> = {
  2026: { jaren: 16, definitief: true },
};

/** Kalenderjaar waarvoor de fiscale teksten gelden. Bijwerken bij de jaarwisseling. */
export const PEILJAAR = 2026;

export function youngtimerGrens(jaar = PEILJAAR) {
  return YOUNGTIMER_GRENS[jaar] ?? { jaren: 16, definitief: false };
}
