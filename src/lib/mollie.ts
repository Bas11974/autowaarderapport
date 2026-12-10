import "server-only";
import type { Dossier } from "@/lib/opslag";
import { PRODUCT_NAAM } from "@/lib/vragenlijst";

/**
 * Online afrekenen via Mollie. Staat uit zolang MOLLIE_API_KEY niet is ingesteld.
 * De factuur komt daarna uit Moneybird (zie rapport-versturen.ts).
 */
const SLEUTEL = process.env.MOLLIE_API_KEY;
const API = process.env.MOLLIE_API_BASIS || "https://api.mollie.com/v2";

export function mollieActief() {
  return Boolean(SLEUTEL);
}

export type MolliePayment = {
  id: string;
  status: "open" | "pending" | "authorized" | "paid" | "canceled" | "expired" | "failed";
  _links?: { checkout?: { href: string } };
  paidAt?: string;
  metadata?: { dossier?: string };
};

async function mollie<T>(pad: string, body?: unknown): Promise<T> {
  if (!SLEUTEL) throw new Error("Mollie is niet ingesteld");
  const res = await fetch(`${API}/${pad}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${SLEUTEL}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Mollie ${pad}: ${res.status} ${(await res.text().catch(() => "")).slice(0, 300)}`);
  return (await res.json()) as T;
}

/** Maakt een betaling aan en geeft de link naar de betaalpagina van Mollie terug. */
export async function maakBetaling(d: Dossier, bedrag: number, dossierNr: string, basis: string) {
  const p = await mollie<MolliePayment>("payments", {
    amount: { currency: "EUR", value: bedrag.toFixed(2) },
    description: `${PRODUCT_NAAM[d.product]} ${dossierNr}`,
    redirectUrl: `${basis}/dossier/${d.token}?betaling=terug`,
    // Mollie kan localhost niet bereiken; lokaal geen webhook, dan controleren we bij terugkeer.
    ...(basis.startsWith("https://") ? { webhookUrl: `${basis}/api/mollie/webhook` } : {}),
    metadata: { dossier: d.id },
    locale: "nl_NL",
  });
  const url = p._links?.checkout?.href;
  if (!url) throw new Error("Mollie gaf geen betaallink terug");
  return { mollieId: p.id, url };
}

export async function haalBetaling(id: string) {
  return mollie<MolliePayment>(`payments/${encodeURIComponent(id)}`);
}
