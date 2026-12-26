import "server-only";
import { UITGEBREID_INCL } from "@/lib/tarieven";
import type { Dossier } from "@/lib/opslag";
import { PRODUCT_NAAM } from "@/lib/vragenlijst";

/**
 * Koppeling met Moneybird voor facturen en online betalen.
 * Staat uit zolang MONEYBIRD_TOKEN niet is ingesteld; de site werkt dan zoals voorheen.
 */
const TOKEN = process.env.MONEYBIRD_TOKEN;
export const ADMINISTRATIE = process.env.MONEYBIRD_ADMINISTRATIE || "368445781931197843";
const API = `${process.env.MONEYBIRD_API_BASIS || "https://moneybird.com/api/v2"}/${ADMINISTRATIE}`;

/** Prijzen inclusief btw. */
export const PRIJS: Record<Dossier["product"], number> = { basis: 39, uitgebreid: UITGEBREID_INCL };

export function moneybirdActief() {
  return Boolean(TOKEN);
}

export type Betaling = {
  status: "open" | "betaald";
  /** Betaling via Mollie (afrekenen op de site) of via de factuur van Moneybird. */
  via?: "mollie" | "moneybird";
  mollieId?: string;
  factuurId?: string;
  factuurNummer?: string | null;
  url?: string | null;
  bedrag?: number;
  /** Er is een kortingscode gebruikt; bedrag is dan de prijs met korting. */
  korting?: boolean;
  betaaldOp?: string | null;
  /** Heeft Moneybird de factuur gemaild? */
  gemaild?: boolean;
  handmatig?: boolean;
};

/** Moet de klant nog betalen voordat het rapport wordt vrijgegeven? */
export function wachtOpBetaling(d: Pick<Dossier, "betaling">) {
  return Boolean(d.betaling && d.betaling.status !== "betaald");
}

export function factuurInMoneybird(factuurId: string) {
  return `https://moneybird.com/${ADMINISTRATIE}/sales_invoices/${factuurId}`;
}

async function mb<T>(pad: string, init?: { method?: string; body?: unknown }): Promise<T> {
  if (!TOKEN) throw new Error("Moneybird is niet ingesteld");
  const res = await fetch(`${API}/${pad}`, {
    method: init?.method ?? "GET",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json", Accept: "application/json" },
    body: init?.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`Moneybird ${init?.method ?? "GET"} ${pad}: ${res.status} ${t.slice(0, 300)}`);
  }
  return (res.status === 204 ? null : await res.json()) as T;
}

type Contact = { id: string; email?: string | null };
type TaxRate = { id: string; percentage: string; active: boolean; tax_rate_type: string };
type Factuur = { id: string; invoice_id?: string | null; state: string; url?: string | null; payment_url?: string | null };

async function zoekOfMaakContact(d: Dossier): Promise<string> {
  const a = d.antwoorden;
  const gevonden = await mb<Contact[]>(`contacts.json?query=${encodeURIComponent(d.email)}`);
  const bestaand = gevonden.find((c) => (c.email ?? "").toLowerCase() === d.email.toLowerCase());
  if (bestaand) return bestaand.id;
  const achternaam = [a.tussenvoegsel, a.achternaam].filter(Boolean).join(" ");
  const c = await mb<Contact>("contacts.json", {
    method: "POST",
    body: {
      contact: {
        firstname: a.voorletters || undefined,
        lastname: achternaam || d.email,
        email: d.email,
        send_invoices_to_email: d.email,
        phone: a.telefoon || undefined,
        address1: a.straat || undefined,
        zipcode: a.postcode?.toUpperCase() || undefined,
        city: a.plaats || undefined,
        country: "NL",
      },
    },
  });
  return c.id;
}

let btw21: string | null = null;
async function btwId(): Promise<string> {
  if (btw21) return btw21;
  const tarieven = await mb<TaxRate[]>("tax_rates.json?filter=tax_rate_type%3Asales_invoice");
  const t = tarieven.find((r) => r.active && Number(r.percentage) === 21);
  if (!t) throw new Error("Geen btw-tarief van 21% gevonden in Moneybird");
  btw21 = t.id;
  return t.id;
}

/**
 * Maakt de factuur voor een dossier aan en verstuurt die per e-mail.
 * Met `betaaldOp` is er al betaald (via Mollie): dan boeken we de betaling meteen op de factuur.
 */
export async function maakFactuur(d: Dossier, dossierNr: string, opties: { betaaldOp?: string; bedrag?: number } = {}): Promise<Betaling> {
  const [contact_id, tax_rate_id] = await Promise.all([zoekOfMaakContact(d), btwId()]);
  const auto = `${d.voertuig.merk} ${d.voertuig.model}${d.voertuig.kenteken ? ` (${d.voertuig.kenteken})` : ""}`;
  const bedrag = opties.bedrag ?? PRIJS[d.product];
  const f = await mb<Factuur>("sales_invoices.json", {
    method: "POST",
    body: {
      sales_invoice: {
        contact_id,
        reference: dossierNr,
        prices_are_incl_tax: true,
        details_attributes: [{ description: `${PRODUCT_NAAM[d.product]}: ${auto}`, price: bedrag.toFixed(2), amount: "1", tax_rate_id }],
      },
    },
  });
  let verstuurd: Factuur | null;
  if (opties.betaaldOp) {
    // Al betaald via Mollie. Een betaling boeken kan pas op een verstuurde factuur, maar de mail moet "betaald" tonen,
    // niet "openstaand bedrag" met een betaalknop. Dus: eerst zonder mail op verstuurd zetten, dan de betaling boeken,
    // en pas daarna de (betaalde) factuur mailen.
    await mb<Factuur>(`sales_invoices/${f.id}/send_invoice.json`, {
      method: "PATCH",
      body: { sales_invoice_sending: { delivery_method: "Manual" } },
    });
    await mb(`sales_invoices/${f.id}/payments.json`, {
      method: "POST",
      body: { payment: { payment_date: opties.betaaldOp.slice(0, 10), price: bedrag.toFixed(2) } },
    });
    verstuurd = await mb<Factuur>(`sales_invoices/${f.id}/send_invoice.json`, {
      method: "PATCH",
      body: { sales_invoice_sending: { delivery_method: "Email", email_address: d.email } },
    }).catch((e) => {
      console.error("[moneybird] betaalde factuur mailen mislukt; factuur staat wel op betaald", f.id, e instanceof Error ? e.message : e);
      return null;
    });
  } else {
    verstuurd = await mb<Factuur>(`sales_invoices/${f.id}/send_invoice.json`, {
      method: "PATCH",
      body: { sales_invoice_sending: { delivery_method: "Email", email_address: d.email } },
    });
  }
  return {
    status: opties.betaaldOp ? "betaald" : "open",
    via: opties.betaaldOp ? "mollie" : "moneybird",
    betaaldOp: opties.betaaldOp ?? null,
    factuurId: f.id,
    factuurNummer: verstuurd?.invoice_id ?? f.invoice_id ?? null,
    url: verstuurd?.payment_url ?? verstuurd?.url ?? f.payment_url ?? f.url ?? null,
    bedrag,
    gemaild: Boolean(verstuurd),
  };
}

export async function factuurIsBetaald(factuurId: string): Promise<boolean> {
  const f = await mb<Factuur>(`sales_invoices/${factuurId}.json`);
  return f.state === "paid";
}

/** Laat Moneybird de site waarschuwen zodra een factuur is betaald. Maakt geen dubbele aan. */
export async function koppelWebhook(url: string): Promise<"nieuw" | "bestond"> {
  const bestaand = await mb<{ id: string; url: string }[]>("webhooks.json");
  if (bestaand.some((w) => w.url === url)) return "bestond";
  await mb("webhooks.json", { method: "POST", body: { url, enabled_events: ["sales_invoice_state_changed_to_paid"] } });
  return "nieuw";
}

/** Controleert of het token werkt en of de administratie een btw-tarief van 21% heeft. */
export async function controleerMoneybird(): Promise<{ ok: boolean; melding: string }> {
  try {
    await btwId();
    return { ok: true, melding: "Moneybird is verbonden." };
  } catch (e) {
    const t = e instanceof Error ? e.message : String(e);
    if (/ 401 /.test(t)) return { ok: false, melding: "Moneybird weigert het token. Controleer MONEYBIRD_TOKEN in Vercel." };
    if (/ 403 /.test(t)) return { ok: false, melding: "Het token heeft niet genoeg rechten in Moneybird." };
    if (/ 404 /.test(t)) return { ok: false, melding: "Moneybird kent het administratienummer niet." };
    return { ok: false, melding: `Moneybird gaf een fout: ${t.slice(0, 160)}` };
  }
}
