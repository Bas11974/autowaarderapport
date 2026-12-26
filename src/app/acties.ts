"use server";

import { logDossier, wieNu } from "@/lib/dossier-log";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  DIENST_NAAM,
  mailBoekingAanbrenger,
  mailBoekingIntern,
  mailBoekingKlant,
  mailInloglink,
  mailUitnodiging,
  mailDossierIntern,
  mailReviewBevestigen,
  mailReviewIntern,
  stuurMail,
} from "@/lib/mail";
import {
  aanbrengerOpId,
  beeindigSessie,
  gebruikInloglink,
  maakInloglink,
  maakVerzoek,
  recenteLinks,
  magPortaalIn,
  registreerAanbrenger,
  verwijderAuto,
  verzoekOpToken,
  vindAanbrenger,
  voegAutoToe,
  werkAutoBij,
  werkVerzoekBij,
  type Doel,
  type VerzoekStatus,
  type Vergelijkbaar,
  type Waarde,
  bevestigReview,
  maakReview,
  recenteReviewsVan,
  zetReviewStatus,
  dossierOpId,
  dossierOpToken,
  dossiernummer,
  type Dossier,
  fotosVan,
  werkDossierBij,
} from "@/lib/opslag";
import { zoekKenteken } from "@/lib/rdw";
import { mailAanvulling, mailDossierIngediend } from "@/lib/klantmails";
import { isEenheid, kmUitAntwoorden, naarKm } from "@/lib/tellerstand";
import { autotelexBeschikbaar, vraagAutotelex } from "@/lib/autotelex";
import { aanhefVan, CORRECTIE_VELDEN, ONDERDELEN, ontbreekt, PRODUCT_NAAM } from "@/lib/vragenlijst";
import { createHash } from "node:crypto";
import { koppelWebhook, maakFactuur, moneybirdActief, PRIJS, wachtOpBetaling } from "@/lib/moneybird";
import { prijsMetCode } from "@/lib/korting";
import { haalBetaling, maakBetaling, mollieActief } from "@/lib/mollie";
import { stuurRapportNaarKlant, verwerkBetaling } from "@/lib/rapport-versturen";
import { isBeoordelaar } from "@/lib/beoordelaar";
import { taxateurOpId } from "@/lib/taxateurs";
import { bewaarWaarnemingen, soortVanBron, type Waarneming } from "@/lib/waardes";
import { afgeleidInstellingen, AFGELEID_STANDAARD, band, drieWaarden, kortingPct, zetAfgeleid, zetKortingPct, type Afgeleid } from "@/lib/waardemodel";
import { draaiImport } from "@/lib/rdw-import";
import { adressenVan, gebruikerOpAdres, meldingOntvangers } from "@/lib/gebruikers";
import { basisUrl, huidigeEmail, isBeheerder, SESSIE_COOKIE, zetSessie } from "@/lib/sessie";
import { isGeldigKentekenFormaat, kentekenMetStreepjes, normaliseerKenteken } from "@/lib/vehicle";
import { binnenLimiet, bezoekerIp } from "@/lib/limiet";
import { koppelBrowser, wisBrowserKoppeling } from "@/lib/inlogbrowser";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

export type Uitkomst = { status: "leeg" | "ok" | "fout"; melding?: string; velden?: Record<string, string>; naar?: string };

const tekst = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const velden = (fd: FormData) => Object.fromEntries([...fd.entries()].filter(([k]) => !k.startsWith("$")).map(([k, v]) => [k, String(v)]));

// ---------- inloggen ----------

async function stuurInloglink(email: string, doel: Doel) {
  if ((await recenteLinks(email)) >= 3) return; // stil overslaan bij herhaald aanvragen
  const token = await maakInloglink(email, doel);
  const url = `${await basisUrl()}/inloggen/bevestigen?t=${token}&b=${await koppelBrowser()}`;
  const m = mailInloglink(doel, url);
  await stuurMail(email, m.onderwerp, m.html, m.tekst);
}

export async function vraagInloglinkAan(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  if (!binnenLimiet(`inlog:${await bezoekerIp()}`, 5, 600)) return { status: "fout", melding: "Te veel aanvragen achter elkaar. Probeer het over een paar minuten opnieuw." };
  const email = tekst(fd, "email").toLowerCase();
  const doel: Doel = tekst(fd, "doel") === "portaal" ? "portaal" : "garage";
  if (!z.email().safeParse(email).success) return { status: "fout", melding: "Vul een geldig e-mailadres in.", velden: velden(fd) };
  try {
    if (doel === "portaal" && !(await vindAanbrenger(email))) {
      // Geen account: we zeggen niet of het adres bekend is, maar sturen een mail met de aanmeldlink.
      const url = `${await basisUrl()}/portaal/aanmelden`;
      await stuurMail(
        email,
        "U heeft nog geen account voor het portaal",
        `<p>Er is een inloglink aangevraagd voor dit adres, maar we kennen het nog niet als professional.</p><p><a href="${url}">Meld u hier aan</a>. Heeft u niets aangevraagd, dan kunt u deze mail negeren.</p>`,
        `Meld u aan voor het portaal: ${url}`,
      );
    } else await stuurInloglink(email, doel);
  } catch {
    return { status: "fout", melding: "Er ging iets mis. Probeer het over een paar minuten opnieuw.", velden: velden(fd) };
  }
  return { status: "ok" };
}

/** Inloglink voor het beheer. Alleen beheeradressen krijgen een link; wie dat niet is, krijgt niets (en hoort niet of het adres bekend is). */
export async function vraagBeheerInloglinkAan(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  if (!binnenLimiet(`inlog:${await bezoekerIp()}`, 5, 600)) return { status: "fout", melding: "Te veel aanvragen achter elkaar. Probeer het over een paar minuten opnieuw." };
  const email = tekst(fd, "email").toLowerCase();
  if (!z.email().safeParse(email).success) return { status: "fout", melding: "Vul een geldig e-mailadres in.", velden: velden(fd) };
  const gebruiker = await gebruikerOpAdres(email);
  if (!gebruiker) {
    console.warn("[inloggen] beheerlink gevraagd voor onbekend adres");
    return { status: "ok" };
  }
  try {
    if ((await recenteLinks(gebruiker.email)) >= 3) return { status: "ok" };
    const token = await maakInloglink(gebruiker.email, "garage");
    const url = `${await basisUrl()}/inloggen/bevestigen?t=${token}&naar=beheer&b=${await koppelBrowser()}`;
    const m = mailInloglink("beheer", url);
    await Promise.all(adressenVan(gebruiker).map((adres) => stuurMail(adres, m.onderwerp, m.html, m.tekst)));
  } catch {
    return { status: "fout", melding: "Er ging iets mis. Probeer het over een paar minuten opnieuw.", velden: velden(fd) };
  }
  return { status: "ok" };
}

export async function bevestigInloggen(fd: FormData) {
  const token = tekst(fd, "t");
  const r = token
    ? await gebruikInloglink(token).catch((e) => {
        console.error("[inloggen] fout bij inwisselen link:", e instanceof Error ? e.message : e);
        return { status: "fout" as const };
      })
    : { status: "geen token" as const };
  const naarBeheer = tekst(fd, "naar") === "beheer";
  const overzicht = (doel: Doel) => (naarBeheer ? "/beheer" : doel === "portaal" ? "/portaal/overzicht" : "/mijn-garage/overzicht");
  if (r.status === "ok") {
    await zetSessie(r.sessie);
    await wisBrowserKoppeling();
    console.info(`[inloggen] gelukt (${r.doel})`);
    redirect(overzicht(r.doel));
  }
  console.warn(`[inloggen] mislukt: ${r.status}`);
  // Link al gebruikt, maar je bent met hetzelfde adres al ingelogd (bijvoorbeeld na een dubbele klik): gewoon door.
  if (r.status === "gebruikt" && (await huidigeEmail()) === r.email) redirect(overzicht(r.doel));
  if (naarBeheer) redirect("/beheer/inloggen?verlopen=1");
  const doel = "doel" in r ? r.doel : "garage";
  redirect(`/inloggen?doel=${doel}&verlopen=1`);
}

export async function uitloggen() {
  const c = await cookies();
  const t = c.get(SESSIE_COOKIE)?.value;
  if (t) await beeindigSessie(t).catch(() => {});
  c.delete(SESSIE_COOKIE);
  redirect("/");
}

// ---------- portaal ----------

const SOORTEN = ["Accountant", "Boekhouder", "Belastingadviseur", "Autodealer", "Anders"] as const;

const Aanmelding = z.object({
  naam: z.string().min(2, "Vul uw naam in."),
  kantoor: z.string().min(2, "Vul de naam van uw kantoor of bedrijf in."),
  soort: z.enum(SOORTEN, "Kies wat voor professional u bent."),
  email: z.email("Vul een geldig e-mailadres in."),
  telefoon: z.string().max(20).optional(),
  kvk: z.string().regex(/^(\d{8})?$/, "Een KvK-nummer heeft 8 cijfers.").optional(),
  akkoord: z.literal("ja", "Ga akkoord met de voorwaarden."),
});

export async function meldAanbrengerAan(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  const p = Aanmelding.safeParse({
    naam: tekst(fd, "naam"),
    kantoor: tekst(fd, "kantoor"),
    soort: tekst(fd, "soort"),
    email: tekst(fd, "email").toLowerCase(),
    telefoon: tekst(fd, "telefoon") || undefined,
    kvk: tekst(fd, "kvk").replace(/\s/g, "") || undefined,
    akkoord: tekst(fd, "akkoord"),
  });
  if (!p.success) return { status: "fout", melding: p.error.issues[0].message, velden: velden(fd) };
  try {
    const { akkoord: _a, ...a } = p.data;
    await registreerAanbrenger(a);
    await stuurInloglink(a.email, "portaal");
  } catch {
    return { status: "fout", melding: "Aanmelden lukte niet. Probeer het over een paar minuten opnieuw.", velden: velden(fd) };
  }
  return { status: "ok" };
}

async function ingelogdeAanbrenger() {
  const email = await huidigeEmail();
  if (!email) redirect("/inloggen?doel=portaal");
  const a = await vindAanbrenger(email);
  if (!a) redirect("/portaal/aanmelden");
  if (!magPortaalIn(a)) redirect("/portaal/overzicht");
  return a;
}

const KlantVerzoek = z.object({
  klant_naam: z.string().min(2, "Vul de naam van uw klant in."),
  klant_email: z.email("Vul een geldig e-mailadres van uw klant in."),
  kenteken: z.string().refine((k) => k === "" || isGeldigKentekenFormaat(k), "Een Nederlands kenteken heeft 6 letters en cijfers. Laat het leeg bij een buitenlands kenteken."),
  dienst: z.enum(["fysiek", "uitgebreid", "basis"]),
  notitie: z.string().max(500, "Houd de notitie korter dan 500 tekens."),
});

export async function maakKlantVerzoek(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  const a = await ingelogdeAanbrenger();
  const p = KlantVerzoek.safeParse({
    klant_naam: tekst(fd, "klant_naam"),
    klant_email: tekst(fd, "klant_email").toLowerCase(),
    kenteken: tekst(fd, "kenteken"),
    dienst: tekst(fd, "dienst"),
    notitie: tekst(fd, "notitie"),
  });
  if (!p.success) return { status: "fout", melding: p.error.issues[0].message, velden: velden(fd) };
  const d = p.data;
  if (d.dienst === "uitgebreid" && !UITGEBREID_TE_KOOP) return { status: "fout", melding: "Het uitgebreid waarderapport is tijdelijk niet beschikbaar. Kies een andere dienst.", velden: velden(fd) };
  const kenteken = d.kenteken ? kentekenMetStreepjes(normaliseerKenteken(d.kenteken)) : null;
  try {
    const v = await maakVerzoek({ aanbrenger_id: a.id, klant_naam: d.klant_naam, klant_email: d.klant_email, kenteken, dienst: d.dienst, notitie: d.notitie || null });
    const m = mailUitnodiging({
      klantNaam: d.klant_naam,
      kantoor: a.kantoor,
      naam: a.naam,
      dienst: d.dienst,
      kenteken,
      notitie: d.notitie || null,
      url: `${await basisUrl()}/boeken/${v.token}`,
    });
    await stuurMail(d.klant_email, m.onderwerp, m.html, m.tekst);
  } catch {
    return { status: "fout", melding: "Versturen lukte niet. Probeer het opnieuw.", velden: velden(fd) };
  }
  revalidatePath("/portaal/overzicht");
  return { status: "ok", melding: `De uitnodiging is verstuurd naar ${d.klant_email}.` };
}

const Boeking = z.object({
  token: z.string().min(10),
  postcode: z.string().regex(/^\d{4}\s?[A-Za-z]{2}$/, "Vul een postcode in zoals 9999 ZZ."),
  telefoon: z.string().regex(/^[+\d][\d\s-]{8,16}$/, "Vul een telefoonnummer in waarop de taxateur u kan bereiken."),
  voorkeur: z.string().max(200),
  akkoord: z.literal("ja", "Ga akkoord met de voorwaarden."),
});

export async function boekVerzoek(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  const p = Boeking.safeParse({
    token: tekst(fd, "token"),
    postcode: tekst(fd, "postcode"),
    telefoon: tekst(fd, "telefoon"),
    voorkeur: [tekst(fd, "dagdeel"), tekst(fd, "voorkeur")].filter(Boolean).join(", "),
    akkoord: tekst(fd, "akkoord"),
  });
  if (!p.success) return { status: "fout", melding: p.error.issues[0].message, velden: velden(fd) };
  const d = p.data;
  try {
    const v = await verzoekOpToken(d.token);
    if (!v || v.status === "geannuleerd") return { status: "fout", melding: "Deze aanvraag bestaat niet meer. Neemt u contact op met degene die hem heeft klaargezet." };
    if (v.status === "geboekt" || v.status === "uitgevoerd") return { status: "ok" };
    const postcode = d.postcode.replace(/\s/g, "").toUpperCase().replace(/^(\d{4})/, "$1 ");
    await werkVerzoekBij(v.id, { status: "geboekt", postcode, telefoon: d.telefoon, voorkeur: d.voorkeur || null, geboekt_op: new Date().toISOString() });
    const a = await aanbrengerOpId(v.aanbrenger_id);

    const k = mailBoekingKlant({ klantNaam: v.klant_naam, dienst: v.dienst, voorkeur: d.voorkeur || null });
    await stuurMail(v.klant_email, k.onderwerp, k.html, k.tekst);
    const i = mailBoekingIntern([
      ["Dienst", DIENST_NAAM[v.dienst]],
      ["Klant", v.klant_naam],
      ["E-mail", v.klant_email],
      ["Telefoon", d.telefoon],
      ["Postcode", postcode],
      ["Voorkeur", d.voorkeur || "geen"],
      ["Kenteken", v.kenteken ?? "niet opgegeven"],
      ["Aangebracht door", a ? `${a.naam}, ${a.kantoor} (${a.email})` : "onbekend"],
      ["Notitie", v.notitie ?? ""],
    ]);
    await stuurMail("info@autowaarderapport.nl", i.onderwerp, i.html, i.tekst);
    if (a) {
      const b = mailBoekingAanbrenger({ naam: a.naam, klantNaam: v.klant_naam, dienst: v.dienst, url: `${await basisUrl()}/portaal/overzicht` });
      await stuurMail(a.email, b.onderwerp, b.html, b.tekst);
    }
  } catch {
    return { status: "fout", melding: "Versturen lukte niet. Probeer het opnieuw.", velden: velden(fd) };
  }
  return { status: "ok" };
}

// ---------- Mijn Garage ----------

async function ingelogdeEmail() {
  const email = await huidigeEmail();
  if (!email) redirect("/inloggen?doel=garage");
  return email;
}

const jaarNu = () => new Date().getFullYear();

export async function voegGarageAutoToe(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  const email = await ingelogdeEmail();
  const kentekenIn = tekst(fd, "kenteken");
  let merk = tekst(fd, "merk");
  let model = tekst(fd, "model");
  let bouwjaar: number | null = Number(tekst(fd, "bouwjaar")) || null;
  const km = tekst(fd, "kilometerstand").replace(/\D/g, "");
  const laatste = tekst(fd, "laatste_taxatie");

  if (kentekenIn && !isGeldigKentekenFormaat(kentekenIn) && !merk)
    return { status: "fout", melding: "Een Nederlands kenteken heeft 6 letters en cijfers. Heeft u een buitenlands kenteken, vul dan merk en model in.", velden: velden(fd) };
  if (kentekenIn && isGeldigKentekenFormaat(kentekenIn) && !merk) {
    const r = await zoekKenteken(kentekenIn);
    if (r.status === "gevonden") {
      merk = r.vehicle.merk;
      model = r.vehicle.model;
      bouwjaar = r.vehicle.bouwjaar ?? bouwjaar;
    } else if (r.status === "niet_gevonden") {
      return { status: "fout", melding: "Dit kenteken staat niet in het register van de RDW. Controleer het, of vul merk en model zelf in.", velden: { ...velden(fd), handmatig: "1" } };
    } else {
      return { status: "fout", melding: "De RDW is nu niet bereikbaar. Vul merk en model zelf in, dan voegen we de auto toch toe.", velden: { ...velden(fd), handmatig: "1" } };
    }
  }
  if (!merk || !model) return { status: "fout", melding: "Vul een kenteken in, of merk en model.", velden: { ...velden(fd), handmatig: "1" } };
  if (bouwjaar && (bouwjaar < 1885 || bouwjaar > jaarNu() + 1)) return { status: "fout", melding: "Vul een geldig bouwjaar in.", velden: velden(fd) };
  if (laatste && !/^\d{4}-\d{2}-\d{2}$/.test(laatste)) return { status: "fout", melding: "Vul een geldige datum in.", velden: velden(fd) };

  try {
    await voegAutoToe({
      email,
      kenteken: kentekenIn && isGeldigKentekenFormaat(kentekenIn) ? kentekenMetStreepjes(normaliseerKenteken(kentekenIn)) : kentekenIn || null,
      merk,
      model,
      bouwjaar,
      kilometerstand: km ? naarKm(Number(km), tekst(fd, "kilometerstand_eenheid")) : null,
      laatste_taxatie: laatste || null,
      notities: null,
    });
  } catch {
    return { status: "fout", melding: "Opslaan lukte niet. Probeer het opnieuw.", velden: velden(fd) };
  }
  revalidatePath("/mijn-garage/overzicht");
  return { status: "ok", melding: `${merk} ${model} staat in uw garage.` };
}

export async function werkGarageAutoBijActie(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  const email = await ingelogdeEmail();
  const id = tekst(fd, "id");
  const km = tekst(fd, "kilometerstand").replace(/\D/g, "");
  const laatste = tekst(fd, "laatste_taxatie");
  const notities = tekst(fd, "notities").slice(0, 2000);
  if (laatste && !/^\d{4}-\d{2}-\d{2}$/.test(laatste)) return { status: "fout", melding: "Vul een geldige datum in." };
  try {
    await werkAutoBij(email, id, { kilometerstand: km ? naarKm(Number(km), tekst(fd, "kilometerstand_eenheid")) : null, laatste_taxatie: laatste || null, notities: notities || null });
  } catch {
    return { status: "fout", melding: "Opslaan lukte niet. Probeer het opnieuw." };
  }
  revalidatePath("/mijn-garage/overzicht");
  return { status: "ok", melding: "Opgeslagen." };
}

export async function verwijderGarageAuto(fd: FormData) {
  const email = await ingelogdeEmail();
  await verwijderAuto(email, tekst(fd, "id")).catch(() => {});
  redirect("/mijn-garage/overzicht");
}

// ---------- beheer ----------

export async function zetVerzoekStatus(fd: FormData) {
  const email = await huidigeEmail();
  if (!(await isBeheerder(email))) redirect("/beheer/inloggen");
  const status = tekst(fd, "status") as VerzoekStatus;
  if (!["verstuurd", "geopend", "geboekt", "uitgevoerd", "geannuleerd"].includes(status)) return;
  await werkVerzoekBij(tekst(fd, "id"), { status });
  revalidatePath("/beheer");
}

// ---------- dossiers ----------

// Bij een tellerstand hoort ook de eenheid (kilometer of mijl).
const GELDIGE_VRAGEN = new Set([...ONDERDELEN.flatMap((o) => o.vragen.map((v) => v.id)), "kilometerstand_eenheid"]);

/** Slaat (een deel van) de antwoorden op. Wordt tussendoor aangeroepen, zodat de klant later verder kan. */
export async function slaAntwoordenOp(token: string, antwoorden: Record<string, string>): Promise<Uitkomst> {
  const d = await dossierOpToken(token).catch(() => null);
  if (!d) return { status: "fout", melding: "Dit dossier bestaat niet." };
  if (d.status !== "open" && d.status !== "meer_info") return { status: "fout", melding: "Dit dossier is al ingediend." };
  const schoon: Record<string, string> = {};
  for (const [k, v] of Object.entries(antwoorden ?? {})) if (GELDIGE_VRAGEN.has(k) && typeof v === "string") schoon[k] = v.slice(0, 2000);
  try {
    await werkDossierBij(d.id, { antwoorden: { ...d.antwoorden, ...schoon } });
  } catch {
    return { status: "fout", melding: "Opslaan is niet gelukt. Probeer het opnieuw." };
  }
  return { status: "ok" };
}

/** Controleert een kortingscode en geeft de nieuwe prijs terug. Bij het indienen controleert de server de code opnieuw. */
export async function controleerKortingscode(token: string, code: string): Promise<{ status: "ok"; prijs: number } | { status: "fout"; melding: string }> {
  if (!binnenLimiet(`korting:${await bezoekerIp()}`, 10, 600)) return { status: "fout", melding: "Te veel pogingen achter elkaar. Probeer het over een paar minuten opnieuw." };
  const d = await dossierOpToken(String(token)).catch(() => null);
  const prijs = d ? prijsMetCode(String(code), d.product) : null;
  return prijs === null ? { status: "fout", melding: "Deze kortingscode is niet geldig." } : { status: "ok", prijs };
}

export async function dienDossierIn(token: string, antwoorden: Record<string, string>, code = ""): Promise<Uitkomst> {
  const opslaan = await slaAntwoordenOp(token, antwoorden);
  if (opslaan.status === "fout") return opslaan;
  const d = await dossierOpToken(token);
  if (!d) return { status: "fout", melding: "Dit dossier bestaat niet." };
  const fotos = await fotosVan(d.id);
  const mist = ontbreekt(d.product, d.antwoorden, fotos.map((f) => f.soort));
  if (mist.vragen.length || mist.fotos.length)
    return { status: "fout", melding: `Nog niet compleet: ${[...mist.vragen, ...mist.fotos.map((f) => `foto ${f.toLowerCase()}`)].join(", ")}.` };
  const metKorting = code ? prijsMetCode(String(code), d.product) : null;
  if (code && metKorting === null) return { status: "fout", melding: "Deze kortingscode is niet geldig. Haal de code weg of vul een andere in." };
  // Dient de klant na een aanvulling opnieuw in, dan blijft een eerder toegepaste korting gelden.
  const korting = metKorting !== null || !!d.betaling?.korting;
  const prijs = metKorting ?? (d.betaling?.korting ? d.betaling.bedrag : undefined) ?? PRIJS[d.product];
  await werkDossierBij(d.id, { status: "ingediend", ingediend_op: new Date().toISOString() });
  await logDossier(d.id, "ingediend", `Dossier ${d.status === "meer_info" ? "opnieuw " : ""}ingediend met ${fotos.length} foto's`, { wie: "Klant" });
  const basis = await basisUrl();
  // Met Mollie rekent de klant direct af; de factuur volgt na betaling. Zonder Mollie: factuur uit Moneybird.
  let naar: string | undefined;
  if (mollieActief() && d.betaling?.status !== "betaald") {
    try {
      const b = await maakBetaling(d, prijs, dossiernummer(d), basis);
      await werkDossierBij(d.id, { betaling: { status: "open", via: "mollie", mollieId: b.mollieId, url: b.url, bedrag: prijs, korting } });
      naar = b.url;
      await logDossier(d.id, "betaalverzoek", `Klant doorgestuurd naar iDEAL voor € ${prijs}`, { wie: "Systeem" });
    } catch (e) {
      console.error("[mollie] betaling maken mislukt", d.id, e instanceof Error ? e.message : e);
      await werkDossierBij(d.id, { betaling: { status: "open", via: "mollie", bedrag: prijs, korting } });
    }
  } else if (moneybirdActief() && !d.betaling) {
    try {
      const f = await maakFactuur(d, dossiernummer(d), { bedrag: prijs });
      await werkDossierBij(d.id, { betaling: { ...f, korting } });
      await logFactuur(d, f, "Systeem");
    } catch (e) {
      console.error("[moneybird] factuur maken mislukt", d.id, e instanceof Error ? e.message : e);
    }
  }
  const auto = `${d.voertuig.merk} ${d.voertuig.model}`;
  const k = await mailDossierIngediend(auto, `${basis}/dossier/${d.token}`, aanhefVan(d.antwoorden));
  const bevestiging = await stuurMail(d.email, k.onderwerp, k.html, k.tekst);
  await logDossier(d.id, "mail", bevestiging.verstuurd ? `Ontvangstbevestiging gemaild naar ${d.email}` : `Ontvangstbevestiging niet verstuurd: ${bevestiging.reden}`, { wie: "Systeem" });
  const i = mailDossierIntern(PRODUCT_NAAM[d.product], `${auto}${d.voertuig.kenteken ? ` (${d.voertuig.kenteken})` : ""}`, d.email, `${basis}/beheer/dossiers/${d.id}`, wachtOpBetaling((await dossierOpId(d.id).catch(() => null)) ?? d));
  const ontvangers = new Set(["info@autowaarderapport.nl", ...(await meldingOntvangers("rapporten").catch(() => []))]);
  await Promise.all([...ontvangers].map((e) => stuurMail(e, i.onderwerp, i.html, i.tekst).catch((f) => console.error("[dossier] melding mislukt", f))));
  // Bij doorsturen naar Mollie niet verversen: dat botst met het wegnavigeren en gaf kort een foutscherm.
  if (!naar) revalidatePath(`/dossier/${d.token}`);
  return { status: "ok", naar };
}

/** Klant wil (opnieuw) betalen: hergebruik een openstaande betaling van Mollie of maak een nieuwe. */
export async function startBetaling(token: string): Promise<Uitkomst> {
  const d = await dossierOpToken(token);
  if (!d || !mollieActief() || !d.betaling || d.betaling.status === "betaald" || d.betaling.via !== "mollie")
    return { status: "fout", melding: "Betalen is voor dit dossier niet mogelijk. Neem contact met ons op." };
  try {
    if (d.betaling.mollieId) {
      const p = await haalBetaling(d.betaling.mollieId);
      if (p.status === "paid") {
        await verwerkBetaling(d, false, p.paidAt);
        return { status: "ok" };
      }
      if (p.status === "open" && p._links?.checkout?.href) return { status: "ok", naar: p._links.checkout.href };
    }
    const basis = await basisUrl();
    const b = await maakBetaling(d, d.betaling.bedrag ?? PRIJS[d.product], dossiernummer(d), basis);
    await werkDossierBij(d.id, { betaling: { ...d.betaling, mollieId: b.mollieId, url: b.url } });
    return { status: "ok", naar: b.url };
  } catch (e) {
    console.error("[mollie] opnieuw betalen mislukt", d.id, e instanceof Error ? e.message : e);
    return { status: "fout", melding: "De betaalpagina kon niet worden geopend. Probeer het over een paar minuten opnieuw." };
  }
}

const bedrag = (fd: FormData, k: string) => {
  const t = tekst(fd, k).replace(/[^\d]/g, "");
  return t ? Number(t) : undefined;
};

const kort = (s?: string) => (!s ? "leeg" : s.length > 120 ? `${s.slice(0, 120)}…` : s);

/** Welke onderdelen van de beoordeling zijn aangepast, voor het logboek. Bedragen met oud en nieuw. */
function watVeranderde(d: Dossier, nieuw: Waarde, beoordelaar: string) {
  const oud = d.waarde;
  const b = (n?: number) => (n ? `€ ${n.toLocaleString("nl-NL")}` : "leeg");
  const uit: string[] = [];
  for (const [k, naam] of [["economisch", "waarde"], ["verkoopadvies", "verkoopadvies"], ["handel", "handelswaarde"], ["inruil", "inruilwaarde"]] as const)
    if ((oud?.[k] || 0) !== (nieuw[k] || 0)) uit.push(`${naam} ${b(oud?.[k])} naar ${b(nieuw[k])}`);
  const plat = (x: unknown) => JSON.stringify(x ?? null, (_k, v) => (v === "" || (v && typeof v === "object" && !Object.keys(v).length) ? undefined : v)) ?? "null";
  for (const [k, naam] of [["toelichting", "toelichting"], ["soortWaarde", "soort waarde"], ["klasse", "kwaliteitsklasse"], ["oordeel", "oordeel"], ["staat", "staat"], ["bijzonderheden", "bijzonderheden"], ["vergelijkbaar", "marktonderzoek"], ["correcties", "gegevens voor het rapport"], ["eigenaren", "eigenaren"], ["tellerstand", "tellerstandoordeel"], ["historie", "historie"]] as const)
    if (plat(oud?.[k] || undefined) !== plat(nieuw[k] || undefined)) uit.push(naam);
  if ((d.beoordeeld_door ?? "") !== beoordelaar) uit.push(`beoordelaar ${d.beoordeeld_door || "leeg"} naar ${beoordelaar || "leeg"}`);
  return uit.join(", ");
}

const logFactuur = (d: Dossier, f: { factuurNummer?: string | null; bedrag?: number; gemaild?: boolean }, wie?: string) =>
  logDossier(d.id, "factuur", `Factuur ${f.factuurNummer ?? ""} van € ${f.bedrag} aangemaakt${f.gemaild ? ` en via Moneybird gemaild naar ${d.email}` : ", maar niet gemaild"}`, wie ? { wie } : {});

export async function beoordeelDossier(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  const email = await huidigeEmail();
  if (!(await isBeheerder(email))) redirect("/beheer/inloggen");
  const d = await dossierOpId(tekst(fd, "id"));
  if (!d) return { status: "fout", melding: "Dossier niet gevonden." };
  const actie = tekst(fd, "actie");
  const basis = await basisUrl();
  const auto = `${d.voertuig.merk} ${d.voertuig.model}`;

  if (actie === "aanvulling") {
    const bericht = tekst(fd, "bericht");
    if (bericht.length < 5) return { status: "fout", melding: "Schrijf wat de klant moet aanvullen.", velden: velden(fd) };
    await werkDossierBij(d.id, { status: "meer_info", bericht });
    const m = await mailAanvulling(auto, bericht, `${basis}/dossier/${d.token}`, aanhefVan(d.antwoorden));
    const r = await stuurMail(d.email, m.onderwerp, m.html, m.tekst);
    await logDossier(d.id, "vraag", `${r.verstuurd ? `Om aanvulling gevraagd, gemaild naar ${d.email}` : `Om aanvulling gevraagd, maar de mail is niet verstuurd (${r.reden})`}: ${bericht}`);
    revalidatePath(`/beheer/dossiers/${d.id}`);
    return { status: "ok", melding: "De klant heeft een mail gekregen met uw vraag." };
  }

  if (actie === "concept" || actie === "goedkeuren") {
    const economisch = bedrag(fd, "economisch");
    if (!economisch) return { status: "fout", melding: "Vul ten minste de getaxeerde waarde in.", velden: velden(fd) };
    const taxateur = tekst(fd, "taxateur");
    if (actie === "goedkeuren" && taxateur.length < 3) return { status: "fout", melding: "Kies wie de auto heeft beoordeeld.", velden: velden(fd) };
    if (taxateur && taxateur !== d.beoordeeld_door && !isBeoordelaar(taxateur)) return { status: "fout", melding: "Kies een beoordelaar uit de lijst.", velden: velden(fd) };
    if (actie === "goedkeuren" && tekst(fd, "gecontroleerd") !== "ja")
      return { status: "fout", melding: "Bevestig dat u het rapport heeft gecontroleerd voordat u ondertekent.", velden: velden(fd) };

    const aantal = Math.min(Number(tekst(fd, "vg_aantal")) || 6, 15);
    const vergelijkbaar: Vergelijkbaar[] = Array.from({ length: aantal }, (_, i) => {
      const url = tekst(fd, `vg_url_${i}`);
      return {
        omschrijving: tekst(fd, `vg_oms_${i}`),
        bron: tekst(fd, `vg_bron_${i}`) || undefined,
        prijs: bedrag(fd, `vg_prijs_${i}`),
        url: /^https?:\/\//i.test(url) ? url.slice(0, 500) : undefined,
        bouwjaar: tekst(fd, `vg_bouwjaar_${i}`).slice(0, 10) || undefined,
        km: tekst(fd, `vg_km_${i}`).replace(/[^\d]/g, "").slice(0, 8) || undefined,
        kmEenheid: tekst(fd, `vg_kmeenheid_${i}`) === "mijl" ? ("mijl" as const) : undefined,
        fotoId: /^[0-9a-f-]{36}$/.test(tekst(fd, `vg_foto_${i}`)) ? tekst(fd, `vg_foto_${i}`) : undefined,
      };
    })
      .filter((v) => v.omschrijving || v.url || v.fotoId)
      .map((v) => ({ ...v, omschrijving: v.omschrijving || "Vergelijkbare aanbieding" }));
    const staat = Object.fromEntries(
      ["carrosserie", "lakwerk", "interieur", "techniek", "onderstel"].map((k) => [k, tekst(fd, `staat_${k}`)]).filter(([, v]) => v),
    );
    const correcties = Object.fromEntries(
      CORRECTIE_VELDEN.map((k) => [k, tekst(fd, `c_${k}`)]).filter(([, v]) => v),
    );
    const waarde: Waarde = {
      economisch,
      verkoopadvies: bedrag(fd, "verkoopadvies"),
      handel: bedrag(fd, "handel"),
      inruil: bedrag(fd, "inruil"),
      toelichting: tekst(fd, "toelichting") || undefined,
      eigenaren: tekst(fd, "eigenaren") || undefined,
      tellerstand: tekst(fd, "tellerstand") || undefined,
      historie: tekst(fd, "historie") || undefined,
      soortWaarde: tekst(fd, "soortWaarde") || "Waarde in het economisch verkeer",
      klasse: tekst(fd, "klasse") || undefined,
      oordeel: tekst(fd, "oordeel") || undefined,
      staat,
      bijzonderheden: tekst(fd, "bijzonderheden") || undefined,
      vergelijkbaar,
      correcties,
      conceptOpgeslagenOp: new Date().toISOString(),
    };

    if (actie === "concept") {
      const gewijzigd = watVeranderde(d, waarde, taxateur);
      await werkDossierBij(d.id, { waarde, beoordeeld_door: taxateur || null });
      await logDossier(d.id, "concept", gewijzigd ? `Concept opgeslagen. Gewijzigd: ${gewijzigd}` : "Concept opgeslagen, geen wijzigingen");
      revalidatePath(`/beheer/dossiers/${d.id}`);
      return { status: "ok", melding: "Concept opgeslagen. Bekijk het voorbeeld van de pdf, pas zo nodig aan en onderteken daarna." };
    }

    const op = new Date().toISOString();
    const code = createHash("sha256").update(JSON.stringify({ id: d.id, waarde, taxateur, op })).digest("hex").slice(0, 12).toUpperCase();
    waarde.ondertekend = { door: taxateur, op, code };
    const gewijzigd = watVeranderde(d, waarde, taxateur);
    await werkDossierBij(d.id, { status: "goedgekeurd", waarde, beoordeeld_door: taxateur, beoordeeld_op: op, bericht: null });
    await logDossier(d.id, "ondertekend", `Rapport ondertekend op naam van ${taxateur}, waarde € ${economisch.toLocaleString("nl-NL")}${gewijzigd ? `. Bij ondertekenen gewijzigd: ${gewijzigd}` : ""}`, { link: `/api/rapport/${d.token}` });
    // Waardedatabase: de getaxeerde waarde en het marktonderzoek worden waarnemingen.
    if (d.voertuig.bouwjaar) {
      const jaar = d.voertuig.bouwjaar;
      await bewaarWaarnemingen([
        ...(waarde.economisch ? [{ merk: d.voertuig.merk, model: d.voertuig.model, jaar, km: d.kilometerstand ?? null, prijs: waarde.economisch, soort: "taxatie" as const, bron: "AutoWaardeRapport", dossier_id: d.id }] : []),
        ...(waarde.vergelijkbaar ?? [])
          .filter((v) => v.prijs)
          .map((v) => ({
            merk: d.voertuig.merk,
            model: d.voertuig.model,
            jaar: Number(v.bouwjaar) || jaar,
            km: v.km ? naarKm(Number(v.km), v.kmEenheid) : null,
            prijs: v.prijs!,
            soort: soortVanBron(v.bron),
            bron: v.bron ?? null,
            url: v.url ?? null,
            dossier_id: d.id,
          })),
      ]).catch((e) => console.error("[waardes] na ondertekenen", e));
    }
    revalidatePath(`/beheer/dossiers/${d.id}`);
    revalidatePath(`/dossier/${d.token}`);
    if (wachtOpBetaling(d)) {
      return { status: "ok", melding: "Ondertekend. De factuur is nog niet betaald; de klant ontvangt het rapport automatisch zodra de betaling binnen is." };
    }
    await stuurRapportNaarKlant({ ...d, waarde }, basis);
    return { status: "ok", melding: "Ondertekend. De klant heeft het rapport per e-mail ontvangen." };
  }

  if (actie === "annuleren") {
    await werkDossierBij(d.id, { status: "geannuleerd" });
    await logDossier(d.id, "status", "Dossier geannuleerd");
    revalidatePath(`/beheer/dossiers/${d.id}`);
    return { status: "ok", melding: "Het dossier is geannuleerd." };
  }
  return { status: "fout", melding: "Onbekende actie." };
}

/** Haalt voor een dossier de gegevens op bij Autotelex en bewaart ze bij het dossier. */
export async function haalAutotelexOp(fd: FormData) {
  const email = await huidigeEmail();
  if (!(await isBeheerder(email))) redirect("/beheer/inloggen");
  const d = await dossierOpId(tekst(fd, "id"));
  if (!d || !d.voertuig.kenteken || !autotelexBeschikbaar()) return;
  const km = kmUitAntwoorden(d.antwoorden) || d.kilometerstand || undefined;
  const at = await vraagAutotelex(d.voertuig.kenteken, km);
  if (at) {
    await werkDossierBij(d.id, { autotelex: at });
    await logDossier(d.id, "gewijzigd", "Autotelex-gegevens opgehaald");
  }
  revalidatePath(`/beheer/dossiers/${d.id}`);
}

/** Beheer: factuur alsnog aanmaken en versturen via Moneybird. */
export async function maakFactuurActie(fd: FormData) {
  if (!(await isBeheerder(await huidigeEmail()))) redirect("/beheer/inloggen");
  const d = await dossierOpId(tekst(fd, "id"));
  if (!d || d.betaling || !moneybirdActief()) return;
  try {
    const f = await maakFactuur(d, dossiernummer(d));
    await werkDossierBij(d.id, { betaling: f });
    await logFactuur(d, f);
  } catch (e) {
    console.error("[moneybird] factuur maken mislukt", d.id, e instanceof Error ? e.message : e);
  }
  revalidatePath(`/beheer/dossiers/${d.id}`);
}

/** Beheer: betaling handmatig bevestigen, bijvoorbeeld bij een bankoverschrijving. */
export async function markeerBetaaldActie(fd: FormData) {
  if (!(await isBeheerder(await huidigeEmail()))) redirect("/beheer/inloggen");
  const d = await dossierOpId(tekst(fd, "id"));
  if (!d) return;
  await verwerkBetaling(d, true, undefined, await wieNu());
  revalidatePath(`/beheer/dossiers/${d.id}`);
}

/** Beheer: Moneybird laten melden wanneer een factuur is betaald. */
export async function koppelMoneybirdActie(): Promise<void> {
  if (!(await isBeheerder(await huidigeEmail()))) redirect("/beheer/inloggen");
  if (!moneybirdActief()) return;
  try {
    const r = await koppelWebhook(`${await basisUrl()}/api/moneybird/webhook`);
    console.log("[moneybird] webhook", r);
  } catch (e) {
    console.error("[moneybird] webhook koppelen mislukt", e instanceof Error ? e.message : e);
  }
  revalidatePath("/beheer");
}

/** Velden van het voertuig die de taxateur mag aanpassen. */
const VOERTUIG_VELDEN = ["merk", "model", "kenteken", "bouwjaar"] as const;

/** Beheer: één antwoord van de klant (of een voertuiggegeven) aanpassen. Het oorspronkelijke antwoord blijft bewaard. */
export async function wijzigAntwoordActie(id: string, veld: string, waarde: string): Promise<Uitkomst> {
  if (!(await isBeheerder(await huidigeEmail()))) return { status: "fout", melding: "Geen toegang." };
  const d = await dossierOpId(id);
  if (!d) return { status: "fout", melding: "Dossier niet gevonden." };
  const nieuw = waarde.trim().slice(0, 4000);

  if (veld.startsWith("voertuig.")) {
    const sleutel = veld.slice(9) as (typeof VOERTUIG_VELDEN)[number];
    if (!VOERTUIG_VELDEN.includes(sleutel)) return { status: "fout", melding: "Onbekend veld." };
    if ((sleutel === "merk" || sleutel === "model") && !nieuw) return { status: "fout", melding: "Dit veld mag niet leeg zijn." };
    let w: string | number | undefined = nieuw || undefined;
    if (sleutel === "bouwjaar") {
      const j = Number(nieuw);
      if (nieuw && (!Number.isInteger(j) || j < 1885 || j > 2100)) return { status: "fout", melding: "Vul een geldig bouwjaar in." };
      w = nieuw ? j : undefined;
    }
    if (sleutel === "kenteken") w = nieuw ? kentekenMetStreepjes(normaliseerKenteken(nieuw)) : undefined;
    await werkDossierBij(d.id, { voertuig: { ...d.voertuig, [sleutel]: w } });
    if (String(d.voertuig[sleutel] ?? "") !== String(w ?? "")) await logDossier(d.id, "gewijzigd", `${sleutel[0].toUpperCase()}${sleutel.slice(1)}: "${d.voertuig[sleutel] ?? "leeg"}" werd "${w ?? "leeg"}"`);
  } else {
    const bekend = GELDIGE_VRAGEN.has(veld);
    if (!bekend) return { status: "fout", melding: "Onbekend veld." };
    const antwoorden = { ...d.antwoorden };
    const origKey = `_orig_${veld}`;
    if (!(origKey in antwoorden) && (antwoorden[veld] ?? "") !== nieuw) antwoorden[origKey] = antwoorden[veld] ?? "";
    if (antwoorden[origKey] === nieuw) delete antwoorden[origKey];
    if (nieuw) antwoorden[veld] = nieuw;
    else delete antwoorden[veld];
    await werkDossierBij(d.id, { antwoorden });
    const vraag = ONDERDELEN.flatMap((o) => o.vragen).find((v) => v.id === veld)?.vraag ?? veld;
    if ((d.antwoorden[veld] ?? "") !== nieuw) await logDossier(d.id, "gewijzigd", `${vraag}: "${kort(d.antwoorden[veld])}" werd "${kort(nieuw)}"`);
  }
  revalidatePath(`/beheer/dossiers/${d.id}`);
  return { status: "ok" };
}

// ---------- reviews ----------

/** Review over een taxateur plaatsen. Wordt pas zichtbaar na bevestiging per e-mail en goedkeuring in het beheer. */
export async function plaatsReview(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  if (tekst(fd, "website")) return { status: "ok" }; // honingpot voor robots
  const t = taxateurOpId(tekst(fd, "taxateur"));
  const naam = tekst(fd, "naam").slice(0, 80);
  const plaats = tekst(fd, "plaats").slice(0, 80) || null;
  const score = Number(tekst(fd, "score"));
  const inhoud = tekst(fd, "tekst").slice(0, 1500);
  const email = tekst(fd, "email").toLowerCase();
  const v = velden(fd);
  if (!t) return { status: "fout", melding: "Onbekende taxateur.", velden: v };
  if (!naam) return { status: "fout", melding: "Vul uw naam in. Uw voornaam en de eerste letter van uw achternaam is genoeg.", velden: v };
  if (!Number.isInteger(score) || score < 1 || score > 5) return { status: "fout", melding: "Kies een score van 1 tot 5 sterren.", velden: v };
  if (inhoud.length < 30) return { status: "fout", melding: "Beschrijf uw ervaring in minstens een paar zinnen (30 tekens).", velden: v };
  if (!z.email().safeParse(email).success) return { status: "fout", melding: "Vul een geldig e-mailadres in. Dat tonen wij niet op de site.", velden: v };
  if (tekst(fd, "akkoord") !== "ja") return { status: "fout", melding: "Bevestig dat u zelf klant bent geweest van deze taxateur.", velden: v };
  try {
    if ((await recenteReviewsVan(email)) >= 3) return { status: "ok" };
    const r = await maakReview({ taxateur: t.id, naam, plaats, score, tekst: inhoud, email });
    const m = mailReviewBevestigen({ naam, taxateur: t.naam, url: `${await basisUrl()}/taxateurs/review-bevestigen?t=${r.token}` });
    await stuurMail(email, m.onderwerp, m.html, m.tekst);
  } catch {
    return { status: "fout", melding: "Er ging iets mis. Probeer het over een paar minuten opnieuw.", velden: v };
  }
  return { status: "ok" };
}

/** Bevestigt de review na een klik op de knop (niet bij het openen van de link, zodat virusscanners niets bevestigen). */
export async function bevestigReviewActie(fd: FormData) {
  const r = await bevestigReview(tekst(fd, "t")).catch(() => null);
  if (!r) redirect("/taxateurs/mtn");
  const t = taxateurOpId(r.taxateur);
  if (r.status === "nieuw") {
    const m = mailReviewIntern({ taxateur: t?.naam ?? r.taxateur, naam: r.naam, score: r.score, tekst: r.tekst, url: `${await basisUrl()}/beheer#reviews` });
    await stuurMail("info@autowaarderapport.nl", m.onderwerp, m.html, m.tekst).catch(() => {});
  }
  redirect(`/taxateurs/${r.taxateur}?review=bevestigd`);
}

/** Beheer: review goedkeuren of afwijzen. */
export async function keurReviewActie(fd: FormData) {
  if (!(await isBeheerder(await huidigeEmail()))) redirect("/beheer/inloggen");
  const status = tekst(fd, "status") === "goedgekeurd" ? "goedgekeurd" : "afgewezen";
  await zetReviewStatus(tekst(fd, "id"), status);
  const t = tekst(fd, "taxateur");
  revalidatePath("/beheer");
  if (t) revalidatePath(`/taxateurs/${t}`);
}

/**
 * Beheer: prijswaarnemingen importeren als CSV (puntkomma of komma).
 * Kolommen: merk; model; bouwjaar; km; prijs; soort; bron; url; datum; brandstof. Eerste regel mag een kopregel zijn.
 */
export async function importeerWaarnemingen(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  if (!(await isBeheerder(await huidigeEmail()))) return { status: "fout", melding: "Geen toegang." };
  const bestand = fd.get("bestand");
  const tekstInvoer = bestand instanceof File && bestand.size ? await bestand.text() : tekst(fd, "csv");
  const regels = tekstInvoer.split(/\r?\n/).map((r) => r.trim()).filter(Boolean).slice(0, 20000);
  if (!regels.length) return { status: "fout", melding: "Plak regels of kies een CSV-bestand." };
  const scheiding = regels[0].split(";").length >= regels[0].split(",").length ? ";" : ",";
  const getal = (s?: string) => Number((s ?? "").replace(/[€\s.]/g, "").replace(",", "."));
  const rijen: Waarneming[] = [];
  let overgeslagen = 0;
  for (const r of regels) {
    const [merk, model, jaar, km, prijs, soort, bron, url, datum, brandstof] = r.split(scheiding).map((x) => x.trim().replace(/^"|"$/g, ""));
    const j = getal(jaar);
    const p = getal(prijs);
    if (!merk || !model || !(j > 1885 && j < 2100) || !(p > 0)) {
      overgeslagen++;
      continue;
    }
    const s = ["advertentie", "veiling", "verkocht", "taxatie"].includes((soort ?? "").toLowerCase()) ? (soort!.toLowerCase() as Waarneming["soort"]) : soortVanBron(bron);
    rijen.push({
      merk,
      model,
      jaar: j,
      km: getal(km) > 0 ? getal(km) : null,
      prijs: Math.round(p),
      soort: s,
      bron: bron || null,
      url: /^https?:\/\//.test(url ?? "") ? url : null,
      ...(/^\d{4}-\d{2}-\d{2}$/.test(datum ?? "") ? { datum } : {}),
      ...(brandstof ? { brandstof } : {}),
    });
  }
  const n = await bewaarWaarnemingen(rijen);
  revalidatePath("/beheer/waardes");
  return { status: "ok", melding: `${n} waarnemingen toegevoegd${overgeslagen ? `, ${overgeslagen} regels overgeslagen (kopregel of onvolledig)` : ""}${rijen.length - n > 0 ? `, ${rijen.length - n} dubbel` : ""}.` };
}

/** Beheer: het percentage voor het verschil tussen vraag- en verkoopprijs in het waardemodel. */
export async function zetKortingActie(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  if (!(await isBeheerder(await huidigeEmail()))) return { status: "fout", melding: "Geen toegang." };
  const n = Number(tekst(fd, "korting").replace(",", "."));
  if (!Number.isFinite(n) || n < 0 || n >= 50) return { status: "fout", melding: "Vul een percentage tussen 0 en 50 in." };
  try {
    await zetKortingPct(Math.round(n * 10) / 10);
  } catch (e) {
    return { status: "fout", melding: `Niet opgeslagen: ${e instanceof Error ? e.message : String(e)}` };
  }
  revalidatePath("/beheer/waardes");
  return { status: "ok", melding: `Opgeslagen: ${n}% van de vraagprijs af.` };
}

/** Beheer: één kenteken testen tegen de Marktwaarde-API van autokopen.nl (telt mee voor de daglimiet van 500). */
export async function testMarktwaardeActie(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  if (!(await isBeheerder(await huidigeEmail()))) return { status: "fout", melding: "Geen toegang." };
  const { vraagMarktwaarde, marktwaardeBeschikbaar } = await import("@/lib/autokopen-marktwaarde");
  if (!marktwaardeBeschikbaar()) return { status: "fout", melding: "AUTOKOPEN_KEY staat niet in Vercel (of er is na het toevoegen nog niet opnieuw gedeployd)." };
  const kenteken = tekst(fd, "kenteken").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const kmIn = tekst(fd, "km").replace(/\D/g, "");
  const km = kmIn ? naarKm(Number(kmIn), isEenheid(tekst(fd, "km_eenheid")) ? tekst(fd, "km_eenheid") : "km") : NaN;
  if (kenteken.length < 6 || !Number.isFinite(km)) return { status: "fout", melding: "Vul een kenteken en een kilometerstand in." };
  const u = await vraagMarktwaarde(kenteken, km, "Beheer-test");
  const e = (n: number) => `€ ${n.toLocaleString("nl-NL")}`;
  if (u.status === "fout") return { status: "fout", melding: `Fout van de API: ${u.reden}` };
  if (u.status === "onbekend") return { status: "fout", melding: "Kenteken niet bekend bij de RDW, of geen personen- of bestelauto." };
  if (u.status === "geen_waarde") return { status: "ok", melding: `Geen marktwaarde: te weinig vergelijkbare auto's.${u.waarschuwingen.length ? ` Waarschuwingen: ${u.waarschuwingen.join(", ")}` : ""}` };
  return { status: "ok", melding: await marktwaardeTekst(u.marktwaarde) };
}

/** Beheer: modellen zonder prijsband, voor de proef met de Marktwaarde-API. */
export async function proefLijstActie() {
  if (!(await isBeheerder(await huidigeEmail()))) return [];
  return (await import("@/lib/marktwaarde-proef")).modellenZonderBand();
}

/** Beheer: één model uit de proef. Slaat niets op. */
export async function proefModelActie(sleutel: string): Promise<import("@/lib/marktwaarde-proef").ProefUitkomst> {
  if (!(await isBeheerder(await huidigeEmail()))) return { sleutel: "", model: "", autos: [], stop: "Geen toegang." };
  return (await import("@/lib/marktwaarde-proef")).proefModel(String(sleutel));
}

async function marktwaardeTekst(m: import("@/lib/autokopen-marktwaarde").Marktwaarde) {
  const e = (n: number) => `€ ${n.toLocaleString("nl-NL")}`;
  const [korting, afg] = await Promise.all([kortingPct(), afgeleidInstellingen()]);
  const b = band(m.waarde, m.nauwkeurigheid, korting, afg);
  const d = drieWaarden(m.waarde, m.inkoopNorm, korting, afg);
  return `${m.voertuig.merk} ${m.voertuig.model ?? ""} ${m.voertuig.bouwjaar} (${m.voertuig.brandstof ?? "brandstof onbekend"}): marktwaarde ${e(m.waarde)} incl. btw, nauwkeurigheid ${m.nauwkeurigheid} (${m.label}), courantheid ${m.courantheid ?? "onbekend"} van 5. Gratis rapport: ${e(b.laag)} tot ${e(b.hoog)}. Online rapport: verkoopadvies ${e(d.verkoopadvies)}, handelswaarde ${e(d.handel)}${d.handelUitApi ? " (inkoop_norm van autokopen)" : ` (marktwaarde min ${afg.handel}%)`}, inruil ${e(d.inruil)}.${m.waarschuwingen.length ? ` Waarschuwingen: ${m.waarschuwingen.join(", ")}.` : ""}`;
}

/** Beheer: de percentages voor bandbreedte, handels- en inruilwaarde. */
export async function zetAfgeleidActie(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  if (!(await isBeheerder(await huidigeEmail()))) return { status: "fout", melding: "Geen toegang." };
  const w: Partial<Afgeleid> = {};
  for (const k of Object.keys(AFGELEID_STANDAARD) as (keyof Afgeleid)[]) {
    const n = Number(tekst(fd, k).replace(",", "."));
    if (!Number.isFinite(n) || n < 0 || n >= 50) return { status: "fout", melding: `Vul bij ${k.replace("_", " ")} een percentage tussen 0 en 50 in.` };
    w[k] = Math.round(n * 10) / 10;
  }
  try {
    await zetAfgeleid(w);
  } catch (e) {
    return { status: "fout", melding: `Niet opgeslagen: ${e instanceof Error ? e.message : String(e)}` };
  }
  revalidatePath("/beheer/waardes");
  return { status: "ok", melding: "Opgeslagen." };
}

/** Beheer, dossier: marktwaarde ophalen als voorstel voor verkoopadvies-, handels- en inruilprijs. */
export async function marktwaardeDossierActie(_: Uitkomst, fd: FormData): Promise<Uitkomst> {
  return testMarktwaardeActie(_, fd);
}

/** Beheer: RDW-aantallen nu ophalen in plaats van op de nachtelijke run te wachten. */
export async function haalRdwStatsActie(_: Uitkomst, _fd: FormData): Promise<Uitkomst> {
  if (!(await isBeheerder(await huidigeEmail()))) return { status: "fout", melding: "Geen toegang." };
  try {
    const r = await draaiImport();
    if (r.stap === "bijgewerkt") return { status: "ok", melding: `Klaar: ${r.aantal?.toLocaleString("nl-NL")} combinaties van merk, model en bouwjaar opgehaald.` };
    if (r.stap === "al bijgewerkt deze week") return { status: "ok", melding: "De cijfers zijn deze week al bijgewerkt." };
    return { status: "fout", melding: `Niet gelukt: ${r.stap}.` };
  } catch (e) {
    return { status: "fout", melding: `Niet gelukt: ${e instanceof Error ? e.message : String(e)}` };
  }
}
