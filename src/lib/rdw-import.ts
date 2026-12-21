import "server-only";
import { db } from "@/lib/db";

/**
 * Wekelijkse import van aantallen personenauto's van 15 jaar en ouder per merk, model en bouwjaar.
 * Eén aanroep doet alles (enkele pagina's van 50.000 regels bij de RDW, samen minder dan een minuut).
 */
const RDW = (process.env.RDW_BASIS || "https://opendata.rdw.nl/resource") + "/m9d7-ebf2.json";
const PAGINA = 50_000;
const BATCH = 5_000;

/** Youngtimer: 15 jaar of ouder. Alles met een eerste toelating vóór 1 januari van (dit jaar - 14). */
const grens = () => `${new Date().getUTCFullYear() - 14}0101`;

type Rij = { merk?: string; handelsbenaming?: string; jaar?: string; aantal?: string; prijs?: string };

async function haalPagina(offset: number): Promise<Rij[]> {
  const q = new URLSearchParams({
    $select: "merk,handelsbenaming,date_extract_y(datum_eerste_toelating_dt) as jaar,count(*) as aantal,avg(catalogusprijs) as prijs",
    $where: `voertuigsoort='Personenauto' AND datum_eerste_toelating<'${grens()}'`,
    $group: "merk,handelsbenaming,jaar",
    $order: "merk,handelsbenaming,jaar",
    $limit: String(PAGINA),
    $offset: String(offset),
  });
  const headers: Record<string, string> = { Accept: "application/json" };
  if (process.env.RDW_APP_TOKEN) headers["X-App-Token"] = process.env.RDW_APP_TOKEN;
  const res = await fetch(`${RDW}?${q}`, { headers, cache: "no-store", signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`RDW gaf status ${res.status}`);
  return (await res.json()) as Rij[];
}

export async function draaiImport(): Promise<{ stap: string; aantal?: number }> {
  const c = db();
  if (!c) return { stap: "geen database" };
  const vandaag = new Date().toISOString().slice(0, 10);

  const { data: laatste } = await c.from("rdw_model_stats").select("bijgewerkt").limit(1).maybeSingle();
  if (laatste?.bijgewerkt && Date.now() - new Date(laatste.bijgewerkt).getTime() < 6 * 24 * 3600 * 1000) return { stap: "al bijgewerkt deze week" };

  // Samenvoegen in het geheugen: merk + model + jaar is uniek na het weglaten van lege waarden.
  const rijen = new Map<string, { merk: string; handelsbenaming: string; jaar: number; aantal: number; gem_catalogusprijs: number | null; bijgewerkt: string }>();
  for (let offset = 0; ; offset += PAGINA) {
    const pagina = await haalPagina(offset);
    for (const r of pagina) {
      const jaar = Number(r.jaar);
      if (!r.merk || !r.handelsbenaming || !jaar) continue;
      const k = `${r.merk}\u0000${r.handelsbenaming}\u0000${jaar}`;
      const prijs = r.prijs ? Math.round(Number(r.prijs)) : null;
      const bestaand = rijen.get(k);
      if (bestaand) bestaand.aantal += Number(r.aantal);
      else rijen.set(k, { merk: r.merk, handelsbenaming: r.handelsbenaming, jaar, aantal: Number(r.aantal), gem_catalogusprijs: prijs && prijs > 0 ? prijs : null, bijgewerkt: vandaag });
    }
    if (pagina.length < PAGINA) break;
  }

  const alle = [...rijen.values()];
  const { error: e0 } = await c.from("rdw_model_stats_nieuw").delete().gte("jaar", 0);
  if (e0) throw new Error(`tussenstation legen: ${e0.message}`);
  for (let i = 0; i < alle.length; i += BATCH) {
    const { error } = await c.from("rdw_model_stats_nieuw").insert(alle.slice(i, i + BATCH));
    if (error) throw new Error(`opslaan: ${error.message}`);
  }
  const { error: e1 } = await c.rpc("verwerk_rdw_stats");
  if (e1) throw new Error(`verwerken: ${e1.message}`);
  return { stap: "bijgewerkt", aantal: alle.length };
}

/** Aantal auto's van dit merk en model in het register, rond het opgegeven bouwjaar. */
export async function aantalInRegister(merk: string, model: string, jaar?: number, marge = 5) {
  const c = db();
  if (!c || !merk || !model) return null;
  let q = c.from("rdw_model_stats").select("aantal").eq("merk", merk.toUpperCase()).eq("handelsbenaming", model.toUpperCase());
  if (jaar) q = q.gte("jaar", jaar - marge).lte("jaar", jaar + marge);
  const { data, error } = await q.limit(200);
  if (error || !data?.length) return null;
  return data.reduce((s, r) => s + (r.aantal as number), 0);
}

export type RegisterPerJaar = { jaar: number; aantal: number }[];

/** Aantallen per bouwjaar in het register voor een modelpagina (patroon op de RDW-handelsbenaming). */
export async function registerVoorModel(merk: string | string[], patroon: string, vanaf: number, tot: number): Promise<RegisterPerJaar | null> {
  const c = db();
  if (!c) return null;
  const { data, error } = await c
    .from("rdw_model_stats")
    .select("jaar, aantal")
    .in("merk", Array.isArray(merk) ? merk : [merk])
    .gte("jaar", vanaf)
    .lte("jaar", tot)
    .filter("handelsbenaming", "imatch", patroon)
    .limit(1000);
  if (error || !data?.length) return null;
  const per = new Map<number, number>();
  for (const r of data) per.set(r.jaar as number, (per.get(r.jaar as number) ?? 0) + (r.aantal as number));
  return [...per].map(([jaar, aantal]) => ({ jaar, aantal })).sort((a, b) => a.jaar - b.jaar);
}

/**
 * Aantallen per bouwjaar rechtstreeks bij de RDW, voor modellen die niet in de wekelijkse import zitten
 * (jonger dan 15 jaar, zoals greentimers) of die we op aandrijving moeten splitsen.
 * `waar` is een SoQL-voorwaarde op handelsbenaming; met `elektrisch` tellen alleen voertuigen zonder cilinders.
 */
export async function registerLive(merk: string | string[], waar: string, vanaf: number, tot: number, elektrisch = false): Promise<RegisterPerJaar | null> {
  const merken = (Array.isArray(merk) ? merk : [merk]).map((m) => `'${m.replace(/'/g, "''")}'`).join(",");
  const q = new URLSearchParams({
    $select: "date_extract_y(datum_eerste_toelating_dt) as jaar,count(*) as aantal",
    $where: `merk in(${merken}) AND (${waar}) AND datum_eerste_toelating>='${vanaf}0101' AND datum_eerste_toelating<='${tot}1231'${elektrisch ? " AND (aantal_cilinders IS NULL OR aantal_cilinders='0')" : ""}`,
    $group: "jaar",
    $order: "jaar",
  });
  const headers: Record<string, string> = { Accept: "application/json" };
  if (process.env.RDW_APP_TOKEN) headers["X-App-Token"] = process.env.RDW_APP_TOKEN;
  const res = await fetch(`${RDW}?${q}`, { headers, next: { revalidate: 86_400 }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) return null;
  const rijen = (await res.json()) as { jaar?: string; aantal?: string }[];
  const lijst = rijen.filter((r) => r.jaar && r.aantal).map((r) => ({ jaar: Number(r.jaar), aantal: Number(r.aantal) }));
  return lijst.length ? lijst : null;
}
