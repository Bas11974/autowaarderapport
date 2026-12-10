import "server-only";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";
import { db } from "@/lib/db";

/**
 * Beveiligde links in de mail van het gratis autorapport.
 * - Token: 32 willekeurige bytes, base64url. Alleen dat staat in de URL.
 * - In Supabase bewaren we alleen de SHA-256-hash, met een eigen soort per link.
 * - Een link vervalt na 30 dagen. Onbekend en verlopen zien er voor de bezoeker hetzelfde uit.
 */

export type LinkSoort = "gratis_pdf" | "bestellen";

export type RapportLink = {
  token_hash: string;
  soort: LinkSoort;
  aangemaakt_op: string;
  verloopt_op: string;
  email: string;
  kenteken: string | null;
  kilometerstand: number | null;
  voertuig: { merk: string; model: string; bouwjaar?: number; brandstof?: string; bron: "rdw" | "handmatig" };
  indicatie: { laag: number; hoog: number; datum: string } | null;
  dossier_id: string | null;
};

const GELDIG_DAGEN = 30;
const TOKEN_VORM = /^[A-Za-z0-9_-]{43}$/; // 32 bytes in base64url zonder opvulling

export const nieuwLinkToken = () => randomBytes(32).toString("base64url");
export const hashToken = (token: string) => createHash("sha256").update(token, "utf8").digest("hex");

// Zonder database (lokaal ontwikkelen) houden we de links in het geheugen.
const g = globalThis as unknown as { __rapportLinks?: Map<string, RapportLink> };
const mem = () => (g.__rapportLinks ??= new Map());

export type NieuweLinks = { pdf: string; bestellen: string };

/** Maakt beide links voor één aanvraag. Geeft de tokens terug; alleen de hashes worden opgeslagen. */
export async function maakRapportLinks(a: {
  email: string;
  kenteken?: string;
  kilometerstand: number;
  voertuig: RapportLink["voertuig"];
  indicatie?: RapportLink["indicatie"];
}): Promise<NieuweLinks | null> {
  const nu = new Date();
  const verloopt = new Date(nu.getTime() + GELDIG_DAGEN * 86_400_000).toISOString();
  const tokens = { pdf: nieuwLinkToken(), bestellen: nieuwLinkToken() };
  const basis = {
    aangemaakt_op: nu.toISOString(),
    verloopt_op: verloopt,
    email: a.email.trim().toLowerCase(),
    kenteken: a.kenteken || null,
    kilometerstand: a.kilometerstand,
    voertuig: a.voertuig,
    dossier_id: null,
  };
  const rijen: RapportLink[] = [
    { ...basis, token_hash: hashToken(tokens.pdf), soort: "gratis_pdf", indicatie: a.indicatie ?? null },
    { ...basis, token_hash: hashToken(tokens.bestellen), soort: "bestellen", indicatie: null },
  ];
  const c = db();
  if (!c) {
    for (const r of rijen) mem().set(r.token_hash, r);
    return tokens;
  }
  const { error } = await c.from("rapport_links").insert(rijen);
  if (error) {
    console.error("[rapportlinks] opslaan mislukt", error.message);
    return null;
  }
  return tokens;
}

/**
 * Een extra bestellink voor de QR-code in de pdf. Dezelfde gegevens als de pdf-link en nooit langer geldig dan die.
 * Het token zelf bewaren we niet, dus bij elke pdf hoort een nieuwe link (de pdf-route is gelimiteerd).
 */
export async function maakBestelLinkVoorPdf(pdf: RapportLink): Promise<string | null> {
  const token = nieuwLinkToken();
  const rij: RapportLink = { ...pdf, token_hash: hashToken(token), soort: "bestellen", aangemaakt_op: new Date().toISOString(), indicatie: null, dossier_id: null };
  const c = db();
  if (!c) {
    mem().set(rij.token_hash, rij);
    return token;
  }
  const { error } = await c.from("rapport_links").insert(rij);
  if (error) {
    console.error("[rapportlinks] bestellink voor pdf opslaan mislukt", error.message);
    return null;
  }
  return token;
}

/** Zoekt een geldige link van de juiste soort. Onbekend, verlopen of van een andere soort: null. */
export async function zoekRapportLink(token: string, soort: LinkSoort): Promise<RapportLink | null> {
  if (!TOKEN_VORM.test(token)) return null;
  const hash = hashToken(token);
  const c = db();
  let r: RapportLink | null;
  if (!c) r = mem().get(hash) ?? null;
  else {
    const { data, error } = await c.from("rapport_links").select("*").eq("token_hash", hash).maybeSingle();
    if (error) {
      console.error("[rapportlinks] lezen mislukt", error.message);
      return null;
    }
    r = data as RapportLink | null;
  }
  if (!r) return null;
  // Extra zekerheid naast de opzoeking zelf.
  if (!timingSafeEqual(Buffer.from(r.token_hash, "hex"), Buffer.from(hash, "hex"))) return null;
  if (r.soort !== soort) return null;
  if (new Date(r.verloopt_op).getTime() <= Date.now()) return null;
  return r;
}

/** Legt vast welk dossier met een bestellink is aangemaakt, zodat een tweede klik geen tweede dossier maakt. */
export async function koppelDossier(tokenHash: string, dossierId: string): Promise<boolean> {
  const c = db();
  if (!c) {
    const r = mem().get(tokenHash);
    if (!r || r.dossier_id) return false;
    r.dossier_id = dossierId;
    return true;
  }
  const { data, error } = await c
    .from("rapport_links")
    .update({ dossier_id: dossierId })
    .eq("token_hash", tokenHash)
    .is("dossier_id", null)
    .select("token_hash");
  if (error) console.error("[rapportlinks] koppelen mislukt", error.message);
  return !error && (data?.length ?? 0) > 0;
}

/** b***@gmail.com */
export function maskeerEmail(email: string) {
  const [naam, domein] = email.split("@");
  if (!domein) return "***";
  return `${naam.slice(0, 1)}***@${domein}`;
}

// ---------------------------------------------------------------------------
// Rate limiting: per gehashte IP en route. In Supabase, met een geheugenreserve.
// ---------------------------------------------------------------------------

const VENSTER_MIN = 10;
const lokaal = new Map<string, { venster: number; aantal: number }>();

async function klantIp() {
  const h = await headers();
  return (h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? "onbekend").trim();
}

/** true als dit verzoek binnen de limiet valt. */
export async function binnenLimiet(route: "rapport" | "bestellen", max: number): Promise<boolean> {
  const sleutel = hashToken(`${route}|${await klantIp()}`);
  const vensterMs = Math.floor(Date.now() / (VENSTER_MIN * 60_000)) * VENSTER_MIN * 60_000;
  const c = db();
  if (c) {
    const { data, error } = await c.rpc("tel_rapport_link_hit", { p_sleutel: sleutel, p_venster: new Date(vensterMs).toISOString() });
    if (!error && typeof data === "number") return data <= max;
    if (error) console.error("[rapportlinks] limiet tellen mislukt", error.message);
  }
  const t = lokaal.get(sleutel);
  if (!t || t.venster !== vensterMs) {
    lokaal.set(sleutel, { venster: vensterMs, aantal: 1 });
    return true;
  }
  return ++t.aantal <= max;
}
