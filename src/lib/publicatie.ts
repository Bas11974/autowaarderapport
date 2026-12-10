/**
 * Gefaseerd vrijgeven van landingspagina's na livegang.
 * Zolang LANCEERDATUM null is, staat alles op noindex (testfase).
 * Daarna komt batch n vrij op LANCEERDATUM + (n - 1) * WEKEN_PER_BATCH weken.
 * We publiceren met de echte datum van vrijgeven; er worden geen datums vervalst.
 */
export const LANCEERDATUM: string | null = "2026-11-22"; // indexering aangezet op 22 november 2026
export const WEKEN_PER_BATCH = 1;

export function vrijgavedatum(batch: number): Date | null {
  if (!LANCEERDATUM) return null;
  const d = new Date(`${LANCEERDATUM}T06:00:00+01:00`);
  d.setDate(d.getDate() + (batch - 1) * 7 * WEKEN_PER_BATCH);
  return d;
}

export function isVrijgegeven(batch: number, nu: Date): boolean {
  const d = vrijgavedatum(batch);
  return d !== null && nu >= d;
}
