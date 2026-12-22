import "server-only";
import { db } from "@/lib/db";

/**
 * Gebruikers van het beheer en hun rechten.
 * Adressen in de omgevingsvariabele BEHEER_EMAILS zijn altijd beheerder met alle rechten,
 * zodat niemand zichzelf kan buitensluiten. Overige gebruikers staan in de tabel beheer_gebruikers.
 */

export const RECHTEN = {
  aanvragen: "Aanvragen en afspraken bekijken en inplannen",
  contacten: "Contacten bekijken",
  rapporten: "Waarderapporten beoordelen en ondertekenen",
  meldingen: "E-mail ontvangen bij een nieuw afspraakverzoek of ingediend waarderapport",
  emails: "E-mailsjablonen wijzigen",
  instellingen: "Waardedatabase, informatiepagina's, reviews en professionals",
  gebruikers: "Gebruikers en rechten beheren",
} as const;
export type Recht = keyof typeof RECHTEN;
export const ALLE_RECHTEN = Object.keys(RECHTEN) as Recht[];

export const ROLLEN: Record<string, { naam: string; rechten: Recht[] }> = {
  beheerder: { naam: "Beheerder", rechten: ALLE_RECHTEN },
  planner: { naam: "Planner", rechten: ["aanvragen", "contacten", "meldingen"] },
  taxateur: { naam: "Taxateur", rechten: ["aanvragen", "contacten", "rapporten"] },
  eigen: { naam: "Eigen samenstelling", rechten: [] },
};

export type Gebruiker = {
  email: string;
  /** Tweede adres: krijgt dezelfde inloglinks en meldingen. */
  extra_email?: string | null;
  naam: string;
  rol: string;
  rechten: Recht[];
  actief: boolean;
  aangemaakt_op?: string;
  vast?: boolean; // uit BEHEER_EMAILS, niet te wijzigen in het beheer
};

export function vasteBeheerders(): string[] {
  return (process.env.BEHEER_EMAILS ?? "bas.oude.luttikhuis@gmail.com,info@autowaarderapport.nl")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

const g = globalThis as unknown as { __awrGebruikers?: Map<string, Gebruiker> };
const mem = () => (g.__awrGebruikers ??= new Map());

async function opgeslagen(): Promise<Gebruiker[]> {
  const c = db();
  if (!c) return [...mem().values()];
  const { data, error } = await c.from("beheer_gebruikers").select("*").order("naam");
  if (error) return []; // tabel bestaat nog niet: alleen de vaste beheerders
  return (data ?? []).map((r) => ({ ...r, rechten: (r.rechten ?? []).filter((x: string) => x in RECHTEN) }));
}

export async function alleGebruikers(): Promise<Gebruiker[]> {
  const lijst = await opgeslagen();
  const vast = vasteBeheerders()
    .filter((e) => !lijst.some((g) => g.email === e))
    .map((email) => ({ email, naam: email, rol: "beheerder", rechten: ALLE_RECHTEN, actief: true, vast: true }));
  return [
    ...vast,
    ...lijst.map((x) => (vasteBeheerders().includes(x.email) ? { ...x, rol: "beheerder", rechten: ALLE_RECHTEN, actief: true, vast: true } : x)),
  ];
}

export async function gebruikerOpEmail(email: string | null | undefined): Promise<Gebruiker | null> {
  if (!email) return null;
  const e = email.trim().toLowerCase();
  const lijst = await alleGebruikers();
  const gev = lijst.find((x) => x.email === e);
  return gev && gev.actief ? gev : null;
}

/** Alle adressen waarop een gebruiker mail krijgt. */
export const adressenVan = (g: Pick<Gebruiker, "email" | "extra_email">) => [...new Set([g.email, g.extra_email].filter((e): e is string => !!e))];

/** Zoekt op het hoofdadres of het tweede adres, bijvoorbeeld bij het aanvragen van een inloglink. */
export async function gebruikerOpAdres(adres: string): Promise<Gebruiker | null> {
  const e = adres.trim().toLowerCase();
  const direct = await gebruikerOpEmail(e);
  return direct ?? (await alleGebruikers()).find((x) => x.actief && x.extra_email === e) ?? null;
}

/** Is dit adres vrij als tweede adres van deze gebruiker? */
export async function adresVrij(adres: string, eigenaar: string) {
  return !(await alleGebruikers()).some((x) => x.email === adres || (x.email !== eigenaar && x.extra_email === adres));
}

export async function bewaarGebruiker(x: Omit<Gebruiker, "vast" | "aangemaakt_op">) {
  const rij = { ...x, email: x.email.trim().toLowerCase() };
  const c = db();
  if (!c) return void mem().set(rij.email, { ...mem().get(rij.email), ...rij, aangemaakt_op: new Date().toISOString() });
  const { error } = await c.from("beheer_gebruikers").upsert(rij);
  if (error) throw new Error(error.message);
}

export async function verwijderGebruiker(email: string) {
  const c = db();
  if (!c) return void mem().delete(email);
  const { error } = await c.from("beheer_gebruikers").delete().eq("email", email);
  if (error) throw new Error(error.message);
}

/** Wie krijgt een melding bij een nieuw afspraakverzoek of, met recht "rapporten", bij een ingediend waarderapport. */
export async function meldingOntvangers(ook?: Recht): Promise<string[]> {
  return (await alleGebruikers()).filter((x) => x.actief && x.rechten.includes("meldingen") && (!ook || x.rechten.includes(ook))).flatMap(adressenVan);
}
