import "server-only";
import { after } from "next/server";
import { vraagAutotelex } from "@/lib/autotelex";
import { bewaarVoertuig, voertuigUitEigenData } from "@/lib/opslag";
import {
  kentekenMetStreepjes,
  normaliseerKenteken,
  type Tellerstand,
  type Vehicle,
} from "./vehicle";

/**
 * RDW Open Data (Socrata).
 * - m9d7-ebf2: Gekentekende voertuigen
 * - 8ys7-d773: Gekentekende voertuigen brandstof
 * Een app-token (RDW_APP_TOKEN) is optioneel en verhoogt de limieten.
 */
const BASE = process.env.RDW_BASIS || "https://opendata.rdw.nl/resource";

type RdwVoertuig = Record<string, string | undefined>;

async function rdwGet(dataset: string, kenteken: string): Promise<RdwVoertuig[]> {
  const url = `${BASE}/${dataset}.json?kenteken=${encodeURIComponent(kenteken)}`;
  const headers: Record<string, string> = { Accept: "application/json" };
  if (process.env.RDW_APP_TOKEN) headers["X-App-Token"] = process.env.RDW_APP_TOKEN;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000), cache: "no-store" });
  if (!res.ok) throw new Error(`RDW ${dataset} gaf status ${res.status}`);
  return (await res.json()) as RdwVoertuig[];
}

function rdwDatum(v?: string): string | undefined {
  if (!v) return undefined;
  // Velden komen als 20120315 of als ISO-tijdstempel (de *_dt-varianten).
  if (/^\d{8}$/.test(v)) return `${v.slice(0, 4)}-${v.slice(4, 6)}-${v.slice(6, 8)}`;
  const d = new Date(v);
  return isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

function getal(v?: string): number | undefined {
  if (v === undefined || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

/** Zinsnotatie voor omschrijvingen: "Niet geregistreerd", "Gesloten opbouw". Afkortingen als MPV en LPG blijven staan. */
export function zin(s?: string): string | undefined {
  if (!s) return undefined;
  const t = s.trim();
  if (/^[A-Z0-9]{2,4}$/.test(t)) return t;
  const l = t.toLowerCase();
  return l.charAt(0).toUpperCase() + l.slice(1);
}

function hoofdletter(s?: string): string | undefined {
  if (!s) return undefined;
  return s
    .toLowerCase()
    .replace(/(^|[\s-])([a-zà-ÿ])/g, (_m, p, c) => p + c.toUpperCase());
}

/** Korte uitleg bij de codes uit RDW-dataset jqs4-4kvw (Tellerstandoordeel Trend Toelichting). */
const TELLER_UITLEG: Record<string, string> = {
  "00": "De geregistreerde tellerstanden lopen steeds op.",
  "01": "De teller telt niet tot 999.999 of is na de maximale stand teruggesprongen naar nul. De RDW geeft daarom geen oordeel.",
  "02": "De teller is vervangen of gerepareerd. De RDW geeft daarom geen oordeel.",
  "03": "De geregistreerde tellerstanden lopen steeds op.",
  "04": "Er is een stand geregistreerd die lager is dan de stand daarvoor. De teller kan zijn teruggedraaid of er is een typfout gemaakt.",
  "05": "De auto is buiten Nederland geregistreerd geweest of heeft een ander kenteken gekregen. De RDW geeft daarom geen oordeel.",
  "06": "Er zijn minder dan twee tellerstanden geregistreerd. De RDW geeft daarom geen oordeel.",
  "07": "Stichting NAP beoordeelde de tellerstand eerder als onlogisch. De RDW geeft daarom geen oordeel over de hele reeks.",
  NG: "Er zijn geen tellerstanden geregistreerd.",
};

function tellerstandVan(v: RdwVoertuig): Tellerstand | undefined {
  if (!v.tellerstandoordeel) return undefined;
  const code = v.code_toelichting_tellerstandoordeel;
  return { oordeel: v.tellerstandoordeel, code, toelichting: code ? TELLER_UITLEG[code] : undefined, jaar: getal(v.jaar_laatste_registratie_tellerstand) };
}

/** Alleen het tellerstandoordeel, voor dossiers waarvan we eerder alleen merk, model en bouwjaar bewaarden. */
export async function haalTellerstand(kenteken: string): Promise<Tellerstand | null> {
  const k = normaliseerKenteken(kenteken);
  if (TESTVOERTUIGEN[k]) return TESTVOERTUIGEN[k].tellerstand ?? null;
  try {
    const [v] = await rdwGet("m9d7-ebf2", k);
    return v ? (tellerstandVan(v) ?? null) : null;
  } catch (e) {
    console.error("[rdw] tellerstand opvragen mislukt", k, e instanceof Error ? e.message : e);
    return null;
  }
}

/** Openbare RDW-pagina met het tellerstandoordeel van dit kenteken. */
export const rdwOviUrl = (kenteken: string) => `https://ovi.rdw.nl/?kenteken=${encodeURIComponent(normaliseerKenteken(kenteken))}`;

export type RdwResultaat =
  | { status: "gevonden"; vehicle: Vehicle }
  | { status: "niet_gevonden" }
  | { status: "fout"; melding: string };

export async function zoekKenteken(input: string): Promise<RdwResultaat> {
  const kenteken = normaliseerKenteken(input);
  if (process.env.RDW_MOCK === "1") return mockVoertuig(kenteken);
  const test = TESTVOERTUIGEN[kenteken];
  if (test) return { status: "gevonden", vehicle: { ...test, kenteken, kentekenWeergave: kentekenMetStreepjes(kenteken), bron: "rdw" } };
  try {
    const [voertuigen, brandstoffen] = await Promise.all([
      rdwGet("m9d7-ebf2", kenteken),
      rdwGet("8ys7-d773", kenteken).catch(() => [] as RdwVoertuig[]),
    ]);
    const v = voertuigen[0];
    if (!v) return { status: "niet_gevonden" };

    const brandstof = brandstoffen
      .map((b) => zin(b.brandstof_omschrijving))
      .filter(Boolean)
      .join(" / ");
    const vermogen = brandstoffen
      .map((b) => getal(b.nettomaximumvermogen))
      .find((x) => x !== undefined);

    const eersteToelating = rdwDatum(v.datum_eerste_toelating);
    const eersteNL = rdwDatum(v.datum_eerste_tenaamstelling_in_nederland);

    const vehicle: Vehicle = {
      kenteken,
      kentekenWeergave: kentekenMetStreepjes(kenteken),
      bron: "rdw",
      voertuigsoort: v.voertuigsoort,
      europeseCategorie: v.europese_voertuigcategorie,
      merk: hoofdletter(v.merk) ?? "Onbekend",
      model: hoofdletter(v.handelsbenaming) ?? "",
      inrichting: zin(v.inrichting),
      brandstof: brandstof || undefined,
      kleur: zin(v.eerste_kleur),
      bouwjaar: eersteToelating ? Number(eersteToelating.slice(0, 4)) : undefined,
      datumEersteToelating: eersteToelating,
      datumEersteTenaamstellingNL: eersteNL,
      catalogusprijs: getal(v.catalogusprijs),
      vervaldatumApk: rdwDatum(v.vervaldatum_apk),
      cilinderinhoud: getal(v.cilinderinhoud),
      vermogenKw: vermogen,
      aantalZitplaatsen: getal(v.aantal_zitplaatsen),
      geimporteerd:
        eersteToelating && eersteNL ? eersteNL.slice(0, 7) > eersteToelating.slice(0, 7) : undefined,
      tellerstand: tellerstandVan(v),
    };
    // Bewaren voor als de RDW later onbereikbaar is. Wachten hoeft niet: mislukt het, dan merkt de klant niets.
    try {
      after(() => bewaarVoertuig(kenteken, vehicle).catch(() => {}));
    } catch {
      void bewaarVoertuig(kenteken, vehicle).catch(() => {});
    }
    return { status: "gevonden", vehicle };
  } catch (e) {
    console.error("[rdw] opvragen mislukt", kenteken, e instanceof Error ? `${e.name}: ${e.message} ${String((e as { cause?: unknown }).cause ?? "")}` : e);
    // Reserve 1: eerder opgevraagde gegevens uit onze eigen database.
    const eigen = await voertuigUitEigenData(kenteken).catch(() => null);
    if (eigen?.gegevens) {
      console.info("[rdw] onbereikbaar, gegevens uit eigen database van", eigen.opgehaald_op.slice(0, 10));
      return { status: "gevonden", vehicle: eigen.gegevens as Vehicle };
    }
    // Reserve 2: Autotelex, als die koppeling is ingesteld.
    const at = await vraagAutotelex(kenteken);
    if (at?.merk) {
      console.info("[rdw] onbereikbaar, gegevens via Autotelex");
      return {
        status: "gevonden",
        vehicle: {
          kenteken,
          kentekenWeergave: kentekenMetStreepjes(kenteken),
          bron: "rdw",
          merk: at.merk,
          model: [at.model, at.uitvoering].filter(Boolean).join(" "),
          inrichting: at.carrosserie,
          brandstof: at.brandstof,
          kleur: at.kleur,
          bouwjaar: at.bouwjaar ?? (at.datumEersteToelating ? Number(at.datumEersteToelating.slice(0, 4)) : undefined),
          datumEersteToelating: at.datumEersteToelating,
          catalogusprijs: at.nieuwprijs,
          vervaldatumApk: at.apkTot,
        },
      };
    }
    return {
      status: "fout",
      melding: e instanceof Error ? e.message : "Onbekende fout bij de RDW",
    };
  }
}

/**
 * Testkentekens die altijd werken, ook als de RDW onbereikbaar is. Echte Nederlandse kentekens
 * bevatten geen klinkers, dus deze kunnen nooit met een echte auto samenvallen.
 */
type TestVoertuig = Omit<Vehicle, "kenteken" | "kentekenWeergave" | "bron">;
const TESTVOERTUIGEN: Record<string, TestVoertuig> = {
  TEST01: {
    voertuigsoort: "Personenauto", merk: "Porsche", model: "911 Carrera 3.2 (testauto)", inrichting: "Coupe", brandstof: "Benzine", kleur: "Rood",
    bouwjaar: 1987, datumEersteToelating: "1987-05-14", datumEersteTenaamstellingNL: "2015-03-02", cilinderinhoud: 3164, vermogenKw: 152, aantalZitplaatsen: 4, geimporteerd: true,
    tellerstand: { oordeel: "Geen oordeel", code: "05", toelichting: TELLER_UITLEG["05"], jaar: 2025 },
  },
  TEST02: {
    voertuigsoort: "Personenauto", merk: "Volvo", model: "240 GL Estate (testauto)", inrichting: "Stationwagen", brandstof: "Benzine", kleur: "Blauw",
    bouwjaar: 1990, datumEersteToelating: "1990-02-20", datumEersteTenaamstellingNL: "1990-02-20", cilinderinhoud: 2316, vermogenKw: 85, aantalZitplaatsen: 5, geimporteerd: false,
    tellerstand: { oordeel: "Logisch", code: "00", toelichting: TELLER_UITLEG["00"], jaar: 2025 },
  },
  TEST03: {
    voertuigsoort: "Personenauto", merk: "Tesla", model: "Model 3 Long Range (testauto)", inrichting: "Sedan", brandstof: "Elektriciteit", kleur: "Wit",
    bouwjaar: 2021, datumEersteToelating: "2021-03-18", datumEersteTenaamstellingNL: "2021-03-18", catalogusprijs: 56990, vermogenKw: 324, aantalZitplaatsen: 5, geimporteerd: false,
    tellerstand: { oordeel: "Onlogisch", code: "04", toelichting: TELLER_UITLEG["04"], jaar: 2026 },
  },
};

/** Alleen voor lokaal testen zonder internettoegang tot de RDW (RDW_MOCK=1). */
function mockVoertuig(kenteken: string): RdwResultaat {
  if (kenteken === "000000") return { status: "niet_gevonden" };
  return {
    status: "gevonden",
    vehicle: {
      kenteken,
      kentekenWeergave: kentekenMetStreepjes(kenteken),
      bron: "rdw",
      voertuigsoort: "Personenauto",
      merk: "Porsche",
      model: "911 Carrera",
      inrichting: "Coupe",
      brandstof: "Benzine",
      kleur: "Rood",
      bouwjaar: 1988,
      datumEersteToelating: "1988-04-12",
      datumEersteTenaamstellingNL: "2014-06-03",
      catalogusprijs: undefined,
      vervaldatumApk: "2027-04-11",
      cilinderinhoud: 3164,
      vermogenKw: 170,
      aantalZitplaatsen: 4,
      geimporteerd: true,
    },
  };
}

