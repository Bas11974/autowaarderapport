import "server-only";

/**
 * Koppeling met de Autotelex Vehicledata API (OAuth 2.0 client credentials).
 * Werkt alleen als AUTOTELEX_CLIENT_ID en AUTOTELEX_CLIENT_SECRET in Vercel staan.
 * Gebruik: reserve als de RDW onbereikbaar is, en historie en waarden voor de taxateur.
 */

const TOKEN_URL = "https://mijn.autotelex.nl/connect/token";
const API_URL = "https://vehicledataapi.autotelexpro.nl/api/GetVehicledata";

export type AutotelexGegevens = {
  merk?: string;
  model?: string;
  uitvoering?: string;
  bouwjaar?: number;
  datumEersteToelating?: string;
  brandstof?: string;
  carrosserie?: string;
  kleur?: string;
  apkTot?: string;
  nieuwprijs?: number;
  consumentenprijs?: number;
  inruilbod?: number;
  verwachteVerkoopprijs?: number;
  restwaarden: { naam: string; waarde: number }[];
  tellerstand?: { oordeel?: string; toelichting?: string; registraties: { datum: string; km: number }[] };
  eigenaren: { datum: string; type?: string; dagen?: string; info?: string }[];
  opgehaaldOp: string;
};

export const autotelexBeschikbaar = () => !!(process.env.AUTOTELEX_CLIENT_ID && process.env.AUTOTELEX_CLIENT_SECRET);

let token: { waarde: string; tot: number } | null = null;

async function haalToken(): Promise<string> {
  if (token && token.tot > Date.now() + 30_000) return token.waarde;
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: process.env.AUTOTELEX_CLIENT_ID!,
      client_secret: process.env.AUTOTELEX_CLIENT_SECRET!,
    }),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  const data = (await res.json()) as { access_token: string; expires_in?: number };
  token = { waarde: data.access_token, tot: Date.now() + (data.expires_in ?? 600) * 1000 };
  return token.waarde;
}

// De API kent alleen optionele velden; we lezen voorzichtig.
type Los = Record<string, unknown>;
const obj = (x: unknown): Los => (x && typeof x === "object" ? (x as Los) : {});
const str = (x: unknown) => (typeof x === "string" && x.trim() ? x.trim() : undefined);
const num = (x: unknown) => (typeof x === "number" && Number.isFinite(x) && x > 0 ? x : undefined);
const datum = (x: unknown) => (typeof x === "string" && /^\d{4}-\d{2}-\d{2}/.test(x) && !x.startsWith("0001") ? x.slice(0, 10) : undefined);

export function leesAutotelex(ruw: unknown): AutotelexGegevens {
  const v = obj(ruw);
  const basis = obj(v.basisGegevens);
  const mmt = obj(basis.mmt);
  const rdw = obj(v.uitgebreideGegevens);
  const vars = obj(v.voertuigVariabelen);
  const header = obj(v.headerBerekening);
  const teller = obj(v.rdwMileageVerdict);
  const eig = obj(v.eigenaarHistorieRDWGegevens);
  const waarde = obj(v.waardeGegevens);
  return {
    merk: str(mmt.brand),
    model: str(mmt.model),
    uitvoering: str(mmt.type),
    bouwjaar: num(basis.bouwjaar),
    datumEersteToelating: datum(vars.datumEersteToelating) ?? datum(rdw.rdwDatumEersteToelatingNationaal),
    brandstof: str(basis.brandstof),
    carrosserie: str(basis.koetswerk),
    kleur: str(rdw.kleur) ?? str(basis.vehicleExteriorColor),
    apkTot: datum(rdw.rdwDatumVervalAPK),
    nieuwprijs: num(header.nieuwprijsAutotelex) ?? num(basis.nieuwPrijs) ?? num(header.nieuwprijsRDW),
    consumentenprijs: num(header.consumentenprijsInclOpties) ?? num(header.consumentenprijs),
    inruilbod: num(vars.inruilBod) ?? num(obj(vars.dmsData).dmsTradeInPrice),
    verwachteVerkoopprijs: num(obj(vars.dmsData).dmsExpectedSellPrice),
    restwaarden: (Array.isArray(waarde.restwaarden) ? waarde.restwaarden : [])
      .map((r) => ({ naam: str(obj(r).naam) ?? "", waarde: num(obj(r).waarde) ?? 0 }))
      .filter((r) => r.naam && r.waarde),
    tellerstand: Object.keys(teller).length
      ? {
          oordeel: str(teller.rdwVerdict),
          toelichting: str(teller.rdwVerdictAdditionalInfo),
          registraties: (Array.isArray(teller.registrations) ? teller.registrations : [])
            .map((r) => ({ datum: datum(obj(r).date) ?? "", km: num(obj(r).mileage) ?? 0 }))
            .filter((r) => r.datum),
        }
      : undefined,
    eigenaren: (Array.isArray(eig.rdwVoertuigData) ? eig.rdwVoertuigData : [])
      .map((e) => ({ datum: datum(obj(e).datum) ?? "", type: str(obj(e).typeEigenaar), dagen: str(obj(e).aantalDagen), info: str(obj(e).extraInfo) }))
      .filter((e) => e.datum),
    opgehaaldOp: new Date().toISOString(),
  };
}

export async function vraagAutotelex(kenteken: string, kilometerstand?: number): Promise<AutotelexGegevens | null> {
  if (!autotelexBeschikbaar()) return null;
  try {
    const url = new URL(API_URL);
    url.searchParams.set("licenseplate", kenteken.replace(/[^A-Za-z0-9]/g, "").toUpperCase());
    if (kilometerstand) url.searchParams.set("mileage", String(kilometerstand));
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${await haalToken()}`, Accept: "application/json", "Accept-Language": "nl-NL,nl;q=0.9" },
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (res.status === 401) token = null;
    if (!res.ok) {
      console.error("[autotelex] opvragen mislukt", res.status);
      return null;
    }
    return leesAutotelex(await res.json());
  } catch (e) {
    console.error("[autotelex] fout", e instanceof Error ? e.message : e);
    return null;
  }
}
