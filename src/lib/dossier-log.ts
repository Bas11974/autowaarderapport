import "server-only";
import { db } from "@/lib/db";
import { gebruikerOpEmail } from "@/lib/gebruikers";
import { wachtOpBetaling } from "@/lib/moneybird";
import type { Dossier } from "@/lib/opslag";
import { huidigeEmail } from "@/lib/sessie";

/** Intern logboek per dossier (supabase/020_dossier_log.sql). Loggen mag een actie nooit laten mislukken. */
export type LogSoort =
  | "aangemaakt" | "geopend" | "gewijzigd" | "foto" | "ingediend" | "status" | "concept" | "ondertekend" | "vraag" | "mail"
  | "rapport_mail" | "rapport_gedownload" | "betaalverzoek" | "betaald" | "factuur" | "prullenbak";
export type LogRegel = { op: string; soort: LogSoort; wie: string; tekst: string; link?: string | null; afgeleid?: boolean };

// Lokaal zonder database; via globalThis omdat pagina's en acties elk hun eigen kopie van deze module hebben.
const g = globalThis as unknown as { __awrLog?: (LogRegel & { dossier_id: string })[] };
const geheugen = (g.__awrLog ??= []);

/** Naam van de ingelogde beheerder. */
export async function wieNu(): Promise<string> {
  const email = await huidigeEmail().catch(() => null);
  if (!email) return "Onbekend";
  return (await gebruikerOpEmail(email).catch(() => null))?.naam || email;
}

type Opties = { wie?: string; link?: string; /** Niet opnieuw loggen als dezelfde regel er binnen dit aantal minuten al staat. */ dubbelNa?: number };

export async function logDossier(dossierId: string, soort: LogSoort, tekst: string, o: Opties = {}) {
  try {
    const wie = o.wie ?? (await wieNu());
    const regel = { soort, wie: wie.slice(0, 120), tekst: tekst.slice(0, 1000), link: o.link ?? null };
    const c = db();
    if (!c) {
      if (o.dubbelNa && geheugen.some((r) => r.dossier_id === dossierId && r.soort === soort && r.wie === regel.wie)) return;
      geheugen.push({ ...regel, dossier_id: dossierId, op: new Date().toISOString() });
      return;
    }
    if (o.dubbelNa) {
      const sinds = new Date(Date.now() - o.dubbelNa * 60_000).toISOString();
      const { data } = await c.from("dossier_log").select("id").eq("dossier_id", dossierId).eq("soort", soort).eq("wie", regel.wie).gte("op", sinds).limit(1);
      if (data?.length) return;
    }
    const { error } = await c.from("dossier_log").insert({ ...regel, dossier_id: dossierId });
    if (error) console.error("[log] opslaan mislukt", error.message);
  } catch (e) {
    console.error("[log] opslaan mislukt", e instanceof Error ? e.message : e);
  }
}

/** Logboek van een dossier, nieuwste eerst. actief = false: de tabel bestaat nog niet. */
export async function logVan(d: Dossier): Promise<{ regels: LogRegel[]; actief: boolean }> {
  let regels: LogRegel[] = geheugen.filter((r) => r.dossier_id === d.id);
  let actief = true;
  const c = db();
  if (c) {
    const { data, error } = await c.from("dossier_log").select("op, soort, wie, tekst, link").eq("dossier_id", d.id).order("op", { ascending: false }).limit(300);
    if (error) actief = false;
    regels = (data ?? []) as LogRegel[];
  }
  // Van vóór het logboek: wat we uit het dossier zelf weten, vullen we aan en merken we als zodanig.
  const mist = (s: LogSoort) => !regels.some((r) => r.soort === s);
  const vul = (op: string | null | undefined, soort: LogSoort, wie: string, tekst: string, link?: string) => {
    if (op && mist(soort)) regels.push({ op, soort, wie, tekst, link, afgeleid: true });
  };
  vul(d.aangemaakt_op, "aangemaakt", "Systeem", "Aanvraag ontvangen");
  vul(d.ingediend_op, "ingediend", "Klant", "Dossier ingediend");
  if (d.betaling?.status === "betaald") vul(d.betaling.betaaldOp, "betaald", d.betaling.handmatig ? "Beheer" : "Klant", `Betaling ontvangen${d.betaling.handmatig ? " (handmatig bevestigd)" : ""}`);
  if (d.betaling?.factuurId) vul(d.betaling.via === "mollie" ? d.betaling.betaaldOp : d.ingediend_op, "factuur", "Systeem", `Factuur ${d.betaling.factuurNummer ?? ""} aangemaakt, tijdstip bij benadering`);
  if (d.status === "goedgekeurd") {
    vul(d.beoordeeld_op, "ondertekend", d.beoordeeld_door ?? "Beheer", "Rapport ondertekend");
    if (!wachtOpBetaling(d)) {
      const laatste = [d.beoordeeld_op, d.betaling?.betaaldOp].filter((x): x is string => !!x).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0];
      vul(laatste, "rapport_mail", "Systeem", "Rapport vrijgegeven; mail naar de klant automatisch gestart", `/api/rapport/${d.token}`);
    }
  }
  return { regels: regels.sort((a, b) => new Date(b.op).getTime() - new Date(a.op).getTime()), actief };
}
