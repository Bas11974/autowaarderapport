import "server-only";
import { db } from "@/lib/db";
import { WAARDEMODEL_ACTIEF } from "@/lib/gratis-rapport";
import { normaal } from "@/lib/waardes";
import { marktwaardeBeschikbaar, vraagMarktwaarde, type Marktwaarde } from "@/lib/autokopen-marktwaarde";

/**
 * Waardemodel voor het gratis rapport (dagwaarde-indicatie).
 *
 * 1. Kies vergelijkbare auto's die te koop staan (vraagprijzen uit prijs_waarnemingen, soort "advertentie"):
 *    zelfde merk en model, bouwjaar ±1, zelfde brandstof, kilometerstand in de buurt, uit de afgelopen DAGEN dagen.
 * 2. Pas bij minimaal MIN_AUTOS auto's geven we een waarde: het 25e tot 75e percentiel van de vraagprijzen.
 * 3. Daar gaat een instelbaar percentage af voor het verschil tussen vraag- en verkoopprijs
 *    (tabel instellingen, sleutel waardemodel_korting_pct; later afgesteld op de taxaties van Christiaan).
 * 4. Eén bandbreedte, afgerond op € 500, met het aantal auto's en de datum.
 * Elke berekening, ook zonder uitkomst, gaat naar de tabel waarde_berekeningen.
 */
export const MIN_AUTOS = 5;
const JAREN = 1;
const DAGEN = 60;
const AFRONDEN = 500;
export const KORTING_STANDAARD = 10;

export type Indicatie = {
  laag: number;
  hoog: number;
  aantal: number; // bij de API: 0 (de API geeft geen aantal)
  datum: string; // yyyy-mm-dd
  kortingPct: number;
  /** Ingevuld als de waarde uit de Marktwaarde-API van autokopen.nl komt. */
  api?: { marktwaarde: number; nauwkeurigheid: 1 | 2 | 3 | 4; label: string; courantheid: number | null };
};

export type Invoer = {
  kenteken?: string;
  merk: string;
  model: string;
  bouwjaar?: number;
  brandstof?: string;
  km: number;
};

/** Brandstof terugbrengen tot een paar vaste waarden, zodat RDW en advertenties op elkaar passen. */
export function brandstofNormaal(b?: string | null): string | null {
  const t = normaal(b ?? "");
  if (!t) return null;
  // De RDW geeft een hybride als twee brandstoffen, bijvoorbeeld "Benzine, Elektriciteit".
  if (/ELEKTR|ELECTR/.test(t) && /BENZINE|DIESEL|PETROL/.test(t)) return "HYBRIDE";
  // Plug-in en gewone hybride kunnen we uit de RDW-gegevens niet onderscheiden, dus samen.
  if (/HYBRID|HYBRIDE|PHEV/.test(t)) return "HYBRIDE";
  if (/ELEKTR|ELECTR|\bEV\b/.test(t)) return "ELEKTRISCH";
  if (/DIESEL/.test(t)) return "DIESEL";
  if (/LPG|AUTOGAS/.test(t)) return "LPG";
  if (/CNG|AARDGAS/.test(t)) return "CNG";
  if (/WATERSTOF|HYDROGEN/.test(t)) return "WATERSTOF";
  if (/BENZINE|PETROL|GASOLINE/.test(t)) return "BENZINE";
  return t;
}

/** Kilometerstand "in de buurt": binnen 30% van de opgegeven stand, maar minstens 20.000 km speling. */
export function kmMarge(km: number) {
  return Math.max(20_000, Math.round(km * 0.3));
}

const kern = (model: string) => normaal(model).split(" ").filter((w) => w.length > 1 || /\d/.test(w));
const pastModel = (gezocht: string[], m: string) => {
  const w = kern(m);
  const [kort, lang] = w.length <= gezocht.length ? [w, gezocht] : [gezocht, w];
  return kort.length > 0 && kort.every((x) => lang.includes(x));
};

const pct = (s: number[], p: number) => {
  const i = (s.length - 1) * p;
  const lo = Math.floor(i);
  return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo);
};
const afgerond = (n: number) => Math.round(n / AFRONDEN) * AFRONDEN;

/** De pure berekening, los van de database, zodat hij te testen is. */
export function bereken(
  invoer: Invoer,
  auto: { model: string; jaar: number; km: number | null; prijs: number; brandstof: string | null }[],
  kortingPct: number,
  datum = new Date().toISOString().slice(0, 10),
): { indicatie: Indicatie | null; aantal: number; p25?: number; p75?: number } {
  if (!invoer.bouwjaar) return { indicatie: null, aantal: 0 };
  const gezocht = kern(invoer.model);
  const brandstof = brandstofNormaal(invoer.brandstof);
  const marge = kmMarge(invoer.km);
  const prijzen = auto
    .filter(
      (a) =>
        Math.abs(a.jaar - invoer.bouwjaar!) <= JAREN &&
        pastModel(gezocht, a.model) &&
        brandstof !== null &&
        brandstofNormaal(a.brandstof) === brandstof &&
        a.km !== null &&
        Math.abs(a.km - invoer.km) <= marge &&
        a.prijs > 0,
    )
    .map((a) => a.prijs)
    .sort((x, y) => x - y);
  if (prijzen.length < MIN_AUTOS) return { indicatie: null, aantal: prijzen.length };
  const p25 = pct(prijzen, 0.25);
  const p75 = pct(prijzen, 0.75);
  const factor = 1 - kortingPct / 100;
  const laag = afgerond(p25 * factor);
  const hoog = Math.max(laag, afgerond(p75 * factor));
  return { indicatie: { laag, hoog, aantal: prijzen.length, datum, kortingPct }, aantal: prijzen.length, p25: Math.round(p25), p75: Math.round(p75) };
}

/**
 * Instellingen voor de waarden die we uit de marktwaarde van autokopen.nl afleiden (tabel instellingen).
 * - band_N: halve breedte van de bandbreedte in het gratis rapport, in procenten, per nauwkeurigheid 1 tot en met 4.
 * - handel: handelswaarde = marktwaarde min dit percentage, zolang autokopen geen inkoop_norm meestuurt.
 * - inruil: inruilprijs = handelswaarde min dit percentage.
 * Het zijn uitgangspunten, af te stellen op de taxaties van Christiaan.
 */
export const AFGELEID_STANDAARD = { band_1: 15, band_2: 12, band_3: 8, band_4: 5, handel: 20, inruil: 5 } as const;
export type Afgeleid = Record<keyof typeof AFGELEID_STANDAARD, number>;

export async function afgeleidInstellingen(): Promise<Afgeleid> {
  const uit: Afgeleid = { ...AFGELEID_STANDAARD };
  const c = db();
  if (!c) return uit;
  const sleutels = Object.keys(AFGELEID_STANDAARD).map((k) => `waardemodel_${k}_pct`);
  const { data } = await c.from("instellingen").select("sleutel, waarde").in("sleutel", sleutels);
  for (const r of (data ?? []) as { sleutel: string; waarde: string }[]) {
    const k = r.sleutel.replace(/^waardemodel_/, "").replace(/_pct$/, "") as keyof Afgeleid;
    const n = Number(r.waarde);
    if (k in uit && Number.isFinite(n) && n >= 0 && n < 100) uit[k] = n;
  }
  return uit;
}

export async function zetAfgeleid(waarden: Partial<Afgeleid>) {
  const c = db();
  if (!c) throw new Error("Geen database");
  const nu = new Date().toISOString();
  const rijen = Object.entries(waarden).map(([k, v]) => ({ sleutel: `waardemodel_${k}_pct`, waarde: String(v), gewijzigd_op: nu }));
  const { error } = await c.from("instellingen").upsert(rijen, { onConflict: "sleutel" });
  if (error) throw new Error(error.message);
}

/** Bandbreedte rond de verkoopprijs (marktwaarde min korting), afgerond op € 500. */
export function band(marktwaarde: number, nauwkeurigheid: 1 | 2 | 3 | 4, korting: number, a: Afgeleid) {
  const midden = marktwaarde * (1 - korting / 100);
  const b = a[`band_${nauwkeurigheid}` as const] / 100;
  const laag = afgerond(midden * (1 - b));
  return { laag, hoog: Math.max(laag, afgerond(midden * (1 + b))) };
}

/** Verkoopadvies-, handels- en inruilprijs voor het online waarderapport, afgerond op € 100. */
export function drieWaarden(marktwaarde: number, inkoopNorm: number | null, korting: number, a: Afgeleid) {
  const r = (n: number) => Math.round(n / 100) * 100;
  const verkoopadvies = r(marktwaarde * (1 - korting / 100));
  const handel = r(inkoopNorm ?? marktwaarde * (1 - a.handel / 100));
  const inruil = r(handel * (1 - a.inruil / 100));
  return { verkoopadvies, handel, inruil, handelUitApi: inkoopNorm !== null };
}

/** Het percentage voor het verschil tussen vraag- en verkoopprijs, in te stellen in het beheer. */
export async function kortingPct(): Promise<number> {
  const c = db();
  if (!c) return KORTING_STANDAARD;
  const { data } = await c.from("instellingen").select("waarde").eq("sleutel", "waardemodel_korting_pct").maybeSingle();
  const n = Number(data?.waarde);
  return Number.isFinite(n) && n >= 0 && n < 100 ? n : KORTING_STANDAARD;
}

export async function zetKortingPct(pctNieuw: number) {
  const c = db();
  if (!c) throw new Error("Geen database");
  const { error } = await c
    .from("instellingen")
    .upsert({ sleutel: "waardemodel_korting_pct", waarde: String(pctNieuw), gewijzigd_op: new Date().toISOString() }, { onConflict: "sleutel" });
  if (error) throw new Error(error.message);
}

/**
 * Berekent de indicatie en slaat de berekening op. Geeft de indicatie terug (of null bij te weinig auto's).
 * Ook als het model nog niet actief is rekenen we mee, zodat we de uitkomsten later kunnen vergelijken met de taxaties.
 */
export async function dagwaardeIndicatie(invoer: Invoer, bron: string): Promise<Indicatie | null> {
  // Eerst de Marktwaarde-API van autokopen.nl, als er een sleutel en een kenteken is.
  // Bij een fout (sleutel, limiet, storing) of een ander merk dan verwacht vallen we terug op het eigen model.
  if (invoer.kenteken && marktwaardeBeschikbaar()) {
    const r = await viaApi(invoer, bron).catch((e) => {
      console.error("[waardemodel] marktwaarde-API", e);
      return "terugval" as const;
    });
    if (r !== "terugval") return r;
  }
  return eigenModel(invoer, bron);
}

const zelfdeMerk = (a: string, b: string) => {
  const x = normaal(a).split(" ")[0];
  const y = normaal(b).split(" ")[0];
  return Boolean(x) && Boolean(y) && (x === y || x.startsWith(y) || y.startsWith(x));
};

/** Een antwoord van vandaag voor hetzelfde kenteken en dezelfde stand hergebruiken, zoals autokopen vraagt. */
async function uitCache(kenteken: string, km: number) {
  const c = db();
  if (!c) return null;
  const sinds = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { data, error } = await c
    .from("waarde_berekeningen")
    .select("api_status, marktwaarde, nauwkeurigheid, courantheid, waarschuwingen, merk")
    .eq("kenteken", kenteken)
    .eq("km", km)
    .eq("methode", "autokopen_api")
    .in("api_status", ["waarde", "geen_waarde"])
    .gte("berekend_op", sinds)
    .order("berekend_op", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error || !data) return null;
  return data as { api_status: string; marktwaarde: number | null; nauwkeurigheid: number | null; courantheid: number | null; waarschuwingen: string[] | null; merk: string };
}

async function viaApi(invoer: Invoer, bron: string): Promise<Indicatie | null | "terugval"> {
  const kenteken = normaal(invoer.kenteken!).replace(/[^A-Z0-9]/g, "");
  const [korting, cache, afg] = await Promise.all([kortingPct(), uitCache(kenteken, invoer.km), afgeleidInstellingen()]);
  const vandaag = new Date().toISOString().slice(0, 10);
  let mw: Marktwaarde | null = null;
  let status: string;
  let waarschuwingen: string[] = [];
  if (cache) {
    status = cache.api_status;
    waarschuwingen = cache.waarschuwingen ?? [];
    if (status === "waarde" && cache.marktwaarde && cache.nauwkeurigheid) {
      const n = cache.nauwkeurigheid as 1 | 2 | 3 | 4;
      mw = {
        waarde: cache.marktwaarde,
        nauwkeurigheid: n,
        label: ["", "Indicatief", "Redelijk nauwkeurig", "Nauwkeurig", "Zeer nauwkeurig"][n],
        courantheid: cache.courantheid,
        inkoopNorm: null,
        voertuig: { merk: cache.merk, model: null, bouwjaar: invoer.bouwjaar ?? 0, brandstof: null, modelHerkend: true },
        waarschuwingen,
      };
    }
  } else {
    const u = await vraagMarktwaarde(kenteken, invoer.km, bron === "gratis_rapport" ? "Gratis-rapport" : "Wachtrij-RDW");
    if (u.status === "fout") {
      console.error("[waardemodel] marktwaarde-API fout", u.reden);
      await bewaar({ invoer, kenteken, korting, bron, status: "fout", waarschuwingen: [u.reden] });
      return "terugval";
    }
    status = u.status;
    if (u.status === "waarde") {
      // Controleer het voertuig tegen onze eigen gegevens: een tikfout kan een andere bestaande auto zijn.
      if (!zelfdeMerk(u.marktwaarde.voertuig.merk, invoer.merk)) {
        await bewaar({ invoer, kenteken, korting, bron, status: "ander_merk", waarschuwingen: [`API: ${u.marktwaarde.voertuig.merk}`] });
        return "terugval";
      }
      mw = u.marktwaarde;
      waarschuwingen = mw.waarschuwingen;
    } else if (u.status === "geen_waarde") {
      waarschuwingen = u.waarschuwingen;
    } else {
      // 404: niet bekend bij de RDW of geen auto. Dan heeft ons eigen model ook niets.
      await bewaar({ invoer, kenteken, korting, bron, status, waarschuwingen });
      return null;
    }
  }
  let indicatie: Indicatie | null = null;
  if (mw) {
    const { laag, hoog } = band(mw.waarde, mw.nauwkeurigheid, korting, afg);
    indicatie = {
      laag,
      hoog,
      aantal: 0,
      datum: vandaag,
      kortingPct: korting,
      api: { marktwaarde: mw.waarde, nauwkeurigheid: mw.nauwkeurigheid, label: mw.label, courantheid: mw.courantheid },
    };
  }
  await bewaar({ invoer, kenteken, korting, bron, status, waarschuwingen, mw, indicatie });
  return indicatie;
}

async function bewaar(a: {
  invoer: Invoer;
  kenteken: string;
  korting: number;
  bron: string;
  status: string;
  waarschuwingen: string[];
  mw?: Marktwaarde | null;
  indicatie?: Indicatie | null;
}) {
  const c = db();
  if (!c) return;
  const { error } = await c.from("waarde_berekeningen").insert({
    kenteken: a.kenteken,
    merk: normaal(a.invoer.merk),
    model: normaal(a.invoer.model),
    bouwjaar: a.invoer.bouwjaar ?? null,
    brandstof: brandstofNormaal(a.invoer.brandstof),
    km: a.invoer.km,
    aantal: 0,
    korting_pct: a.korting,
    laag: a.indicatie?.laag ?? null,
    hoog: a.indicatie?.hoog ?? null,
    model_actief: WAARDEMODEL_ACTIEF,
    bron: a.bron,
    methode: "autokopen_api",
    marktwaarde: a.mw?.waarde ?? null,
    nauwkeurigheid: a.mw?.nauwkeurigheid ?? null,
    courantheid: a.mw?.courantheid ?? null,
    waarschuwingen: a.waarschuwingen,
    api_status: a.status,
  });
  if (error) console.error("[waardemodel] API-berekening opslaan mislukt (draai supabase/012_marktwaarde_api.sql)", error.message);
}

async function eigenModel(invoer: Invoer, bron: string): Promise<Indicatie | null> {
  const c = db();
  if (!c || !invoer.merk || !invoer.model || !invoer.bouwjaar) return null;
  const sinds = new Date();
  sinds.setDate(sinds.getDate() - DAGEN);
  const [{ data, error }, korting] = await Promise.all([
    c
      .from("prijs_waarnemingen")
      .select("model, jaar, km, prijs, brandstof")
      .eq("merk", normaal(invoer.merk))
      .eq("soort", "advertentie")
      .gte("jaar", invoer.bouwjaar - JAREN)
      .lte("jaar", invoer.bouwjaar + JAREN)
      .gte("datum", sinds.toISOString().slice(0, 10))
      .limit(5000),
    kortingPct(),
  ]);
  if (error) {
    console.error("[waardemodel] ophalen mislukt", error.message);
    return null;
  }
  const r = bereken(invoer, (data ?? []) as Parameters<typeof bereken>[1], korting);
  const { error: fout } = await c.from("waarde_berekeningen").insert({
    kenteken: invoer.kenteken || null,
    merk: normaal(invoer.merk),
    model: normaal(invoer.model),
    bouwjaar: invoer.bouwjaar,
    brandstof: brandstofNormaal(invoer.brandstof),
    km: invoer.km,
    aantal: r.aantal,
    p25: r.p25 ?? null,
    p75: r.p75 ?? null,
    korting_pct: korting,
    laag: r.indicatie?.laag ?? null,
    hoog: r.indicatie?.hoog ?? null,
    model_actief: WAARDEMODEL_ACTIEF,
    bron,
  });
  if (fout) console.error("[waardemodel] berekening opslaan mislukt", fout.message);
  return r.indicatie;
}

export type Berekening = {
  berekend_op: string;
  kenteken: string | null;
  merk: string;
  model: string;
  bouwjaar: number | null;
  brandstof: string | null;
  km: number | null;
  aantal: number;
  laag: number | null;
  hoog: number | null;
  korting_pct: number;
  model_actief: boolean;
  methode?: string;
  marktwaarde?: number | null;
  nauwkeurigheid?: number | null;
  api_status?: string | null;
};

/** De laatste berekeningen, voor het beheer. */
export async function laatsteBerekeningen(n = 25): Promise<Berekening[]> {
  const c = db();
  if (!c) return [];
  const velden = "berekend_op, kenteken, merk, model, bouwjaar, brandstof, km, aantal, laag, hoog, korting_pct, model_actief";
  let { data, error }: { data: unknown[] | null; error: unknown } = await c
    .from("waarde_berekeningen")
    .select(`${velden}, methode, marktwaarde, nauwkeurigheid, api_status`)
    .order("berekend_op", { ascending: false })
    .limit(n);
  if (error) {
    // Kolommen van 012 nog niet aangemaakt.
    ({ data, error } = await c.from("waarde_berekeningen").select(velden).order("berekend_op", { ascending: false }).limit(n));
  }
  if (error) return [];
  return (data ?? []) as Berekening[];
}
