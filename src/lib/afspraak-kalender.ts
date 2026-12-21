/**
 * Datums en prijzen voor een taxatie op locatie. Gedeeld door de planner (browser) en de server,
 * zodat de server de prijs altijd zelf opnieuw uitrekent.
 *
 * Prijzen inclusief btw (opgegeven door Bas op 14-12-2026, per voertuig sinds 21-12-2026):
 * - overige werkdagen: de basisprijs van het voertuig (auto/klassieker € 218, camper, vrachtwagen enz. volgens tarieven.ts)
 * - de eerstvolgende twee werkdagen (spoed): basisprijs + € 51
 * - elke zaterdag: basisprijs + € 81
 * Zonder bekende basisprijs geldt € 218 (dus € 269 spoed en € 299 zaterdag).
 * - zondagen en nationale feestdagen: niet te boeken
 * Elk extra voertuig op hetzelfde adres en dezelfde dag krijgt 10% korting.
 */

export const AFSPRAAK_PRIJS = { spoed: 269, zaterdag: 299, standaard: 218 } as const;
export const TOESLAG = { spoed: 51, zaterdag: 81 } as const;
/** Dagprijzen voor een voertuig met deze basisprijs (incl. btw). */
export const dagPrijzen = (basis?: number | null) => {
  const b = basis ?? AFSPRAAK_PRIJS.standaard;
  return { standaard: b, spoed: b + TOESLAG.spoed, zaterdag: b + TOESLAG.zaterdag };
};
export const EXTRA_KORTING = 0.1;
export const MAX_EXTRA = 5;
/** Hoe ver vooruit de klant kan kiezen. */
export const BOEKBAAR_DAGEN = 75;

export type DagSoort = keyof typeof AFSPRAAK_PRIJS | "gesloten";
export type KalenderDag = { datum: string; soort: DagSoort; prijs: number | null; reden?: string };
export type Dagdeel = "ochtend" | "middag";
export const DAGDEEL_NAAM: Record<Dagdeel, string> = { ochtend: "Ochtend (8.00 tot 12.00 uur)", middag: "Middag (12.00 tot 17.00 uur)" };

const iso = (d: Date) => d.toISOString().slice(0, 10);
const utc = (datum: string) => new Date(`${datum}T00:00:00Z`);
const plusDagen = (datum: string, n: number) => {
  const d = utc(datum);
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
};

/** Eerste paasdag (anoniem Gregoriaans algoritme). */
function pasen(jaar: number): string {
  const a = jaar % 19, b = Math.floor(jaar / 100), c = jaar % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const maand = Math.floor((h + l - 7 * m + 114) / 31), dag = ((h + l - 7 * m + 114) % 31) + 1;
  return `${jaar}-${String(maand).padStart(2, "0")}-${String(dag).padStart(2, "0")}`;
}

/** Nationale feestdagen in Nederland (Goede Vrijdag telt niet mee; voeg hem hier toe als dat wel moet). */
export function feestdagen(jaar: number): Map<string, string> {
  const p = pasen(jaar);
  const koningsdag = utc(`${jaar}-04-27`).getUTCDay() === 0 ? `${jaar}-04-26` : `${jaar}-04-27`;
  return new Map([
    [`${jaar}-01-01`, "Nieuwjaarsdag"],
    [p, "Eerste paasdag"],
    [plusDagen(p, 1), "Tweede paasdag"],
    [koningsdag, "Koningsdag"],
    [`${jaar}-05-05`, "Bevrijdingsdag"],
    [plusDagen(p, 39), "Hemelvaartsdag"],
    [plusDagen(p, 49), "Eerste pinksterdag"],
    [plusDagen(p, 50), "Tweede pinksterdag"],
    [`${jaar}-12-25`, "Eerste kerstdag"],
    [`${jaar}-12-26`, "Tweede kerstdag"],
  ]);
}

/** De datum van vandaag in Nederland, als JJJJ-MM-DD. */
export function vandaagInNederland(nu = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam", year: "numeric", month: "2-digit", day: "2-digit" }).format(nu);
}

/** Alle dagen vanaf morgen, met hun prijs. */
export function kalender(vandaag = vandaagInNederland(), aantal = BOEKBAAR_DAGEN, basis?: number | null): KalenderDag[] {
  const P = dagPrijzen(basis);
  const dagen: KalenderDag[] = [];
  const feest = new Map<number, Map<string, string>>();
  let spoed = 0;
  for (let n = 1; n <= aantal; n++) {
    const datum = plusDagen(vandaag, n);
    const jaar = Number(datum.slice(0, 4));
    if (!feest.has(jaar)) feest.set(jaar, feestdagen(jaar));
    const feestdag = feest.get(jaar)!.get(datum);
    const weekdag = utc(datum).getUTCDay();
    if (feestdag) dagen.push({ datum, soort: "gesloten", prijs: null, reden: feestdag });
    else if (weekdag === 0) dagen.push({ datum, soort: "gesloten", prijs: null, reden: "Zondag" });
    else if (weekdag === 6) dagen.push({ datum, soort: "zaterdag", prijs: P.zaterdag });
    else if (spoed < 2) {
      spoed++;
      dagen.push({ datum, soort: "spoed", prijs: P.spoed });
    } else dagen.push({ datum, soort: "standaard", prijs: P.standaard });
  }
  return dagen;
}

/** De dag met prijs, of null als de datum niet (meer) te boeken is. */
export function boekbareDag(datum: string, basis?: number | null, vandaag = vandaagInNederland()): KalenderDag | null {
  const dag = kalender(vandaag, BOEKBAAR_DAGEN, basis).find((d) => d.datum === datum);
  return dag && dag.prijs !== null ? dag : null;
}

const cent = (n: number) => Math.round(n * 100) / 100;

export function prijsExtra(dagprijs: number) {
  return Math.round(dagprijs * (1 - EXTRA_KORTING));
}

export function totaalPrijs(dagprijs: number, extra: number) {
  const perExtra = prijsExtra(dagprijs);
  return { hoofd: dagprijs, perExtra, extra: cent(perExtra * extra), totaal: cent(dagprijs + perExtra * extra) };
}

export const euroPrecies = (n: number) =>
  `€ ${n.toLocaleString("nl-NL", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export function datumVoluit(datum: string) {
  return utc(datum).toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Een datum en tijd in Nederland omgerekend naar een tijdstip (houdt rekening met zomer- en wintertijd). */
export function nederlandseTijd(datum: string, tijd: string): Date {
  const [j, m, d] = datum.split("-").map(Number);
  const [u, min] = tijd.split(":").map(Number);
  const gok = Date.UTC(j, m - 1, d, u, min);
  const verschil = (t: number) => {
    const delen = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Amsterdam", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" })
        .formatToParts(new Date(t))
        .map((p) => [p.type, Number(p.value)]),
    );
    return Date.UTC(delen.year, delen.month - 1, delen.day, delen.hour, delen.minute) - t;
  };
  let t = gok - verschil(gok);
  t = gok - verschil(t);
  return new Date(t);
}
