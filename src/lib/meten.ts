/**
 * Conversiemetingen naar de dataLayer (Google Tag Manager / GA4 / Google Ads).
 * Doet niets zolang er geen tagmanager geladen is (geen toestemming); er gaan geen persoonsgegevens mee.
 * Gebeurtenissen: kenteken_gezocht, rapport_gekozen, aanvraag_verstuurd (met product en waarde excl. btw).
 */
export function meet(gebeurtenis: string, gegevens: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  if (!w.dataLayer) return;
  w.dataLayer.push({ event: gebeurtenis, pagina: window.location.pathname, ...gegevens });
}
