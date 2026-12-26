import "server-only";
import { vandaagInNederland } from "@/lib/afspraak-kalender";
import type { Afspraak } from "@/lib/afspraken";
import { db } from "@/lib/db";
import { logDossier } from "@/lib/dossier-log";
import { mailReviewVerzoek } from "@/lib/klantmails";
import { stuurMail } from "@/lib/mail";
import { wachtOpBetaling } from "@/lib/moneybird";
import type { Dossier } from "@/lib/opslag";
import { aanhefVan } from "@/lib/vragenlijst";

/**
 * Eenmalig verzoek om een Google-review (supabase/021_review_verzoek.sql). Zonder die kolommen gebeurt er niets.
 * Iedereen met een afgeronde opdracht krijgt hetzelfde verzoek, zonder beloning of voorselectie: dat eist Google.
 */
const DAG = 86_400_000;
/** Alleen opdrachten vanaf de invoering, zodat oude klanten geen onverwachte mail krijgen. */
export const REVIEW_VANAF = "2026-12-27";
const DAGEN_NA_RAPPORT = 4;
const DAGEN_NA_TAXATIE = 7;
const MAX_OUD = 45; // daarna is de vraag te laat
const PER_KEER = 10;

const dagenGeleden = (n: number) => new Date(Date.now() - n * DAG).toISOString().slice(0, 10);

type Kandidaat = { tabel: "dossiers" | "afspraken"; id: string; email: string; aanhef: string; auto: string };

export function dossierKlaar(d: Dossier): boolean {
  if (d.status !== "goedgekeurd" || d.verwijderd_op || wachtOpBetaling(d) || !d.beoordeeld_op) return false;
  const klaar = Math.max(new Date(d.beoordeeld_op).getTime(), d.betaling?.betaaldOp ? new Date(d.betaling.betaaldOp).getTime() : 0);
  const dag = new Date(klaar).toISOString().slice(0, 10);
  return dag >= REVIEW_VANAF && dag <= dagenGeleden(DAGEN_NA_RAPPORT) && dag >= dagenGeleden(MAX_OUD);
}

export async function stuurReviewVerzoeken(): Promise<number> {
  const c = db();
  if (!c) return 0;
  // Alleen overdag.
  const uur = Number(new Intl.DateTimeFormat("nl-NL", { hour: "numeric", hourCycle: "h23", timeZone: "Europe/Amsterdam" }).format(new Date()));
  if (uur < 10 || uur >= 17) return 0;

  const vroegst = [REVIEW_VANAF, dagenGeleden(MAX_OUD)].sort().at(-1)!;
  const [ds, as] = await Promise.all([
    c.from("dossiers").select("*").eq("status", "goedgekeurd").is("review_gevraagd_op", null).is("verwijderd_op", null).limit(200),
    c.from("afspraken").select("*").eq("status", "uitgevoerd").is("review_gevraagd_op", null).is("verwijderd_op", null).gte("datum", vroegst).lte("datum", dagenGeleden(DAGEN_NA_TAXATIE)).limit(200),
  ]);
  if (ds.error || as.error) {
    console.error("[review] lezen mislukt; is 021_review_verzoek.sql uitgevoerd?", (ds.error ?? as.error)?.message);
    return 0;
  }
  const kandidaten: Kandidaat[] = [
    ...((ds.data ?? []) as Dossier[]).filter(dossierKlaar).map((d) => ({ tabel: "dossiers" as const, id: d.id, email: d.email, aanhef: aanhefVan(d.antwoorden ?? {}), auto: `${d.voertuig.merk} ${d.voertuig.model}` })),
    ...((as.data ?? []) as Afspraak[]).filter((a) => a.datum && a.datum < vandaagInNederland()).map((a) => ({ tabel: "afspraken" as const, id: a.id, email: a.email, aanhef: `Geachte ${a.naam},`, auto: `${a.voertuig.merk} ${a.voertuig.model}` })),
  ].slice(0, PER_KEER);

  let verstuurd = 0;
  for (const k of kandidaten) {
    // Eerst claimen, zodat een tweede run dezelfde klant niet nog eens mailt.
    const nu = new Date().toISOString();
    const { data } = await c.from(k.tabel).update({ review_gevraagd_op: nu }).eq("id", k.id).is("review_gevraagd_op", null).select("id");
    if (!data?.length) continue;
    // Een klant met meer opdrachten krijgt hooguit één verzoek per jaar.
    const sinds = new Date(Date.now() - 365 * DAG).toISOString();
    const eerder = await Promise.all((["dossiers", "afspraken"] as const).map((t) => c.from(t).select("id").eq("email", k.email).gte("review_gevraagd_op", sinds).neq("id", k.id).limit(1)));
    if (eerder.some((e) => e.data?.length)) continue;
    const m = await mailReviewVerzoek(k.aanhef, k.auto);
    const r = await stuurMail(k.email, m.onderwerp, m.html, m.tekst).catch(() => ({ verstuurd: false }));
    if (r.verstuurd) {
      verstuurd++;
      if (k.tabel === "dossiers") await logDossier(k.id, "mail", `Verzoek om een Google-review gemaild naar ${k.email}`, { wie: "Systeem" });
    } else await c.from(k.tabel).update({ review_gevraagd_op: null }).eq("id", k.id);
  }
  return verstuurd;
}
