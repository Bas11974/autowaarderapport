import "server-only";
import { marktwaardeBeschikbaar, vraagMarktwaarde } from "@/lib/autokopen-marktwaarde";
import { GENERATIES, naam, pad, RDW_ZOEK } from "@/lib/modellen";
import { waardeVoor } from "@/lib/waardes";

/**
 * Proef: geeft de Marktwaarde-API van autokopen.nl bruikbare waarden voor de modellen zonder prijsband?
 * Per model een paar kentekens uit de open RDW-data, gespreid over de bouwjaren, met een aangenomen kilometerstand.
 * De uitkomst is een schatting, geen prijswaarneming: we slaan niets op en tonen niets op de site.
 */
const RDW = (process.env.RDW_BASIS || "https://opendata.rdw.nl/resource") + "/m9d7-ebf2.json";
/** Aanvragen per model. De API staat 30 per minuut toe; het scherm wacht tussen twee modellen. */
export const PER_MODEL = 5;

export type ProefAuto = { kenteken: string; naam: string; jaar: number; km: number; waarde: number | null; nauwkeurigheid: number | null; melding?: string };
export type ProefUitkomst = { sleutel: string; model: string; autos: ProefAuto[]; stop?: string };

const zoekVan = (sleutel: string) => {
  const g = GENERATIES.find((x) => pad(x).join("/") === sleutel);
  const z = RDW_ZOEK[sleutel];
  return g && z ? { g, z, vanaf: z.vanaf ?? g.vanaf, tot: z.tot ?? g.tot } : null;
};

/** Auto's en campers zonder prijsband. Motoren kent de API niet. */
export async function modellenZonderBand(): Promise<{ sleutel: string; model: string }[]> {
  const kandidaten = GENERATIES.filter((g) => g.categorie !== "motor").flatMap((g) => {
    const z = zoekVan(pad(g).join("/"));
    return z ? [z] : [];
  });
  const uit = await Promise.all(
    kandidaten.map(async ({ g, vanaf, tot }) => ((await waardeVoor(g.merk, g.model, undefined, { vanaf, tot }).catch(() => null)) ? null : { sleutel: pad(g).join("/"), model: naam(g) })),
  );
  return uit.filter((x) => x !== null);
}

async function rdw(params: Record<string, string>) {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (process.env.RDW_APP_TOKEN) headers["X-App-Token"] = process.env.RDW_APP_TOKEN;
  const res = await fetch(`${RDW}?${new URLSearchParams(params)}`, { headers, cache: "no-store", signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`RDW ${res.status}`);
  return (await res.json()) as Record<string, string>[];
}
const tekst = (s: string) => `'${s.replace(/'/g, "''")}'`;

/** Aangenomen kilometerstand: 12.000 km per jaar, met een grens omdat klassiekers weinig rijden. */
const aangenomenKm = (jaar: number) => Math.min(jaar < 1980 ? 90_000 : 150_000, Math.max(1, new Date().getUTCFullYear() - jaar) * 12_000);

/** Verzekerde auto's van dit model, gelijkmatig gespreid over de bouwjaren. */
export async function kentekensVoor(sleutel: string, aantal = PER_MODEL) {
  const m = zoekVan(sleutel);
  if (!m) return [];
  const merken = (Array.isArray(m.z.merk) ? m.z.merk : [m.z.merk]).map(tekst).join(",");
  const basis = `merk in(${merken}) AND datum_eerste_toelating>='${m.vanaf}0101' AND datum_eerste_toelating<='${m.tot}1231' AND wam_verzekerd='Ja'${m.z.elektrisch ? " AND (aantal_cilinders IS NULL OR aantal_cilinders='0')" : ""}`;
  let naamFilter = m.z.live ? `(${m.z.live})` : "";
  if (!naamFilter) {
    const patroon = new RegExp(m.z.patroon, "i");
    const namen = (await rdw({ $select: "handelsbenaming,count(*) as n", $where: basis, $group: "handelsbenaming", $order: "n DESC", $limit: "3000" }))
      .map((r) => r.handelsbenaming)
      .filter((n) => n && patroon.test(n))
      .slice(0, 25);
    if (!namen.length) return [];
    naamFilter = `handelsbenaming in(${namen.map(tekst).join(",")})`;
  }
  const rijen = await rdw({ $select: "kenteken,handelsbenaming,datum_eerste_toelating", $where: `${basis} AND ${naamFilter}`, $order: "datum_eerste_toelating", $limit: "20000" });
  const n = Math.min(aantal, rijen.length);
  return Array.from({ length: n }, (_, i) => rijen[Math.floor(((i + 0.5) / n) * rijen.length)]).map((r) => {
    const jaar = Number(r.datum_eerste_toelating.slice(0, 4));
    return { kenteken: r.kenteken, naam: r.handelsbenaming, jaar, km: aangenomenKm(jaar) };
  });
}

export async function proefModel(sleutel: string): Promise<ProefUitkomst> {
  const m = zoekVan(sleutel);
  if (!m) return { sleutel, model: sleutel, autos: [], stop: "Onbekend model." };
  const model = naam(m.g);
  if (!marktwaardeBeschikbaar()) return { sleutel, model, autos: [], stop: "AUTOKOPEN_KEY staat niet in Vercel." };
  const autos: ProefAuto[] = [];
  for (const k of await kentekensVoor(sleutel)) {
    const u = await vraagMarktwaarde(k.kenteken, k.km, "Proef-model");
    // Sleutel, limiet of blokkade: niet doorgaan, zodat het gratis rapport de API kan blijven gebruiken.
    if (u.status === "fout") return { sleutel, model, autos, stop: `De API geeft een fout: ${u.reden}` };
    autos.push({
      ...k,
      waarde: u.status === "waarde" ? u.marktwaarde.waarde : null,
      nauwkeurigheid: u.status === "waarde" ? u.marktwaarde.nauwkeurigheid : null,
      melding: u.status === "waarde" ? [u.marktwaarde.voertuig.model ?? "model niet herkend", ...u.marktwaarde.waarschuwingen].join(", ") : u.status === "geen_waarde" ? "te weinig vergelijkbaar aanbod" : "kenteken onbekend",
    });
  }
  return { sleutel, model, autos };
}
