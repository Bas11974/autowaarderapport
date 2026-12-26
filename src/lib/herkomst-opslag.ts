import "server-only";
import { db } from "@/lib/db";
import type { Herkomst } from "@/lib/herkomst";

/** Los van de aanvraag zelf opslaan: bestaat de kolom nog niet (022_herkomst.sql), dan gaat de aanvraag gewoon door. */
export async function bewaarHerkomst(tabel: "aanvragen" | "dossiers" | "afspraken", id: string | number, h: Herkomst | null) {
  const c = db();
  if (!c || !h) return;
  const { error } = await c.from(tabel).update({ herkomst: h }).eq("id", id);
  if (error) console.error("[herkomst] opslaan mislukt; is 022_herkomst.sql uitgevoerd?", error.message);
}

export type KanaalTelling = { kanaal: string; gratis: number; online: number; uitgebreid: number; locatie: number; totaal: number };

/** Aanvragen per kanaal over de laatste dagen, meeste eerst. null: de kolom bestaat nog niet. */
export async function aanvragenPerKanaal(dagen = 90): Promise<KanaalTelling[] | null> {
  const c = db();
  if (!c) return [];
  const { data, error } = await c.from("aanvragen").select("product, herkomst").gte("aangemaakt_op", new Date(Date.now() - dagen * 86_400_000).toISOString()).limit(5000);
  if (error) return null;
  const per = new Map<string, KanaalTelling>();
  for (const r of data ?? []) {
    const kanaal = (r.herkomst as Herkomst | null)?.kanaal ?? "Niet vastgelegd";
    const t = per.get(kanaal) ?? { kanaal, gratis: 0, online: 0, uitgebreid: 0, locatie: 0, totaal: 0 };
    if (r.product === "gratis") t.gratis++;
    else if (r.product === "basis") t.online++;
    else if (r.product === "uitgebreid") t.uitgebreid++;
    else t.locatie++;
    t.totaal++;
    per.set(kanaal, t);
  }
  return [...per.values()].sort((a, b) => b.totaal - a.totaal);
}
