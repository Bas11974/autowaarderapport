import "server-only";
import { cacheLife } from "next/cache";
import { GENERATIES, naam, pad, RDW_ZOEK } from "@/lib/modellen";
import { registerVoorModel } from "@/lib/rdw-import";
import { db } from "@/lib/db";

export type Populair = { href: string; naam: string; aantal: number; vanaf: number; tot: number };

/**
 * Klassiekers en youngtimers op onze modelpagina's, gerangschikt op het aantal dat nog op kenteken staat (RDW, open data).
 * Alleen auto's van 15 jaar en ouder, zoals in de wekelijkse RDW-import. Modellen zonder RDW-zoekpatroon of zonder aantal vallen weg.
 */
export async function populaireKlassiekers(): Promise<{ lijst: Populair[]; peildatum: string | null }> {
  "use cache";
  cacheLife("hours");
  const grens = new Date().getUTCFullYear() - 15;
  const kandidaten = GENERATIES.filter((g) => g.categorie === "auto" && RDW_ZOEK[pad(g).join("/")]);
  const lijst = (
    await Promise.all(
      kandidaten.map(async (g) => {
        const z = RDW_ZOEK[pad(g).join("/")];
        const vanaf = z.vanaf ?? g.vanaf;
        const tot = Math.min(z.tot ?? g.tot, grens);
        const r = await registerVoorModel(z.merk, z.patroon, vanaf, tot).catch(() => null);
        const aantal = r?.reduce((s, x) => s + x.aantal, 0) ?? 0;
        return { href: `/dagwaarde/${pad(g).join("/")}`, naam: naam(g), aantal, vanaf: g.vanaf, tot: g.tot };
      }),
    )
  )
    .filter((p) => p.aantal > 0)
    .sort((a, b) => b.aantal - a.aantal);
  let peildatum: string | null = null;
  const c = db();
  if (c) {
    const { data } = await c.from("rdw_model_stats").select("bijgewerkt").limit(1).maybeSingle();
    peildatum = (data?.bijgewerkt as string | undefined)?.slice(0, 10) ?? null;
  }
  return { lijst, peildatum };
}
