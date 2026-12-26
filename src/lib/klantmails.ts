import "server-only";
import { DAGDEEL_NAAM, datumVoluit, euroPrecies } from "@/lib/afspraak-kalender";
import { adresTekst, afspraaknummer, autoVan, locatieVan, type Afspraak } from "@/lib/afspraken";
import { esc, mailKnop, type VoertuigKort } from "@/lib/mail";
import { maakMail, type Blokken } from "@/lib/sjablonen";

/** Mails aan klanten die via het beheer te wijzigen zijn (zie lib/sjablonen.ts). */

const euro = (n: number) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

function tabel(rijen: [string, string][], groot = false): { html: string; tekst: string } {
  const r = rijen.filter(([, w]) => w);
  return {
    html: `<table role="presentation" cellpadding="6" style="border-collapse:collapse;width:100%;margin:12px 0">${r
      .map(
        ([k, w], i) =>
          `<tr><td style="color:#46535e;border-bottom:1px solid #eef2f4;vertical-align:top">${esc(k)}</td><td style="text-align:right;font-weight:bold;border-bottom:1px solid #eef2f4;${groot && i === 0 ? "font-size:20px" : ""}">${esc(w).replace(/\n/g, "<br>")}</td></tr>`,
      )
      .join("")}</table>`,
    tekst: r.map(([k, w]) => `${k}: ${w.replace(/\n/g, ", ")}`).join("\n"),
  };
}

const knop = (url: string, label: string, primair = false) => ({ html: mailKnop(url, label, primair), tekst: `${label}: ${url}` });
const autoKort = (v: VoertuigKort) => `${v.merk} ${v.model}${v.kenteken ? ` (${v.kenteken})` : ""}`;

// ---------- taxatie op locatie ----------

export function mailFysiekAanvraag(naam: string, v: VoertuigKort, afspraakUrl: string) {
  return maakMail("fysiek_aanvraag", { naam, auto: autoKort(v) }, { knop: knop(afspraakUrl, "Afspraak compleet maken", true) });
}

function voertuigen(a: Afspraak) {
  return [autoVan(a), ...a.extra_voertuigen.map((x) => [x.omschrijving, x.kenteken].filter(Boolean).join(" ") || "Extra voertuig")].join("\n");
}

function afspraakVars(a: Afspraak): Record<string, string> {
  const tijd = a.tijd_van && a.tijd_tot ? `tussen ${a.tijd_van} en ${a.tijd_tot} uur` : a.tijd_van ? `om ${a.tijd_van} uur` : "";
  return {
    naam: a.naam,
    auto: autoVan(a),
    voorkeursdatum: a.voorkeur_datum ? datumVoluit(a.voorkeur_datum) : "",
    dagdeel: a.voorkeur_dagdeel ?? "",
    datum: a.datum ? datumVoluit(a.datum) : "",
    tijd,
    tijd_van: a.tijd_van ?? "",
    adres: adresTekst(locatieVan(a)),
    prijs: a.totaal != null ? euroPrecies(Number(a.totaal)) : "",
    referentie: afspraaknummer(a),
  };
}

export function mailAfspraakAangevraagd(a: Afspraak) {
  const v = afspraakVars(a);
  const gegevens = tabel([
    ["Voorkeursdatum", v.voorkeursdatum],
    ["Dagdeel", a.voorkeur_dagdeel ? DAGDEEL_NAAM[a.voorkeur_dagdeel] : ""],
    ["Taxatieadres", v.adres],
    ["Voertuig(en)", voertuigen(a)],
    ["Prijs (incl. btw)", v.prijs],
    ["Referentie", v.referentie],
  ]);
  return maakMail("afspraak_aangevraagd", v, { gegevens });
}

export function mailAfspraakIntern(a: Afspraak, url: string) {
  const vars = afspraakVars(a);
  const v: Record<string, string> = { ...vars, voorkeursdatum: vars.voorkeursdatum || "nog geen voorkeursdatum" };
  const gegevens = tabel([
    ["Klant", `${a.naam}\n${a.telefoon}\n${a.email}`],
    ["Voorkeur", `${v.voorkeursdatum}${a.voorkeur_dagdeel ? `, ${a.voorkeur_dagdeel}` : ""}`],
    ["Adres klant", adresTekst(a.adres)],
    ["Taxatieadres", a.taxatie_adres ? adresTekst(a.taxatie_adres) : "Zelfde als adres klant"],
    ["Voertuig(en)", voertuigen(a)],
    ["Totaal (incl. btw)", v.prijs],
    ["Toelichting", a.toelichting ?? ""],
  ]);
  return maakMail("intern_afspraak", v, { gegevens, knop: knop(url, "Open in beheer") });
}

function afspraakGegevens(a: Afspraak): Blokken["gegevens"] {
  const v = afspraakVars(a);
  return tabel([
    ["Datum", v.datum],
    ["Tijd", v.tijd],
    ["Adres", v.adres],
    ["Voertuig(en)", voertuigen(a)],
    ["Prijs (incl. btw)", v.prijs],
    ["Referentie", v.referentie],
  ]);
}

export function mailAfspraakBevestigd(a: Afspraak) {
  return maakMail("afspraak_bevestigd", afspraakVars(a), { gegevens: afspraakGegevens(a) });
}

export function mailAfspraakHerinnering(a: Afspraak, wanneer: "dag" | "uur") {
  return maakMail(wanneer === "dag" ? "herinnering_dag" : "herinnering_uur", afspraakVars(a), { gegevens: afspraakGegevens(a) });
}

// ---------- waarderapporten ----------

export function mailRapportVragenlijst(product: "basis" | "uitgebreid", v: VoertuigKort, dossierUrl: string) {
  return maakMail(
    "rapport_vragenlijst",
    { auto: autoKort(v), product: product === "uitgebreid" ? "uitgebreid waarderapport" : "online waarderapport", rapportpagina: product === "uitgebreid" ? "/uitgebreid-waarderapport" : "/waarderapport" },
    { knop: knop(dossierUrl, "Naar de vragenlijst") },
  );
}

export function mailDossierIngediend(auto: string, url: string, aanhef = "Geachte heer, mevrouw,") {
  return maakMail("dossier_ingediend", { auto, aanhef }, { knop: knop(url, "Bekijk de status") });
}

export function mailAanvulling(auto: string, bericht: string, url: string, aanhef = "Geachte heer, mevrouw,") {
  return maakMail("dossier_aanvulling", { auto, bericht, aanhef }, { knop: knop(url, "Gegevens aanvullen") });
}

export function mailWaarde(o: {
  aanhef?: string;
  soortWaarde?: string;
  auto: string;
  product: string;
  economisch: number;
  verkoopadvies?: number;
  handel?: number;
  inruil?: number;
  toelichting?: string;
  taxateur?: string;
  url: string;
}) {
  const rijen: [string, string][] = [[o.soortWaarde ?? "Waarde in het economisch verkeer", euro(o.economisch)]];
  if (o.verkoopadvies) rijen.push(["Verkoopadviesprijs", euro(o.verkoopadvies)]);
  if (o.handel) rijen.push(["Handelswaarde", euro(o.handel)]);
  if (o.inruil) rijen.push(["Inruilwaarde", euro(o.inruil)]);
  return maakMail(
    "rapport_klaar",
    { aanhef: o.aanhef ?? "Geachte heer, mevrouw,", auto: o.auto, product: o.product, taxateur: o.taxateur ? `, ${o.taxateur},` : "", beoordeeld_door: o.taxateur ? ` door ${o.taxateur}` : "", toelichting: o.toelichting ?? "" },
    { gegevens: tabel(rijen, true), knop: knop(o.url, "Bekijk uw rapport") },
  );
}

// ---------- reviews ----------

export const REVIEW_URL = "https://g.page/r/CYIa_FgwsmlnEBM/review";
export function mailReviewVerzoek(aanhef: string, auto: string) {
  return maakMail("review_verzoek", { aanhef, auto }, { knop: knop(REVIEW_URL, "Schrijf een Google-review") });
}
