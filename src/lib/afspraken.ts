import "server-only";
import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";
import { nieuwToken } from "@/lib/opslag";
import type { Dagdeel } from "@/lib/afspraak-kalender";

/**
 * Afspraken voor een taxatie op locatie.
 * open: klant heeft kenteken en contactgegevens gegeven, maar nog geen datum gekozen
 * aangevraagd: klant heeft een voorkeursdatum gekozen, beheer moet inplannen
 * bevestigd: beheer heeft datum en tijd bevestigd aan de klant
 */
export type AfspraakStatus = "open" | "aangevraagd" | "bevestigd" | "uitgevoerd" | "geannuleerd";
export type Adres = { straat: string; postcode: string; plaats: string };
export type ExtraVoertuig = { kenteken?: string; omschrijving?: string; prijs: number };

export type Afspraak = {
  id: string;
  token: string;
  aangemaakt_op: string;
  status: AfspraakStatus;
  naam: string;
  email: string;
  telefoon: string;
  woonplaats: string;
  voertuig: { kenteken?: string; merk: string; model: string; bouwjaar?: number; bron: "rdw" | "handmatig"; basisprijs?: number | null };
  voorkeur_datum?: string | null;
  voorkeur_dagdeel?: Dagdeel | null;
  adres?: Adres | null;
  taxatie_adres?: Adres | null;
  extra_voertuigen: ExtraVoertuig[];
  toelichting?: string | null;
  prijs?: number | null;
  totaal?: number | null;
  aangevraagd_op?: string | null;
  datum?: string | null;
  tijd_van?: string | null;
  tijd_tot?: string | null;
  notities_intern?: string | null;
  eigenaar?: string | null;
  bevestigd_op?: string | null;
  herinnering_dag_op?: string | null;
  herinnering_uur_op?: string | null;
  /** Staat in de prullenbak sinds; leeg als de aanvraag gewoon actief is. */
  verwijderd_op?: string | null;
  verwijderd_door?: string | null;
  herkomst?: import("@/lib/herkomst").Herkomst | null;
};

export const AFSPRAAK_STATUS_NAAM: Record<AfspraakStatus, string> = {
  open: "Wacht op klant",
  aangevraagd: "Te plannen",
  bevestigd: "Ingepland",
  uitgevoerd: "Uitgevoerd",
  geannuleerd: "Geannuleerd",
};

export const afspraaknummer = (a: Pick<Afspraak, "aangemaakt_op" | "id">) =>
  `TOL-${a.aangemaakt_op.slice(0, 10).replace(/-/g, "")}-${a.id.slice(0, 4).toUpperCase()}`;

export const autoVan = (a: Pick<Afspraak, "voertuig">) =>
  `${a.voertuig.merk} ${a.voertuig.model}${a.voertuig.kenteken ? ` (${a.voertuig.kenteken})` : ""}`;

/** Het adres waar de taxateur naartoe gaat. */
export const locatieVan = (a: Pick<Afspraak, "adres" | "taxatie_adres">) => a.taxatie_adres ?? a.adres ?? null;
export const adresTekst = (x: Adres | null | undefined) => (x ? `${x.straat}, ${x.postcode} ${x.plaats}` : "");

// Zonder database (lokaal testen) bewaren we afspraken in het geheugen van het proces.
const g = globalThis as unknown as { __awrAfspraken?: Map<string, Afspraak> };
const mem = () => (g.__awrAfspraken ??= new Map());

function fout(waar: string, e: { message: string } | null) {
  if (e) {
    console.error(`[afspraken] ${waar}:`, e.message);
    throw new Error(`Opslag mislukt (${waar})`);
  }
}

export async function maakAfspraak(a: Pick<Afspraak, "naam" | "email" | "telefoon" | "woonplaats" | "voertuig">): Promise<Afspraak> {
  const nieuw: Afspraak = {
    ...a,
    email: a.email.trim().toLowerCase(),
    id: randomUUID(),
    token: nieuwToken(),
    aangemaakt_op: new Date().toISOString(),
    status: "open",
    extra_voertuigen: [],
  };
  const c = db();
  if (!c) mem().set(nieuw.id, nieuw);
  else fout("afspraak maken", (await c.from("afspraken").insert(nieuw)).error);
  return nieuw;
}

export async function afspraakOpToken(token: string): Promise<Afspraak | null> {
  if (!token || token.length < 20) return null;
  const c = db();
  if (!c) return [...mem().values()].find((a) => a.token === token && !a.verwijderd_op) ?? null;
  const { data, error } = await c.from("afspraken").select("*").eq("token", token).maybeSingle();
  fout("afspraak lezen", error);
  return data?.verwijderd_op ? null : data; // in de prullenbak: de link van de klant werkt niet meer
}

export async function afspraakOpId(id: string): Promise<Afspraak | null> {
  const c = db();
  if (!c) return mem().get(id) ?? null;
  const { data, error } = await c.from("afspraken").select("*").eq("id", id).maybeSingle();
  fout("afspraak lezen", error);
  return data;
}

export async function alleAfspraken(): Promise<Afspraak[]> {
  const c = db();
  if (!c) return [...mem().values()].sort((a, b) => b.aangemaakt_op.localeCompare(a.aangemaakt_op));
  const { data, error } = await c.from("afspraken").select("*").order("aangemaakt_op", { ascending: false }).limit(500);
  fout("afspraken lezen", error);
  return data ?? [];
}

/** Bevestigde afspraken op de gegeven datums, voor de herinneringen. */
export async function bevestigdeAfspraken(datums: string[]): Promise<Afspraak[]> {
  const c = db();
  if (!c) return [...mem().values()].filter((a) => a.status === "bevestigd" && !a.verwijderd_op && a.datum && datums.includes(a.datum));
  const { data, error } = await c.from("afspraken").select("*").eq("status", "bevestigd").in("datum", datums);
  fout("afspraken lezen", error);
  return (data ?? []).filter((a) => !a.verwijderd_op); // geen herinneringen voor de prullenbak
}

/** Verwijdert een afspraak definitief, vanuit de prullenbak. */
export async function verwijderAfspraak(id: string) {
  const c = db();
  if (!c) return void mem().delete(id);
  fout("afspraak verwijderen", (await c.from("afspraken").delete().eq("id", id)).error);
}

export async function werkAfspraakBij(id: string, wijziging: Partial<Afspraak>) {
  const c = db();
  if (!c) {
    const a = mem().get(id);
    if (a) Object.assign(a, wijziging);
    return;
  }
  fout("afspraak bijwerken", (await c.from("afspraken").update(wijziging).eq("id", id)).error);
}
