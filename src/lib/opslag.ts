import "server-only";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { db } from "@/lib/db";

/**
 * Opslag voor het portaal en Mijn Garage.
 * Met Supabase in productie; zonder database (lokaal testen) in het geheugen van het proces.
 */

export type Doel = "portaal" | "garage";
export type Dienst = "fysiek" | "uitgebreid" | "basis";
export type VerzoekStatus = "verstuurd" | "geopend" | "geboekt" | "uitgevoerd" | "geannuleerd";

export type Aanbrenger = {
  id: string;
  email: string;
  naam: string;
  kantoor: string;
  soort: string;
  telefoon?: string | null;
  kvk?: string | null;
  aangemaakt_op?: string;
  straat?: string | null;
  postcode?: string | null;
  plaats?: string | null;
  website?: string | null;
  btw_nummer?: string | null;
  /** Vergoeding per uitgevoerde taxatie op locatie; leeg = de standaardvergoeding. */
  provisie_fysiek?: number | null;
  provisie_afspraken?: string | null;
  actief?: boolean;
  verwijderd_op?: string | null;
  verwijderd_door?: string | null;
};

export type ProfessionalNotitie = { id: string; aanbrenger_id: string; aangemaakt_op: string; auteur: string; tekst: string };

/** Standaardvergoeding in euro's per uitgevoerde taxatie op locatie. */
export const PROVISIE_STANDAARD = 10;
export const provisieVan = (a: Pick<Aanbrenger, "provisie_fysiek">) => (a.provisie_fysiek == null ? PROVISIE_STANDAARD : Number(a.provisie_fysiek));
/** Mag deze professional het portaal gebruiken? */
export const magPortaalIn = (a: Aanbrenger) => a.actief !== false && !a.verwijderd_op;

export type Verzoek = {
  id: string;
  token: string;
  aangemaakt_op: string;
  aanbrenger_id: string;
  klant_naam: string;
  klant_email: string;
  kenteken?: string | null;
  dienst: Dienst;
  notitie?: string | null;
  status: VerzoekStatus;
  postcode?: string | null;
  telefoon?: string | null;
  voorkeur?: string | null;
  geboekt_op?: string | null;
  /** Staat in de prullenbak sinds; leeg als de aanvraag gewoon actief is. */
  verwijderd_op?: string | null;
  verwijderd_door?: string | null;
};

export type GarageAuto = {
  id: string;
  aangemaakt_op: string;
  email: string;
  kenteken?: string | null;
  merk: string;
  model: string;
  bouwjaar?: number | null;
  kilometerstand?: number | null;
  laatste_taxatie?: string | null;
  notities?: string | null;
};

type Inloglink = { token: string; email: string; doel: Doel; verloopt_op: string; gebruikt_op?: string | null };
type Sessie = { token: string; email: string; verloopt_op: string };

const LINK_MINUTEN = 30;
const SESSIE_DAGEN = 30;

export const nieuwToken = () => randomBytes(24).toString("base64url");
/**
 * Inloglinks en sessies bewaren we gehasht (SHA-256): wie de database inziet, kan er niet mee inloggen.
 * Opzoeken gebeurt op de hash én op de ruwe waarde, zodat sessies van vóór 21-12-2026 blijven werken tot ze verlopen.
 */
const hashToken = (t: string) => `h:${createHash("sha256").update(t).digest("base64url")}`;
const tokenVarianten = (t: string) => [hashToken(t), t];
const norm = (email: string) => email.trim().toLowerCase();

// ---------- geheugen (alleen lokaal, zonder database) ----------
type Geheugen = {
  links: Map<string, Inloglink>;
  sessies: Map<string, Sessie>;
  aanbrengers: Map<string, Aanbrenger>;
  verzoeken: Map<string, Verzoek>;
  autos: Map<string, GarageAuto>;
};
const g = globalThis as unknown as { __awrGeheugen?: Geheugen };
function mem(): Geheugen {
  g.__awrGeheugen ??= { links: new Map(), sessies: new Map(), aanbrengers: new Map(), verzoeken: new Map(), autos: new Map() };
  return g.__awrGeheugen;
}

function fout(waar: string, e: { message: string } | null) {
  if (e) {
    console.error(`[opslag] ${waar}:`, e.message);
    throw new Error(`Opslag mislukt (${waar})`);
  }
}

// ---------- inloggen ----------

export async function maakInloglink(email: string, doel: Doel): Promise<string> {
  const link: Inloglink = {
    token: nieuwToken(),
    email: norm(email),
    doel,
    verloopt_op: new Date(Date.now() + LINK_MINUTEN * 60_000).toISOString(),
  };
  const c = db();
  if (!c) mem().links.set(link.token, link);
  else fout("inloglink maken", (await c.from("inloglinks").insert({ ...link, token: hashToken(link.token) })).error);
  return link.token;
}

/** Aantal inloglinks voor dit adres in de afgelopen 10 minuten, tegen misbruik als mailkanon. */
export async function recenteLinks(email: string): Promise<number> {
  const sinds = new Date(Date.now() - 10 * 60_000).toISOString();
  const c = db();
  if (!c) return [...mem().links.values()].filter((l) => l.email === norm(email) && l.verloopt_op > new Date(Date.now() + (LINK_MINUTEN - 10) * 60_000).toISOString()).length;
  const { count, error } = await c.from("inloglinks").select("token", { count: "exact", head: true }).eq("email", norm(email)).gte("aangemaakt_op", sinds);
  if (error) return 0;
  return count ?? 0;
}

export type InlogUitkomst =
  | { status: "ok"; sessie: string; doel: Doel; email: string }
  | { status: "gebruikt" | "verlopen"; doel: Doel; email: string }
  | { status: "onbekend" };

/** Wisselt een inloglink in voor een sessie. Een link werkt één keer en 30 minuten lang. */
export async function gebruikInloglink(token: string): Promise<InlogUitkomst> {
  const c = db();
  let link: Inloglink | null = null;
  if (!c) link = mem().links.get(token) ?? null;
  else {
    const { data, error } = await c.from("inloglinks").select("*").in("token", tokenVarianten(token)).limit(1).maybeSingle();
    fout("inloglink lezen", error);
    link = data;
  }
  if (!link) return { status: "onbekend" };
  if (link.gebruikt_op) return { status: "gebruikt", doel: link.doel, email: link.email };
  if (new Date(link.verloopt_op).getTime() < Date.now()) return { status: "verlopen", doel: link.doel, email: link.email };

  const nu = new Date().toISOString();
  const sessie: Sessie = {
    token: nieuwToken(),
    email: link.email,
    verloopt_op: new Date(Date.now() + SESSIE_DAGEN * 86_400_000).toISOString(),
  };
  if (!c) {
    link.gebruikt_op = nu;
    mem().sessies.set(sessie.token, sessie);
  } else {
    // Alleen gebruiken als hij nog niet gebruikt is, zodat twee gelijktijdige kliks niet allebei werken.
    const { data, error } = await c.from("inloglinks").update({ gebruikt_op: nu }).eq("token", link.token).is("gebruikt_op", null).select("token");
    fout("inloglink gebruiken", error);
    if (!data?.length) return { status: "gebruikt", doel: link.doel, email: link.email };
    fout("sessie maken", (await c.from("sessies").insert({ ...sessie, token: hashToken(sessie.token) })).error);
  }
  return { status: "ok", sessie: sessie.token, doel: link.doel, email: link.email };
}

async function leesSessie(token: string | undefined): Promise<Sessie | null> {
  if (!token) return null;
  const c = db();
  let s: Sessie | null = null;
  if (!c) s = mem().sessies.get(token) ?? null;
  else {
    const { data, error } = await c.from("sessies").select("*").in("token", tokenVarianten(token)).limit(1).maybeSingle();
    if (error) {
      console.error("[opslag] sessie lezen:", error.message);
      return null;
    }
    s = data;
  }
  if (!s || new Date(s.verloopt_op) < new Date()) return null;
  return s;
}

/** De sessie met het moment van inloggen, of null als die niet bestaat of verlopen is. */
export async function sessieVan(token: string | undefined): Promise<{ email: string; begonnen: Date } | null> {
  const s = await leesSessie(token);
  return s ? { email: s.email, begonnen: new Date(new Date(s.verloopt_op).getTime() - SESSIE_DAGEN * 86_400_000) } : null;
}

export async function emailVanSessie(token: string | undefined): Promise<string | null> {
  return (await leesSessie(token))?.email ?? null;
}

export async function beeindigSessie(token: string) {
  const c = db();
  if (!c) mem().sessies.delete(token);
  else await c.from("sessies").delete().in("token", tokenVarianten(token));
}

// ---------- aanbrengers ----------

export async function vindAanbrenger(email: string): Promise<Aanbrenger | null> {
  const c = db();
  if (!c) return [...mem().aanbrengers.values()].find((a) => a.email === norm(email)) ?? null;
  const { data, error } = await c.from("aanbrengers").select("*").eq("email", norm(email)).maybeSingle();
  fout("aanbrenger lezen", error);
  return data;
}

export async function aanbrengerOpId(id: string): Promise<Aanbrenger | null> {
  const c = db();
  if (!c) return mem().aanbrengers.get(id) ?? null;
  const { data, error } = await c.from("aanbrengers").select("*").eq("id", id).maybeSingle();
  fout("aanbrenger lezen", error);
  return data;
}

/** Maakt een aanbrenger aan. Bestaat het adres al, dan blijven de bestaande gegevens staan. */
export async function registreerAanbrenger(a: Omit<Aanbrenger, "id">): Promise<Aanbrenger> {
  const bestaand = await vindAanbrenger(a.email);
  if (bestaand) return bestaand;
  const nieuw: Aanbrenger = { ...a, id: randomUUID(), email: norm(a.email) };
  const c = db();
  if (!c) mem().aanbrengers.set(nieuw.id, nieuw);
  else fout("aanbrenger opslaan", (await c.from("aanbrengers").insert(nieuw)).error);
  return nieuw;
}

export async function werkAanbrengerBij(id: string, wijziging: Partial<Aanbrenger>) {
  const c = db();
  if (!c) {
    const a = mem().aanbrengers.get(id);
    if (a) Object.assign(a, wijziging);
    return;
  }
  fout("professional bijwerken", (await c.from("aanbrengers").update(wijziging).eq("id", id)).error);
}

/** Definitief verwijderen, vanuit de prullenbak. Aanvragen en notities van deze professional gaan mee (cascade in de database). */
export async function verwijderAanbrenger(id: string) {
  const c = db();
  if (!c) {
    for (const v of [...mem().verzoeken.values()]) if (v.aanbrenger_id === id) mem().verzoeken.delete(v.id);
    mem().aanbrengers.delete(id);
    return;
  }
  fout("professional verwijderen", (await c.from("aanbrengers").delete().eq("id", id)).error);
}

const ng = globalThis as unknown as { __awrNotities?: ProfessionalNotitie[] };
const nmem = () => (ng.__awrNotities ??= []);

export async function notitiesVan(aanbrengerId: string): Promise<ProfessionalNotitie[]> {
  const c = db();
  if (!c) return nmem().filter((n) => n.aanbrenger_id === aanbrengerId).reverse();
  const { data, error } = await c.from("professional_notities").select("*").eq("aanbrenger_id", aanbrengerId).order("aangemaakt_op", { ascending: false }).limit(200);
  fout("notities lezen", error);
  return data ?? [];
}

export async function maakNotitie(n: Pick<ProfessionalNotitie, "aanbrenger_id" | "auteur" | "tekst">) {
  const nieuw: ProfessionalNotitie = { ...n, id: randomUUID(), aangemaakt_op: new Date().toISOString() };
  const c = db();
  if (!c) return void nmem().push(nieuw);
  fout("notitie opslaan", (await c.from("professional_notities").insert(nieuw)).error);
}

// ---------- verzoeken ----------

export async function maakVerzoek(
  v: Pick<Verzoek, "aanbrenger_id" | "klant_naam" | "klant_email" | "kenteken" | "dienst" | "notitie">,
): Promise<Verzoek> {
  const nieuw: Verzoek = {
    ...v,
    klant_email: norm(v.klant_email),
    id: randomUUID(),
    token: nieuwToken(),
    aangemaakt_op: new Date().toISOString(),
    status: "verstuurd",
  };
  const c = db();
  if (!c) mem().verzoeken.set(nieuw.id, nieuw);
  else fout("verzoek opslaan", (await c.from("portaal_verzoeken").insert(nieuw)).error);
  return nieuw;
}

export async function verzoekenVan(aanbrengerId: string): Promise<Verzoek[]> {
  const c = db();
  if (!c)
    return [...mem().verzoeken.values()]
      .filter((v) => v.aanbrenger_id === aanbrengerId && !v.verwijderd_op)
      .sort((a, b) => b.aangemaakt_op.localeCompare(a.aangemaakt_op));
  const { data, error } = await c
    .from("portaal_verzoeken")
    .select("*")
    .eq("aanbrenger_id", aanbrengerId)
    .order("aangemaakt_op", { ascending: false })
    .limit(200);
  fout("verzoeken lezen", error);
  return (data ?? []).filter((v) => !v.verwijderd_op);
}

export async function verzoekOpToken(token: string): Promise<Verzoek | null> {
  const c = db();
  if (!c) return [...mem().verzoeken.values()].find((v) => v.token === token && !v.verwijderd_op) ?? null;
  const { data, error } = await c.from("portaal_verzoeken").select("*").eq("token", token).maybeSingle();
  fout("verzoek lezen", error);
  return data?.verwijderd_op ? null : data;
}

export async function werkVerzoekBij(id: string, wijziging: Partial<Verzoek>) {
  const c = db();
  if (!c) {
    const v = mem().verzoeken.get(id);
    if (v) Object.assign(v, wijziging);
    return;
  }
  fout("verzoek bijwerken", (await c.from("portaal_verzoeken").update(wijziging).eq("id", id)).error);
}

export async function verwijderVerzoek(id: string) {
  const c = db();
  if (!c) return void mem().verzoeken.delete(id);
  fout("verzoek verwijderen", (await c.from("portaal_verzoeken").delete().eq("id", id)).error);
}

// ---------- Mijn Garage ----------

export async function autosVan(email: string): Promise<GarageAuto[]> {
  const c = db();
  if (!c)
    return [...mem().autos.values()].filter((a) => a.email === norm(email)).sort((a, b) => a.aangemaakt_op.localeCompare(b.aangemaakt_op));
  const { data, error } = await c.from("garage_autos").select("*").eq("email", norm(email)).order("aangemaakt_op");
  fout("auto's lezen", error);
  return data ?? [];
}

export async function voegAutoToe(a: Omit<GarageAuto, "id" | "aangemaakt_op">): Promise<GarageAuto> {
  const nieuw: GarageAuto = { ...a, email: norm(a.email), id: randomUUID(), aangemaakt_op: new Date().toISOString() };
  const c = db();
  if (!c) mem().autos.set(nieuw.id, nieuw);
  else fout("auto opslaan", (await c.from("garage_autos").insert(nieuw)).error);
  return nieuw;
}

/** Werkt alleen auto's bij die van dit e-mailadres zijn. */
export async function werkAutoBij(email: string, id: string, wijziging: Partial<GarageAuto>) {
  const c = db();
  if (!c) {
    const a = mem().autos.get(id);
    if (a && a.email === norm(email)) Object.assign(a, wijziging);
    return;
  }
  fout("auto bijwerken", (await c.from("garage_autos").update(wijziging).eq("id", id).eq("email", norm(email))).error);
}

export async function verwijderAuto(email: string, id: string) {
  const c = db();
  if (!c) {
    const a = mem().autos.get(id);
    if (a && a.email === norm(email)) mem().autos.delete(id);
    return;
  }
  fout("auto verwijderen", (await c.from("garage_autos").delete().eq("id", id).eq("email", norm(email))).error);
}

// ---------- beheer ----------

export async function alleVerzoeken(): Promise<Verzoek[]> {
  const c = db();
  if (!c) return [...mem().verzoeken.values()].sort((a, b) => b.aangemaakt_op.localeCompare(a.aangemaakt_op));
  const { data, error } = await c.from("portaal_verzoeken").select("*").order("aangemaakt_op", { ascending: false }).limit(500);
  fout("alle verzoeken lezen", error);
  return data ?? [];
}

export async function alleAanbrengers(): Promise<Aanbrenger[]> {
  const c = db();
  if (!c) return [...mem().aanbrengers.values()];
  const { data, error } = await c.from("aanbrengers").select("*").order("aangemaakt_op", { ascending: false }).limit(500);
  fout("aanbrengers lezen", error);
  return data ?? [];
}

export async function aantalGarageAutos(): Promise<{ autos: number; gebruikers: number }> {
  const c = db();
  if (!c) {
    const a = [...mem().autos.values()];
    return { autos: a.length, gebruikers: new Set(a.map((x) => x.email)).size };
  }
  const { data, error } = await c.from("garage_autos").select("email").limit(10000);
  if (error) return { autos: 0, gebruikers: 0 };
  return { autos: data.length, gebruikers: new Set(data.map((x) => x.email)).size };
}

// ---------- dossiers (online en uitgebreid waarderapport) ----------

export type DossierStatus = "open" | "ingediend" | "meer_info" | "goedgekeurd" | "geannuleerd";
export type Waarde = {
  economisch: number; // waarde in het economisch verkeer / dagwaarde
  verkoopadvies?: number;
  handel?: number;
  inruil?: number;
  toelichting?: string;
  // Opgezocht door de taxateur in een eigen, gelicentieerde bron (zoals Autotelex of Finnik Zakelijk)
  eigenaren?: string;
  tellerstand?: string;
  historie?: string;
  // Voor het rapport
  soortWaarde?: string; // Vervangingswaarde, Waarde in het economisch verkeer, ...
  klasse?: string; // kwaliteitsklasse 1 t/m 5
  oordeel?: string; // samengevat oordeel
  staat?: Record<string, string>; // carrosserie, lakwerk, interieur, techniek, onderstel
  bijzonderheden?: string;
  vergelijkbaar?: Vergelijkbaar[];
  // Door de taxateur aangepaste gegevens van de klant, zoals ze in het rapport komen
  correcties?: Record<string, string>;
  conceptOpgeslagenOp?: string;
  ondertekend?: { door: string; op: string; code: string };
};
/** Een vergelijkbare aanbieding of verkoopresultaat in het marktonderzoek. */
export type Vergelijkbaar = {
  omschrijving: string;
  bron?: string;
  prijs?: number;
  url?: string;
  bouwjaar?: string;
  km?: string;
  kmEenheid?: "km" | "mijl"; // standaard kilometer
  fotoId?: string;
};

export type Dossier = {
  id: string;
  token: string;
  aangemaakt_op: string;
  product: "basis" | "uitgebreid";
  email: string;
  voertuig: { kenteken?: string; merk: string; model: string; bouwjaar?: number; bron: "rdw" | "handmatig" };
  kilometerstand?: number | null;
  status: DossierStatus;
  antwoorden: Record<string, string>;
  ingediend_op?: string | null;
  bericht?: string | null;
  waarde?: Waarde | null;
  beoordeeld_door?: string | null;
  beoordeeld_op?: string | null;
  autotelex?: import("@/lib/autotelex").AutotelexGegevens | null;
  betaling?: import("@/lib/moneybird").Betaling | null;
  /** Staat in de prullenbak sinds; leeg als de aanvraag gewoon actief is. */
  verwijderd_op?: string | null;
  verwijderd_door?: string | null;
  herkomst?: import("@/lib/herkomst").Herkomst | null;
};

export const dossiernummer = (d: Pick<Dossier, "aangemaakt_op" | "id">) =>
  `AWR-${d.aangemaakt_op.slice(0, 10).replace(/-/g, "")}-${d.id.slice(0, 4).toUpperCase()}`;
export type DossierFoto = { id: string; dossier_id: string; aangemaakt_op: string; soort: string; pad: string; bytes?: number | null };

const BUCKET = "dossierfotos";
type DossierGeheugen = { dossiers: Map<string, Dossier>; fotos: Map<string, DossierFoto>; bestanden: Map<string, Buffer> };
const dg = globalThis as unknown as { __awrDossiers?: DossierGeheugen };
function dmem(): DossierGeheugen {
  dg.__awrDossiers ??= { dossiers: new Map(), fotos: new Map(), bestanden: new Map() };
  return dg.__awrDossiers;
}

export async function maakDossier(
  d: Pick<Dossier, "product" | "email" | "voertuig" | "kilometerstand"> & { opgave?: { waarde: number; eenheid: "km" | "mijl" } },
): Promise<Dossier> {
  const { opgave, ...rest } = d;
  const nieuw: Dossier = {
    ...rest,
    email: norm(d.email),
    id: randomUUID(),
    token: nieuwToken(),
    aangemaakt_op: new Date().toISOString(),
    status: "open",
    // In de antwoorden de tellerstand zoals de klant hem opgaf; in de kolom kilometerstand altijd kilometers.
    antwoorden: opgave
      ? { kilometerstand: String(opgave.waarde), kilometerstand_eenheid: opgave.eenheid }
      : d.kilometerstand
        ? { kilometerstand: String(d.kilometerstand) }
        : {},
  };
  const c = db();
  if (!c) dmem().dossiers.set(nieuw.id, nieuw);
  else fout("dossier maken", (await c.from("dossiers").insert(nieuw)).error);
  return nieuw;
}

export async function dossierOpToken(token: string): Promise<Dossier | null> {
  const c = db();
  if (!c) return [...dmem().dossiers.values()].find((d) => d.token === token && !d.verwijderd_op) ?? null;
  const { data, error } = await c.from("dossiers").select("*").eq("token", token).maybeSingle();
  fout("dossier lezen", error);
  return data?.verwijderd_op ? null : data; // in de prullenbak: de link van de klant werkt niet meer
}

export async function dossierOpId(id: string): Promise<Dossier | null> {
  const c = db();
  if (!c) return dmem().dossiers.get(id) ?? null;
  const { data, error } = await c.from("dossiers").select("*").eq("id", id).maybeSingle();
  fout("dossier lezen", error);
  return data;
}

export async function dossierOpMollie(mollieId: string): Promise<Dossier | null> {
  const c = db();
  if (!c) return [...dmem().dossiers.values()].find((d) => d.betaling?.mollieId === mollieId) ?? null;
  const { data, error } = await c.from("dossiers").select("*").eq("betaling->>mollieId", mollieId).maybeSingle();
  fout("dossier lezen", error);
  return data;
}

export async function dossierOpFactuur(factuurId: string): Promise<Dossier | null> {
  const c = db();
  if (!c) return [...dmem().dossiers.values()].find((d) => d.betaling?.factuurId === factuurId) ?? null;
  const { data, error } = await c.from("dossiers").select("*").eq("betaling->>factuurId", factuurId).maybeSingle();
  fout("dossier lezen", error);
  return data;
}

/** Bestaat de kolom voor de betaling al in de database? */
export async function heeftBetalingKolom(): Promise<boolean> {
  const c = db();
  if (!c) return true;
  const { error } = await c.from("dossiers").select("betaling").limit(1);
  return !error;
}

export async function alleDossiers(): Promise<Dossier[]> {
  const c = db();
  if (!c) return [...dmem().dossiers.values()].sort((a, b) => b.aangemaakt_op.localeCompare(a.aangemaakt_op));
  const { data, error } = await c.from("dossiers").select("*").order("aangemaakt_op", { ascending: false }).limit(500);
  fout("dossiers lezen", error);
  return data ?? [];
}

export async function werkDossierBij(id: string, wijziging: Partial<Dossier>) {
  const c = db();
  if (!c) {
    const d = dmem().dossiers.get(id);
    if (d) Object.assign(d, wijziging);
    return;
  }
  fout("dossier bijwerken", (await c.from("dossiers").update(wijziging).eq("id", id)).error);
}

export async function fotosVan(dossierId: string): Promise<DossierFoto[]> {
  const c = db();
  if (!c) return [...dmem().fotos.values()].filter((f) => f.dossier_id === dossierId).sort((a, b) => a.aangemaakt_op.localeCompare(b.aangemaakt_op));
  const { data, error } = await c.from("dossier_fotos").select("*").eq("dossier_id", dossierId).order("aangemaakt_op");
  fout("foto's lezen", error);
  return data ?? [];
}

export async function fotoOpId(id: string): Promise<DossierFoto | null> {
  const c = db();
  if (!c) return dmem().fotos.get(id) ?? null;
  const { data, error } = await c.from("dossier_fotos").select("*").eq("id", id).maybeSingle();
  fout("foto lezen", error);
  return data;
}

export async function slaFotoOp(dossierId: string, soort: string, inhoud: Buffer, type: string, aangemaaktOp?: string): Promise<DossierFoto> {
  const id = randomUUID();
  const ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
  const foto: DossierFoto = { id, dossier_id: dossierId, aangemaakt_op: aangemaaktOp ?? new Date().toISOString(), soort, pad: `${dossierId}/${soort}-${id}.${ext}`, bytes: inhoud.length };
  const c = db();
  if (!c) {
    dmem().bestanden.set(foto.pad, inhoud);
    dmem().fotos.set(id, foto);
    return foto;
  }
  const up = await c.storage.from(BUCKET).upload(foto.pad, inhoud, { contentType: type, upsert: false });
  fout("foto uploaden", up.error);
  fout("foto registreren", (await c.from("dossier_fotos").insert(foto)).error);
  return foto;
}

export async function leesFotoBestand(pad: string): Promise<Buffer | null> {
  const c = db();
  if (!c) return dmem().bestanden.get(pad) ?? null;
  const { data, error } = await c.storage.from(BUCKET).download(pad);
  if (error || !data) {
    console.error("[opslag] foto downloaden:", error?.message);
    return null;
  }
  return Buffer.from(await data.arrayBuffer());
}

export async function verwijderFoto(foto: DossierFoto) {
  const c = db();
  if (!c) {
    dmem().bestanden.delete(foto.pad);
    dmem().fotos.delete(foto.id);
    return;
  }
  await c.storage.from(BUCKET).remove([foto.pad]);
  fout("foto verwijderen", (await c.from("dossier_fotos").delete().eq("id", foto.id)).error);
}

/** Verwijdert een dossier definitief (vanuit de prullenbak), met de foto's in de opslag. Facturen in Moneybird en betalingen in Mollie blijven staan. */
export async function verwijderDossier(id: string) {
  const fotos = await fotosVan(id);
  const c = db();
  if (!c) {
    for (const f of fotos) {
      dmem().bestanden.delete(f.pad);
      dmem().fotos.delete(f.id);
    }
    dmem().dossiers.delete(id);
    return;
  }
  // Eerst de bestanden: lukt dat niet, dan blijft het dossier staan en kan het opnieuw.
  if (fotos.length) fout("foto's verwijderen", (await c.storage.from(BUCKET).remove(fotos.map((f) => f.pad))).error);
  // De rijen in dossier_fotos gaan mee door de cascade in de database.
  fout("dossier verwijderen", (await c.from("dossiers").delete().eq("id", id)).error);
}

// ---------- reviews van klanten over taxateurs ----------

export type TaxateurReview = {
  id: string;
  aangemaakt_op: string;
  taxateur: string;
  naam: string;
  plaats: string | null;
  score: number;
  tekst: string;
  email: string;
  token: string;
  bevestigd_op: string | null;
  status: "nieuw" | "goedgekeurd" | "afgewezen";
};

const rg = globalThis as unknown as { __awrReviews?: Map<string, TaxateurReview> };
const rmem = () => (rg.__awrReviews ??= new Map());

export async function maakReview(r: Pick<TaxateurReview, "taxateur" | "naam" | "plaats" | "score" | "tekst" | "email">): Promise<TaxateurReview> {
  const review: TaxateurReview = {
    ...r,
    id: randomUUID(),
    aangemaakt_op: new Date().toISOString(),
    token: randomBytes(24).toString("base64url"),
    bevestigd_op: null,
    status: "nieuw",
  };
  const c = db();
  if (!c) {
    rmem().set(review.id, review);
    return review;
  }
  const { error } = await c.from("taxateur_reviews").insert(review);
  fout("review opslaan", error);
  return review;
}

export async function recenteReviewsVan(email: string): Promise<number> {
  const sinds = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const c = db();
  if (!c) return [...rmem().values()].filter((r) => r.email === email && r.aangemaakt_op > sinds).length;
  const { count } = await c.from("taxateur_reviews").select("id", { count: "exact", head: true }).eq("email", email).gte("aangemaakt_op", sinds);
  return count ?? 0;
}

/** Bevestigt een review via de link in de mail. Geeft de review terug, of null bij een onbekende link. */
export async function bevestigReview(token: string): Promise<TaxateurReview | null> {
  const c = db();
  if (!c) {
    const r = [...rmem().values()].find((x) => x.token === token);
    if (r && !r.bevestigd_op) r.bevestigd_op = new Date().toISOString();
    return r ?? null;
  }
  const { data, error } = await c.from("taxateur_reviews").select("*").eq("token", token).maybeSingle();
  fout("review lezen", error);
  if (!data) return null;
  if (!data.bevestigd_op) {
    const { error: e2 } = await c.from("taxateur_reviews").update({ bevestigd_op: new Date().toISOString() }).eq("id", data.id);
    fout("review bevestigen", e2);
  }
  return data;
}

export async function reviewsVoor(taxateur: string): Promise<TaxateurReview[]> {
  const c = db();
  if (!c)
    return [...rmem().values()]
      .filter((r) => r.taxateur === taxateur && r.status === "goedgekeurd")
      .sort((a, b) => b.aangemaakt_op.localeCompare(a.aangemaakt_op));
  const { data, error } = await c
    .from("taxateur_reviews")
    .select("*")
    .eq("taxateur", taxateur)
    .eq("status", "goedgekeurd")
    .order("aangemaakt_op", { ascending: false })
    .limit(50);
  if (error) {
    console.error("[reviews] lezen mislukt", error.message);
    return [];
  }
  return data ?? [];
}

/** Alle goedgekeurde reviews. */
export async function alleGoedgekeurdeReviews(): Promise<Pick<TaxateurReview, "taxateur" | "score">[]> {
  const c = db();
  if (!c) return [...rmem().values()].filter((r) => r.status === "goedgekeurd");
  const { data, error } = await c.from("taxateur_reviews").select("taxateur, score").eq("status", "goedgekeurd").limit(5000);
  if (error) return [];
  return data ?? [];
}

export async function teKeurenReviews(): Promise<TaxateurReview[]> {
  const c = db();
  if (!c) return [...rmem().values()].filter((r) => r.status === "nieuw" && r.bevestigd_op);
  const { data, error } = await c.from("taxateur_reviews").select("*").eq("status", "nieuw").not("bevestigd_op", "is", null).order("aangemaakt_op");
  if (error) return [];
  return data ?? [];
}

export async function zetReviewStatus(id: string, status: TaxateurReview["status"]) {
  const c = db();
  if (!c) {
    const r = rmem().get(id);
    if (r) r.status = status;
    return;
  }
  const { error } = await c.from("taxateur_reviews").update({ status }).eq("id", id);
  fout("review bijwerken", error);
}

// ---------- eigen kopie van opgevraagde RDW-gegevens ----------
// Alleen openbare voertuiggegevens; niet wie ze opvroeg.

const vg = globalThis as unknown as { __awrVoertuigen?: Map<string, { gegevens: unknown; opgehaald_op: string }> };
const vmem = () => (vg.__awrVoertuigen ??= new Map());

export async function bewaarVoertuig(kenteken: string, gegevens: unknown) {
  const rij = { kenteken, gegevens, opgehaald_op: new Date().toISOString() };
  const c = db();
  if (!c) {
    vmem().set(kenteken, rij);
    return;
  }
  const { error } = await c.from("rdw_voertuigen").upsert(rij);
  if (error) console.error("[rdw] bewaren mislukt", error.message);
}

export async function voertuigUitEigenData(kenteken: string): Promise<{ gegevens: unknown; opgehaald_op: string } | null> {
  const c = db();
  if (!c) return vmem().get(kenteken) ?? null;
  const { data, error } = await c.from("rdw_voertuigen").select("gegevens, opgehaald_op").eq("kenteken", kenteken).maybeSingle();
  if (error) return null;
  return data;
}
