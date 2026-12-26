import "server-only";
import { db } from "@/lib/db";
import { alleGebruikers } from "@/lib/gebruikers";
import { FASEN, type AanvraagSoort, type Fase } from "@/lib/fasen";
export { FASEN, NAAR_STATUS, type AanvraagSoort, type Fase } from "@/lib/fasen";
import { adresTekst, alleAfspraken, autoVan, locatieVan, type Afspraak, type AfspraakStatus } from "@/lib/afspraken";
import { alleAanbrengers, alleDossiers, alleVerzoeken, type Dossier, type DossierStatus, type Verzoek, type VerzoekStatus } from "@/lib/opslag";
import { wachtOpBetaling } from "@/lib/moneybird";
import { adresVan, naamVan, PRODUCT_NAAM } from "@/lib/vragenlijst";

/**
 * Eén overzicht van alle aanvragen die werk vragen (taxaties op locatie, waarderapporten en
 * aanvragen via het portaal), met een gezamenlijke fase voor de lijst en het kanbanbord.
 */

export type AanvraagRij = {
  sleutel: string; // soort:id
  soort: AanvraagSoort;
  id: string;
  soortNaam: string;
  status: string;
  fase: Fase;
  naam: string;
  email: string;
  telefoon: string;
  voertuig: string;
  plaats: string;
  voertuigen: number;
  planning: string; // leesbare datum en tijd
  planningSort: string;
  eigenaar: string;
  bedrag: number | null;
  betaald: boolean;
  kanaal: string;
  verwijderd_op: string | null;
  verwijderd_door: string | null;
  aangemaakt_op: string;
  href: string;
  aandacht: boolean; // vraagt actie van ons en ligt er al langer dan een werkdag
};

const AFSPRAAK_FASE: Record<AfspraakStatus, Fase> = { open: "wacht", aangevraagd: "plannen", bevestigd: "ingepland", uitgevoerd: "afgerond", geannuleerd: "geannuleerd" };
const DOSSIER_FASE: Record<DossierStatus, Fase> = { open: "wacht", meer_info: "wacht", ingediend: "beoordelen", goedgekeurd: "verstuurd", geannuleerd: "geannuleerd" };
const VERZOEK_FASE: Record<VerzoekStatus, Fase> = { verstuurd: "wacht", geopend: "wacht", geboekt: "plannen", uitgevoerd: "afgerond", geannuleerd: "geannuleerd" };


const DAG = 86_400_000;
/** Zo lang blijft een verstuurd rapport op het bord staan; daarna valt het onder "Afgerond". */
const DAGEN_VERSTUURD = 30;

/** Ondertekend is pas verstuurd als er is betaald; tot die tijd wachten we op de klant. */
function faseVanDossier(d: Dossier): Fase {
  if (d.status !== "goedgekeurd") return DOSSIER_FASE[d.status];
  if (wachtOpBetaling(d)) return "wacht";
  const op = Math.max(...[d.beoordeeld_op, d.betaling?.betaaldOp].map((x) => (x ? new Date(x).getTime() : 0)));
  return Date.now() - op > DAGEN_VERSTUURD * DAG ? "afgerond" : "verstuurd";
}
const kort = (datum: string) =>
  new Date(`${datum}T00:00:00Z`).toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const oud = (iso?: string | null) => !!iso && Date.now() - new Date(iso).getTime() > DAG;

function vanAfspraak(a: Afspraak): AanvraagRij {
  const fase = AFSPRAAK_FASE[a.status];
  const plan = a.datum
    ? `${kort(a.datum)}${a.tijd_van ? `, ${a.tijd_van}${a.tijd_tot ? `-${a.tijd_tot}` : ""}` : ""}`
    : a.voorkeur_datum
      ? `Voorkeur ${kort(a.voorkeur_datum)}${a.voorkeur_dagdeel ? `, ${a.voorkeur_dagdeel}` : ""}`
      : "";
  return {
    sleutel: `afspraak:${a.id}`,
    soort: "afspraak",
    id: a.id,
    soortNaam: "Taxatie op locatie",
    status: a.status,
    fase,
    naam: a.naam,
    email: a.email,
    telefoon: a.telefoon,
    voertuig: autoVan(a),
    plaats: locatieVan(a) ? adresTekst(locatieVan(a)) : a.woonplaats,
    voertuigen: 1 + (a.extra_voertuigen?.length ?? 0),
    planning: plan,
    planningSort: a.datum ?? a.voorkeur_datum ?? "",
    eigenaar: a.eigenaar ?? "",
    bedrag: a.totaal != null ? Number(a.totaal) : null,
    betaald: false,
    kanaal: a.herkomst?.kanaal ?? "",
    aangemaakt_op: a.aangemaakt_op,
    href: `/beheer/afspraken/${a.id}`,
    verwijderd_op: a.verwijderd_op ?? null,
    verwijderd_door: a.verwijderd_door ?? null,
    aandacht: fase === "plannen" && oud(a.aangevraagd_op),
  };
}

function vanDossier(d: Dossier): AanvraagRij {
  const fase = faseVanDossier(d);
  const naam = naamVan(d.antwoorden, false);
  return {
    sleutel: `dossier:${d.id}`,
    soort: "dossier",
    id: d.id,
    soortNaam: PRODUCT_NAAM[d.product],
    status: d.status,
    fase,
    naam: naam || d.email,
    email: d.email,
    telefoon: d.antwoorden.telefoon ?? "",
    voertuig: `${d.voertuig.merk} ${d.voertuig.model}${d.voertuig.kenteken ? ` (${d.voertuig.kenteken})` : ""}`,
    plaats: adresVan(d.antwoorden),
    voertuigen: 1,
    planning: d.status !== "goedgekeurd" ? "" : wachtOpBetaling(d) ? "Ondertekend, wacht op betaling" : d.beoordeeld_op ? `Ondertekend ${kort(d.beoordeeld_op.slice(0, 10))}` : "",
    planningSort: "",
    eigenaar: d.beoordeeld_door ?? "",
    bedrag: d.betaling?.bedrag ?? null,
    betaald: d.betaling?.status === "betaald",
    kanaal: d.herkomst?.kanaal ?? "",
    aangemaakt_op: d.aangemaakt_op,
    href: `/beheer/dossiers/${d.id}`,
    verwijderd_op: d.verwijderd_op ?? null,
    verwijderd_door: d.verwijderd_door ?? null,
    aandacht: fase === "beoordelen" && oud(d.ingediend_op),
  };
}

function vanVerzoek(v: Verzoek, via: string): AanvraagRij {
  const fase = VERZOEK_FASE[v.status];
  return {
    sleutel: `verzoek:${v.id}`,
    soort: "verzoek",
    id: v.id,
    soortNaam: `Via portaal (${v.dienst === "fysiek" ? "op locatie" : v.dienst === "uitgebreid" ? "uitgebreid" : "online"})`,
    status: v.status,
    fase,
    naam: v.klant_naam,
    email: v.klant_email,
    telefoon: v.telefoon ?? "",
    voertuig: v.kenteken ?? "",
    plaats: v.postcode ?? "",
    voertuigen: 1,
    planning: v.voorkeur ?? "",
    planningSort: "",
    eigenaar: via,
    bedrag: null,
    betaald: false,
    kanaal: "Portaal",
    aangemaakt_op: v.aangemaakt_op,
    href: `/beheer/professionals#verzoek-${v.id}`,
    verwijderd_op: v.verwijderd_op ?? null,
    verwijderd_door: v.verwijderd_door ?? null,
    aandacht: fase === "plannen" && oud(v.geboekt_op),
  };
}

async function rijenMetPrullenbak(): Promise<AanvraagRij[]> {
  const [afspraken, dossiers, verzoeken, aanbrengers, gebruikers] = await Promise.all([
    alleAfspraken().catch(() => []),
    alleDossiers().catch(() => []),
    alleVerzoeken().catch(() => []),
    alleAanbrengers().catch(() => []),
    alleGebruikers().catch(() => []),
  ]);
  const via = new Map(aanbrengers.map((a) => [a.id, `${a.naam}, ${a.kantoor}`]));
  const naamVanGebruiker = new Map(gebruikers.map((g) => [g.email, g.naam]));
  const metNaam = (r: AanvraagRij) => (r.eigenaar && naamVanGebruiker.has(r.eigenaar) ? { ...r, eigenaar: naamVanGebruiker.get(r.eigenaar)! } : r);
  return [...afspraken.map(vanAfspraak), ...dossiers.map(vanDossier), ...verzoeken.map((v) => vanVerzoek(v, via.get(v.aanbrenger_id) ?? ""))].map(metNaam).sort((a, b) =>
    b.aangemaakt_op.localeCompare(a.aangemaakt_op),
  );
}

/** Alle actieve aanvragen, dus zonder de prullenbak. */
export async function alleAanvragen(): Promise<AanvraagRij[]> {
  return (await rijenMetPrullenbak()).filter((r) => !r.verwijderd_op);
}

/** Aanvragen in de prullenbak, laatst verwijderde eerst. */
export async function prullenbak(): Promise<AanvraagRij[]> {
  return (await rijenMetPrullenbak()).filter((r) => r.verwijderd_op).sort((a, b) => b.verwijderd_op!.localeCompare(a.verwijderd_op!));
}

// ---------- contacten ----------

export type ContactItem = { soort: string; omschrijving: string; status: string; datum: string; href?: string };
export type Contact = {
  email: string;
  naam: string;
  telefoon: string;
  plaats: string;
  items: ContactItem[];
  taxaties: number; // betaalde of geplande taxaties en rapporten
  laatst: string;
};

type GratisAanvraag = { email: string; product: string; kenteken?: string | null; merk?: string | null; model?: string | null; aangemaakt_op: string };

async function gratisAanvragen(): Promise<GratisAanvraag[]> {
  const c = db();
  if (!c) return [];
  const { data } = await c.from("aanvragen").select("email, product, kenteken, merk, model, aangemaakt_op").eq("product", "gratis").order("aangemaakt_op", { ascending: false }).limit(3000);
  return data ?? [];
}

/** Alle contactpersonen, samengevoegd op e-mailadres. Eén contact kan meerdere taxaties hebben. */
export async function alleContacten(): Promise<Contact[]> {
  const [rijen, gratis] = await Promise.all([alleAanvragen(), gratisAanvragen().catch(() => [])]);
  const per = new Map<string, Contact>();
  const contact = (email: string) => {
    const e = email.trim().toLowerCase();
    if (!per.has(e)) per.set(e, { email: e, naam: "", telefoon: "", plaats: "", items: [], taxaties: 0, laatst: "" });
    return per.get(e)!;
  };
  for (const r of rijen) {
    const c = contact(r.email);
    if (!c.naam && r.naam && r.naam !== r.email) c.naam = r.naam;
    if (!c.telefoon && r.telefoon) c.telefoon = r.telefoon;
    if (!c.plaats && r.plaats) c.plaats = r.plaats;
    c.items.push({ soort: r.soortNaam, omschrijving: `${r.voertuig}${r.voertuigen > 1 ? ` + ${r.voertuigen - 1} extra` : ""}`, status: FASEN[r.fase], datum: r.aangemaakt_op, href: r.href });
    if (r.fase !== "geannuleerd") c.taxaties += r.voertuigen;
  }
  for (const gr of gratis) {
    contact(gr.email).items.push({ soort: "Gratis autorapport", omschrijving: [gr.merk, gr.model, gr.kenteken ? `(${gr.kenteken})` : ""].filter(Boolean).join(" "), status: "Verstuurd", datum: gr.aangemaakt_op });
  }
  for (const c of per.values()) {
    c.items.sort((a, b) => b.datum.localeCompare(a.datum));
    c.laatst = c.items[0]?.datum ?? "";
  }
  return [...per.values()].sort((a, b) => b.laatst.localeCompare(a.laatst));
}

export const contactSleutel = (email: string) => Buffer.from(email.toLowerCase()).toString("base64url");
export const emailUitSleutel = (s: string) => Buffer.from(s, "base64url").toString("utf8");
