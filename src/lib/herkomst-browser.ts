import type { Bezoek } from "@/lib/herkomst";
import { schoonPad } from "@/lib/meten";

/** Onthoudt binnen dit bezoek (sessionStorage, geen cookie) waar de bezoeker vandaan kwam. */
const SLEUTEL = "awr_herkomst";

export function legHerkomstVast() {
  try {
    const q = new URLSearchParams(location.search);
    const campagnelink = q.has("utm_source") || q.has("gclid") || q.has("msclkid");
    if (sessionStorage.getItem(SLEUTEL) && !campagnelink) return;
    let verwijzer: string | undefined;
    try {
      const h = document.referrer ? new URL(document.referrer).hostname : "";
      // Terug van de betaalpagina of doorklikken op de eigen site is geen nieuwe herkomst.
      if (h && h !== location.hostname && !/(^|\.)mollie\.com$/.test(h)) verwijzer = h;
    } catch {}
    const b: Bezoek = {
      verwijzer,
      bron: q.get("utm_source") ?? undefined,
      medium: q.get("utm_medium") ?? undefined,
      campagne: q.get("utm_campaign") ?? undefined,
      klik: q.has("gclid") ? "gclid" : q.has("msclkid") ? "msclkid" : undefined,
      landing: schoonPad(location.pathname),
    };
    sessionStorage.setItem(SLEUTEL, JSON.stringify(b));
  } catch {}
}

export function haalHerkomst(): Bezoek | undefined {
  try {
    return JSON.parse(sessionStorage.getItem(SLEUTEL) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
}
