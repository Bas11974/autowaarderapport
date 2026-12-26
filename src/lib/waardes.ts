import "server-only";
import { db } from "@/lib/db";

/**
 * Eigen waardedatabase. Elke prijs die we zien (advertentie, veilingresultaat, verkoop, taxatie)
 * wordt een waarneming. De waarde per model en bouwjaar is de spreiding daarvan:
 * laag = 25e percentiel, midden = mediaan, hoog = 75e percentiel.
 * We tonen pas een waarde vanaf MIN_WAARNEMINGEN; liever geen getal dan een verzonnen getal.
 */
export const MIN_WAARNEMINGEN = 5;
const JAREN_MARGE = 2;
const MAANDEN = 24;

export type Soort = "advertentie" | "veiling" | "verkocht" | "taxatie";
export type Waarneming = {
  merk: string;
  model: string;
  jaar: number;
  km?: number | null;
  prijs: number;
  soort: Soort;
  bron?: string | null;
  url?: string | null;
  datum?: string;
  dossier_id?: string | null;
  /** Brandstof zoals in de advertentie; nodig voor het waardemodel van het gratis rapport. */
  brandstof?: string | null;
};

/** Hoofdletters, zonder leestekens: "Nuova 500 L" -> "NUOVA 500 L". */
export const normaal = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, " ")
    .trim();

/**
 * Kernwoorden van een model, voor matching tussen RDW-namen en advertentietitels.
 * "E-klasse" blijft één woord: anders blijft alleen "KLASSE" over en tellen prijzen van de C-, E-, G- en S-klasse voor elkaar mee.
 */
export const kern = (model: string) => {
  const alle = normaal(model).replace(/\b([A-Z]{1,3}) KLASSE\b/g, "$1KLASSE").split(" ").filter(Boolean);
  const w = alle.filter((x) => x.length > 1 || /\d/.test(x));
  // Modellen van één letter (MG B) houden die letter als kernwoord.
  return w.length ? w : alle;
};

export function soortVanBron(bron?: string | null): Soort {
  const b = (bron ?? "").toLowerCase();
  if (/veiling|auction|bring a trailer|bat\b|catawiki|rm sotheby|bonhams|artcurial|collecting cars|broad arrow/.test(b)) return "veiling";
  return "advertentie";
}

export async function bewaarWaarnemingen(rijen: Waarneming[]) {
  const c = db();
  const goed = rijen
    .filter((r) => r.merk && r.model && r.jaar > 1885 && r.prijs > 0)
    .map((r) => ({ ...r, merk: normaal(r.merk), model: normaal(r.model), url: r.url || null }));
  if (!c || !goed.length) return 0;
  // Met url: dubbele overslaan. Zonder url: gewoon toevoegen.
  const metUrl = goed.filter((r) => r.url);
  const zonder = goed.filter((r) => !r.url);
  let n = 0;
  if (metUrl.length) {
    const { error, count } = await c.from("prijs_waarnemingen").upsert(metUrl, { onConflict: "url", ignoreDuplicates: true, count: "exact" });
    if (error) console.error("[waardes] opslaan mislukt", error.message);
    else n += count ?? 0;
  }
  if (zonder.length) {
    const { error, count } = await c.from("prijs_waarnemingen").insert(zonder, { count: "exact" });
    if (error) console.error("[waardes] opslaan mislukt", error.message);
    else n += count ?? 0;
  }
  return n;
}

const pct = (s: number[], p: number) => {
  const i = (s.length - 1) * p;
  const lo = Math.floor(i);
  return Math.round(s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo));
};

export type Waarde = { laag: number; midden: number; hoog: number; waarnemingen: number; vanaf: number; tot: number };

/** Waarde voor merk, model en bouwjaar, of null als er te weinig waarnemingen zijn. */
export async function waardeVoor(merk: string, model: string, jaar?: number, bereik?: { vanaf: number; tot: number }): Promise<Waarde | null> {
  const c = db();
  if (!c || !merk || !model || (!jaar && !bereik)) return null;
  const van = bereik?.vanaf ?? jaar! - JAREN_MARGE;
  const tot = bereik?.tot ?? jaar! + JAREN_MARGE;
  const sinds = new Date();
  sinds.setMonth(sinds.getMonth() - MAANDEN);
  const { data, error } = await c
    .from("prijs_waarnemingen")
    .select("model, prijs, soort")
    .eq("merk", normaal(merk))
    .gte("jaar", van)
    .lte("jaar", tot)
    .gte("datum", sinds.toISOString().slice(0, 10))
    .limit(2000);
  if (error || !data) return null;
  const gezocht = kern(model);
  // Een waarneming hoort erbij als alle kernwoorden van de kortste naam in de langste voorkomen.
  const past = (m: string) => {
    const w = kern(m);
    const [kort, lang] = w.length <= gezocht.length ? [w, gezocht] : [gezocht, w];
    return kort.length > 0 && kort.every((x) => lang.includes(x));
  };
  const prijzen = data.filter((r) => past(r.model)).map((r) => r.prijs as number).sort((a, b) => a - b);
  if (prijzen.length < MIN_WAARNEMINGEN) return null;
  // Afgerond op € 500: ondergrens naar beneden, bovengrens naar boven, zodat we geen schijnprecisie tonen.
  const omlaag = (n: number) => Math.floor(n / 500) * 500;
  const omhoog = (n: number) => Math.ceil(n / 500) * 500;
  const laag = omlaag(pct(prijzen, 0.25));
  const hoog = Math.max(laag + 500, omhoog(pct(prijzen, 0.75)));
  return { laag, midden: Math.round(pct(prijzen, 0.5) / 500) * 500, hoog, waarnemingen: prijzen.length, vanaf: van, tot };
}

export type ModelWaarde = { merk: string; model: string; jaar: number; waarnemingen: number; laag: number; midden: number; hoog: number; laatste: string };

/** Overzicht uit de view waarde_per_model, voor het beheer. */
export async function waardeOverzicht(zoek = ""): Promise<{ rijen: ModelWaarde[]; totaal: number }> {
  const c = db();
  if (!c) return { rijen: [], totaal: 0 };
  let q = c.from("waarde_per_model").select("*").order("waarnemingen", { ascending: false }).limit(200);
  if (zoek) q = q.or(`merk.ilike.%${normaal(zoek)}%,model.ilike.%${normaal(zoek)}%`);
  const [{ data }, { count }] = await Promise.all([q, c.from("prijs_waarnemingen").select("id", { count: "exact", head: true })]);
  return { rijen: (data ?? []) as ModelWaarde[], totaal: count ?? 0 };
}
